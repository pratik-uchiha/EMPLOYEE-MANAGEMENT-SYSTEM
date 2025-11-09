import Leave from '../models/LeaveModel.js';
import DataPegawai from '../models/DataPegawaiModel.js';

// Employee: create leave application
export const createLeave = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ msg: 'Not authenticated' });

    const user = await DataPegawai.findOne({ where: { id_pegawai: userId } });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const { jenis_cuti, start_date, end_date, reason } = req.body;
    if (!jenis_cuti || !start_date || !end_date || !reason) {
      return res.status(400).json({ msg: 'Missing required fields' });
    }

    const leave = await Leave.create({
      userId: user.id,
      nama_pegawai: user.nama_pegawai,
      jenis_cuti,
      start_date,
      end_date,
      reason,
      status: 'pending',
    });

    res.status(201).json(leave);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Employee: list own leaves
export const myLeaves = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) return res.status(401).json({ msg: 'Not authenticated' });
    const user = await DataPegawai.findOne({ where: { id_pegawai: userId } });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const items = await Leave.findAll({
      where: { userId: user.id },
      attributes: ['id','userId','nama_pegawai','jenis_cuti','start_date','end_date','reason','status'],
      order: [['id', 'DESC']]
    });
    res.json(items);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: list all leaves
export const listLeaves = async (req, res) => {
  try {
    const items = await Leave.findAll({
      attributes: ['id','userId','nama_pegawai','jenis_cuti','start_date','end_date','reason','status'],
      order: [['id', 'DESC']]
    });
    res.json(items);
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: approve leave
export const approveLeave = async (req, res) => {
  try {
    const id = req.params.id;
    const leave = await Leave.findByPk(id);
    if (!leave) return res.status(404).json({ msg: 'Leave not found' });
    await leave.update({ status: 'approved' });
    res.json({ msg: 'Leave approved' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};

// Admin: reject leave
export const rejectLeave = async (req, res) => {
  try {
    const id = req.params.id;
    const leave = await Leave.findByPk(id);
    if (!leave) return res.status(404).json({ msg: 'Leave not found' });
    await leave.update({ status: 'rejected' });
    res.json({ msg: 'Leave rejected' });
  } catch (e) {
    console.error(e);
    res.status(500).json({ msg: 'Server error' });
  }
};
