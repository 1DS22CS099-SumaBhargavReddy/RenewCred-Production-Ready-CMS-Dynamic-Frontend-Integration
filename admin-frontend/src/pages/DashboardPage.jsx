import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchPages, deletePage } from '../store/slices/pagesSlice';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import {
  FileText, Plus, Search, Edit3, Trash2, ExternalLink,
  Clock, CheckCircle, Eye, AlertCircle
} from 'lucide-react';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { items: pages, isLoading, error } = useSelector((state) => state.pages);
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchPages());
  }, [dispatch]);

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete the page "${title}"?`)) {
      dispatch(deletePage(id));
    }
  };

  const filteredPages = pages.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Content Pages Directory</h1>
              <p className="text-xs text-slate-400 mt-1">Manage and edit dynamic block-based web pages.</p>
            </div>

            <Link
              to="/builder/new"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold transition-all shadow-lg shadow-sky-500/20"
            >
              <Plus className="w-4 h-4" />
              Create New Page
            </Link>
          </div>

          {/* Search Bar */}
          <div className="mb-6 relative max-w-md">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or slug..."
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Content Pages List */}
          {isLoading ? (
            <div className="text-center py-12 text-slate-400 text-sm">Loading CMS content pages...</div>
          ) : error ? (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          ) : filteredPages.length === 0 ? (
            <div className="bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 p-12 text-center">
              <FileText className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-slate-300">No content pages found</h3>
              <p className="text-xs text-slate-500 mt-1">Create your first dynamic page block document.</p>
              <Link
                to="/builder/new"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 text-sky-400 text-xs font-semibold hover:bg-slate-700 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Build Page Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPages.map((page) => (
                <div
                  key={page._id || page.id}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 flex flex-col justify-between transition-all group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CheckCircle className="w-3 h-3" />
                        {page.status}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Slug: /{page.slug}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
                      {page.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                      {page.description || 'Dynamic block container with multi-block support.'}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-500">
                      <FileText className="w-3.5 h-3.5 text-sky-400" />
                      <span>{page.blocks?.length || 0} Content Blocks</span>
                      <span>•</span>
                      <Clock className="w-3.5 h-3.5 text-slate-600" />
                      <span>{new Date(page.updatedAt || Date.now()).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <a
                      href={`http://localhost:3000/${page.slug === 'home' ? '' : page.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Live View
                    </a>

                    <div className="flex items-center gap-2">
                      <Link
                        to={`/builder/edit/${page.slug}`}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-sky-500 hover:text-white text-slate-300 text-xs transition-colors"
                        title="Edit Page Blocks"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => handleDelete(page._id || page.id, page.title)}
                        className="p-2 rounded-lg bg-slate-800 hover:bg-red-500 hover:text-white text-slate-400 text-xs transition-colors"
                        title="Delete Page"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
