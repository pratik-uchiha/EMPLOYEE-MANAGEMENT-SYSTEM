import React, { useEffect, useState } from 'react';

const NewsRecognition = () => {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setError('');
      try {
        const res = await fetch('http://localhost:5000/api/announcements?limit=3', { credentials: 'include' });
        if (!res.ok) throw new Error('Failed to load announcements');
        setItems(await res.json());
      } catch (e) { setError(e.message); }
    };
    load();
  }, []);

  return (
    <div className='rounded-xl border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark'>
      <h3 className='text-lg font-semibold text-black dark:text-white'>News & Recognition</h3>
      {error && <div className='mt-3 rounded bg-red-50 p-3 text-red-600 dark:bg-red-900/20 dark:text-red-400'>{error}</div>}
      <ul className='mt-3 space-y-3'>
        {items.map((it) => (
          <li key={it.id} className='border-b border-stroke pb-2 last:border-none dark:border-strokedark'>
            <div className='text-sm font-medium text-black dark:text-white'>{it.title}</div>
            <div className='text-xs text-gray-600 dark:text-gray-400'>{it.message}</div>
            <div className='text-[10px] text-gray-400 mt-1'>{new Date(it.createdAt).toLocaleString()}</div>
          </li>
        ))}
        {items.length === 0 && !error && (
          <li className='text-sm text-gray-500 dark:text-gray-400'>No announcements</li>
        )}
      </ul>
    </div>
  );
};

export default NewsRecognition;
