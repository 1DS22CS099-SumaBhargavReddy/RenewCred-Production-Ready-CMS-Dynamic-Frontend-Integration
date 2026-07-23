import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, FileText, Settings, Database, Layers } from 'lucide-react';

const Sidebar = () => {
  const links = [
    { to: '/dashboard', label: 'All Content Pages', icon: LayoutDashboard },
    { to: '/builder/new', label: 'Create New Page', icon: PlusCircle },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between py-6 px-4 shrink-0 hidden md:flex">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Content Navigation</p>
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20 font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">Supported Block Types</p>
          <div className="px-3 space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>Headers & Paragraphs</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Bulleted / Numbered Lists</span>
            </div>
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-emerald-400" />
              <span>Dynamic Data Tables</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-purple-400 font-bold">$</span>
              <span>LaTeX Math Equations</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-800">
        <p className="text-xs font-semibold text-slate-300">RenewCred Monorepo</p>
        <p className="text-[10px] text-slate-500 mt-0.5">v1.0.0 • Decoupled Express API</p>
      </div>
    </aside>
  );
};

export default Sidebar;
