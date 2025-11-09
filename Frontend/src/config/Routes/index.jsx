import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import NotFound from '../../components/molecules/NotFound'
import FormDataPegawai from '../../components/molecules/Form/FormDataPegawai'
import FormDataJabatan from '../../components/molecules/Form/FormDataJabatan'
import FormDataKehadiran from '../../components/molecules/Form/FormDataKehadiran'
import FormSettingPotonganGaji from '../../components/molecules/Form/FormSettingPotonganGaji'
import RequireAdmin from '../../components/auth/RequireAdmin'
import RequirePegawai from '../../components/auth/RequirePegawai'
import {
  LoginAdmin, DashboardAdmin, DataPegawai, DataJabatan, DataAbsensi, SettingPotonganGaji, DataGaji, LaporanGaji,
  LaporanAbsensi, SlipGaji, UbahPasswordAdmin, LoginPegawai, DashboardPegawai, DataGajiPegawai, UbahPasswordPegawai
} from '../../pages'
import LeaveAdmin from '../../pages/Admin/LeaveAdmin'
import LeavePegawai from '../../pages/Pegawai/Leave'

const PerformancePage = lazy(() => import('../../pages/Admin/PerformanceDashboard'));
const InsightsPage = lazy(() => import('../../pages/Admin/Insights'));

const AppRoutes = () => {

  return (
    <Routes>
      {/* Route Admin */}
      {/* Login Admin */}
      <Route exact path='/admin/login' element={<LoginAdmin />} />
      <Route exact path='/' element={<LoginAdmin />} />
      {/* Dashboard Admin */}
      <Route exact path='/admin/dashboard' element={<RequireAdmin><DashboardAdmin /></RequireAdmin>} />
      <Route exact path='/admin/leave' element={<RequireAdmin><LeaveAdmin /></RequireAdmin>} />
      {/* Master Data Admin */}
      <Route path='/admin/master-data/data-pegawai' element={<RequireAdmin><DataPegawai /></RequireAdmin>} />
      <Route path='/admin/master-data/data-pegawai/form-data-pegawai' element={<RequireAdmin><FormDataPegawai /></RequireAdmin>} />
      <Route path='/admin/master-data/data-pegawai/edit/:id' element={<RequireAdmin><FormDataPegawai /></RequireAdmin>} />
      <Route path='/admin/master-data/data-jabatan' element={<RequireAdmin><DataJabatan /></RequireAdmin>} />
      <Route path='/admin/master-data/data-jabatan/form-data-jabatan' element={<RequireAdmin><FormDataJabatan /></RequireAdmin>} />
      <Route path='/admin/master-data/data-jabatan/edit/:id' element={<RequireAdmin><FormDataJabatan /></RequireAdmin>} />
      {/* Transaksi Admin */}
      <Route path='/admin/transaksi/data-absensi' element={<RequireAdmin><DataAbsensi /></RequireAdmin>} />
      <Route path='/admin/transaksi/data-absensi/form-data-kehadiran' element={<RequireAdmin><FormDataKehadiran /></RequireAdmin>} />
      <Route path='/admin/transaksi/data-absensi/edit/:id' element={<RequireAdmin><FormDataKehadiran /></RequireAdmin>} />
      <Route path='/admin/transaksi/setting-potongan-gaji' element={<RequireAdmin><SettingPotonganGaji /></RequireAdmin>} />
      <Route path='/admin/transaksi/setting-potongan-gaji/form-setting-potongan-gaji' element={<RequireAdmin><FormSettingPotonganGaji /></RequireAdmin>} />
      <Route path='/admin/transaksi/setting-potongan-gaji/edit/:id' element={<RequireAdmin><FormSettingPotonganGaji /></RequireAdmin>} />
      <Route path='/admin/transaksi/data-gaji' element={<RequireAdmin><DataGaji /></RequireAdmin>} />
      {/* Laporan Admin */}
      <Route path='/admin/laporan/laporan-gaji' element={<RequireAdmin><LaporanGaji /></RequireAdmin>} />
      <Route path='/admin/laporan/laporan-absensi' element={<RequireAdmin><LaporanAbsensi /></RequireAdmin>} />
      <Route path='/admin/laporan/slip-gaji' element={<RequireAdmin><SlipGaji /></RequireAdmin>} />
      {/* Performance & Insights */}
      <Route path='/admin/performance' element={<RequireAdmin><Suspense fallback={<div className='p-4'>Loading...</div>}><PerformancePage /></Suspense></RequireAdmin>} />
      <Route path='/admin/insights' element={<RequireAdmin><Suspense fallback={<div className='p-4'>Loading...</div>}><InsightsPage /></Suspense></RequireAdmin>} />
      {/* Pengaturan Admin */}
      <Route path='/admin/pengaturan/ubah-password' element={<RequireAdmin><UbahPasswordAdmin /></RequireAdmin>} />

      {/* Route Pegawai */}
      {/* Login Pegawai */}
      <Route exact path='/pegawai/login' element={<LoginPegawai />} />
      {/* Dashboard Pegawai */}
      <Route exact path='/pegawai/dashboard' element={<RequirePegawai><DashboardPegawai /></RequirePegawai>} />
      <Route exact path='/pegawai/leave' element={<RequirePegawai><LeavePegawai /></RequirePegawai>} />
      {/* Dashboard Data Gaji Pegawai */}
      <Route exact path='/pegawai/data-gaji' element={<RequirePegawai><DataGajiPegawai /></RequirePegawai>} />
      <Route exact path='/pegawai/pengaturan/ubah-password' element={<RequirePegawai><UbahPasswordPegawai /></RequirePegawai>} />
      {/* Route Not Found/404 */}
      <Route exact path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes;
