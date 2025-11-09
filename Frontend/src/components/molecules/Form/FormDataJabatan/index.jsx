import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne, ButtonTwo, ButtonThree } from '../../..';

const FormDataJabatan = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        nama_jabatan: '',
        gaji_pokok: '',
        tj_transport: '',
        uang_makan: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const res = await fetch('http://localhost:5000/data_jabatan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    nama_jabatan: form.nama_jabatan,
                    gaji_pokok: form.gaji_pokok,
                    tj_transport: form.tj_transport,
                    uang_makan: form.uang_makan
                })
            });
            const data = await res.json();
            if(!res.ok) {
                if (res.status === 401) {
                    navigate('/admin/login');
                    return;
                }
                throw new Error(data.msg || data.message || 'Failed to create position');
            }
            navigate('/admin/master-data/data-jabatan');
        }catch(err){
            alert('Error: ' + err.message);
            console.error(err);
        }
    }

    return (
        <DefaultLayoutAdmin>
        <BreadcrumbAdmin pageName='Position Form' />

            <div className='sm:grid-cols-2'>
                <div className='flex flex-col gap-9'>
                    {/* <!-- Form Data Jabatan --> */}
                    <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <h3 className='font-medium text-black dark:text-white'>
                                Position Form
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className='p-6.5'>
                                <div className='mb-4.5 flex flex-col gap-6 xl:flex-row'>
                                    <div className='w-full xl:w-1/2'>
                                            <label className='mb-2.5 block text-black dark:text-white'>
                                            Position <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            name='nama_jabatan'
                                            value={form.nama_jabatan}
                                            onChange={handleChange}
                                            type='text'
                                            placeholder='Enter position'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                    </div>
                                    <div className='w-full xl:w-1/2'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Basic Salary <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            name='gaji_pokok'
                                            value={form.gaji_pokok}
                                            onChange={handleChange}
                                            type='number'
                                            placeholder='Enter basic salary'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                    </div>
                                </div>

                                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row mt-10">
                                    <div className='w-full xl:w-1/2'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Transport Allowance <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            name='tj_transport'
                                            value={form.tj_transport}
                                            onChange={handleChange}
                                            type='number'
                                            placeholder='Enter transport allowance'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                    </div>

                                    <div className='w-full xl:w-1/2'>
                                        <label className='mb-2.5 block text-black dark:text-white'>
                                            Meal Allowance <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            name='uang_makan'
                                            value={form.uang_makan}
                                            onChange={handleChange}
                                            type='number'
                                            placeholder='Enter meal allowance'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                    </div>
                                </div>
                                {/* <!-- Form Data Jabatan --> */}

                                <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                                            <ButtonOne type='submit' >
                                        <span>Save</span>
                                        </ButtonOne>
                                    <Link to="/admin/master-data/data-jabatan/form-data-jabatan" >
                                        <ButtonTwo  >
                                            <span>Reset</span>
                                        </ButtonTwo>
                                    </Link>
                                    <Link to="/admin/master-data/data-jabatan" >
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

export default FormDataJabatan;
