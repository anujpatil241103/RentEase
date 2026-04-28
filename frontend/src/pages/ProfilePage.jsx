import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useProfileMutation } from '../redux/slices/usersApiSlice';
import { useGetMyOrdersQuery } from '../redux/slices/ordersApiSlice';
import { setCredentials } from '../redux/slices/authSlice';
import { toast } from 'react-toastify';
import { UserCircle, MapPin, Package, Loader2, Star, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCreateReviewMutation } from '../redux/slices/productsApiSlice';

const ProfilePage = () => {
    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);

    const [activeTab, setActiveTab] = useState('info');

    // Form States
    const [name, setName] = useState(userInfo?.name || '');
    const [email, setEmail] = useState(userInfo?.email || '');
    const [phone, setPhone] = useState(userInfo?.phone || '');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [addressLine, setAddressLine] = useState(userInfo?.address?.addressLine || '');
    const [city, setCity] = useState(userInfo?.address?.city || '');
    const [stateLocale, setStateLocale] = useState(userInfo?.address?.state || '');
    const [pincode, setPincode] = useState(userInfo?.address?.pincode || '');

    const [updateProfile, { isLoading: isUpdating }] = useProfileMutation();
    const { data: orders, isLoading: loadingOrders, error: errorOrders } = useGetMyOrdersQuery();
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

    const submitProfileHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            return toast.error('Passwords do not match');
        }
        try {
            const res = await updateProfile({
                _id: userInfo._id,
                name,
                email,
                phone,
                password,
            }).unwrap();
            dispatch(setCredentials({ ...res }));
            toast.success('Profile Information Updated Successfully');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    const submitAddressHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await updateProfile({
                _id: userInfo._id,
                address: {
                    addressLine,
                    city,
                    state: stateLocale,
                    pincode,
                }
            }).unwrap();
            dispatch(setCredentials({ ...res }));
            toast.success('Shipping Address Updated Successfully');
        } catch (err) {
            toast.error(err?.data?.message || err.error);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans pt-12 pb-24">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Account Settings</h1>
                    <p className="text-slate-500 mt-2">Manage your explicit portal details and payment logs securely.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar Tabs */}
                    <div className="md:w-1/4">
                        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden sticky top-24">
                            <ul className="divide-y divide-slate-100 flex flex-col">
                                <li>
                                    <button 
                                        className={`w-full text-left px-6 py-4 flex items-center gap-3 font-medium transition-colors ${activeTab === 'info' ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'}`}
                                        onClick={() => setActiveTab('info')}
                                    >
                                        <UserCircle size={20} /> Personal Info
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        className={`w-full text-left px-6 py-4 flex items-center gap-3 font-medium transition-colors ${activeTab === 'address' ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'}`}
                                        onClick={() => setActiveTab('address')}
                                    >
                                        <MapPin size={20} /> My Address
                                    </button>
                                </li>
                                <li>
                                    <button 
                                        className={`w-full text-left px-6 py-4 flex items-center gap-3 font-medium transition-colors ${activeTab === 'orders' ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-600' : 'text-slate-600 hover:bg-slate-50 border-l-4 border-transparent'}`}
                                        onClick={() => setActiveTab('orders')}
                                    >
                                        <Package size={20} /> Order History
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Main Content Pane */}
                    <div className="md:w-3/4">
                        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-8 sm:p-10 transition-all">
                            
                            {/* Tab: Profile Info */}
                            {activeTab === 'info' && (
                                <form onSubmit={submitProfileHandler} className="space-y-6 animate-in fade-in duration-300">
                                    <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">Personal Details</h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={name} onChange={(e) => setName(e.target.value)} required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                                            <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={phone} onChange={(e) => setPhone(e.target.value)} />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                            <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Change Password</label>
                                            <input type="password" placeholder="Leave blank to keep current" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 transition-shadow bg-slate-50 focus:bg-white placeholder:text-slate-400" value={password} onChange={(e) => setPassword(e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm Password</label>
                                            <input type="password" placeholder="Re-enter new password" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 transition-shadow bg-slate-50 focus:bg-white placeholder:text-slate-400" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="pt-4 flex justify-end">
                                        <button type="submit" disabled={isUpdating} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center gap-2">
                                            {isUpdating ? <Loader2 className="animate-spin" size={18} /> : null} Save Changes
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Tab: Address */}
                            {activeTab === 'address' && (
                                <form onSubmit={submitAddressHandler} className="space-y-6 animate-in fade-in duration-300">
                                    <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">Default Shipping Address</h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Street Address</label>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={addressLine} onChange={(e) => setAddressLine(e.target.value)} placeholder="123 Main St, Apartment block" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={city} onChange={(e) => setCity(e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">State</label>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={stateLocale} onChange={(e) => setStateLocale(e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">Pincode</label>
                                            <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-shadow bg-slate-50 focus:bg-white" value={pincode} onChange={(e) => setPincode(e.target.value)} />
                                        </div>
                                    </div>
                                    <div className="pt-4 flex justify-end">
                                        <button type="submit" disabled={isUpdating} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center gap-2">
                                            {isUpdating ? <Loader2 className="animate-spin" size={18} /> : null} Update Address
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Tab: Orders */}
                            {activeTab === 'orders' && (
                                <div className="space-y-6 animate-in fade-in duration-300">
                                    <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4 mb-6">Order History</h2>
                                    
                                    {loadingOrders ? (
                                        <div className="text-indigo-600 font-medium flex items-center gap-2 py-10"><Loader2 className="animate-spin" size={20} /> Fetching Records...</div>
                                    ) : errorOrders ? (
                                        <div className="bg-red-50 text-red-500 font-medium p-4 rounded-xl border border-red-100">Failure bridging order logs. Please try again.</div>
                                    ) : orders.length === 0 ? (
                                        <div className="py-20 text-center">
                                            <Package className="mx-auto text-slate-300 mb-4" size={48} />
                                            <h3 className="text-xl font-bold text-slate-900 mb-2">No active rentals yet</h3>
                                            <p className="text-slate-500 mb-6">Browse our dynamic catalog and lease your first premium setup.</p>
                                            <Link to="/collection" className="text-indigo-600 font-bold hover:underline">Explore Collection &rarr;</Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {orders.map((order) => (
                                                <div key={order._id} className="border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow bg-slate-50/50">
                                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                                                        <div>
                                                            <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-1">Order Tag</p>
                                                            <p className="font-mono text-sm text-slate-900">{order._id}</p>
                                                        </div>
                                                        <div className="flex gap-2">
                                                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 border border-indigo-200">₹{order.totalPrice}</span>
                                                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border ${order.status === 'Delivered' ? 'bg-green-100 text-green-800 border-green-200' : order.status === 'Pending' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-blue-100 text-blue-800 border-blue-200'}`}>
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="border-t border-slate-200 pt-4 mb-4 flex gap-4 overflow-x-auto pb-2">
                                                        {order.orderItems.map((item, idx) => (
                                                            <div key={idx} className="shrink-0 flex items-center gap-3 pr-4 border-r border-slate-200 last:border-0">
                                                                <img src={item.image || item.images?.[0]} className="w-12 h-12 rounded object-cover border border-slate-200" alt={item.name} />
                                                                <div className="w-32 truncate">
                                                                    <p className="text-sm font-bold text-slate-900 truncate">{item.name}</p>
                                                                    <div className="flex justify-between items-center mt-1">
                                                                        <p className="text-xs text-slate-500">Qty: {item.qty}</p>
                                                                        {order.status === 'Delivered' && (
                                                                            <button 
                                                                                onClick={() => openReviewModal(item.product)}
                                                                                className="text-[10px] bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-2 py-0.5 rounded font-bold transition-colors"
                                                                            >
                                                                                Rate
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="flex justify-between items-center mt-2">
                                                        <div className="text-xs font-medium text-slate-500">
                                                            {order.deliveryDate ? `Est. Delivery: ${new Date(order.deliveryDate).toLocaleDateString()}` : 'Configuring logistics...'}
                                                        </div>
                                                        <Link to={`/order-success/${order._id}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                                                            View Receipt
                                                        </Link>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                        </div>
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

export default ProfilePage;
