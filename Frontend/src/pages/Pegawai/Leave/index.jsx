import React, { useEffect, useState } from 'react';
import DefaultLayoutPegawai from '../../../layout/DefaultLayoutPegawai';
import { BreadcrumbPegawai } from '../../../components';

const LeavePegawai = () => {
  const [form, setForm] = useState({ jenis_cuti: 'Sick', start_date: '', end_date: '', reason: '' });
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const load = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:5000/leave/mine', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to load your leave requests');
      setItems(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch('http://localhost:5000/leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.msg || 'Failed to submit leave');
      }
      setForm({ jenis_cuti: 'Sick', start_date: '', end_date: '', reason: '' });
      setSuccess('Leave request submitted');
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <DefaultLayoutPegawai>
      <BreadcrumbPegawai pageName='Leave' />
      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-4'>
        <div className='rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>Apply for Leave</h3>
          {error && <div className='mb-3 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}
          {success && <div className='mb-3 rounded bg-green-50 p-3 text-green-700 dark:bg-green-900/20 dark:text-green-400'>{success}</div>}
          <form onSubmit={submit} className='space-y-3'>
            <div>
              <label className='block text-sm mb-1'>Type</label>
              <select value={form.jenis_cuti} onChange={(e) => setForm({ ...form, jenis_cuti: e.target.value })} className='w-full rounded border border-stroke p-2 dark:border-strokedark'>
                <option value='Sick'>Sick</option>
                <option value='Annual'>Annual</option>
                <option value='Casual'>Casual</option>
              </select>
            </div>
            <div>
              <label className='block text-sm mb-1'>Start Date</label>
              <input type='date' value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} className='w-full rounded border border-stroke p-2 dark:border-strokedark' required />
            </div>
            <div>
              <label className='block text-sm mb-1'>End Date</label>
              <input type='date' value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className='w-full rounded border border-stroke p-2 dark:border-strokedark' required />
            </div>
            <div>
              <label className='block text-sm mb-1'>Reason</label>
              <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className='w-full rounded border border-stroke p-2 dark:border-strokedark' required />
            </div>
            <button type='submit' className='px-4 py-2 rounded bg-primary text-white'>Submit</button>
          </form>
        </div>

        <div className='rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
          <h3 className='text-lg font-semibold text-black dark:text-white mb-3'>My Leave Requests</h3>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className='overflow-x-auto'>
              <table className='min-w-full text-sm'>
                <thead className='bg-gray-100 dark:bg-meta-4'>
                  <tr>
                    <th className='px-3 py-2 text-left'>Type</th>
                    <th className='px-3 py-2 text-left'>From</th>
                    <th className='px-3 py-2 text-left'>To</th>
                    <th className='px-3 py-2 text-left'>Reason</th>
                    <th className='px-3 py-2 text-left'>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.id} className='border-t border-stroke dark:border-strokedark'>
                      <td className='px-3 py-2'>{it.jenis_cuti}</td>
                      <td className='px-3 py-2'>{it.start_date}</td>
                      <td className='px-3 py-2'>{it.end_date}</td>
                      <td className='px-3 py-2'>{it.reason}</td>
                      <td className='px-3 py-2 capitalize'>{it.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DefaultLayoutPegawai>
  );
};

export default LeavePegawai;
