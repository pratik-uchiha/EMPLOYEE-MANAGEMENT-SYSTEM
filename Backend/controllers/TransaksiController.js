import DataKehadiran from "../models/DataKehadiranModel.js";
import DataPegawai from "../models/DataPegawaiModel.js";
import DataJabatan from "../models/DataJabatanModel.js";
import PotonganGaji from "../models/PotonganGajiModel.js";

/* TODO: SALARY DEDUCTIONS (POTONGAN_GAJI)
1. View : No, Deduction Name, Deduction Amount
2. Add Deduction : No, Deduction Name, Deduction Amount
3. Actions: Save, Reset, Back */

// method to list all attendance records
export const viewDataKehadiran = async(req, res) => {
    try {
        const dataKehadiran = await DataKehadiran.findAll({
            attributes: ['id', 'bulan', 'nik', 'nama_pegawai', 'jenis_kelamin', 'nama_jabatan', 'hadir', 'sakit', 'alpha']
        });
        res.json(dataKehadiran)
    } catch (error) {
        console.log(error);
    }
}

// method to add attendance data
export const createDataKehadiran = async (req, res) => {
    const { bulan, nik, nama_pegawai, jenis_kelamin, nama_jabatan, hadir, sakit, alpha } = req.body;

    try {
        const data_nama_pegawai = await DataPegawai.findOne({
            where: {
                nama_pegawai: nama_pegawai
            }
        });

        const data_nama_jabatan = await DataJabatan.findOne({
            where: {
                nama_jabatan: nama_jabatan
            }
        });

        const data_nik_pegawai = await DataPegawai.findOne({
            where: {
                nik: nik
            }
        });

        const nama_sudah_ada = await DataKehadiran.findOne({
            where: {
                nama_pegawai: nama_pegawai
            }
        });

    if (!data_nama_pegawai) {
        return res.status(404).json({ msg: "Employee name not found" });
    }

    if (!data_nama_jabatan){
        return res.status(404).json({msg: "Job title not found"});
    }

    if (!data_nik_pegawai){
        return res.status(404).json({msg: "Employee NIK not found"});
    }

    if (!nama_sudah_ada){
        const created = await DataKehadiran.create({
            bulan: bulan,
            nik: nik,
            nama_pegawai: data_nama_pegawai.nama_pegawai,
            jenis_kelamin: jenis_kelamin,
            nama_jabatan: data_nama_jabatan.nama_jabatan,
            hadir: hadir,
            sakit: sakit,
            alpha: alpha
        });
        // Update performance points
        try {
            const pegawai = await DataPegawai.findOne({ where: { nik } });
            if (pegawai) {
                const delta = (parseInt(hadir) || 0) * 10 - (parseInt(alpha) || 0) * 5;
                await pegawai.update({ performance_points: (pegawai.performance_points || 0) + delta });
            }
        } catch (e) { console.log('Perf points update failed:', e.message); }
        res.json({ msg: "Attendance record added successfully" });

    } else {
        res.status(400).json({msg: "Employee name already exists"});
    }
    } catch (error) {
        console.log(error);
    }
}

// method to update attendance data
export const updateDataKehadiran = async (req, res) => {
    try {
        const existing = await DataKehadiran.findOne({ where: { id: req.params.id } });
        await DataKehadiran.update(req.body,{
            where: {
                id: req.params.id
            }
        });
        // Adjust performance points based on delta
        try {
            if (existing) {
                const newHadir = req.body.hadir !== undefined ? parseInt(req.body.hadir) : existing.hadir;
                const newAlpha = req.body.alpha !== undefined ? parseInt(req.body.alpha) : existing.alpha;
                const oldScore = (existing.hadir || 0) * 10 - (existing.alpha || 0) * 5;
                const newScore = (newHadir || 0) * 10 - (newAlpha || 0) * 5;
                const delta = (newScore - oldScore);
                const pegawai = await DataPegawai.findOne({ where: { nik: existing.nik } });
                if (pegawai && delta) {
                    await pegawai.update({ performance_points: (pegawai.performance_points || 0) + delta });
                }
            }
        } catch (e) { console.log('Perf points delta update failed:', e.message); }
    res.status(200).json({message: "Attendance data updated successfully"});
    } catch (error) {
        console.log(error.message);
    }
}

// method to delete attendance data
export const deleteDataKehadiran = async (req, res) => {
    try {
        await DataKehadiran.destroy({
            where: {
                id: req.params.id
            }
        });
        res.status(200).json({message: "Record deleted successfully"});
    } catch (error) {
        console.log(error.message);
    }
}

// method untuk create data potongan gaji

export const viewPotonganGaji = async (req, res) => {
    try {
        const potongan = await PotonganGaji.findAll({ attributes: ['id', 'potongan', 'jml_potongan'] });
        res.json(potongan);
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Server error' });
    }
}

export const createPotonganGaji = async (req, res) => {
    try {
        const { potongan, jml_potongan } = req.body;
        if (!potongan || !jml_potongan) return res.status(400).json({ msg: 'Missing fields' });
        await PotonganGaji.create({ potongan, jml_potongan });
        res.status(201).json({ msg: 'Deduction added successfully' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Server error' });
    }
}

export const updatePotonganGaji = async (req, res) => {
    try {
        const id = req.params.id;
        await PotonganGaji.update(req.body, { where: { id } });
        res.json({ msg: 'Deduction updated' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Server error' });
    }
}

export const deletePotonganGaji = async (req, res) => {
    try {
        const id = req.params.id;
        await PotonganGaji.destroy({ where: { id } });
        res.json({ msg: 'Deduction deleted' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Server error' });
    }
}

// method to get salary data (combines employee, position, attendance, and deductions)
export const viewDataGaji = async (req, res) => {
    try {
        // Get all employees
        const employees = await DataPegawai.findAll({
            attributes: ['id', 'nik', 'nama_pegawai', 'jenis_kelamin', 'jabatan']
        });

        // Get all positions
        const positions = await DataJabatan.findAll({
            attributes: ['id', 'nama_jabatan', 'gaji_pokok', 'tj_transport', 'uang_makan']
        });

        // Get all deductions
        const deductions = await PotonganGaji.findAll({
            attributes: ['id', 'potongan', 'jml_potongan']
        });

        // Calculate total deductions
        const totalDeductions = deductions.reduce((sum, d) => sum + (parseInt(d.jml_potongan) || 0), 0);

        // Combine data to create salary report
        const salaryData = employees.map(emp => {
            // Find matching position
            const position = positions.find(p => p.nama_jabatan === emp.jabatan);
            
            const basicSalary = position?.gaji_pokok || 0;
            const transport = position?.tj_transport || 0;
            const meal = position?.uang_makan || 0;
            const totalSalary = basicSalary + transport + meal - totalDeductions;

            return {
                id: emp.id,
                nik: emp.nik,
                nama_pegawai: emp.nama_pegawai,
                jenis_kelamin: emp.jenis_kelamin,
                jabatan: emp.jabatan,
                nama_jabatan: emp.jabatan,
                gaji_pokok: basicSalary,
                tj_transport: transport,
                uang_makan: meal,
                jumlah_potongan: totalDeductions,
                total_gaji: totalSalary
            };
        });

        res.json(salaryData);
    } catch (error) {
        console.error('Error fetching salary data:', error);
        res.status(500).json({ msg: 'Server error' });
    }
}