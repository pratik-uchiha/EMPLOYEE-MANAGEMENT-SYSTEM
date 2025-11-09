import { Sequelize } from 'sequelize';
import db from '../config/Database.js';

const { DataTypes } = Sequelize;

const Leave = db.define('leave_applications', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  nama_pegawai: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  jenis_cuti: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  end_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  reason: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING(20), // pending, approved, rejected
    allowNull: false,
    defaultValue: 'pending',
  }
}, {
  freezeTableName: true,
  timestamps: false,
});

export default Leave;
