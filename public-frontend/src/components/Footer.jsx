import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-white">RenewCred Headless Architecture</p>
          <p className="text-slate-500 mt-1">Built with React, Express, KaTeX & Decoupled CMS APIs.</p>
        </div>
        <p className="text-slate-500">© 2026 RenewCred Assignment. Production-Ready Software Solution.</p>
      </div>
    </footer>
  );
};

export default Footer;
