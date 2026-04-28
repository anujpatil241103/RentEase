import { useState } from 'react';
import { useGetProductsQuery } from '../redux/slices/productsApiSlice';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { ShoppingBag, ChevronRight, Sparkles, Truck, ShieldCheck, Clock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const HomePage = () => {
    const { data: products, isLoading, error } = useGetProductsQuery({});
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Dynamically lock onto the Eames Lounge Chair (or fallback to the first DB item if renamed)
    const heroProduct = products?.find(p => p.name.toLowerCase().includes('eames')) || products?.[0];

    const handleHeroCheckout = () => {
        if (heroProduct) {
            dispatch(addToCart({ 
                ...heroProduct, 
                qty: 1, 
                rentalDurationDays: 30, 
                price: heroProduct.priceMonthly 
            }));
            navigate('/checkout');
        }
    };

    // CSS Utilities for the Glassmorphism aesthetic
    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans">
            {/* Background Ambient Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px] pointer-events-none" />
            <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-amber-100/40 blur-[100px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
                    <div className="space-y-8">
                        <div className="inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm border border-slate-200/50 px-4 py-2 rounded-full text-sm font-medium text-slate-700 shadow-sm">
                            <Sparkles size={16} className="text-amber-500" />
                            <span>Redefining Spaces. Instantly.</span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                            Elevate your <br className="hidden md:block"/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                                environment.
                            </span>
                        </h1>
                        <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                            Premium, curated furniture on demand. Enjoy high-end aesthetics without the anchor of ownership. Zero friction, total freedom.
                        </p>
                        <div className="flex items-center space-x-4 pt-4">
                            <Link to="/collection" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold shadow-xl shadow-slate-900/20 hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300">
                                Browse Collection
                            </Link>
                        </div>
                    </div>

                    {/* Hero Visual - Glassmorphism Display */}
                    <div className="relative h-[500px] lg:h-[600px] w-full mt-10 lg:mt-0 cursor-pointer" onClick={handleHeroCheckout}>
                        <div className={`absolute inset-4 z-10 p-6 flex flex-col ${glassCard} transform rotate-2 hover:rotate-0 hover:shadow-[0_20px_40px_rgba(79,70,229,0.15)] transition-all duration-500`}>
                            <div className="flex-1 bg-slate-100/50 rounded-xl overflow-hidden relative group">
                                {/* Load dynamic Native Image */}
                                <img 
                                    src={heroProduct?.images?.[0] || "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"} 
                                    alt={heroProduct?.name || "Hero Furniture"} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                <div className="absolute bottom-6 left-6 right-6">
                                    <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/20 flex justify-between items-center group-hover:bg-white transition-colors">
                                        <div>
                                            <p className="font-semibold text-slate-900 text-lg">{heroProduct?.name || 'Loading...'}</p>
                                            <p className="text-slate-500 text-sm">Starting at ₹{heroProduct?.priceMonthly || '1,200'}/mo</p>
                                        </div>
                                        <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                            Rent Now
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative back layers */}
                        <div className={`absolute inset-0 bg-blue-50/80 rounded-3xl transform -rotate-3 z-0 ${glassCard}`}></div>
                    </div>
                </div>

                {/* Value Propositions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    <div className={`${glassCard} p-8 flex flex-col items-center text-center hover:bg-white/80 transition-colors`}>
                        <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 shadow-sm border border-blue-100">
                            <Truck size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">White-Glove Delivery</h3>
                        <p className="text-slate-600 leading-relaxed">We assemble and place every piece right where you want it. Zero heavy lifting.</p>
                    </div>
                    <div className={`${glassCard} p-8 flex flex-col items-center text-center hover:bg-white/80 transition-colors`}>
                        <div className="h-14 w-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 mb-6 shadow-sm border border-amber-100">
                            <Clock size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Flexible Term Lengths</h3>
                        <p className="text-slate-600 leading-relaxed">Rent for an event, a season, or years. Swap pieces anytime to match your evolving taste.</p>
                    </div>
                    <div className={`${glassCard} p-8 flex flex-col items-center text-center hover:bg-white/80 transition-colors`}>
                        <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 shadow-sm border border-indigo-100">
                            <ShieldCheck size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Damage Protection</h3>
                        <p className="text-slate-600 leading-relaxed">Life happens. Our comprehensive care plan covers stains, spills, and everyday accidents.</p>
                    </div>
                </div>

                {/* Product Section */}
                <div id="collection" className="pt-8">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-3">The Collection</h2>
                            <p className="text-slate-600 text-lg">Meticulously maintained pieces ready for your space.</p>
                        </div>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-pulse flex space-x-4">
                                <div className="rounded-full bg-slate-200 h-12 w-12 text-slate-400 flex items-center justify-center font-bold text-xs">AG.</div>
                                <div className="flex-1 space-y-4 py-1">
                                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                                    <div className="space-y-2">
                                        <div className="h-4 bg-slate-200 rounded"></div>
                                        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : error ? (
                        <div className={`${glassCard} p-8 text-center`}>
                            <p className="text-red-500 font-medium">{error?.data?.message || error.error || "Cannot load catalogue at this time."}</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {products.slice(0,4).map((product) => (
                                <Link to={`/product/${product._id}`} key={product._id} className="group cursor-pointer">
                                    <div className={`${glassCard} overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2`}>
                                        <div className="relative h-64 overflow-hidden bg-slate-100 p-4">
                                            {/* Simulate transparent image floating effect */}
                                            <div className="w-full h-full bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative">
                                                <img 
                                                    src={product.images[0]} 
                                                    alt={product.name} 
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                                />
                                            </div>
                                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900 shadow-sm border border-white">
                                                ★ {product.rating}
                                            </div>
                                        </div>
                                        <div className="p-6 flex-1 flex flex-col">
                                            <p className="text-xs font-semibold tracking-wider text-indigo-600 uppercase mb-2">
                                                {product.category || 'Seating'}
                                            </p>
                                            <h3 className="text-xl font-bold text-slate-900 mb-2 truncate">{product.name}</h3>
                                            <p className="text-sm text-slate-500 line-clamp-2 mb-6 flex-1">{product.description}</p>
                                            
                                            <div className="flex items-center justify-between mt-auto">
                                                <div>
                                                    <span className="text-2xl font-extrabold text-slate-900">₹{product.priceMonthly}</span>
                                                    <span className="text-slate-500 font-medium text-sm"> /mo</span>
                                                </div>
                                                <button className="h-10 w-10 text-slate-900 bg-slate-100 group-hover:bg-indigo-600 group-hover:text-white rounded-full flex items-center justify-center transition-colors">
                                                    <ChevronRight size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
