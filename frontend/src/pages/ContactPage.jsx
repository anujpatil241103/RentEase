import { useState } from 'react';
import { toast } from 'react-toastify';
import { useSendContactMessageMutation } from '../redux/slices/contactApiSlice';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

const ContactPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');

    const [sendMessage, { isLoading }] = useSendContactMessageMutation();

    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await sendMessage({ name, email, phone, subject, message }).unwrap();
            toast.success('Your message has been sent successfully. We will get back to you soon!');
            // Clear fields naturally
            setName('');
            setEmail('');
            setPhone('');
            setSubject('');
            setMessage('');
        } catch (err) {
            toast.error(err?.data?.message || err.error || 'Failed to send message');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans pt-12 pb-24">
            {/* Ambient Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px] pointer-events-none z-0" />
            <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-amber-100/40 blur-[100px] pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Get in Touch</h1>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Have a question about our collections or a custom luxury request? We're here to help.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-1 space-y-6">
                        <div className={`${glassCard} p-8 flex items-start space-x-4`}>
                            <div className="p-3 rounded-full bg-indigo-50 text-indigo-600">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                                <p className="text-slate-500 text-sm">support@rentease.com</p>
                                <p className="text-slate-500 text-sm">sales@rentease.com</p>
                            </div>
                        </div>

                        <div className={`${glassCard} p-8 flex items-start space-x-4`}>
                            <div className="p-3 rounded-full bg-amber-50 text-amber-600">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                                <p className="text-slate-500 text-sm">+91 90000 12345</p>
                                <p className="text-slate-400 text-xs mt-1">Mon-Fri, 9am to 6pm</p>
                            </div>
                        </div>

                        <div className={`${glassCard} p-8 flex items-start space-x-4`}>
                            <div className="p-3 rounded-full bg-emerald-50 text-emerald-600">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Office</h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    BKC, Bandra East<br />
                                    Mumbai, 400051<br />
                                    India
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <form onSubmit={submitHandler} className={`${glassCard} p-8 md:p-10`}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        required 
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium bg-white/80 transition-colors" 
                                        placeholder="John Doe" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                                    <input 
                                        type="email" 
                                        required 
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium bg-white/80 transition-colors" 
                                        placeholder="john@example.com" 
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                                    <input 
                                        type="tel" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium bg-white/80 transition-colors" 
                                        placeholder="+91 90000 00000" 
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Subject <span className="text-red-500">*</span></label>
                                    <input 
                                        type="text" 
                                        required 
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium bg-white/80 transition-colors" 
                                        placeholder="How can we help?" 
                                    />
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Message <span className="text-red-500">*</span></label>
                                <textarea 
                                    required 
                                    rows="5"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 font-medium bg-white/80 transition-colors resize-none" 
                                    placeholder="Write your message here..." 
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-slate-900/20 hover:bg-slate-800 transition-colors disabled:opacity-50"
                            >
                                <Send size={20} />
                                {isLoading ? 'Sending Message...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
