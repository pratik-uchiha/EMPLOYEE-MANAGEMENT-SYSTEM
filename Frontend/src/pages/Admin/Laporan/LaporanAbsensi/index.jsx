import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'
import { TfiPrinter } from 'react-icons/tfi'

const LaporanAbsensi = () => {
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setReportData([]);

        try {
            const res = await fetch('http://localhost:5000/data_kehadiran', {
                credentials: 'include'
            });

            if (!res.ok) {
                if (res.status === 401) {
                    navigate('/admin/login');
                    return;
                }
                throw new Error('Failed to fetch attendance data');
            }

            const data = await res.json();
            // Filter by month if selected
            const filtered = month ? data.filter(item => item.bulan === month) : data;
            setReportData(filtered);
        } catch (err) {
            setError(err.message || 'Failed to generate attendance report');
        } finally {
            setLoading(false);
        }
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Attendance Report' />

            <div className='sm:grid-cols-2'>
                <div className='flex flex-col gap-9'>
                    <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <h3 className='font-medium text-black dark:text-white'>
                                Attendance Report Filter
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className='p-6.5'>
                                <div className='mb-4.5 '>
                                    <div className='w-full mb-4'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Month <span className='text-meta-1'>*</span>
                                        </label>
                                        <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                            <select value={month} onChange={e => setMonth(e.target.value)} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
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
                                            <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                                                <MdOutlineKeyboardArrowDown />
                                            </span>
                                        </div>
                                    </div>

                                    <div className='w-full mb-4'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Year <span className='text-meta-1'>*</span>
                                        </label>
                                        <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                            <select value={year} onChange={e => setYear(e.target.value)} className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                                                <option value=''>Select Year</option>
                                                <option value='2020'>2020</option>
                                                <option value='2021'>2021</option>
                                                <option value='2022'>2022</option>
                                                <option value='2023'>2023</option>
                                                <option value='2024'>2024</option>
                                                <option value='2025'>2025</option>
                                                <option value='2026'>2026</option>
                                                <option value='2027'>2027</option>
                                            </select>
                                            <span className='absolute top-1/2 right-4 z-30 -translate-y-1/2 text-2xl'>
                                                <MdOutlineKeyboardArrowDown />
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {error && (
                                    <div className='mb-4 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400'>
                                        {error}
                                    </div>
                                )}

                                <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                                    <ButtonOne type='submit' disabled={loading}>
                                        <span>{loading ? 'Loading...' : 'Show Attendance Report'}</span>
                                    </ButtonOne>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Attendance Report Display */}
                {reportData.length > 0 && (
                    <div className='mt-6 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <div className='flex justify-between items-center'>
                                <h3 className='font-medium text-black dark:text-white'>
                                    Attendance Report - {month || 'All Months'} {year || ''}
                                </h3>
                                <ButtonOne onClick={handlePrint}>
                                    <span>Print</span>
                                    <span>
                                        <TfiPrinter />
                                    </span>
                                </ButtonOne>
                            </div>
                        </div>
                        <div className='p-6.5 overflow-x-auto'>
                            <table className='w-full table-auto'>
                                <thead>
                                    <tr className='bg-gray-2 text-left dark:bg-meta-4'>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Month</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>NIK</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Employee Name</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Gender</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Position</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Present</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Sick</th>
                                        <th className='py-4 px-4 font-medium text-black dark:text-white'>Absent</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {reportData.map((item) => (
                                        <tr key={item.id}>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.bulan}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.nik}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.nama_pegawai}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.jenis_kelamin}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.nama_jabatan}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.hadir || 0}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.sakit || 0}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{item.alpha || 0}</p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </DefaultLayoutAdmin>
    )
}

export default LaporanAbsensi;