import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne, ButtonTwo, ButtonThree } from '../../..';

const FormSettingPotonganGaji = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({ potongan: '', jml_potongan: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/potongan_gaji', { credentials: 'include' });
        if (!res.ok) {
          if (res.status === 401) return navigate('/admin/login');
          throw new Error('Failed to load deduction');
        }
        const rows = await res.json();
        const row = rows.find((r) => String(r.id) === String(id));
        if (!row) throw new Error('Deduction not found');
        setForm({ potongan: row.potongan || '', jml_potongan: row.jml_potongan || '' });
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try{
      const url = id ? `http://localhost:5000/potongan_gaji/${id}` : 'http://localhost:5000/potongan_gaji';
      const method = id ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ potongan: form.potongan, jml_potongan: form.jml_potongan })
      });
      const data = await res.json();
      if(!res.ok) throw new Error(data.msg || data.message || 'Failed to save deduction');
      navigate('/admin/transaksi/setting-potongan-gaji');
    }catch(err){
      setError(err.message);
    }
    finally { setLoading(false); }
  }

  return (
    <DefaultLayoutAdmin>
  <BreadcrumbAdmin pageName='Salary Deduction Form' />

      <div className='sm:grid-cols-2'>
        <div className='flex flex-col gap-9'>
          {/* <!-- Form Setting Potongan Gaji --> */}
          <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
              <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
              <h3 className='font-medium text-black dark:text-white'>
                Salary Deduction Form
              </h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className='p-6.5'>
                {error && (
                  <div className='mb-4 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400'>
                    {error}
                  </div>
                )}
                <div className='mb-4.5 '>
                  <div className='w-full mb-4'>
                      <label className='mb-4 block text-black dark:text-white'>
                      Deduction <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='potongan'
                      value={form.potongan}
                      onChange={handleChange}
                      type='text'
                      placeholder='Enter deduction name'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>

                  <div className='w-full mb-4'>
                    <label className='mb-4 block text-black dark:text-white'>
                      Amount <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='jml_potongan'
                      value={form.jml_potongan}
                      onChange={handleChange}
                      type='number'
                      placeholder='Enter amount'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>
                </div>
                {/* <!-- Form SettingPotongan Gaji --> */}

                <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                    <ButtonOne type='submit' disabled={loading}>
                      <span>{loading ? 'Saving...' : 'Save'}</span>
                    </ButtonOne>
                  <Link to="/admin/transaksi/setting-potongan-gaji/form-setting-potongan-gaji" >
                    <ButtonTwo>
                      <span>Reset</span>
                    </ButtonTwo>
                  </Link>
                  <Link to="/admin/transaksi/setting-potongan-gaji" >
                    <ButtonThree  >
                      <span>Back</span>
                    </ButtonThree>
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DefaultLayoutAdmin>
  )
}

export default FormSettingPotonganGaji;
