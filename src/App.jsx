import React, { useState, useMemo, useEffect } from 'react';
import { X, User, LogOut, CheckCircle, Loader2 } from 'lucide-react';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import MobileMenu from './components/MobileMenu';
import StoreLocator from './components/StoreLocator';
import AdminDashboard from './components/AdminDashboard';
import ProfileDrawer from './components/ProfileDrawer';
import ProductDetailModal from './components/ProductDetailModal';

const App = () => {
  // --- Core States ---
  const [isAdminView, setIsAdminView] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist')) || []);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) || []);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // --- UI States ---
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Price: Low to High');

  // --- API Calls ---
  useEffect(() => {
    fetch('http://localhost:5001/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error fetching products:", err));

    if (user?.email) {
      fetch(`http://localhost:5001/api/orders?email=${user.email}`)
        .then(res => res.json())
        .then(data => setOrders(data))
        .catch(err => console.error("Error fetching user orders:", err));
    }
  }, [user?.email]);

  // --- Persistence ---
  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem('wishlist', JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem('user', JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem('orders', JSON.stringify(orders)); }, [orders]);

  // --- Handlers ---
  const handleAuth = async (e) => {
    e.preventDefault();
    setIsAuthLoading(true);
    try {
      const res = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: e.target.email.value })
      });
      const data = await res.json();
      setUser(data.user);
      
      // Fetch user orders
      const oRes = await fetch(`http://localhost:5001/api/orders?email=${data.user.email}`);
      const oData = await oRes.json();
      setOrders(oData);

      setActiveDrawer(null);
    } catch (err) {
      console.error("Login error:", err);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const placeOrder = async (formData) => {
    const orderObj = {
      items: cartItems,
      total: cartItems.reduce((acc, item) => acc + (parseInt(item.price.replace(',', '')) * item.quantity), 0),
      shipping: { ...formData, email: user?.email || formData.email },
      date: new Date().toLocaleString()
    };

    try {
      await fetch('http://localhost:5001/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderObj)
      });
      setOrders([orderObj, ...orders]);
      setCartItems([]);
      setActiveDrawer('order-success');
    } catch (err) {
      console.error("Order error:", err);
    }
  };

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item._id === product._id && item.size === product.size);
      if (existing) return prev.map(item => (item._id === product._id && item.size === product.size) ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setActiveDrawer('cart');
    setSelectedProduct(null); // Close detail modal
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item._id === product._id);
      if (exists) return prev.filter(item => item._id !== product._id);
      return [...prev, product];
    });
  };

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory || (selectedCategory === 'Archive' && p.isNew);
      return matchesSearch && matchesCategory;
    });
    if (sortBy === 'Price: Low to High') result.sort((a, b) => parseInt(a.price.replace(',', '')) - parseInt(b.price.replace(',', '')));
    else if (sortBy === 'Price: High to Low') result.sort((a, b) => parseInt(b.price.replace(',', '')) - parseInt(a.price.replace(',', '')));
    return result;
  }, [products, searchQuery, selectedCategory, sortBy]);

  if (isAdminView) return <AdminDashboard onBack={() => setIsAdminView(false)} />;

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-black selection:text-white">
      <AnnouncementBar />
      <Header 
        user={user}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        wishlistCount={wishlist.length}
        onOpenCart={() => setActiveDrawer('cart')}
        onOpenWishlist={() => setActiveDrawer('wishlist')}
        onOpenAuth={() => setActiveDrawer('auth')}
        onOpenProfile={() => setActiveDrawer('profile')}
        onOpenMenu={() => setActiveDrawer('menu')}
        onOpenStore={() => setActiveDrawer('store')}
        onLogout={() => { setUser(null); setOrders([]); setActiveDrawer(null); }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategorySelect={setSelectedCategory}
      />
      
      <CartDrawer 
        isOpen={activeDrawer === 'cart'} 
        onClose={() => setActiveDrawer(null)}
        cartItems={cartItems}
        onUpdateQuantity={(id, size, q) => setCartItems(prev => prev.map(item => (item._id === id && item.size === size) ? { ...item, quantity: Math.max(1, q) } : item))}
        onRemove={(id, size) => setCartItems(prev => prev.filter(item => !(item._id === id && item.size === size)))}
        onCheckout={() => setActiveDrawer('checkout')}
      />

      <WishlistDrawer 
        isOpen={activeDrawer === 'wishlist'}
        onClose={() => setActiveDrawer(null)}
        items={wishlist}
        onAddToCart={(p) => { 
          addToCart(p);
          toggleWishlist(p); // Remove from wishlist when moving to cart
        }}
        onRemove={toggleWishlist}
      />

      <MobileMenu 
        isOpen={activeDrawer === 'menu'}
        onClose={() => setActiveDrawer(null)}
        onSelect={(cat) => { setSelectedCategory(cat); setActiveDrawer(null); }}
      />

      <ProfileDrawer 
        isOpen={activeDrawer === 'profile'}
        onClose={() => setActiveDrawer(null)}
        user={user}
        orders={orders}
      />

      <ProductDetailModal 
        isOpen={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <StoreLocator 
        isOpen={activeDrawer === 'store'}
        onClose={() => setActiveDrawer(null)}
      />

      {/* --- Auth Modal --- */}
      {activeDrawer === 'auth' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full p-8 shadow-2xl relative">
            <button onClick={() => setActiveDrawer(null)} className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"><X size={20} /></button>
            <h2 className="text-xl font-serif mb-2 uppercase tracking-widest text-center">Silhouette ID</h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest text-center mb-8">Access your archive and silhouettes</p>
            <form className="space-y-6" onSubmit={handleAuth}>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Email Address</label>
                <input name="email" type="email" placeholder="name@silhouettes.com" className="w-full border-b border-gray-200 py-3 focus:border-black outline-none text-sm bg-transparent" required />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Password</label>
                <input type="password" placeholder="••••••••" className="w-full border-b border-gray-200 py-3 focus:border-black outline-none text-sm bg-transparent" required />
              </div>
              <button type="submit" disabled={isAuthLoading} className="w-full btn-primary flex items-center justify-center">
                {isAuthLoading ? <Loader2 className="animate-spin mr-2" size={16} /> : 'Continue'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* --- Checkout Modal --- */}
      {activeDrawer === 'checkout' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white max-w-lg w-full p-8 shadow-2xl relative">
            <button onClick={() => setActiveDrawer(null)} className="absolute top-4 right-4"><X size={24} /></button>
            <h2 className="text-xl font-serif mb-6 uppercase tracking-widest">Shipping Details</h2>
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              placeOrder(Object.fromEntries(formData));
            }}>
              <div className="grid grid-cols-2 gap-4">
                <input name="firstName" type="text" placeholder="First Name" className="border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required />
                <input name="lastName" type="text" placeholder="Last Name" className="border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required />
              </div>
              <input name="email" type="email" placeholder="Email" defaultValue={user?.email || ''} className="w-full border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required />
              <input name="address" type="text" placeholder="Complete Shipping Address" className="w-full border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required />
              <div className="grid grid-cols-2 gap-4">
                <select name="city" className="border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required>
                  <option value="">Select City</option>
                  <option>Karachi</option><option>Lahore</option><option>Islamabad</option>
                </select>
                <input name="phone" type="tel" placeholder="Phone Number" className="border-b border-gray-300 py-2 focus:border-black outline-none text-sm bg-transparent" required />
              </div>
              <button type="submit" className="w-full btn-primary mt-6">Confirm Order</button>
            </form>
          </div>
        </div>
      )}

      {/* --- Order Success Modal --- */}
      {activeDrawer === 'order-success' && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white max-w-sm w-full p-10 text-center shadow-2xl">
            <CheckCircle className="text-green-600 mx-auto mb-6" size={48} strokeWidth={1} />
            <h2 className="text-xl font-serif mb-4 uppercase tracking-widest">Order Confirmed</h2>
            <button onClick={() => setActiveDrawer(null)} className="w-full btn-primary">Continue Shopping</button>
          </div>
        </div>
      )}

      <main className="flex-grow">
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <img src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" alt="Hero" className="absolute inset-0 w-full h-full object-cover brightness-75 scale-105 animate-slow-zoom" />
          <div className="relative z-10 text-center text-white space-y-6 px-4">
            <h1 className="text-4xl md:text-6xl font-serif tracking-[0.2em] mb-4">Autumn Archive</h1>
            <button onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })} className="bg-white text-black px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-medium transition-all hover:bg-black hover:text-white">Explore Gallery</button>
          </div>
        </section>

        <div className="border-b border-gray-100 bg-white sticky top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center text-[10px] uppercase tracking-[0.2em]">
            <div className="flex space-x-8">
              {['All', 'Men', 'Woman', 'Archive'].map(cat => (
                <span key={cat} onClick={() => setSelectedCategory(cat)} className={`cursor-pointer ${selectedCategory === cat ? 'text-black border-b border-black' : 'text-gray-400'}`}>{cat}</span>
              ))}
            </div>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} isWishlisted={wishlist.some(item => item._id === product._id)} onAddToCart={() => setSelectedProduct(product)} onToggleWishlist={() => toggleWishlist(product)} />
            ))}
          </div>
        </section>
      </main>
      <Footer onCategorySelect={setSelectedCategory} onOpenStore={() => setActiveDrawer('store')} onOpenAdmin={() => setIsAdminView(true)} />
    </div>
  );
};

export default App;
