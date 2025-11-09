import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne, ButtonTwo, ButtonThree } from '../../..';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'

const FormDataKehadiran = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        bulan: '',
        nik: '',
        nama_pegawai: '',
        jenis_kelamin: '',
        nama_jabatan: '',
        hadir: '',
        sakit: '',
        alpha: ''
    });
    const [employees, setEmployees] = useState([]);
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [loadingData, setLoadingData] = useState(true);

    // Fetch employees and positions
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoadingData(true);
                const [empRes, posRes] = await Promise.all([
                    fetch('http://localhost:5000/data_pegawai', { credentials: 'include' }),
                    fetch('http://localhost:5000/data_jabatan', { credentials: 'include' })
                ]);

                if (!empRes.ok || !posRes.ok) {
                    if (empRes.status === 401 || posRes.status === 401) {
                        navigate('/admin/login');
                        return;
                    }
                    throw new Error('Failed to fetch data');
                }

                const empData = await empRes.json();
                const posData = await posRes.json();
                setEmployees(empData);
                setPositions(posData);
            } catch (err) {
                setError('Failed to load employee/position data');
                console.error(err);
            } finally {
                setLoadingData(false);
            }
        };
        fetchData();
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        setError('');

        // Auto-fill employee data when NIK or name is selected
        if (name === 'nik' || name === 'nama_pegawai') {
            const employee = employees.find(emp => 
                name === 'nik' ? emp.nik === value : emp.nama_pegawai === value
            );
            if (employee) {
                setForm(prev => ({
                    ...prev,
                    nik: employee.nik,
                    nama_pegawai: employee.nama_pegawai,
                    jenis_kelamin: employee.jenis_kelamin,
                    nama_jabatan: employee.jabatan
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Validate required fields
            if (!form.bulan || !form.nik || !form.nama_pegawai || !form.nama_jabatan) {
                setError('Please fill in all required fields');
                setLoading(false);
                return;
            }

            const res = await fetch('http://localhost:5000/data_kehadiran', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    bulan: form.bulan,
                    nik: form.nik,
                    nama_pegawai: form.nama_pegawai,
                    jenis_kelamin: form.jenis_kelamin,
                    nama_jabatan: form.nama_jabatan,
                    hadir: parseInt(form.hadir) || 0,
                    sakit: parseInt(form.sakit) || 0,
                    alpha: parseInt(form.alpha) || 0
                })
            });

            const data = await res.json();
            if (!res.ok) {
                if (res.status === 401) {
                    navigate('/admin/login');
                    return;
                }
                throw new Error(data.msg || data.message || 'Failed to create attendance record');
            }
            navigate('/admin/transaksi/data-absensi');
        } catch (err) {
            setError(err.message || 'Failed to create attendance record. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Attendance Form' />

            <div className='sm:grid-cols-2'>
                <div className='flex flex-col gap-9'>
                    <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <h3 className='font-medium text-black dark:text-white'>
                                Attendance Form
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className='p-6.5'>
                                {error && (
                                    <div className='mb-4 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400'>
                                        {error}
                                    </div>
                                )}

                                {loadingData ? (
                                    <p className='text-black dark:text-white'>Loading...</p>
                                ) : (
                                    <>
                                        <div className='mb-4.5 flex flex-col gap-6 xl:flex-row'>
                                            <div className='w-full xl:w-1/2'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Month <span className='text-meta-1'>*</span>
                                                </label>
                                                <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                                    <select 
                                                        name='bulan' 
                                                        value={form.bulan} 
                                                        onChange={handleChange}
                                                        required
                                                        className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                    >
                                                        <option value=''>Select Month</option>
                                                        <option value='January'>January</option>
                                                        <option value='February'>February</option>
                                                        <option value='March'>March</option>
                                                        <option value='April'>April</option>
                                                        <option value='May'>May</option>
                                                        <option value='June'>June</option>
                                                        <option value='July'>July</option>
                                                        <option value='August'>August</option>
                                                        <option value='September'>September</option>
                                                        <option value='October'>October</option>
                                                        <option value='November'>November</option>
                                                        <option value='December'>December</option>
                                                    </select>
                                                    <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-xl'>
                                                        <MdOutlineKeyboardArrowDown />
                                                    </span>
                                                </div>
                                            </div>

                                            <div className='w-full xl:w-1/2'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Employee Name <span className='text-meta-1'>*</span>
                                                </label>
                                                <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                                    <select 
                                                        name='nama_pegawai' 
                                                        value={form.nama_pegawai} 
                                                        onChange={handleChange}
                                                        required
                                                        className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                    >
                                                        <option value=''>Select Employee</option>
                                                        {employees.map(emp => (
                                                            <option key={emp.id} value={emp.nama_pegawai}>
                                                                {emp.nama_pegawai} ({emp.nik})
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-xl'>
                                                        <MdOutlineKeyboardArrowDown />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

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
                                                    required
                                                    className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                />
                                            </div>

                                            <div className='w-full xl:w-1/2'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Position <span className='text-meta-1'>*</span>
                                                </label>
                                                <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                                    <select 
                                                        name='nama_jabatan' 
                                                        value={form.nama_jabatan} 
                                                        onChange={handleChange}
                                                        required
                                                        className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                    >
                                                        <option value=''>Select Position</option>
                                                        {positions.map(pos => (
                                                            <option key={pos.id} value={pos.nama_jabatan}>
                                                                {pos.nama_jabatan}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-xl'>
                                                        <MdOutlineKeyboardArrowDown />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='mb-4.5 flex flex-col gap-6 xl:flex-row'>
                                            <div className='w-full xl:w-1/3'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Present Days
                                                </label>
                                                <input
                                                    name='hadir'
                                                    value={form.hadir}
                                                    onChange={handleChange}
                                                    type='number'
                                                    min='0'
                                                    placeholder='0'
                                                    className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                />
                                            </div>

                                            <div className='w-full xl:w-1/3'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Sick Days
                                                </label>
                                                <input
                                                    name='sakit'
                                                    value={form.sakit}
                                                    onChange={handleChange}
                                                    type='number'
                                                    min='0'
                                                    placeholder='0'
                                                    className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                />
                                            </div>

                                            <div className='w-full xl:w-1/3'>
                                                <label className='mb-2.5 block text-black dark:text-white'>
                                                    Absent Days
                                                </label>
                                                <input
                                                    name='alpha'
                                                    value={form.alpha}
                                                    onChange={handleChange}
                                                    type='number'
                                                    min='0'
                                                    placeholder='0'
                                                    className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                                />
                                            </div>
                                        </div>

                                        <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                                            <ButtonOne type='submit' disabled={loading}>
                                                <span>{loading ? 'Saving...' : 'Save'}</span>
                                            </ButtonOne>
                                            <Link to="/admin/transaksi/data-absensi/form-data-kehadiran">
                                                <ButtonTwo>
                                                    <span>Reset</span>
                                                </ButtonTwo>
                                            </Link>
                                            <Link to="/admin/transaksi/data-absensi">
                                                <ButtonThree>
                                                    <span>Back</span>
                                                </ButtonThree>
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </DefaultLayoutAdmin>
    )
}

export default FormDataKehadiran;

