import React, { useState } from 'react';
import { Loader2, Check } from 'lucide-react';

const Footer = ({ onCategorySelect, onOpenStore, onOpenAdmin }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    // Simulate real API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-2xl font-serif">ع ک</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-light mt-1">AK Silhouettes</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs font-light">
              Crafting contemporary silhouettes with timeless integrity. Designed and manufactured in Pakistan.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Studio</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
              <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-black transition-colors">About Narrative</button></li>
              <li><button className="hover:text-black transition-colors">Care Integrity</button></li>
              <li><button onClick={() => onCategorySelect('Archive')} className="hover:text-black transition-colors">Archive Log</button></li>
              <li><button onClick={onOpenStore} className="hover:text-black transition-colors font-medium underline underline-offset-4">Find Silhouette</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Assistance</h4>
            <ul className="space-y-4 text-sm text-gray-500 font-light">
              <li><button className="hover:text-black transition-colors">Shipping Policy</button></li>
              <li><button className="hover:text-black transition-colors">Returns & Exchanges</button></li>
              <li><button className="hover:text-black transition-colors">Track Silhouette</button></li>
              <li><button onClick={onOpenAdmin} className="hover:text-black transition-colors opacity-50 text-[10px] uppercase tracking-widest mt-4 block">Console</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-gray-500 mb-6 font-light">Stay immersed in our seasonal narratives.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-4">
              <div className="flex border-b border-gray-300 pb-2 relative">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-none focus:ring-0 text-sm w-full font-light"
                  required
                />
                <button type="submit" disabled={status !== 'idle'} className="text-xs uppercase tracking-widest font-bold ml-4 disabled:opacity-50">
                  {status === 'loading' ? <Loader2 className="animate-spin" size={16} /> : status === 'success' ? <Check className="text-green-600" size={16} /> : 'Join'}
                </button>
              </div>
              {status === 'success' && <p className="text-[8px] uppercase tracking-widest text-green-600 animate-in fade-in slide-in-from-top-1">Subscription confirmed. Welcome.</p>}
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-gray-200">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-4 md:mb-0 font-medium">
            © 2026 AK Silhouettes. Handcrafted in Pakistan.
          </p>
          <div className="flex space-x-8 text-[10px] text-gray-400 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-black transition-all hover:tracking-[0.2em] transition-all duration-300">Instagram</a>
            <a href="#" className="hover:text-black transition-all hover:tracking-[0.2em] transition-all duration-300">Facebook</a>
            <a href="#" className="hover:text-black transition-all hover:tracking-[0.2em] transition-all duration-300">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
