import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemove, onCheckout }) => {
  const subtotal = cartItems.reduce((acc, item) => {
    const price = parseInt(item.price.replace(',', ''));
    return acc + (price * item.quantity);
  }, 0);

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
              Shopping Bag <span className="ml-2 text-gray-400 font-light">({cartItems.length})</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-grow overflow-y-auto p-6 space-y-8">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
                <ShoppingBag size={48} className="text-gray-200" strokeWidth={1} />
                <p className="text-sm text-gray-500 font-light tracking-wide">Your shopping bag is empty.</p>
                <button onClick={onClose} className="btn-primary mt-4">Start Shopping</button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={`${item._id}-${item.size}`} className="flex space-x-4">
                  <div className="w-24 h-32 bg-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-light tracking-wide">{item.name}</h3>
                      <button onClick={() => onRemove(item._id, item.size)} className="text-gray-400 hover:text-black transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">{item.category} • Size: {item.size}</p>
                    <div className="flex justify-between items-end pt-2">
                      <div className="flex items-center border border-gray-200 rounded-sm">
                        <button 
                          onClick={() => onUpdateQuantity(item._id, item.size, item.quantity - 1)}
                          className="p-1 hover:bg-gray-50 disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item._id, item.size, item.quantity + 1)}
                          className="p-1 hover:bg-gray-50"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="text-sm font-medium">{item.price} PKR</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-gray-100 space-y-4 bg-gray-50">
              <div className="flex justify-between items-center uppercase tracking-widest text-xs font-bold">
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString()} PKR</span>
              </div>
              <p className="text-[10px] text-gray-400 font-light tracking-wide">Shipping and taxes calculated at checkout.</p>
              <button 
                onClick={onCheckout}
                className="w-full py-4 bg-black text-white text-[10px] uppercase tracking-[0.3em] font-medium hover:bg-gray-900 transition-colors"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
