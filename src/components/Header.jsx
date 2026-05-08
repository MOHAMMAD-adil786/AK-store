import React from 'react';
import { Search, ShoppingBag, Heart, User, Menu, LogOut } from 'lucide-react';

const Header = ({ 
  user, 
  cartCount, 
  wishlistCount, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenAuth, 
  onOpenProfile,
  onOpenMenu,
  onLogout,
  searchQuery, 
  onSearchChange,
  onCategorySelect 
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Left: Mobile Menu & Desktop Nav */}
          <div className="flex items-center lg:flex-1">
            <button onClick={onOpenMenu} className="lg:hidden p-2 hover:bg-gray-50 rounded-full transition-colors">
              <Menu size={20} />
            </button>
            <nav className="hidden lg:flex space-x-8">
              {['Men', 'Woman', 'Archive'].map(cat => (
                <button 
                  key={cat} 
                  onClick={() => onCategorySelect(cat)}
                  className={`nav-link ${cat === 'Archive' ? 'text-red-800' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          {/* Center: Logo */}
          <div className="flex-shrink-0 flex flex-col items-center">
            <span className="text-3xl font-serif tracking-tighter cursor-pointer" onClick={() => { onCategorySelect('All'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>ع ک</span>
            <span className="text-[8px] uppercase tracking-[0.4em] mt-1 font-light">AK Silhouettes</span>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center justify-end lg:flex-1 space-x-2 md:space-x-6">
            
            {/* Search */}
            <div className="hidden lg:flex items-center bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100 focus-within:border-gray-300 transition-all">
              <Search size={14} className="text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent border-none focus:ring-0 text-xs ml-2 w-24 xl:w-32 font-light"
              />
            </div>

            {/* Auth Option */}
            <div className="flex items-center border-r border-gray-100 pr-4 mr-2">
              {user ? (
                <div className="flex items-center space-x-3">
                  <button onClick={onOpenProfile} className="hidden sm:inline text-[10px] uppercase tracking-widest font-bold text-gray-400 hover:text-black transition-colors">Hi, {user.name}</button>
                  <button onClick={onLogout} className="p-2 hover:bg-gray-50 rounded-full text-red-800" title="Logout">
                    <LogOut size={18} strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={onOpenAuth}
                  className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold hover:opacity-70 transition-opacity"
                >
                  <User size={18} strokeWidth={1.5} />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}
            </div>

            {/* Wishlist */}
            <button onClick={onOpenWishlist} className="p-2 relative hover:bg-gray-50 rounded-full transition-all">
              <Heart size={20} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-red-800 text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Bag */}
            <button 
              className="p-2 relative hover:bg-gray-50 rounded-full transition-all"
              onClick={onOpenCart}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-black text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
