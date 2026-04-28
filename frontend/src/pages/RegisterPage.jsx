import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useRegisterMutation } from '../redux/slices/usersApiSlice';
import { setCredentials } from '../redux/slices/authSlice';
import { toast } from 'react-toastify';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [register, { isLoading }] = useRegisterMutation();

    const { userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) {
            navigate('/');
        }
    }, [navigate, userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();
        
        if (password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        try {
            const res = await register({ name, email, password }).unwrap();
            dispatch(setCredentials({ ...res }));
            navigate('/');
            toast.success('Account created successfully!');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return (
        <div className="flex min-h-[80vh] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8 bg-white p-10 shadow-sm border border-zinc-100 rounded-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-zinc-900">
                        Create an account
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={submitHandler}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        <div>
                            <label className="block text-sm font-medium text-zinc-700">Full Name</label>
                            <input
                                type="text"
                                required
                                className="relative mt-1 block w-full rounded-md border-zinc-300 py-2 px-3 text-zinc-900 placeholder-zinc-500 focus:z-10 focus:border-zinc-900 focus:outline-none focus:ring-zinc-900 sm:text-sm border"
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700">Email address</label>
                            <input
                                type="email"
                                required
                                className="relative mt-1 block w-full rounded-md border-zinc-300 py-2 px-3 text-zinc-900 placeholder-zinc-500 focus:z-10 focus:border-zinc-900 focus:outline-none focus:ring-zinc-900 sm:text-sm border"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700">Password</label>
                            <input
                                type="password"
                                required
                                className="relative mt-1 block w-full rounded-md border-zinc-300 py-2 px-3 text-zinc-900 placeholder-zinc-500 focus:z-10 focus:border-zinc-900 focus:outline-none focus:ring-zinc-900 sm:text-sm border"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-700">Confirm Password</label>
                            <input
                                type="password"
                                required
                                className="relative mt-1 block w-full rounded-md border-zinc-300 py-2 px-3 text-zinc-900 placeholder-zinc-500 focus:z-10 focus:border-zinc-900 focus:outline-none focus:ring-zinc-900 sm:text-sm border"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative flex w-full justify-center rounded-md border border-transparent bg-zinc-900 py-2 px-4 text-sm font-medium text-white hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 transition-colors disabled:opacity-50"
                        >
                            {isLoading ? 'Creating Account...' : 'Register'}
                        </button>
                    </div>
                </form>

                <div className="text-sm text-center">
                    <span className="text-zinc-600">Already have an account? </span>
                    <Link to="/login" className="font-medium text-zinc-900 hover:text-zinc-700">
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
