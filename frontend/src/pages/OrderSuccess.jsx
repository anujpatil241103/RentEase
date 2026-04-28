import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGetOrderDetailsQuery } from '../redux/slices/ordersApiSlice';
import { useCreateReviewMutation } from '../redux/slices/productsApiSlice';
import { CheckCircle, Package, Truck, MapPin, CreditCard, Calendar, Star, X, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const OrderSuccess = () => {
    const { id: orderId } = useParams();
    const navigate = useNavigate();

    const { data: order, isLoading, error } = useGetOrderDetailsQuery(orderId);

    const [createReview, { isLoading: submittingReview }] = useCreateReviewMutation();
    const [reviewModalOpen, setReviewModalOpen] = useState(false);
    const [reviewProductId, setReviewProductId] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    const openReviewModal = (productId) => {
        setReviewProductId(productId);
        setRating(5);
        setComment('');
        setReviewModalOpen(true);
    };

    const submitReviewHandler = async (e) => {
        e.preventDefault();
        try {
            await createReview({
                productId: reviewProductId,
                rating,
                comment,
            }).unwrap();
            toast.success('Review submitted successfully!');
            setReviewModalOpen(false);
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <p className="text-slate-600 font-medium">Loading your confirmation...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
                <p className="text-red-500 font-bold mb-4">Could not load order details.</p>
                <button onClick={() => navigate('/collection')} className="text-indigo-600 font-medium hover:underline">Return to Collection</button>
            </div>
        );
    }

    const deliveryDateObj = order.deliveryDate ? new Date(order.deliveryDate) : new Date(Date.now() + 10 * 24 * 60 * 60 * 1000);
    const dateFormatted = deliveryDateObj.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="min-h-screen bg-slate-50 pt-16 pb-24 font-sans px-4">
            <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100">
                    
                    {/* Header Banner */}
                    <div className="bg-green-50 px-8 py-12 text-center border-b border-green-100">
                        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                            <CheckCircle className="text-green-600" size={40} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-green-900 mb-2">
                            {order.paymentMethod === 'Cash on Delivery' ? 'Order Placed Successfully!' : 'Payment Verified & Order Placed!'}
                        </h1>
                        <p className="text-green-700 font-medium max-w-md mx-auto">
                            🎉 Thank you for your order! {order.paymentMethod === 'Cash on Delivery' ? 'Your Cash on Delivery order is confirmed and your furniture will be dispatched shortly.' : 'Payment has been processed and your furniture will be dispatched shortly.'}
                        </p>
                    </div>

                    {/* Content Section */}
                    <div className="p-8 md:p-12 space-y-10">
                        
                        {/* Delivery Estimate Box */}
                        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6 flex items-start gap-4">
                            <Truck className="text-indigo-600 shrink-0 mt-1" size={28} />
                            <div>
                                <h3 className="font-bold text-indigo-900 text-lg">Estimated Delivery</h3>
                                <p className="text-indigo-700 flex items-center gap-2 mt-1">
                                    <Calendar size={16} /> {dateFormatted}
                                </p>
                                <p className="text-sm text-indigo-600/80 mt-2 font-medium">🚚 Your order will arrive within 10 days guaranteed.</p>
                            </div>
                        </div>

                        {/* Order Summary Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            
                            {/* Left Col: Details */}
                            <div className="space-y-6">
                                <div>
                                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">
                                        <Package size={16} /> Order Details
                                    </h4>
                                    <p className="text-slate-900 font-medium"><span className="text-slate-500 mr-2">ID:</span> {order._id}</p>
                                    <p className="text-slate-900 font-medium mt-2"><span className="text-slate-500 mr-2">Status:</span> 
                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-800 ml-1">
                                            {order.status}
                                        </span>
                                    </p>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">
                                        <CreditCard size={16} /> Payment
                                    </h4>
                                    <p className="text-slate-900 font-medium"><span className="text-slate-500 mr-2">Method:</span> {order.paymentMethod}</p>
                                    <p className="text-slate-900 font-medium mt-2"><span className="text-slate-500 mr-2">Amount Paid:</span> ₹{order.totalPrice.toLocaleString()}</p>
                                </div>
                            </div>

                            {/* Right Col: Address */}
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">
                                    <MapPin size={16} /> Delivery Address
                                </h4>
                                <div className="text-slate-700 font-medium leading-relaxed">
                                    <p>{order.shippingAddress.address}</p>
                                    <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                                    <p>{order.shippingAddress.country}</p>
                                </div>
                            </div>
                        </div>

                        <hr className="border-slate-100" />

                        {/* Items List */}
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-4">Purchased Items</h4>
                            <div className="space-y-4">
                                {order.orderItems.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-4 bg-white border border-slate-100 rounded-xl p-3 shadow-sm shadow-slate-200/20">
                                        <img src={item.image || item.images?.[0]} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-slate-100" />
                                        <div className="flex-1">
                                            <p className="font-bold text-slate-900">{item.name}</p>
                                            <p className="text-sm text-slate-500">Qty: {item.qty} &bull; {item.rentalDurationDays} Days</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-2 pr-4">
                                            <div className="font-bold text-slate-900">
                                                ₹{item.price.toLocaleString()}
                                            </div>
                                            {order.status === 'Delivered' && (
                                                <button 
                                                    onClick={() => openReviewModal(item.product)}
                                                    className="text-xs bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-1 rounded-md font-bold transition-colors"
                                                >
                                                    Rate Item
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Footer Actions */}
                    <div className="bg-slate-50 px-8 py-6 border-t border-slate-100 flex justify-center">
                        <Link to="/collection" className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-colors">
                            Continue Shopping
                        </Link>
                    </div>

                </div>
            </div>

            {/* Review Modal Override */}
            {reviewModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/40 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col hover:-translate-y-1 transition-transform animate-in slide-in-from-bottom-4 duration-300">
                        <div className="px-6 py-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
                            <h3 className="font-bold text-zinc-900 flex items-center gap-2"><Star size={18} className="text-amber-400 fill-amber-400" /> Object Feedback</h3>
                            <button onClick={() => setReviewModalOpen(false)} className="text-zinc-400 hover:text-red-500 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={submitReviewHandler} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-zinc-700 mb-2">Rating Array Constraint</label>
                                <select 
                                    className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-zinc-900 outline-none bg-zinc-50"
                                    value={rating}
                                    onChange={(e) => setRating(Number(e.target.value))}
                                >
                                    <option value="5">5 - Excellent (Outstanding)</option>
                                    <option value="4">4 - Very Good (Minor Issues)</option>
                                    <option value="3">3 - Good (Average)</option>
                                    <option value="2">2 - Fair (Below Expectations)</option>
                                    <option value="1">1 - Poor (Unusable)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-zinc-700 mb-2">Experience Review</label>
                                <textarea 
                                    required
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-zinc-900 outline-none bg-zinc-50 resize-none"
                                    placeholder="Write your direct sentiment here..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                disabled={submittingReview}
                                className="w-full bg-zinc-900 text-white font-bold py-3 rounded-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                            >
                                {submittingReview ? <Loader2 size={18} className="animate-spin" /> : null} Submit Assessment
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderSuccess;
