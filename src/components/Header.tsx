import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, ShoppingCart, Search, Menu, Bell } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 text-primary">
            <Droplet className="size-8" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">AquaPure</h2>
          </Link>
          <nav className="hidden md:flex items-center gap-8 ml-8">
            <Link to="/" className="text-sm font-semibold hover:text-primary transition-colors">Trang chủ</Link>
            <Link to="/products" className="text-sm font-semibold hover:text-primary transition-colors">Sản phẩm</Link>
            <Link to="/blog" className="text-sm font-semibold hover:text-primary transition-colors">Blog</Link>
            <Link to="/contact" className="text-sm font-semibold hover:text-primary transition-colors">Liên hệ</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 border border-slate-200 dark:border-slate-700">
            <Search className="text-slate-400 size-4" />
            <input
              className="bg-transparent border-none focus:ring-0 text-sm w-32 placeholder:text-slate-400"
              placeholder="Tìm sản phẩm..."
              type="text"
            />
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/20 hover:text-primary transition-all">
            <Bell className="size-5" />
          </button>
          <Link to="/products" className="relative flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/20 hover:text-primary transition-all">
            <ShoppingCart className="size-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">2</span>
          </Link>
          <button className="md:hidden flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Menu className="size-5" />
          </button>
          <button className="hidden sm:block rounded-full bg-primary px-6 py-2 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
            Bắt đầu ngay
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
