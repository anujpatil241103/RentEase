import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { addToCart, removeFromCart } from '../redux/slices/cartSlice';

const CartPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const cart = useSelector((state) => state.cart);
    const { cartItems } = cart;

    const removeFromCartHandler = (id) => {
        dispatch(removeFromCart(id));
    };

    const checkoutHandler = () => {
        navigate('/login?redirect=/checkout');
    };

    const glassCard = "bg-white/60 backdrop-blur-lg border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl";

    return (
        <div className="min-h-screen bg-slate-50 relative font-sans pt-12 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
                    <ShoppingBag size={36} className="text-indigo-600" />
                    Shopping Cart
                </h1>

                {cartItems.length === 0 ? (
                    <div className={`${glassCard} flex flex-col items-center justify-center p-16 text-center`}>
                        <div className="h-24 w-24 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-6">
                            <ShoppingBag size={48} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
                        <p className="text-slate-500 mb-8 max-w-md">Looks like you haven't added any premium furniture to your rental queue yet.</p>
                        <Link to="/collection" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-colors">
                            Browse Collection
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <div key={item._id} className={`${glassCard} p-6 flex flex-col sm:flex-row items-center gap-6`}>
                                    <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                                        <img src={item.images?.[0] || 'https://via.placeholder.com/150'} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <Link to={`/product/${item._id}`} className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors">
                                            {item.name}
                                        </Link>
                                        <div className="text-sm font-medium text-slate-500 mt-1">
                                            {item.rentalDurationDays} Days Duration
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="text-center">
                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Price</p>
                                            <p className="font-bold text-slate-900">₹{item.price}</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Qty</p>
                                            <p className="font-bold text-slate-900">{item.qty}</p>
                                        </div>
                                        <button 
                                            onClick={() => removeFromCartHandler(item._id)}
                                            className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="lg:col-span-1">
                            <div className={`${glassCard} p-8 sticky top-8`}>
                                <h2 className="text-xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">Order Summary</h2>
                                
                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-slate-600">
                                        <span>Total Items ({cartItems.reduce((acc, item) => acc + item.qty, 0)})</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>Shipping</span>
                                        <span className="font-medium text-green-600">Free</span>
                                    </div>
                                </div>

                                <div className="border-t border-slate-200 pt-6 mb-8">
                                    <div className="flex justify-between items-end">
                                        <span className="text-lg font-bold text-slate-900">Subtotal</span>
                                        <span className="text-3xl font-extrabold text-slate-900">
                                            ₹
                                            {cartItems
                                                .reduce((acc, item) => acc + item.price, 0)
                                                .toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <button 
                                    onClick={checkoutHandler}
                                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-4 rounded-xl font-bold shadow-lg shadow-indigo-600/30 hover:bg-indigo-700 transition-[#000]"
                                >
                                    Proceed To Checkout
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;
