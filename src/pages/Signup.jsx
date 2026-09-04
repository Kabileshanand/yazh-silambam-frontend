import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../api';
import { User, Calendar, AlertCircle } from 'lucide-react';
import { SmokeyBackground } from '../components/ui/SmokeyBackground';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        studentName: '',
        fatherName: '',
        dob: '',
        admissionDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.signup(
                formData.studentName,
                formData.fatherName,
                formData.dob,
                formData.admissionDate
            );

            if (response.data.success) {
                alert(response.data.message);
                navigate('/login');
            } else {
                setError(response.data.message || 'Registration failed');
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const inputClass = "w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-sm placeholder:text-gray-500";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 relative overflow-hidden">
            <SmokeyBackground className="absolute inset-0" color="#ba0f16" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-md mx-4 my-8"
            >
                {/* Card */}
                <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-4">
                            <User size={28} className="text-gold" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Student Registration</h1>
                        <p className="text-sm text-gray-400 mt-1">Fill in the details to create a student account</p>
                    </div>

                    {/* Error */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3 mb-6 text-sm"
                        >
                            <AlertCircle size={16} className="shrink-0" />
                            {error}
                        </motion.div>
                    )}

                    <form className="space-y-8 mt-6" onSubmit={handleSubmit}>
                        {/* Student Name */}
                        <div className="relative z-0">
                            <input
                                type="text"
                                name="studentName"
                                id="floating_studentName"
                                className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500 peer"
                                placeholder=" "
                                value={formData.studentName}
                                onChange={handleChange}
                                required
                            />
                            <label
                                htmlFor="floating_studentName"
                                className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-red-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >
                                <User className="inline-block mr-2 -mt-1" size={16} />
                                Student Full Name
                            </label>
                        </div>

                        {/* Father's Name */}
                        <div className="relative z-0">
                            <input
                                type="text"
                                name="fatherName"
                                id="floating_fatherName"
                                className="block py-2.5 px-0 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500 peer"
                                placeholder=" "
                                value={formData.fatherName}
                                onChange={handleChange}
                                required
                            />
                            <label
                                htmlFor="floating_fatherName"
                                className="absolute text-sm text-gray-300 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-red-400 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
                            >
                                <User className="inline-block mr-2 -mt-1" size={16} />
                                Father's / Guardian's Name
                            </label>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Date of Birth */}
                            <div className="relative">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
                                    Date of Birth
                                </label>
                                <input
                                    type="date"
                                    name="dob"
                                    className="block py-2 px-2 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    required
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>

                            {/* Admission Date */}
                            <div className="relative">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 ml-1">
                                    Admission Date
                                </label>
                                <input
                                    type="date"
                                    name="admissionDate"
                                    className="block py-2 px-2 w-full text-sm text-white bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-red-500"
                                    value={formData.admissionDate}
                                    onChange={handleChange}
                                    required
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-gold hover:bg-gold-light text-white py-3 rounded-xl font-bold tracking-wide transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-2 shadow-[0_4px_20px_rgba(186,15,22,0.3)]"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <img src="/Buffering.png" alt="" className="w-5 h-5 animate-loader-pulse" aria-hidden="true" />
                                    Registering...
                                </>
                            ) : (
                                'Register Student'
                            )}
                        </button>

                        <p className="text-center text-gray-500 text-sm mt-2">
                            Already have an ID?{' '}
                            <Link to="/login" className="text-gold hover:underline font-medium">
                                Login here
                            </Link>
                        </p>
                    </form>

                    <div className="text-center mt-6 text-gray-600 text-xs border-t border-white/5 pt-5">
                        Yazh Silambam Academy · <span className="text-gold">Student Portal</span>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Signup;
