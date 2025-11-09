import { useState, useEffect } from 'react';
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { Link, useNavigate } from "react-router-dom";
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { FaRegEdit, FaPlus } from 'react-icons/fa'
import { BsTrash3 } from 'react-icons/bs'
import { BiSearch } from 'react-icons/bi'
import { MdOutlineKeyboardArrowDown } from 'react-icons/md'

const ITEMS_PER_PAGE = 4;

const DataPegawai = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [startIndex, setStartIndex] = useState(0);
    const [endIndex, setEndIndex] = useState(ITEMS_PER_PAGE);
    const [dataPegawai, setDataPegawai] = useState([]);
    const [allDataPegawai, setAllDataPegawai] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch data from API
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const res = await fetch('http://localhost:5000/data_pegawai', {
                    credentials: 'include'
                });
                if (!res.ok) {
                    if (res.status === 401) {
                        navigate('/admin/login');
                        return;
                    }
                    throw new Error('Failed to fetch employee data');
                }
                const data = await res.json();
                setAllDataPegawai(data);
                setDataPegawai(data.slice(startIndex, endIndex));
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

    const totalPages = Math.ceil(allDataPegawai.length / ITEMS_PER_PAGE);

    useEffect(() => {
        setDataPegawai(allDataPegawai.slice(startIndex, endIndex));
    }, [startIndex, endIndex, allDataPegawai]);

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
            <BreadcrumbAdmin pageName='Employees' />
            <Link to="/admin/master-data/data-pegawai/form-data-pegawai" >
                <ButtonOne  >
                    <span>Add Employee</span>
                    <span>
                        <FaPlus />
                    </span>
                </ButtonOne>
            </Link>
            <div className='rounded-sm border border-stroke bg-white px-5 pt-6 pb-2.5 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1 mt-6'>
                <div className="flex justify-between items-center mt-4 flex-col md:flex-row md:justify-between">
                    <div className="relative flex-1 md:mr-2 mb-4 md:mb-0 ">
                        <div className='relative'>
                            <span className='absolute top-1/2 left-48 z-30 -translate-y-1/2 text-xl'>
                                <MdOutlineKeyboardArrowDown />
                            </span>
                            <select className='relative  appearance-none rounded border border-stroke bg-transparent py-3 px-8 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input'>
                                <option value=''>Status</option>
                                <option value=''>Permanent Employee</option>
                                <option value=''>Temporary Employee</option>
                            </select>
                        </div>
                    </div>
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
                    <table className='w-full table-auto'>
                        <thead>
                            <tr className='bg-gray-2 text-left dark:bg-meta-4'>
                                <th className='py-4 px-4 font-medium text-black dark:text-white xl:pl-11'>
                                    Photo
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white xl:pl-11'>
                                    NIK
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Employee Name
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Gender
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Start Date
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Status
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Access Role
                                </th>
                                <th className='py-4 px-4 font-medium text-black dark:text-white'>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="8" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-black dark:text-white'>Loading...</p>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="8" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-red-500'>{error}</p>
                                    </td>
                                </tr>
                            ) : dataPegawai.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className='border-b border-[#eee] py-5 px-4 text-center dark:border-strokedark'>
                                        <p className='text-black dark:text-white'>No employee data found</p>
                                    </td>
                                </tr>
                            ) : (
                                dataPegawai.map((pegawai) => {
                                    return (
                                        <tr key={pegawai.id}>
                                            <td className='border-b border-[#eee] py-5 px-4 pl-9 dark:border-strokedark'>
                                                <div className="h-12.5 w-15">
                                                    <img 
                                                        src={`http://localhost:5000/images/${pegawai.photo}`} 
                                                        alt={pegawai.nama_pegawai}
                                                        className='h-12 w-12 rounded-full object-cover'
                                                    />
                                                </div>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.nik}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.nama_pegawai}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.jenis_kelamin}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.tanggal_masuk}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.status}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <p className='text-black dark:text-white'>{pegawai.hak_akses}</p>
                                            </td>
                                            <td className='border-b border-[#eee] py-5 px-4 dark:border-strokedark'>
                                                <div className='flex items-center space-x-3.5'>
                                                    <Link to={`/admin/master-data/data-pegawai/edit/${pegawai.id}`}>
                                                        <button className='hover:text-black'>
                                                            <FaRegEdit className="text-primary text-xl hover:text-black dark:hover:text-white" />
                                                        </button>
                                                    </Link>
                                                    <button 
                                                        onClick={async () => {
                                                            if (window.confirm('Are you sure you want to delete this employee?')) {
                                                                try {
                                                                    const res = await fetch(`http://localhost:5000/data_pegawai/${pegawai.id}`, {
                                                                        method: 'DELETE',
                                                                        credentials: 'include'
                                                                    });
                                                                    if (res.ok) {
                                                                        window.location.reload();
                                                                    } else {
                                                                        const data = await res.json();
                                                                        alert(data.msg || 'Failed to delete employee');
                                                                    }
                                                                } catch (err) {
                                                                    alert('Error deleting employee');
                                                                }
                                                            }
                                                        }}
                                                        className='hover:text-black'
                                                    >
                                                        <BsTrash3 className="text-danger text-xl hover:text-black dark:hover:text-white" />
                                                    </button>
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
                            Showing {startIndex + 1}-{Math.min(endIndex, allDataPegawai.length)} of {allDataPegawai.length} employees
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

export default DataPegawai;