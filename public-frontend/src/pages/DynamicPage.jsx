import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BlockRenderer from '../components/BlockRenderer';
import { Layers, FileText, Clock, AlertCircle } from 'lucide-react';

const DynamicPage = () => {
  const { slug } = useParams();
  const pageSlug = slug || 'home';

  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/content/pages/${pageSlug}`);
        if (response.data.data) {
          setPage(response.data.data);
        }
      } catch (err) {
        console.error('Fetch page error:', err);
        setError(err.response?.data?.message || `Page '${pageSlug}' could not be loaded.`);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [pageSlug]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {loading ? (
          <div className="text-center py-24 space-y-3">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-sky-500 border-r-transparent"></div>
            <p className="text-sm text-slate-400">Retrieving dynamic CMS content payload...</p>
          </div>
        ) : error ? (
          <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-2xl text-center max-w-md mx-auto my-12">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">Page Not Found</h3>
            <p className="text-xs text-red-300 mb-4">{error}</p>
            <a
              href="/"
              className="px-4 py-2 rounded-xl bg-slate-800 text-sky-400 text-xs font-semibold hover:bg-slate-700 transition-colors"
            >
              Return Home
            </a>
          </div>
        ) : (
          <article className="space-y-8">
            {/* Hero Metadata */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Layers className="w-48 h-48 text-sky-400" />
              </div>

              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    Live Dynamic CMS Route
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    /{page.slug}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {page.title}
                </h1>

                {page.description && (
                  <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-3xl">
                    {page.description}
                  </p>
                )}

                <div className="pt-2 flex items-center gap-4 text-xs text-slate-500 border-t border-slate-800/80">
                  <span className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-sky-400" />
                    {page.blocks?.length || 0} Dynamic Blocks
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    Updated: {new Date(page.updatedAt || Date.now()).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Block Parser Output */}
            <div className="pt-4">
              <BlockRenderer blocks={page.blocks} />
            </div>
          </article>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default DynamicPage;
