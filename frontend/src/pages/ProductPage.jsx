import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductDetailsQuery } from '../redux/slices/productsApiSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { ChevronLeft, ShoppingBag, Zap } from 'lucide-react';
import { toast } from 'react-toastify';

const ProductPage = () => {
    const { id: productId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [qty, setQty] = useState(1);
    const [rentalDurationDays, setRentalDurationDays] = useState(30);

    const { data: product, isLoading, error } = useGetProductDetailsQuery(productId);

    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    const addToCartHandler = () => {
        // compute price dynamically based on selection block (daily vs monthly scale projection can be customized, we'll map proportional daily for scale)
        const computedPrice = product.priceMonthly 
            ? (product.priceMonthly / 30) * rentalDurationDays 
            : product.priceDaily * rentalDurationDays;

        dispatch(addToCart({
            ...product,
            qty: Number(qty),
            rentalDurationDays: Number(rentalDurationDays),
            price: Math.round(computedPrice * qty)
        }));
        
        toast.success(`${product.name} added to your cart`);
    };

    const rentNowHandler = () => {
        addToCartHandler();
        navigate('/cart');
    };

    if (isLoading) return <div className="text-center mt-20 text-slate-500 font-medium animate-pulse">Loading Product Payload...</div>;
    if (error) return <div className="text-center mt-20 text-red-500 font-medium">System Error: Cannot Fetch Details</div>;

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <Link to="/collection" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors">
                    <ChevronLeft size={16} className="mr-1" /> Back to Collection
                </Link>

                <div className={`${glassCard} flex flex-col md:flex-row shadow-xl overflow-hidden`}>
                    <div className="md:w-1/2 p-8 bg-slate-100 flex items-center justify-center">
                        <img 
                            src={product.images?.[0] || 'https://via.placeholder.com/600'} 
                            alt={product.name} 
                            className="w-full h-auto max-h-[500px] object-cover rounded-xl shadow-lg border border-slate-200"
                        />
                    </div>
                    
                    <div className="md:w-1/2 p-10 flex flex-col">
                        <div className="flex items-center justify-between mb-2">
                            <div className="uppercase tracking-widest text-indigo-600 font-bold text-xs">
                                {product.category || 'Categorized'}
                            </div>
                            <div className="flex items-center gap-2 bg-amber-50 px-3 py-1 rounded-full border border-amber-100 hidden md:flex">
                                <span className="text-sm font-bold text-amber-600 flex items-center gap-1">⭐ {product.rating > 0 ? product.rating.toFixed(1) : 'No Rating'} / 5</span>
                                <span className="text-xs font-semibold text-amber-500">({product.numReviews} {product.numReviews === 1 ? 'review' : 'reviews'})</span>
                            </div>
                        </div>
                        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">{product.name}</h1>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed border-b border-slate-200 pb-6 whitespace-pre-wrap">
                            {product.description}
                        </p>

                        <div className="flex items-end justify-between mb-8">
                            <div>
                                <span className="text-3xl font-extrabold text-slate-900">₹{product.priceMonthly}</span>
                                <span className="text-slate-500 font-medium"> / month</span>
                            </div>
                            <div className="text-right">
                                <span className="text-xl font-bold text-slate-700">₹{product.priceDaily}</span>
                                <span className="text-slate-500 text-sm font-medium"> / day</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8 bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (Days)</label>
                                <input 
                                    type="number" 
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 font-medium" 
                                    value={rentalDurationDays} 
                                    min="1"
                                    onChange={(e) => setRentalDurationDays(e.target.value)} 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">Quantity</label>
                                <select 
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 font-medium appearance-none bg-white"
                                    value={qty} 
                                    onChange={(e) => setQty(e.target.value)}
                                >
                                    {[...Array(product.stock > 0 ? product.stock : 0).keys()].map((x) => (
                                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                                    ))}
                                    {product.stock === 0 && <option value="0">Out of Stock</option>}
                                </select>
                            </div>
                        </div>

                        <div className="mt-auto space-y-4">
                            <button 
                                onClick={addToCartHandler} 
                                disabled={product.stock === 0}
                                className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-900 text-slate-900 px-6 py-4 rounded-xl font-bold hover:bg-slate-50 transition-colors disabled:opacity-50"
                            >
                                <ShoppingBag size={20} />
                                Add to Cart
                            </button>
                            <button 
                                onClick={rentNowHandler}
                                disabled={product.stock === 0}
                                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-colors disabled:opacity-50"
                            >
                                <Zap size={20} />
                                Rent Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
