import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGetProductsQuery } from '../redux/slices/productsApiSlice';
import { ChevronRight, Search } from 'lucide-react';

const CollectionPage = () => {
    const [keyword, setKeyword] = useState('');
    const { data: products, isLoading, error } = useGetProductsQuery({ keyword });

    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans pt-12 pb-24">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/40 blur-[100px] pointer-events-none" />
            <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-amber-100/40 blur-[100px] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-8 text-center border-b border-zinc-200 pb-10">
                    <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Complete Collection</h1>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto mb-8">Discover our entire catalog of premium furniture. Ready to elevate your space.</p>
                    
                    <div className="max-w-xl mx-auto relative flex items-center justify-center">
                        <div className="absolute left-4 text-slate-400">
                            <Search size={22} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search catalogue..."
                            className="w-full bg-white shadow-sm border border-slate-200 rounded-full py-4 pl-12 pr-6 text-slate-900 font-medium focus:ring-2 focus:ring-slate-900 focus:outline-none transition-all"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-pulse flex space-x-4">
                            <div className="rounded-full bg-slate-200 h-12 w-12 flex items-center justify-center font-bold text-xs" />
                            <div className="flex-1 space-y-4 py-1 w-48">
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
                        {products.map((product) => (
                            <Link to={`/product/${product._id}`} key={product._id} className="group cursor-pointer">
                                <div className={`${glassCard} overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2`}>
                                    <div className="relative h-64 overflow-hidden bg-slate-100 p-4">
                                        <div className="w-full h-full bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative">
                                            <img 
                                                src={product.images?.[0] || 'https://via.placeholder.com/400'} 
                                                alt={product.name} 
                                                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${product.stock <= 0 ? 'opacity-50 grayscale' : ''}`} 
                                            />
                                            {product.stock <= 0 && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <span className="bg-red-500/90 text-white font-bold tracking-widest uppercase text-xs px-4 py-2 rounded-full shadow-lg backdrop-blur-sm">Out of Stock</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col pt-4">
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
                        {products.length === 0 && (
                            <div className="col-span-full py-12 text-center text-slate-500">
                                No products found in the active catalog.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CollectionPage;
