import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../utils/api';
import { Shield, ExternalLink, Menu, X, Layers } from 'lucide-react';

const Navbar = () => {
  const [pages, setPages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const loadPages = async () => {
      try {
        const res = await api.get('/content/pages');
        if (res.data.data) {
          setPages(res.data.data);
        }
      } catch (err) {
        console.warn('Could not fetch pages list for navigation:', err);
      }
    };
    loadPages();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-500/25">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-base font-extrabold text-white tracking-tight">RenewCred</span>
            <span className="text-xs text-sky-400 font-semibold block -mt-1">Public Dynamic Portal</span>
          </div>
        </Link>

        {/* Dynamic Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              location.pathname === '/' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-900'
            }`}
          >
            Home Overview
          </Link>

          {pages.filter(p => p.slug !== 'home').map((page) => (
            <Link
              key={page.slug}
              to={`/${page.slug}`}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                location.pathname === `/${page.slug}` ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' : 'text-slate-300 hover:text-white hover:bg-slate-900'
              }`}
            >
              {page.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="http://localhost:3001"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-bold transition-all shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
            Admin Dashboard
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden p-4 bg-slate-950 border-b border-slate-800 space-y-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-900"
          >
            Home Overview
          </Link>
          {pages.filter(p => p.slug !== 'home').map((page) => (
            <Link
              key={page.slug}
              to={`/${page.slug}`}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-900"
            >
              {page.title}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
