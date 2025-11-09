import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../../assets/images/logo/logo.svg'
import LogoDark from '../../../assets/images/logo/logo-dark.svg'
import LoginImg from '../../../assets/images/LoginImg/login.svg'
import { FiUser } from 'react-icons/fi'
import { TfiLock } from 'react-icons/tfi'

const LoginAdmin = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Check if already logged in
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await fetch('http://localhost:5000/me', {
                    credentials: 'include'
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data.hak_akses === 'admin') {
                        navigate('/admin/dashboard');
                    }
                }
            } catch (err) {
                // Not logged in, stay on login page
            }
        };
        checkAuth();
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.msg || 'Login failed');
            }

            // Check if user is admin
            if (data.hak_akses === 'admin') {
                navigate('/admin/dashboard');
            } else {
                setError('Access denied. Admin access required.');
            }
        } catch (err) {
            setError(err.message || 'Login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className=' min-h-screen rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark '>
            <div className='flex flex-wrap items-center min-h-screen '>
                <div className='hidden w-full xl:block xl:w-1/2 '>
                    <div className='py-18.5 px-26 text-center'>
                        <span className="mb-5.5 inline-block ">
                            <img className='mx-auto w-36 h-36 md:w-48 md:h-48 object-contain' src={'/ChatGPT Image Nov 9, 2025, 11_19_51 PM.png'} alt='App Logo' />
                        </span>
                        <p className='2xl:px-20'>
                            Login in to continue your activity!
                        </p>
                        {/* Illustration removed to keep a single compact image */}
                    </div>
                </div>

                <div className='w-full border-stroke dark:border-strokedark xl:w-1/2 xl:border-l-2'>
                    <div className='w-full p-4 sm:p-12.5 xl:p-17.5'>
                        <h2 className='mb-9 text-2xl font-bold text-black dark:text-white sm:text-title-xl2'>
                            Login to Admin
                        </h2>

                        {error && (
                            <div className='mb-4 rounded-lg bg-red-50 p-4 text-red-600 dark:bg-red-900/20 dark:text-red-400'>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className='mb-4'>
                                <label className='mb-2.5 block font-medium text-black dark:text-white'>
                                    Username
                                </label>
                                <div className='relative'>
                                    <input
                                        type='text'
                                        placeholder='Enter your username'
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        required
                                        className='w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                    />
                                    <FiUser className="absolute right-4 top-4 text-xl" />
                                </div>
                            </div>

                            <div className='mb-6'>
                                <label className='mb-2.5 block font-medium text-black dark:text-white'>
                                    Password
                                </label>
                                <div className='relative'>
                                    <input
                                        type='password'
                                        placeholder='Enter your password'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                        className='w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary'
                                    />
                                    <TfiLock className="absolute right-4 top-4 text-xl" />
                                </div>
                            </div>

                            <div className='mb-5'>
                                <input
                                    type='submit'
                                    value={loading ? 'Logging in...' : 'Login'}
                                    disabled={loading}
                                    className='w-full cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed'
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginAdmin;
