import { Op } from 'sequelize';
import DataKehadiran from '../models/DataKehadiranModel.js';
import DataPegawai from '../models/DataPegawaiModel.js';
import DataJabatan from '../models/DataJabatanModel.js';
import PotonganGaji from '../models/PotonganGajiModel.js';
import Announcement from '../models/AnnouncementModel.js';
import db from '../config/Database.js';

const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const parseMonth = (bulan) => {
  // DataKehadiran.bulan is likely string like 'January' or '01-2024'; try to map gracefully
  const idx = monthNames.findIndex(m => m.toLowerCase() === String(bulan || '').toLowerCase());
  return idx >= 0 ? idx : null;
}

export const employeeOfMonth = async (req, res) => {
  try {
    const { month } = req.query; // 1..12 optional
    const now = new Date();
    // Default to last completed month
    const defaultMonth = now.getMonth() === 0 ? 12 : now.getMonth();
    let m = month ? parseInt(month) : defaultMonth;

    // Check if work-hours exist for chosen month; if not, fallback to latest month with data
    const [[countRow]] = await db.query(
      'SELECT COUNT(*) AS cnt FROM employee_work_hours WHERE MONTH(work_date)=?',
      { replacements: [m] }
    );
    if (!countRow || parseInt(countRow.cnt) === 0) {
      const [[latest]] = await db.query(
        'SELECT MONTH(MAX(work_date)) AS m FROM employee_work_hours'
      );
      if (latest && latest.m) m = parseInt(latest.m);
    }

    // Rank by highest total hours, then least leave days
    const [rows] = await db.query(
      `SELECT nama_pegawai, nik, jabatan,
              SUM(hours_worked) AS total_hours,
              SUM(CASE WHEN is_leave=1 THEN 1 ELSE 0 END) AS leave_days
         FROM employee_work_hours
        WHERE MONTH(work_date)=?
        GROUP BY nama_pegawai, nik, jabatan
        ORDER BY total_hours DESC, leave_days ASC
        LIMIT 1`,
      { replacements: [m] }
    );

    if (!rows || rows.length === 0) {
      return res.json({ nama_pegawai: null, jabatan: null, bulan: monthNames[(m-1+12)%12], score: 0 });
    }

    const best = rows[0];
    const emp = await DataPegawai.findOne({ where: { nik: best.nik } });
    const photoUrl = emp?.url || null;
    const bulanName = monthNames[(m - 1 + 12) % 12];

    // Create announcement if not exists
    try {
      const title = `Employee of the Month - ${bulanName}`;
      const exists = await Announcement.findOne({ where: { title } });
      if (!exists) {
        await Announcement.create({ title, message: `Congrats to ${best.nama_pegawai}, our Employee of the Month for ${bulanName}!` });
      }
    } catch {}

    return res.json({
      nama_pegawai: best.nama_pegawai,
      jabatan: best.jabatan,
      bulan: bulanName,
      total_hours: Number(best.total_hours || 0),
      leave_days: Number(best.leave_days || 0),
      photoUrl,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};

export const performanceSummary = async (req, res) => {
  try {
    const attendances = await DataKehadiran.findAll({ attributes: ['nama_pegawai','hadir','sakit','alpha','nama_jabatan'] });
    const byDept = {};
    let sumHadir = 0, sumTotal = 0;
    const hadirByEmp = {};
    for (const r of attendances) {
      const hadir = parseInt(r.hadir)||0; const sakit = parseInt(r.sakit)||0; const alpha = parseInt(r.alpha)||0;
      sumHadir += hadir; sumTotal += (hadir+sakit+alpha);
      byDept[r.nama_jabatan] = byDept[r.nama_jabatan] || { dept: r.nama_jabatan, hadir: 0, total: 0 };
      byDept[r.nama_jabatan].hadir += hadir; byDept[r.nama_jabatan].total += (hadir+sakit+alpha);
      hadirByEmp[r.nama_pegawai] = (hadirByEmp[r.nama_pegawai]||0) + hadir;
    }
    const avgAttendanceRate = sumTotal > 0 ? (sumHadir / sumTotal) * 100 : 0;
    const deptPerf = Object.values(byDept).map(d => ({ jabatan: d.dept, rate: d.total>0 ? (d.hadir/d.total)*100 : 0 }));
    // Top 5 punctual employees by hadir
    const top = Object.entries(hadirByEmp).map(([nama, hadir]) => ({ nama_pegawai: nama, hadir }))
      .sort((a,b)=>b.hadir-a.hadir).slice(0,5);
    res.json({ avgAttendanceRate, deptPerf, top });
  } catch (e) {
    console.error(e); res.status(500).json({ msg: 'Server error' });
  }
};

export const performanceTop = async (req, res) => {
  try {
    const attendances = await DataKehadiran.findAll({ attributes: ['nama_pegawai','hadir','alpha','sakit'] });
    const scores = {};
    for (const r of attendances) {
      const hadir = parseInt(r.hadir)||0; const alpha = parseInt(r.alpha)||0; const sakit = parseInt(r.sakit)||0;
      let score = hadir*10 - alpha*5; if (alpha===0 && sakit<2) score += 20;
      scores[r.nama_pegawai] = (scores[r.nama_pegawai]||0) + score;
    }
    const list = Object.entries(scores).map(([nama, score])=>({ nama_pegawai: nama, score }))
      .sort((a,b)=>b.score-a.score).slice(0,5);
    res.json(list);
  } catch (e) { console.error(e); res.status(500).json({ msg: 'Server error' }); }
};

export const insightsSalaryDistribution = async (req, res) => {
  try {
    const jabatans = await DataJabatan.findAll({ attributes: ['nama_jabatan','gaji_pokok','tj_transport','uang_makan'] });
    const dist = jabatans.map(j => ({
      nama_jabatan: j.nama_jabatan,
      avg_salary: (parseInt(j.gaji_pokok)||0) + (parseInt(j.tj_transport)||0) + (parseInt(j.uang_makan)||0)
    })).sort((a,b)=>b.avg_salary-a.avg_salary);
    res.json(dist);
  } catch (e) { console.error(e); res.status(500).json({ msg: 'Server error' }); }
};

export const insightsAttendanceTrend = async (req, res) => {
  try {
    const rows = await DataKehadiran.findAll({ attributes: ['bulan','hadir'] });
    const byMonth = {};
    for (const r of rows) {
      const m = r.bulan || 'Unknown';
      byMonth[m] = (byMonth[m]||0) + (parseInt(r.hadir)||0);
    }
    const trend = Object.entries(byMonth).map(([bulan, hadir])=>({ bulan, hadir }));
    res.json(trend);
  } catch (e) { console.error(e); res.status(500).json({ msg: 'Server error' }); }
};

export const employeePerformance = async (req, res) => {
  try {
    const { id } = req.params;
    const emp = await DataPegawai.findOne({ where: { id }, attributes: ['id','nama_pegawai','nik','jabatan','performance_points'] });
    if (!emp) return res.status(404).json({ msg: 'Employee not found' });

    const last3 = await DataKehadiran.findAll({
      where: { nama_pegawai: emp.nama_pegawai },
      attributes: ['bulan','hadir','sakit','alpha']
    });
    // Salary via jabatan
    const jab = await DataJabatan.findOne({ where: { nama_jabatan: emp.jabatan } });
    const deductions = await PotonganGaji.findAll();
    const totalPot = deductions.reduce((s,d)=> s + (parseInt(d.jml_potongan)||0), 0);
    const baseSalary = (parseInt(jab?.gaji_pokok)||0)+(parseInt(jab?.tj_transport)||0)+(parseInt(jab?.uang_makan)||0)-totalPot;

    res.json({ employee: emp, last3, baseSalary });
  } catch (e) { console.error(e); res.status(500).json({ msg: 'Server error' }); }
};

export const listAnnouncements = async (req,res) => {
  try {
    const limit = parseInt(req.query.limit)||3;
    const rows = await Announcement.findAll({ order: [['createdAt','DESC']], limit });
    res.json(rows);
  } catch (e) { console.error(e); res.status(500).json({ msg:'Server error' }); }
};

// Work hours summary: per-department totals/averages and top employees
export const workHoursSummary = async (req, res) => {
  try {
    const { month } = req.query; // optional: 1..12 ; default: current month
    const now = new Date();
    const m = month ? parseInt(month) : (now.getMonth() + 1);

    // employee_work_hours aggregated by department (jabatan)
    const [byDept] = await db.query(
      `SELECT jabatan, SUM(hours_worked) AS total_hours,
              AVG(hours_worked) AS avg_hours,
              SUM(CASE WHEN is_leave=1 THEN 1 ELSE 0 END) AS leave_days
         FROM employee_work_hours
        WHERE MONTH(work_date)=? 
        GROUP BY jabatan
        ORDER BY total_hours DESC`, { replacements: [m] }
    );

    // Top employees by hours
    const [topEmployees] = await db.query(
      `SELECT nama_pegawai, nik, jabatan, SUM(hours_worked) AS total_hours
         FROM employee_work_hours
        WHERE MONTH(work_date)=?
        GROUP BY nama_pegawai, nik, jabatan
        ORDER BY total_hours DESC
        LIMIT 5`, { replacements: [m] }
    );

    res.json({ month: m, byDept, topEmployees });
  } catch (e) {
    console.error(e); res.status(500).json({ msg: 'Server error' });
  }
};

// Leaves grouped by department for a month
export const leavesByDepartment = async (req, res) => {
  try {
    const { month } = req.query; // 1..12 (Jan=1)
    const now = new Date();
    const m = month ? parseInt(month) : (now.getMonth() + 1);

    // Join leave_applications (userId) -> data_pegawai(id) to get jabatan
    const [rows] = await db.query(
      `SELECT p.jabatan, COUNT(*) AS leave_count
         FROM leave_applications l
         JOIN data_pegawai p ON p.id = l.userId
        WHERE MONTH(l.start_date)=?
        GROUP BY p.jabatan
        ORDER BY leave_count DESC`, { replacements: [m] }
    );

    res.json({ month: m, departments: rows });
  } catch (e) {
    console.error(e); res.status(500).json({ msg: 'Server error' });
  }
};
