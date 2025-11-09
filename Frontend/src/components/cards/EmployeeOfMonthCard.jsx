import React, { useEffect, useState } from 'react';

const EmployeeOfMonthCard = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setError('');
      try {
        const res = await fetch('http://localhost:5000/api/employee-of-month', { credentials: 'include' });
        if (!res.ok) throw new Error('Failed to load Employee of the Month');
        setData(await res.json());
      } catch (e) { setError(e.message); }
    };
    load();
  }, []);

  return (
    <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
      <div className='flex items-center gap-3'>
        <span className='text-2xl'>🥇</span>
        <h3 className='text-lg font-semibold text-black dark:text-white'>Employee of the Month</h3>
      </div>
      {error && <div className='mt-3 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}
      {!data ? (
        <div className='mt-4 text-sm text-gray-500 dark:text-gray-400'>Loading...</div>
      ) : (
        <div className='mt-4 flex items-center gap-4'>
          <img
            src={data.photoUrl || '/ChatGPT Image Nov 9, 2025, 11_19_51 PM.png'}
            alt={data.nama_pegawai || 'EOM'}
            className='h-16 w-16 rounded-full object-cover'
          />
          <div>
            <div className='text-base font-semibold text-black dark:text-white'>{data.nama_pegawai || 'TBD'}</div>
            <div className='text-sm text-gray-600 dark:text-gray-400'>{data.jabatan || '-'}</div>
            <div className='mt-1 text-xs text-gray-500 dark:text-gray-400'>Month: {data.bulan || '-'}</div>
            <div className='mt-1 text-xs font-medium text-primary'>Score: {data.score ?? 0}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeOfMonthCard;
