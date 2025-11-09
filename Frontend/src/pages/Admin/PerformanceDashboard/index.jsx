import React, { useEffect, useState } from 'react';
import DefaultLayoutAdmin from '../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin } from '../../../components';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const PerformanceDashboard = () => {
  const [summary, setSummary] = useState({ avgAttendanceRate: 0, deptPerf: [], top: [] });
  const [workHours, setWorkHours] = useState({ byDept: [], topEmployees: [] });
  const [error, setError] = useState('');

  const month = new Date().getMonth() + 1; // 1..12

  useEffect(() => {
    const load = async () => {
      setError('');
      try {
        const [sumRes, whRes] = await Promise.all([
          fetch('http://localhost:5000/api/performance/summary', { credentials: 'include' }),
          fetch(`http://localhost:5000/api/performance/work-hours/summary?month=${month}`, { credentials: 'include' }),
        ]);
        if (!sumRes.ok) throw new Error('Failed to load performance summary');
        if (!whRes.ok) throw new Error('Failed to load work-hours summary');
        setSummary(await sumRes.json());
        setWorkHours(await whRes.json());
      } catch (e) { setError(e.message); }
    };
    load();
  }, [month]);

  return (
    <DefaultLayoutAdmin>
      <BreadcrumbAdmin pageName='Performance Dashboard' />
      {error && <div className='m-4 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Average Attendance Rate</h3>
          <div className='text-2xl font-bold text-primary'>{summary.avgAttendanceRate?.toFixed(1)}%</div>
        </div>

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Top 5 Punctual Employees (by hadir)</h3>
          <ResponsiveContainer width='100%' height={260}>
            <BarChart data={summary.top} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='nama_pegawai' tick={{ fontSize: 12 }} angle={-15} textAnchor='end' height={50} />
              <YAxis />
              <Tooltip />
              <Bar dataKey='hadir' fill='#3b82f6' />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark md:col-span-2'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Department Performance (Avg Attendance %)</h3>
          <ResponsiveContainer width='100%' height={280}>
            <BarChart data={summary.deptPerf} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='jabatan' tick={{ fontSize: 12 }} angle={-10} textAnchor='end' height={50} />
              <YAxis />
              <Tooltip />
              <Bar dataKey='rate' fill='#10b981' />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark md:col-span-2'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Most Worked Departments (Total Hours)</h3>
          <ResponsiveContainer width='100%' height={280}>
            <BarChart data={workHours.byDept} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='jabatan' tick={{ fontSize: 12 }} angle={-10} textAnchor='end' height={50} />
              <YAxis />
              <Tooltip />
              <Bar dataKey='total_hours' fill='#6366f1' />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DefaultLayoutAdmin>
  );
};

export default PerformanceDashboard;
