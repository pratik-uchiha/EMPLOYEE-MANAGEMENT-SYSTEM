import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const RequireAdmin = ({ children }) => {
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
        if (mounted) setStatus({ loading: false, ok: data.hak_akses === 'admin' });
      } catch {
        if (mounted) setStatus({ loading: false, ok: false });
      }
    })();
    return () => { mounted = false };
  }, []);

  if (status.loading) return null;
  if (!status.ok) return <Navigate to="/admin/login" replace />;
  return children;
};

export default RequireAdmin;
