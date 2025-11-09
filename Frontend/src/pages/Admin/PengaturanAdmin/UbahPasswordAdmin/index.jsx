import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import DefaultLayoutAdmin from '../../../../layout/DefaultLayoutAdmin';
import { BreadcrumbAdmin, ButtonOne } from '../../../../components';
import { TfiLock } from 'react-icons/tfi'

const UbahPasswordAdmin = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confPassword, setConfPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            // fetch current user id
            const meRes = await fetch('http://localhost:5000/me', { credentials: 'include' });
            if(!meRes.ok) throw new Error('Not authenticated');
            const me = await meRes.json();
            const id = me.id;
            const res = await fetch(`http://localhost:5000/data_pegawai/${id}`, {
                method: 'PATCH',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password, confPassword })
            });
            const data = await res.json();
            if(!res.ok) throw new Error(data.msg || data.message || 'Failed to update password');
            alert('Password updated');
            navigate('/admin');
        }catch(err){
            alert('Error: ' + err.message);
            console.error(err);
        }
    }

    return (
        <DefaultLayoutAdmin>
            <BreadcrumbAdmin pageName='Change Password' />

            <div className='sm:grid-cols-2'>
                <div className='flex flex-col gap-9'>
                    <div className='rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark'>
                        <div className='border-b border-stroke py-4 px-6.5 dark:border-strokedark'>
                            <h3 className='font-medium text-black dark:text-white'>
                                Change Password
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className='p-6.5'>
                                <div className='mb-4.5 '>
                                    <div className='w-full mb-4'>
                                        <label className='mb-4 block text-black dark:text-white'>
                                            New Password <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            type='password'
                                            placeholder='Enter new password'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                    </div>
                                    <div className='w-full mb-4'>
                                        <label className='mb-4 block text-black dark:text-white'>
                                            Repeat New Password <span className='text-meta-1'>*</span>
                                        </label>
                                        <input
                                            value={confPassword}
                                            onChange={(e) => setConfPassword(e.target.value)}
                                            type='password'
                                            placeholder='Re-enter new password'
                                            className='w-full rounded border-[1.5px] border-stroke bg-transparent py-3 px-5 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                        />
                                        <TfiLock className="absolute right-4 top-4 text-xl" />
                                    </div>

                                </div>

                                <div className='flex flex-col md:flex-row w-full gap-3 text-center'>
                                    <ButtonOne type='submit'>
                                        <span>Save</span>
                                    </ButtonOne>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </DefaultLayoutAdmin>
    )
}

export default UbahPasswordAdmin;
