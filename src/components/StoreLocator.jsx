import React from 'react';
import { X, MapPin, Phone, Clock } from 'lucide-react';

const StoreLocator = ({ isOpen, onClose }) => {
  const stores = [
    {
      city: "Karachi",
      name: "Silhouette Studio - Dolmen Mall",
      address: "2nd Floor, Dolmen Mall Clifton, Marine Drive, Block 4, Karachi.",
      phone: "+92 21 35294251",
      hours: "11:00 AM - 10:00 PM"
    },
    {
      city: "Lahore",
      name: "Silhouette Flagship - Gulberg",
      address: "M.M Alam Road, Gulberg III, Lahore, Punjab.",
      phone: "+92 42 35759142",
      hours: "11:00 AM - 11:00 PM"
    },
    {
      city: "Islamabad",
      name: "Silhouette Atelier - Centaurus",
      address: "Level 1, The Centaurus Mall, Jinnah Avenue, Islamabad.",
      phone: "+92 51 2701432",
      hours: "11:00 AM - 10:00 PM"
    }
  ];

  return (
    <>
      <div className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-[110] shadow-2xl transition-transform duration-500 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h2 className="text-sm uppercase tracking-[0.3em] font-bold">Find Silhouette</h2>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors"><X size={20} /></button>
          </div>

          <div className="flex-grow overflow-y-auto p-8 space-y-10">
            {stores.map((store, i) => (
              <div key={i} className="space-y-4 group">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase tracking-widest bg-black text-white px-2 py-0.5">{store.city}</span>
                </div>
                <h3 className="text-lg font-serif tracking-wide group-hover:text-gray-600 transition-colors">{store.name}</h3>
                <div className="space-y-3 text-sm text-gray-500 font-light leading-relaxed">
                  <div className="flex items-start">
                    <MapPin size={16} className="mr-3 shrink-0 mt-1" />
                    <span>{store.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone size={16} className="mr-3 shrink-0" />
                    <span>{store.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="mr-3 shrink-0" />
                    <span>{store.hours}</span>
                  </div>
                </div>
                <button className="text-[10px] uppercase tracking-widest font-bold border-b border-black pb-1 hover:border-gray-300 transition-colors">
                  Get Directions
                </button>
              </div>
            ))}
          </div>

          <div className="p-8 border-t border-gray-100 text-center">
            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-2">Can't find a location?</p>
            <p className="text-sm font-serif italic italic">"Bringing silhouettes to your doorstep, nationwide."</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default StoreLocator;
