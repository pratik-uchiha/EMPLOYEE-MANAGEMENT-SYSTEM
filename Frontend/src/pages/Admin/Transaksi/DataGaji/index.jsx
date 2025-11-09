import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { Link } from "react-router-dom";
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { FaRegEdit } from 'react-icons/fa'
import { BsTrash3 } from 'react-icons/bs'
import { BiSearch } from 'react-icons/bi'
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'
import { TfiEye, TfiPrinter } from 'react-icons/tfi'

const ITEMS_PER_PAGE = 4;

const DataGaji = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [startIndex, setStartIndex] = useState(0);
    const [endIndex, setEndIndex] = useState(ITEMS_PER_PAGE);
    const [dataGaji, setDataGaji] = useState([]);
    const [allDataGaji, setAllDataGaji] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedMonth, setSelectedMonth] = useState('');
    const [selectedYear, setSelectedYear] = useState('');

    // Fetch data from API
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await fetch('http://localhost:5000/data_gaji', {
                    credentials: 'include'
                });
                if (!res.ok) {
                    if (res.status === 401) {
                        navigate('/admin/login');
                        return;
                    }
                    throw new Error('Failed to fetch salary data');
                }
                const data = await res.json();
                setAllDataGaji(data);
                setDataGaji(data.slice(startIndex, endIndex));
                setError(null);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const totalPages = Math.ceil(allDataGaji.length / ITEMS_PER_PAGE);

    useEffect(() => {
        setDataGaji(allDataGaji.slice(startIndex, endIndex));
    }, [startIndex, endIndex, allDataGaji]);

    const goToPrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
            setStartIndex((prev) => prev - ITEMS_PER_PAGE);
            setEndIndex((prev) => prev - ITEMS_PER_PAGE);
        }
    };

    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
            setStartIndex((prev) => prev + ITEMS_PER_PAGE);
            setEndIndex((prev) => prev + ITEMS_PER_PAGE);
        }
    };

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Employee Salaries' />

            <div className='rounded-sm border border-stroke bg-white px-5 pt-2 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-10 mt-6'>
                <div className='border-b border-stroke py-2 dark:border-strokedark'>
                    <h3 className='font-medium text-black dark:text-white'>
                        Filter Employee Salaries
                    </h3>
                </div>

                <div className="flex justify-between items-center mt-4 flex-col md:flex-row md:justify-between">
                    <div className="relative w-full md:w-1/4 md:mr-2 mb-4 md:mb-0">
                        <div className='relative'><span className='px-4'> Month</span>
                            <span className='absolute top-1/2 left-55 z-30 -translate-y-1/2 text-xl'>
                                <MdOutlineKeyboardArrowDown />
                            </span>
                            <select className='relative appearance-none rounded border border-stroke bg-transparent py-2 px-12 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input'>
                                <option value=''>Select Month</option>
                                <option value=''>January</option>
                                <option value=''>February</option>
                                <option value=''>March</option>
                                <option value=''>April</option>
                                <option value=''>May</option>
                                <option value=''>June</option>
                                <option value=''>July</option>
                                <option value=''>August</option>
                                <option value=''>September</option>
                                <option value=''>October</option>
                                <option value=''>November</option>
                                <option value=''>December</option>
                            </select>
                        </div>
                    </div>
                    <div className="relative w-full md:w-1/4 md:mr-2 mb-4 md:mb-0">
                        <div className='relative'><span className='px-4'>Year</span>
                            <span className='absolute top-1/2 left-55 z-30 -translate-y-1/2 text-xl'>
                                <MdOutlineKeyboardArrowDown />
                            </span>
                            <select className='relative appearance-none rounded border border-stroke bg-transparent py-2 px-12 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input'>
                                <option value=''>Select Year</option>
                                <option value=''>2020</option>
                                <option value=''>2021</option>
                                <option value=''>2022</option>
                                <option value=''>2023</option>
                                <option value=''>2024</option>
                                <option value=''>2025</option>
                                <option value=''>2026</option>
                                <option value=''>2027</option>
                            </select>
                        </div>
                    </div>
                    <div className='flex flex-col md:flex-row w-full md:w-1/2 justify-between text-center'>
                        <div className="relative w-full md:w-1/2 mb-4 md:mb-0 ">
                            <Link to="/admin/transaksi/data-gaji">
                                <ButtonOne className="bg-primary">
                                    <span>Show Data</span>
                                    <span>
                                        <TfiEye />
                                    </span>
                                </ButtonOne>
                            </Link>
                        </div>
                        <div className="relative w-full md:w-1/2  mb-4 md:mb-0">
                            <Link to="/admin/transaksi/data-gaji">
                                <ButtonOne>
                                    <span>Print Payroll</span>
                                    <span>
                                        <TfiPrinter />
                                    </span>
                                </ButtonOne>
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-2 text-left dark:bg-meta-4 mt-6">
                    <h2 className="px-4 py-2 text-black dark:text-white">Showing Employee Salaries for Month:
                        <span className="font-medium"> April</span> Year:<span className="font-medium"> 2023</span></h2>
                </div>
            </div>

            <div className='rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1 mt-6'>
                <div className="flex justify-between items-center mt-4 flex-col md:flex-row md:justify-between">
                    <div className="relative flex-2 mb-4 md:mb-0">
                        <input
                            type='text'
                            placeholder='Type to search..'
                            className='rounded-lg border-[1.5px] border-stroke bg-transparent py-2 pl-10 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary left-0'
                        />
                        <span className='absolute left-2 py-3 text-xl'>
                            <BiSearch />
                        </span>
                    </div>
                </div>

                <div className='max-w-full overflow-x-auto py-4'>
                    <table className='w-full table-auto-full'>
                        <thead>
                            <tr className='bg-gray-2  dark:bg-meta-4'>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    NIK
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Employee <br /> Name
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Gender
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Position
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Basic <br /> Salary
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Transport <br /> Allowance
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Meal <br /> Allowance
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Deductions
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Total <br /> Salary
                                </th>
                                <th className='py-2 px-2 font-medium text-black dark:text-white'>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="10" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-black dark:text-white'>Loading...</p>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="10" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-red-500'>{error}</p>
                                    </td>
                                </tr>
                            ) : dataGaji.length === 0 ? (
                                <tr>
                                    <td colSpan="10" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-black dark:text-white'>No salary data found</p>
                                    </td>
                                </tr>
                            ) : (
                                dataGaji.map((gaji) => {
                                    return (
                                        <tr key={gaji.id}>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.nik}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.nama_pegawai}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.jenis_kelamin}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.nama_jabatan || gaji.jabatan}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.gaji_pokok?.toLocaleString() || '0'}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.tj_transport?.toLocaleString() || '0'}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.uang_makan?.toLocaleString() || '0'}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{gaji.jumlah_potongan?.toLocaleString() || '0'}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <p className='text-black dark:text-white font-semibold'>{gaji.total_gaji?.toLocaleString() || '0'}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                                <div className='flex items-center space-x-3.5 justify-center'>
                                                    <Link to={`/admin/master-data/data-jabatan`} className='text-primary hover:underline'>
                                                        Edit Position
                                                    </Link>
                                                    <Link to={`/admin/transaksi/setting-potongan-gaji`} className='text-primary hover:underline'>
                                                        Edit Deductions
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                <div className='flex justify-between items-center mt-4 flex-col md:flex-row md:justify-between'>
                    <div className='flex items-center space-x-2'>
                        <span className='text-gray-5 dark:text-gray-4 text-sm py-4'>
                            Showing {startIndex + 1}-{Math.min(endIndex, allDataGaji.length)} of {allDataGaji.length} salary records
                        </span>
                    </div>
                    <div className='flex space-x-2 py-4'>
                        <button
                            disabled={currentPage === 1}
                            onClick={goToPrevPage}
                            className='py-2 px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary hover:text-white dark:text-white dark:border-primary dark:hover:bg-primary dark:hover:text-white disabled:opacity-50'
                        >
                            Prev
                        </button>
                        {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                            const page = i + 1;
                            if (page === currentPage) {
                                return (
                                    <div
                                        key={i}
                                        className="py-2 px-4 rounded-lg border border-primary bg-primary text-white font-semibold hover:bg-primary dark:text-white dark:bg-primary dark:hover:bg-primary"
                                    >
                                        {page}
                                    </div>
                                );
                            } else if (page === 2 && currentPage > 4) {
                                return (
                                    <p
                                        key={i}
                                        className="py-2 px-4 border border-gray-2 dark:bg-transparent text-black font-medium bg-gray dark:border-strokedark dark:text-white"
                                    >
                                        ...
                                    </p>
                                );
                            } else if (page === totalPages - 1 && currentPage < totalPages - 3) {
                                return (
                                    <p
                                        key={i}
                                        className="py-2 px-4 border border-gray-2 dark:bg-transparent text-black font-medium bg-gray dark:border-strokedark dark:text-white"
                                    >
                                        ...
                                    </p>
                                );
                            } else if (
                                page === 1 ||
                                page === totalPages ||
                                (page >= currentPage - 1 && page <= currentPage + 1)
                            ) {
                                return (
                                    <div
                                        key={i}
                                        className="py-2 px-4 rounded-lg border border-gray-2 text-black dark:bg-transparent bg-gray font-medium dark:border-strokedark dark:text-white"
                                    >
                                        {page}
                                    </div>
                                );
                            } else {
                                return null;
                            }
                        })}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={goToNextPage}
                            className='py-2 px-6 rounded-lg border border-primary text-primary font-semibold hover:bg-primary hover:text-white dark:text-white dark:border-primary dark:hover:bg-primary dark:hover:text-white disabled:opacity-50'
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </DefaultLayoutAdmin>
    )
}

export default DataGaji;