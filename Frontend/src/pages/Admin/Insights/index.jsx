import React, { useEffect, useState } from 'react';
import DefaultLayoutAdmin from '../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin } from '../../../components';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#06b6d4', '#8b5cf6'];

const Insights = () => {
  const [salaryDist, setSalaryDist] = useState([]);
  const [attendanceTrend, setAttendanceTrend] = useState([]);
  const [workHours, setWorkHours] = useState({ byDept: [], topEmployees: [] });
  const [leavesByDept, setLeavesByDept] = useState({ departments: [] });
  const [pendingLeaves, setPendingLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const month = new Date().getMonth() + 1; // 1..12

  useEffect(() => {
    const load = async () => {
      setError('');
      setLoading(true);
      try {
        const [salRes, attRes, whRes, lRes, allLeavesRes] = await Promise.all([
          fetch('http://localhost:5000/api/insights/salary-distribution', { credentials: 'include' }),
          fetch('http://localhost:5000/api/insights/attendance-trend', { credentials: 'include' }),
          fetch(`http://localhost:5000/api/performance/work-hours/summary?month=${month}`, { credentials: 'include' }),
          fetch(`http://localhost:5000/api/performance/leaves-by-department?month=${month}`, { credentials: 'include' }),
          fetch('http://localhost:5000/leave', { credentials: 'include' }), // admin-only
        ]);
        if (!salRes.ok) throw new Error('Failed to load salary distribution');
        if (!attRes.ok) throw new Error('Failed to load attendance trend');
        if (!whRes.ok) throw new Error('Failed to load work-hours summary');
        if (!lRes.ok) throw new Error('Failed to load leaves by department');
        const salary = await salRes.json();
        const att = await attRes.json();
        const wh = await whRes.json();
        const lbd = await lRes.json();
        const allLeaves = allLeavesRes.ok ? await allLeavesRes.json() : [];
        setSalaryDist(salary);
        setAttendanceTrend(att);
        setWorkHours(wh);
        setLeavesByDept(lbd);
        setPendingLeaves(Array.isArray(allLeaves) ? allLeaves.filter(x => String(x.status).toLowerCase() === 'pending') : []);
      } catch (e) { setError(e.message); }
      finally { setLoading(false); }
    };
    load();
  }, [month]);

  const act = async (id, action) => {
    try {
      const res = await fetch(`http://localhost:5000/leave/${id}/${action}`, { method: 'PATCH', credentials: 'include' });
      if (!res.ok) throw new Error('Action failed');
      // refresh pending list
      const allLeavesRes = await fetch('http://localhost:5000/leave', { credentials: 'include' });
      const allLeaves = allLeavesRes.ok ? await allLeavesRes.json() : [];
      setPendingLeaves(Array.isArray(allLeaves) ? allLeaves.filter(x => String(x.status).toLowerCase() === 'pending') : []);
    } catch (e) { alert(e.message); }
  };

  return (
    <DefaultLayoutAdmin>
      <BreadcrumbAdmin pageName='Insights' />
      {error && <div className='m-4 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}
      {loading && <div className='m-4 rounded bg-gray-50 p-3 text-gray-600 dark:bg-gray-900/20 dark:text-gray-300'>Loading...</div>}

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Average Salary per Role</h3>
          <ResponsiveContainer width='100%' height={280}>
            <BarChart data={salaryDist} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='nama_jabatan' tick={{ fontSize: 12 }} angle={-10} textAnchor='end' height={50} />
              <YAxis />
              <Tooltip />
              <Bar dataKey='avg_salary' fill='#3b82f6' />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Attendance Trend</h3>
          <ResponsiveContainer width='100%' height={280}>
            <LineChart data={attendanceTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='bulan' />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type='monotone' dataKey='hadir' stroke='#10b981' strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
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

        <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Most Leaves by Department</h3>
          <ResponsiveContainer width='100%' height={280}>
            <BarChart data={leavesByDept.departments} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray='3 3' stroke='#eee' />
              <XAxis dataKey='jabatan' tick={{ fontSize: 12 }} angle={-10} textAnchor='end' height={50} />
              <YAxis />
              <Tooltip />
              <Bar dataKey='leave_count' fill='#ef4444' />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className='mt-6 rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
        <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Pending Leave Requests</h3>
        <div className='overflow-x-auto'>
          <table className='min-w-full text-sm'>
            <thead className='bg-gray-100 dark:bg-meta-4'>
              <tr>
                <th className='px-3 py-2 text-left'>Employee</th>
                <th className='px-3 py-2 text-left'>Type</th>
                <th className='px-3 py-2 text-left'>From</th>
                <th className='px-3 py-2 text-left'>To</th>
                <th className='px-3 py-2 text-left'>Reason</th>
                <th className='px-3 py-2 text-left'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingLeaves.length === 0 ? (
                <tr><td colSpan='6' className='px-3 py-4 text-center text-gray-500 dark:text-gray-400'>No pending leave requests</td></tr>
              ) : pendingLeaves.map(it => (
                <tr key={it.id} className='border-t border-stroke dark:border-strokedark'>
                  <td className='px-3 py-2'>{it.nama_pegawai}</td>
                  <td className='px-3 py-2'>{it.jenis_cuti}</td>
                  <td className='px-3 py-2'>{it.start_date}</td>
                  <td className='px-3 py-2'>{it.end_date}</td>
                  <td className='px-3 py-2'>{it.reason}</td>
                  <td className='px-3 py-2 space-x-2'>
                    <button onClick={() => act(it.id, 'approve')} className='px-3 py-1 rounded bg-green-600 text-white'>Approve</button>
                    <button onClick={() => act(it.id, 'reject')} className='px-3 py-1 rounded bg-red-600 text-white'>Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DefaultLayoutAdmin>
  );
};

export default Insights;
