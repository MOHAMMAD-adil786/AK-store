import React from 'react';
import { Plus, Heart } from 'lucide-react';

const ProductCard = ({ product, isWishlisted, onAddToCart, onToggleWishlist }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Actions */}
        <div className="absolute bottom-4 right-4 flex flex-col space-y-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleWishlist(); }}
            className={`p-3 rounded-full backdrop-blur transition-all ${isWishlisted ? 'bg-red-800 text-white' : 'bg-white/90 hover:bg-black hover:text-white'}`}
          >
            <Heart size={18} strokeWidth={1.5} fill={isWishlisted ? "currentColor" : "none"} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(); }}
            className="p-3 rounded-full bg-white/90 backdrop-blur hover:bg-black hover:text-white transition-all"
          >
            <Plus size={18} strokeWidth={1.5} />
          </button>
        </div>

        {product.isNew && (
          <span className="absolute top-4 left-4 bg-black text-white text-[8px] uppercase tracking-widest px-2 py-1">New Archive</span>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">{product.category}</p>
        <h3 className="text-sm font-light tracking-wide group-hover:underline decoration-gray-300 underline-offset-4">{product.name}</h3>
        <p className="text-sm font-medium">{product.price} PKR</p>
      </div>
    </div>
  );
};

export default ProductCard;
