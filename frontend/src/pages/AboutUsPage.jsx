import { Gem, Compass, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutUsPage = () => {
    // Glassmorphism Token
    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans pt-12 pb-24">
            {/* Ambient Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px] pointer-events-none z-0" />
            <div className="absolute top-[30%] right-[-10%] w-[35%] h-[35%] rounded-full bg-amber-100/40 blur-[100px] pointer-events-none z-0" />
            <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-indigo-100/30 blur-[100px] pointer-events-none z-0" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
                
                {/* Hero Section */}
                <div className="text-center max-w-3xl mx-auto pt-8">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                        Furnishing the future, <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">without the commitment.</span>
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                        At RentEase, we believe that high-end interior design shouldn't require a permanent anchor. We are on a mission to democratize luxury furniture, granting total flexibility to your lifestyle.
                    </p>
                </div>

                {/* Our Story Timeline */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[600px] w-full">
                        <div className={`absolute inset-0 z-10 p-4 flex flex-col ${glassCard} transform rotate-[-2deg] transition-transform duration-500 hover:rotate-0`}>
                            <div className="flex-1 rounded-xl overflow-hidden relative">
                                <img 
                                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80" 
                                    alt="Our Studio" 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 to-transparent flex items-end p-8">
                                    <h3 className="text-3xl font-bold text-white tracking-tight">Our Origin</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="space-y-8 lg:pl-8">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">01</div>
                                <h3 className="text-2xl font-bold text-slate-900">The Problem</h3>
                            </div>
                            <p className="text-slate-600 font-medium pl-14">
                                Fast furniture was destroying the environment, but premium pieces locked people into 10-year aesthetic commitments. Moving meant discarding or heavy logistical nightmares.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold border border-amber-200">02</div>
                                <h3 className="text-2xl font-bold text-slate-900">The Vision</h3>
                            </div>
                            <p className="text-slate-600 font-medium pl-14">
                                What if you could cycle perfectly curated, hermetically sanitized luxury sets every time your lease renewed? We built the pipeline to handle white-glove curation perfectly.
                            </p>
                        </div>
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold border border-emerald-200">03</div>
                                <h3 className="text-2xl font-bold text-slate-900">The Scale</h3>
                            </div>
                            <p className="text-slate-600 font-medium pl-14">
                                Today, we manage over 5000+ products circulating actively across premium lofts, offices, and studios—giving absolute friction-free luxury to thousands.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Core Principles Grid */}
                <div className="text-center pt-8">
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-12">Our Core Architecture</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className={`${glassCard} p-8 text-left hover:bg-white/80 transition-colors`}>
                            <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 border border-indigo-100">
                                <Gem size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Uncompromising Quality</h3>
                            <p className="text-slate-500 text-sm font-medium">Every piece is genuine. Hardwoods, authentic leathers, and verified designer marks.</p>
                        </div>
                        <div className={`${glassCard} p-8 text-left hover:bg-white/80 transition-colors`}>
                            <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 border border-amber-100">
                                <Compass size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Absolute Fluidity</h3>
                            <p className="text-slate-500 text-sm font-medium">Upgrade, swap, or return with zero predatory fees. Your space flows with you.</p>
                        </div>
                        <div className={`${glassCard} p-8 text-left hover:bg-white/80 transition-colors`}>
                            <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-100">
                                <ShieldCheck size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Deep Sanitization</h3>
                            <p className="text-slate-500 text-sm font-medium">Our warehouse executes an intensive multi-stage cleaning pipeline for every cycle.</p>
                        </div>
                        <div className={`${glassCard} p-8 text-left hover:bg-white/80 transition-colors`}>
                            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100">
                                <HeartHandshake size={24} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">White-Glove Care</h3>
                            <p className="text-slate-500 text-sm font-medium">Delivery and assembly is orchestrated by our in-house spatial technicians.</p>
                        </div>
                    </div>
                </div>

                {/* Call To Action */}
                <div className={`${glassCard} p-12 text-center bg-gradient-to-br from-indigo-900/90 to-slate-900/90 border-slate-700/50`}>
                    <h2 className="text-3xl font-extrabold text-white mb-4">Ready to transform your environment?</h2>
                    <p className="text-slate-300 font-medium max-w-2xl mx-auto mb-8">
                        Join out network of designers, expats, and aesthetes who have broken free from fast furniture.
                    </p>
                    <Link to="/collection" className="inline-block bg-white text-slate-900 px-8 py-4 rounded-xl font-bold shadow-xl hover:bg-slate-100 hover:scale-105 transition-all">
                        Explore The Collection
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default AboutUsPage;
