import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'
import { TfiPrinter } from 'react-icons/tfi'

const SlipGaji = () => {
    const navigate = useNavigate();
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [employee, setEmployee] = useState('');
    const [employees, setEmployees] = useState([]);
    const [payslipData, setPayslipData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch employees
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const res = await fetch('http://localhost:5000/data_pegawai', {
                    credentials: 'include'
                });
                if (res.ok) {
                    const data = await res.json();
                    setEmployees(data);
                }
            } catch (err) {
                console.error('Error fetching employees:', err);
            }
        };
        fetchEmployees();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        setPayslipData(null);

        try {
            const selectedEmp = employees.find(emp => emp.nama_pegawai === employee);
            if (!selectedEmp) {
                setError('Please select an employee');
                setLoading(false);
                return;
            }

            // Fetch computed salary data from backend and match employee
            const res = await fetch('http://localhost:5000/data_gaji', { credentials: 'include' });
            if (!res.ok) {
                throw new Error('Failed to fetch salary data');
            }
            const salaryData = await res.json();
            const empSalary = Array.isArray(salaryData)
                ? salaryData.find((s) => s.nama_pegawai === selectedEmp.nama_pegawai || s.nik === selectedEmp.nik)
                : null;

            if (!empSalary) {
                setError('Salary data not found for selected employee');
                setLoading(false);
                return;
            }

            setPayslipData({
                employee: selectedEmp,
                month,
                year,
                basicSalary: Number(empSalary.gaji_pokok) || 0,
                transport: Number(empSalary.tj_transport) || 0,
                meal: Number(empSalary.uang_makan) || 0,
                deductions: Number(empSalary.jumlah_potongan) || 0,
                total: Number(empSalary.total_gaji) || 0,
            });
        } catch (err) {
            setError('Failed to generate payslip');
        } finally {
            setLoading(false);
        }
    }

    const handlePrint = () => {
        window.print();
    }

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Employee Payslip' />
            <div className='sm:grid-cols-2'>
                <div className='flex flex-col gap-9'>
                    <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <h3 className='font-medium text-black dark:text-white'>
                                Filter Employee Payslip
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

                                    <div className='w-full mb-4'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Employee Name <span className='text-meta-1'>*</span>
                                        </label>
                                        <div className='relative z-20 bg-transparent dark:bg-form-input'>
                                            <select value={employee} onChange={e => setEmployee(e.target.value)} required className='relative z-20 w-full appearance-none rounded border border-stroke bg-transparent py-3 px-5 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'>
                                                <option value=''>Select Employee</option>
                                                {employees.map(emp => (
                                                    <option key={emp.id} value={emp.nama_pegawai}>
                                                        {emp.nama_pegawai} ({emp.nik})
                                                    </option>
                                                ))}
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
                                        <span>{loading ? 'Loading...' : 'Show Payslip'}</span>
                                    </ButtonOne>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Payslip Display */}
                {payslipData && (
                    <div className='mt-6 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <div className='flex justify-between items-center'>
                                <h3 className='font-medium text-black dark:text-white'>
                                    Payslip - {payslipData.month} {payslipData.year}
                                </h3>
                                <ButtonOne onClick={handlePrint}>
                                    <span>Print</span>
                                    <span>
                                        <TfiPrinter />
                                    </span>
                                </ButtonOne>
                            </div>
                        </div>
                        <div className='p-6.5'>
                            <div className='mb-4'>
                                <h4 className='text-lg font-semibold text-black dark:text-white mb-2'>Employee Information</h4>
                                <p className='text-black dark:text-white'><strong>Name:</strong> {payslipData.employee.nama_pegawai}</p>
                                <p className='text-black dark:text-white'><strong>NIK:</strong> {payslipData.employee.nik}</p>
                                <p className='text-black dark:text-white'><strong>Position:</strong> {payslipData.employee.jabatan}</p>
                            </div>
                            <div className='mb-4'>
                                <h4 className='text-lg font-semibold text-black dark:text-white mb-2'>Salary Details</h4>
                                <div className='space-y-2'>
                                    <div className='flex justify-between'>
                                        <span className='text-black dark:text-white'>Basic Salary:</span>
                                        <span className='text-black dark:text-white'>{payslipData.basicSalary.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-black dark:text-white'>Transport Allowance:</span>
                                        <span className='text-black dark:text-white'>{payslipData.transport.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-black dark:text-white'>Meal Allowance:</span>
                                        <span className='text-black dark:text-white'>{payslipData.meal.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between border-t pt-2'>
                                        <span className='text-black dark:text-white'>Deductions:</span>
                                        <span className='text-red-500'>-{payslipData.deductions.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between border-t pt-2 font-bold'>
                                        <span className='text-black dark:text-white'>Total Salary:</span>
                                        <span className='text-black dark:text-white'>{payslipData.total.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </DefaultLayoutAdmin>
    )
}

export default SlipGaji;