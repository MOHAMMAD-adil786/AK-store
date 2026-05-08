import React, { useState, useEffect } from 'react';
import { Package, ShoppingCart, Plus, ArrowLeft, Loader2, Trash2 } from 'lucide-react';

const AdminDashboard = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ total_products: 0, total_orders: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [pRes, oRes, sRes] = await Promise.all([
        fetch('http://localhost:5001/api/products'),
        fetch('http://localhost:5001/api/orders'),
        fetch('http://localhost:5001/api/stats')
      ]);
      const [pData, oData, sData] = await Promise.all([pRes.json(), oRes.json(), sRes.json()]);
      setProducts(pData);
      setOrders(oData);
      setStats(sData);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.target);
    const productData = {
      name: formData.get('name'),
      category: formData.get('category'),
      price: formData.get('price'),
      image: formData.get('image'),
      sizes: formData.get('sizes')?.split(',').map(s => s.trim()) || ['M'],
      isNew: true
    };

    try {
      const url = editingProduct 
        ? `http://localhost:5001/api/products/${editingProduct._id}`
        : 'http://localhost:5001/api/products';
      
      const method = editingProduct ? 'PUT' : 'POST';

      await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      fetchData();
      e.target.reset();
      setEditingProduct(null);
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRemoveProduct = async (id) => {
    if (!window.confirm("Are you sure you want to remove this silhouette?")) return;
    try {
      await fetch(`http://localhost:5001/api/products/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 py-6 px-8 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-6">
          <button onClick={onBack} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><ArrowLeft size={20} /></button>
          <h1 className="text-xl font-serif tracking-widest uppercase">Console</h1>
        </div>
        <div className="flex space-x-4">
          <div className="bg-gray-100 px-4 py-2 rounded-lg flex items-center space-x-2">
            <Package size={14} className="text-gray-400" />
            <span className="text-[10px] uppercase tracking-widest font-bold">{stats.total_products} Products</span>
          </div>
          <div className="bg-gray-100 px-4 py-2 rounded-lg flex items-center space-x-2">
            <ShoppingCart size={14} className="text-gray-400" />
            <span className="text-[10px] uppercase tracking-widest font-bold">{stats.total_orders} Orders</span>
          </div>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-100 p-6 flex flex-col space-y-2">
          <button 
            onClick={() => setActiveTab('products')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all ${activeTab === 'products' ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <Package size={16} /> <span>Inventory</span>
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all ${activeTab === 'orders' ? 'bg-black text-white shadow-lg' : 'text-gray-400 hover:bg-gray-50'}`}
          >
            <ShoppingCart size={16} /> <span>Live Orders</span>
          </button>
        </aside>

        {/* Content */}
        <main className="flex-grow overflow-y-auto p-10">
          {isLoading ? (
            <div className="h-full flex items-center justify-center">
              <Loader2 className="animate-spin text-gray-200" size={48} />
            </div>
          ) : activeTab === 'products' ? (
            <div className="max-w-4xl mx-auto space-y-12">
              <section className="bg-white p-8 border border-gray-100 shadow-sm rounded-xl">
                <h2 className="text-sm uppercase tracking-[0.3em] font-bold mb-8 flex items-center">
                  <Plus size={18} className="mr-3" /> {editingProduct ? 'Edit Silhouette' : 'Add New Silhouette'}
                </h2>
                <form 
                  key={editingProduct?._id || 'new'}
                  onSubmit={handleProductSubmit} 
                  className="grid grid-cols-2 gap-6"
                >
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Name</label>
                    <input name="name" defaultValue={editingProduct?.name || ''} placeholder="E.g. Linen Atelier Shirt" className="w-full border-b border-gray-200 py-2 focus:border-black outline-none text-sm bg-transparent" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Category</label>
                    <select name="category" defaultValue={editingProduct?.category || 'Men'} className="w-full border-b border-gray-200 py-2 focus:border-black outline-none text-sm bg-transparent" required>
                      <option>Men</option>
                      <option>Woman</option>
                      <option>Archive</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Price (PKR)</label>
                    <input name="price" type="text" defaultValue={editingProduct?.price || ''} placeholder="2,100" className="w-full border-b border-gray-200 py-2 focus:border-black outline-none text-sm bg-transparent" required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Sizes (Comma separated)</label>
                    <input name="sizes" defaultValue={editingProduct?.sizes?.join(', ') || 'XS, S, M, L, XL'} placeholder="XS, S, M, L, XL" className="w-full border-b border-gray-200 py-2 focus:border-black outline-none text-sm bg-transparent" required />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <label className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Image URL</label>
                    <input name="image" defaultValue={editingProduct?.image || ''} placeholder="https://unsplash.com/..." className="w-full border-b border-gray-200 py-2 focus:border-black outline-none text-sm bg-transparent" required />
                  </div>
                  <div className="col-span-2 flex space-x-4 pt-4">
                    <button type="submit" disabled={isSubmitting} className="flex-grow btn-primary flex items-center justify-center">
                      {isSubmitting ? <Loader2 className="animate-spin mr-2" size={16} /> : (editingProduct ? 'Update Silhouette' : 'Publish to Store')}
                    </button>
                    {editingProduct && (
                      <button 
                        type="button" 
                        onClick={() => setEditingProduct(null)}
                        className="px-6 py-3 border border-gray-200 text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </section>

              <section className="space-y-6">
                <h2 className="text-sm uppercase tracking-[0.3em] font-bold">Current Inventory</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map((p) => (
                    <div key={p._id} className="bg-white p-4 border border-gray-100 flex items-center space-x-4 rounded-lg group">
                      <div className="w-16 h-20 bg-gray-50 flex-shrink-0">
                        <img src={p.image} className="w-full h-full object-cover rounded" alt={p.name} />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-sm font-light tracking-wide">{p.name}</h3>
                        <p className="text-[8px] uppercase tracking-widest text-gray-400 mt-1">{p.category} • {p.price} PKR</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            setEditingProduct(p);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="p-2 text-gray-300 hover:text-black transition-colors"
                        >
                          <Plus size={16} className="rotate-45" /> {/* Using Plus as a placeholder for edit or just a generic icon */}
                        </button>
                        <button 
                          onClick={() => handleRemoveProduct(p._id)}
                          className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-8">
              <h2 className="text-sm uppercase tracking-[0.3em] font-bold">Active Orders</h2>
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="bg-white p-20 text-center border border-gray-100 rounded-xl">
                    <p className="text-gray-400 text-xs uppercase tracking-[0.2em]">No orders recorded yet.</p>
                  </div>
                ) : (
                  orders.map((o) => (
                    <div key={o._id} className="bg-white p-6 border border-gray-100 rounded-xl shadow-sm space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Order #{o._id?.slice(-6)}</p>
                          <p className="text-[8px] text-gray-400 mt-1 uppercase tracking-widest">{o.date}</p>
                        </div>
                        <span className="bg-yellow-50 text-yellow-700 text-[8px] uppercase tracking-widest px-3 py-1 rounded-full font-bold">Processing</span>
                      </div>
                      <div className="border-t border-gray-50 pt-4 grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <p className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Customer</p>
                          <p className="text-sm font-light">{o.shipping?.firstName} {o.shipping?.lastName}</p>
                          <p className="text-xs text-gray-500">{o.shipping?.address}, {o.shipping?.city}</p>
                          <p className="text-[10px] font-bold text-black pt-1">{o.shipping?.phone}</p>
                        </div>
                        <div className="space-y-2">
                          <p className="text-[8px] uppercase tracking-widest font-bold text-gray-400">Items</p>
                          {o.items?.map((item, i) => (
                            <p key={i} className="text-xs font-light tracking-wide">
                              {item.quantity}x {item.name} 
                              <span className="ml-2 px-1.5 py-0.5 bg-gray-100 rounded text-[8px] uppercase font-bold">{item.size}</span>
                            </p>
                          ))}
                          <p className="text-sm font-bold pt-2 border-t border-gray-50">{o.total?.toLocaleString()} PKR</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
