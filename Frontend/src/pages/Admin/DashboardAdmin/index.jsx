import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefaultLayoutAdmin from '../../../layout/DefaultLayoutAdmin';
import { CardOne, CardTwo, CardThree, CardFour, ChartOne, ChartTwo, BreadcrumbAdmin } from '../../../components';
import EmployeeOfMonthCard from '../../../components/cards/EmployeeOfMonthCard';
import NewsRecognition from '../../../components/widgets/NewsRecognition';

const DashboardAdmin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    employeeCount: 0,
    adminCount: 0,
    positionCount: 0,
    attendanceCount: 0,
    statusBreakdown: { permanent: 0, temporary: 0 },
    avgAttendanceRate: 0,
    pendingLeaves: 0,
  });

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('http://localhost:5000/me', {
          credentials: 'include'
        });
        if (!res.ok || res.status === 401) {
          navigate('/admin/login');
          return;
        }
        const data = await res.json();
        if (data.hak_akses !== 'admin') {
          navigate('/admin/login');
          return;
        }
        // After auth, load metrics
        await loadMetrics();
        setLoading(false);
      } catch (err) {
        console.error('Auth check failed:', err);
        navigate('/admin/login');
      }
    };
    checkAuth();
  }, [navigate]);

  const loadMetrics = async () => {
    try {
      const [empRes, posRes, attRes, perfRes, leaveRes] = await Promise.all([
        fetch('http://localhost:5000/data_pegawai', { credentials: 'include' }),
        fetch('http://localhost:5000/data_jabatan', { credentials: 'include' }),
        fetch('http://localhost:5000/data_kehadiran', { credentials: 'include' }),
        fetch('http://localhost:5000/api/performance/summary', { credentials: 'include' }),
        fetch('http://localhost:5000/leave', { credentials: 'include' }),
      ]);

      const employees = empRes.ok ? await empRes.json() : [];
      const positions = posRes.ok ? await posRes.json() : [];
      const attendances = attRes.ok ? await attRes.json() : [];
      const perfSummary = perfRes.ok ? await perfRes.json() : { avgAttendanceRate: 0 };
      const leaveItems = leaveRes.ok ? await leaveRes.json() : [];

      const employeeCount = Array.isArray(employees) ? employees.length : 0;
      const positionCount = Array.isArray(positions) ? positions.length : 0;
      const attendanceCount = Array.isArray(attendances) ? attendances.length : 0;

      // Count admins by hak_akses === 'admin'
      const adminCount = Array.isArray(employees)
        ? employees.filter((e) => String(e.hak_akses).toLowerCase() === 'admin').length
        : 0;

      // Status breakdown: Permanent vs Temporary
      const statusBreakdown = Array.isArray(employees)
        ? employees.reduce(
            (acc, e) => {
              const s = String(e.status || '').toLowerCase();
              if (s.includes('tetap') || s.includes('permanent')) acc.permanent += 1;
              else acc.temporary += 1;
              return acc;
            },
            { permanent: 0, temporary: 0 }
          )
        : { permanent: 0, temporary: 0 };

      const pendingLeaves = Array.isArray(leaveItems) ? leaveItems.filter(l => String(l.status).toLowerCase() === 'pending').length : 0;
      const avgAttendanceRate = Number(perfSummary.avgAttendanceRate || 0);

      setMetrics({ employeeCount, adminCount, positionCount, attendanceCount, statusBreakdown, avgAttendanceRate, pendingLeaves });
    } catch (e) {
      console.error('Failed to load metrics', e);
    }
  };

  if (loading) {
    return (
      <DefaultLayoutAdmin>
        <div className="flex items-center justify-center h-screen">
          <p className="text-black dark:text-white">Loading...</p>
        </div>
      </DefaultLayoutAdmin>
    );
  }

  return (
    <DefaultLayoutAdmin>
      <BreadcrumbAdmin pageName='Dashboard' />
      <div className='grid grid-cols-1 gap-6 md:grid-cols-3 mb-6'>
        <div className='md:col-span-2'>
          <EmployeeOfMonthCard />
        </div>
        <NewsRecognition />
      </div>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-4 2xl:gap-7.5'>
        <CardOne value={metrics.employeeCount} label='Employees' />
        <CardTwo value={metrics.adminCount} label='Admins' />
        <CardThree value={metrics.positionCount} label='Positions' />
        <CardFour value={metrics.attendanceCount} label='Attendance Records' />
      </div>

      <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-6'>
        <div className='rounded-lg border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <div className='text-sm text-gray-600 dark:text-gray-400'>Average Attendance Rate</div>
          <div className='mt-1 text-2xl font-bold text-primary'>{metrics.avgAttendanceRate.toFixed(1)}%</div>
        </div>
        <div className='rounded-lg border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <div className='text-sm text-gray-600 dark:text-gray-400'>Pending Leave Requests</div>
          <div className='mt-1 text-2xl font-bold text-primary'>{metrics.pendingLeaves}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-12 gap-6 md:mt-6 md:gap-6 2xl:mt-7.5 2xl:gap-7.5">
        <div className="col-span-12 sm:col-span-7">
          <ChartOne />
        </div>
        <div className="col-span-12 sm:col-span-5">
          <ChartTwo
            series={[metrics.statusBreakdown.permanent, metrics.statusBreakdown.temporary]}
            labels={["Permanent Employee", "Temporary Employee"]}
          />
        </div>
      </div>


    </DefaultLayoutAdmin>
  )
}

export default DashboardAdmin;
