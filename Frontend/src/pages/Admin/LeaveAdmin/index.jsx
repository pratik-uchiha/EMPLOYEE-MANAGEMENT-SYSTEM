import React, { useEffect, useState } from 'react';

const LeaveAdmin = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:5000/leave', { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to load leave requests');
      setItems(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const act = async (id, action) => {
    try {
      const res = await fetch(`http://localhost:5000/leave/${id}/${action}`, {
        method: 'PATCH',
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Action failed');
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <div className='p-4'>Loading...</div>;

  return (
    <div className='p-4'>
      <h2 className='text-xl font-semibold text-black dark:text-white mb-4'>Leave Applications</h2>
      {error && <div className='mb-3 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}
      <div className='overflow-x-auto rounded border border-stroke dark:border-strokedark'>
        <table className='min-w-full text-sm'>
          <thead className='bg-gray-100 dark:bg-meta-4'>
            <tr>
              <th className='px-3 py-2 text-left'>Employee</th>
              <th className='px-3 py-2 text-left'>Type</th>
              <th className='px-3 py-2 text-left'>From</th>
              <th className='px-3 py-2 text-left'>To</th>
              <th className='px-3 py-2 text-left'>Reason</th>
              <th className='px-3 py-2 text-left'>Status</th>
              <th className='px-3 py-2 text-left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className='border-t border-stroke dark:border-strokedark'>
                <td className='px-3 py-2'>{it.nama_pegawai}</td>
                <td className='px-3 py-2'>{it.jenis_cuti}</td>
                <td className='px-3 py-2'>{it.start_date}</td>
                <td className='px-3 py-2'>{it.end_date}</td>
                <td className='px-3 py-2'>{it.reason}</td>
                <td className='px-3 py-2 capitalize'>{it.status}</td>
                <td className='px-3 py-2 space-x-2'>
                  <button onClick={() => act(it.id, 'approve')} className='px-3 py-1 rounded bg-green-600 text-white disabled:opacity-50' disabled={it.status !== 'pending'}>Approve</button>
                  <button onClick={() => act(it.id, 'reject')} className='px-3 py-1 rounded bg-red-600 text-white disabled:opacity-50' disabled={it.status !== 'pending'}>Reject</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveAdmin;
