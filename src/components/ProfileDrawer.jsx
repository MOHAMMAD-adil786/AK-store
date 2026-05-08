import React from 'react';
import { X, Package, Clock, ChevronRight } from 'lucide-react';

const ProfileDrawer = ({ isOpen, onClose, user, orders }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-sm uppercase tracking-widest font-bold flex items-center">
              Account Overview
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto">
            {/* User Info */}
            <div className="p-8 text-center bg-gray-50/50">
              <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center text-2xl font-serif mx-auto mb-4">
                {user?.name?.[0]}
              </div>
              <h3 className="text-lg font-serif tracking-wide">{user?.name}</h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{user?.email}</p>
            </div>

            {/* Orders Section */}
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold">Order History</h4>
                <span className="text-[10px] text-gray-400">{orders.length} total</span>
              </div>

              {orders.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <Package className="mx-auto text-gray-200" size={32} strokeWidth={1} />
                  <p className="text-xs text-gray-400 font-light italic">No orders found in your archive.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order, i) => (
                    <div key={i} className="p-4 border border-gray-100 rounded-lg group hover:border-black transition-colors cursor-pointer">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="text-[10px] font-bold">ORDER #{order._id?.slice(-6).toUpperCase() || 'NEW'}</p>
                          <p className="text-[8px] text-gray-400 mt-1 uppercase tracking-widest">{order.date}</p>
                        </div>
                        <span className="text-[8px] uppercase tracking-widest px-2 py-1 bg-gray-50 rounded-full font-bold">Processing</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {order.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="w-8 h-10 bg-gray-100 flex-shrink-0">
                            <img src={item.image} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <div className="w-8 h-10 bg-gray-50 flex items-center justify-center text-[8px] text-gray-400">
                            +{order.items.length - 3}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-center">
                        <span className="text-[10px] font-medium">{order.total.toLocaleString()} PKR</span>
                        <ChevronRight size={14} className="text-gray-300" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-100">
            <button className="w-full py-4 border border-black text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-black hover:text-white transition-all">
              Edit Account Details
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileDrawer;
