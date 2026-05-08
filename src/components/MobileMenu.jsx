import React from 'react';
import { X, ChevronRight } from 'lucide-react';

const MobileMenu = ({ isOpen, onClose, onSelect }) => {
  const menuItems = ['Men', 'Woman', 'Archive'];

  return (
    <>
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed left-0 top-0 h-full w-full max-w-[280px] bg-white z-[70] shadow-2xl transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex justify-end">
            <button onClick={onClose} className="p-2"><X size={24} /></button>
          </div>
          
          <nav className="px-6 py-8 space-y-8">
            <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold mb-4">Collections</h2>
            {menuItems.map((item) => (
              <button 
                key={item} 
                onClick={() => onSelect(item)}
                className="flex items-center justify-between w-full text-lg font-serif tracking-widest border-b border-gray-100 pb-4"
              >
                {item} <ChevronRight size={16} className="text-gray-300" />
              </button>
            ))}
          </nav>

          <div className="mt-auto p-6 bg-gray-50 space-y-4">
            <a href="#" className="block text-[10px] uppercase tracking-widest font-bold">About Narrative</a>
            <a href="#" className="block text-[10px] uppercase tracking-widest font-bold">Store Locator</a>
            <a href="#" className="block text-[10px] uppercase tracking-widest font-bold">Socials</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
