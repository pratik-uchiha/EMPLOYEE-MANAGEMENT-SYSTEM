import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const RequirePegawai = ({ children }) => {
  const [status, setStatus] = useState({ loading: true, ok: false });

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetch('http://localhost:5000/me', { credentials: 'include' });
        if (!res.ok) {
          if (mounted) setStatus({ loading: false, ok: false });
          return;
        }
        const data = await res.json();
        if (mounted) setStatus({ loading: false, ok: data.hak_akses === 'pegawai' });
      } catch {
        if (mounted) setStatus({ loading: false, ok: false });
      }
    })();
    return () => { mounted = false };
  }, []);

  if (status.loading) return null;
  if (!status.ok) return <Navigate to="/pegawai/login" replace />;
  return children;
};

export default RequirePegawai;
