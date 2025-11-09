import React, { useState, useRef } from 'react';
import { useNavigate, Link } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne, ButtonTwo, ButtonThree } from '../../..';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'

const FormDataPegawai = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nik: '',
    nama_pegawai: '',
    username: '',
    password: '',
    jenis_kelamin: '',
    jabatan: '',
    tanggal_masuk: '',
    status: '',
    hak_akses: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate required fields
      if (!form.nik || !form.nama_pegawai || !form.username || !form.password || 
          !form.jenis_kelamin || !form.jabatan || !form.tanggal_masuk || 
          !form.status || !form.hak_akses) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Check if photo is uploaded
      if (!fileRef.current || !fileRef.current.files || !fileRef.current.files[0]) {
        setError('Please upload a photo');
        setLoading(false);
        return;
      }

      const fd = new FormData();
      fd.append('nik', form.nik);
      fd.append('nama_pegawai', form.nama_pegawai);
      fd.append('username', form.username);
      fd.append('password', form.password);
      fd.append('confPassword', form.password);
      fd.append('jenis_kelamin', form.jenis_kelamin);
      fd.append('jabatan', form.jabatan);
      fd.append('tanggal_masuk', form.tanggal_masuk);
      fd.append('status', form.status);
      fd.append('hak_akses', form.hak_akses);
      fd.append('photo', fileRef.current.files[0]);

      const res = await fetch('http://localhost:5000/data_pegawai', {
        method: 'POST',
        body: fd,
        credentials: 'include'
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        if (res.status === 401) {
          navigate('/admin/login');
          return;
        }
        throw new Error(data.msg || data.message || 'Failed to create employee');
      }
      
      // Navigate back to the list on success
      navigate('/admin/master-data/data-pegawai');
    } catch (err) {
      setError(err.message || 'Failed to create employee. Please try again.');
      console.error('Error creating employee:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DefaultLayoutAdmin>
      <BreadcrumbAdmin pageName='Employee Form' />

      <div className='sm:grid-cols-2'>
        <div className='flex flex-col gap-9'>
          {/* <!-- Form Data Pegawai --> */}
          <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
              <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
              <h3 className='font-medium text-black dark:text-white'>
                Employee Form
              </h3>
            </div>
            <form onSubmit={handleSubmit}>
              <div className='p-6.5'>
                {error && (
                  <div className='mb-4 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400'>
                    {error}
                  </div>
                )}
                <div className='mb-4.5 flex flex-col gap-6 xl:flex-row'>
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      NIK <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='nik'
                      value={form.nik}
                      onChange={handleChange}
                      type='text'
                      placeholder='Enter NIK'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>

                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Full Name <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='nama_pegawai'
                      value={form.nama_pegawai}
                      onChange={handleChange}
                      type='text'
                      placeholder='Enter full name'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Username <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='username'
                      value={form.username}
                      onChange={handleChange}
                      type='text'
                      placeholder='Enter username'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>

                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Password <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='password'
                      value={form.password}
                      onChange={handleChange}
                      type='password'
                      placeholder='Enter password'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Gender <span className='text-meta-1'>*</span>
                    </label>
                    <div className='relative z-20 bg-transparent dark:bg-form-input'>
                      <select name='jenis_kelamin' value={form.jenis_kelamin} onChange={handleChange} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                        <option value=''>Please select</option>
                        <option value='Male'>Male</option>
                        <option value='Female'>Female</option>
                      </select>
                      <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                        <MdOutlineKeyboardArrowDown />
                      </span>
                    </div>
                  </div>
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Position <span className='text-meta-1'>*</span>
                    </label>
                    <div className='relative z-20 bg-transparent dark:bg-form-input'>
                      <select name='jabatan' value={form.jabatan} onChange={handleChange} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                        <option value=''>Please select</option>
                        <option value='HR'>HR</option>
                        <option value='Marketing Staff'>Marketing Staff</option>
                        <option value='Admin'>Admin</option>
                        <option value='Sales'>Sales</option>
                      </select>
                      <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                        <MdOutlineKeyboardArrowDown />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Start Date <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      name='tanggal_masuk'
                      value={form.tanggal_masuk}
                      onChange={handleChange}
                      type='date'
                      className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                    />
                  </div>
                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Status <span className='text-meta-1'>*</span>
                    </label>
                    <div className='relative z-20 bg-transparent dark:bg-form-input'>
                      <select name='status' value={form.status} onChange={handleChange} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                        <option value=''>Please select</option>
                        <option value='Permanent Employee'>Permanent Employee</option>
                        <option value='Temporary Employee'>Temporary Employee</option>
                      </select>
                      <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                        <MdOutlineKeyboardArrowDown />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className='w-full xl:w-1/2'>
                      <label className='mb-2.5 block text-black dark:text-white'>
                      Access Role <span className='text-meta-1'>*</span>
                    </label>
                    <div className='relative z-20 bg-transparent dark:bg-form-input'>
                      <select name='hak_akses' value={form.hak_akses} onChange={handleChange} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                        <option value=''>Please select</option>
                        <option value='admin'>Admin</option>
                        <option value='employee'>Employee</option>
                      </select>
                      <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                        <MdOutlineKeyboardArrowDown />
                      </span>
                    </div>
                  </div>

                  <div className='w-full xl:w-1/2'>
                    <label className='mb-2.5 block text-black dark:text-white'>
                      Photo <span className='text-meta-1'>*</span>
                    </label>
                    <input
                      ref={fileRef}
                      type='file'
                      accept='image/*'
                      className='w-full rounded-md border border-stroke p-3 outline-none transition file:mr-4 file:rounded file:border-[0.5px] file:border-stroke dark:file:border-strokedark file:bg-[#EEEEEE] dark:file:bg-white/30 dark:file:text-white file:py-1 file:px-2.5 file:text-sm file:font-medium focus:border-primary file:focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input'
                    />
                  </div>
                </div>
                {/* <!-- Form Data Pegawai --> */}

                <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                  <ButtonOne type='submit' disabled={loading}>
                    <span>{loading ? 'Saving...' : 'Save'}</span>
                  </ButtonOne>
                  <Link to="/admin/master-data/data-pegawai/form-data-pegawai" >
                    <ButtonTwo>
                      <span>Reset</span>
                    </ButtonTwo>
                  </Link>
                  <Link to="/admin/master-data/data-pegawai" >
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

export default FormDataPegawai;
