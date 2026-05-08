import React from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';

const WishlistDrawer = ({ isOpen, onClose, items, onAddToCart, onRemove }) => {
  return (
    <>
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-sm uppercase tracking-widest font-bold flex items-center">
              Saved Styles <span className="ml-2 text-gray-400 font-light">({items.length})</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-8">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center space-y-4 text-center">
                <Heart size={48} className="text-gray-200" strokeWidth={1} />
                <p className="text-sm text-gray-500 font-light tracking-wide">Your wishlist is unwritten.</p>
                <button onClick={onClose} className="btn-primary mt-4">Explore Collection</button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex space-x-4">
                  <div className="w-24 h-32 bg-gray-100 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-light tracking-wide">{item.name}</h3>
                      <button onClick={() => onRemove(item)} className="text-gray-400 hover:text-black transition-colors"><X size={14} /></button>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">{item.category}</p>
                    <p className="text-sm font-medium">{item.price} PKR</p>
                    <button 
                      onClick={() => { onAddToCart(item); onRemove(item); }}
                      className="flex items-center text-[10px] uppercase tracking-widest font-bold pt-2 hover:underline"
                    >
                      <ShoppingBag size={12} className="mr-2" /> Move to Bag
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default WishlistDrawer;
