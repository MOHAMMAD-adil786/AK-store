import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';

const ProductDetailModal = ({ product, isOpen, onClose, onAddToCart }) => {
  const sizes = product?.sizes && product.sizes.length > 0 ? product.sizes : ['XS', 'S', 'M', 'L', 'XL'];
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  
  // Update selected size when product changes
  React.useEffect(() => {
    if (sizes.length > 0) setSelectedSize(sizes[0]);
  }, [product]);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110] flex items-center justify-center p-4">
      <div className="bg-white max-w-4xl w-full flex flex-col md:flex-row shadow-2xl relative animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-black hover:text-white transition-all">
          <X size={20} />
        </button>

        {/* Left: Image Gallery (Single for now) */}
        <div className="w-full md:w-1/2 aspect-[3/4] bg-gray-100 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Details */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
          <div className="flex-grow space-y-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-2">{product.category}</p>
              <h2 className="text-2xl font-serif tracking-widest uppercase mb-4">{product.name}</h2>
              <p className="text-xl font-light">{product.price} PKR</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-widest font-bold">Select Size</span>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 cursor-pointer hover:text-black">Size Guide</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-[10px] border transition-all ${selectedSize === size ? 'bg-black text-white border-black' : 'border-gray-200 hover:border-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-gray-500 leading-relaxed font-light">
                This silhouette is crafted from premium materials, featuring a tailored fit that embodies the essence of the archive. Perfect for versatile styling across seasons.
              </p>
              <div className="space-y-2">
                <div className="flex items-center text-[10px] uppercase tracking-widest text-gray-400">
                  <ChevronRight size={12} className="mr-2" /> 100% Organic Fabric
                </div>
                <div className="flex items-center text-[10px] uppercase tracking-widest text-gray-400">
                  <ChevronRight size={12} className="mr-2" /> Hand-Finished Details
                </div>
                <div className="flex items-center text-[10px] uppercase tracking-widest text-gray-400">
                  <ChevronRight size={12} className="mr-2" /> Sustainable Production
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onAddToCart({ ...product, size: selectedSize })}
            className="w-full btn-primary py-5 mt-12 group flex items-center justify-center"
          >
            Add to Archive Bag
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
