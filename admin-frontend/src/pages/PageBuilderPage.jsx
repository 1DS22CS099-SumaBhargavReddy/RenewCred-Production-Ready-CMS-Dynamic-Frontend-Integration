import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createPage, updatePage, fetchPageBySlug, resetSaveStatus } from '../store/slices/pagesSlice';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import BlockEditor from '../components/BlockEditor';
import { ArrowLeft, Save, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

const PageBuilderPage = () => {
  const { slug } = useParams();
  const isEditMode = !!slug;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentPage, saveSuccess, error, isLoading } = useSelector((state) => state.pages);

  const [title, setTitle] = useState('');
  const [pageSlug, setPageSlug] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('published');
  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    if (isEditMode) {
      dispatch(fetchPageBySlug(slug));
    } else {
      setTitle('');
      setPageSlug('');
      setDescription('');
      setStatus('published');
      setBlocks([]);
    }
  }, [dispatch, isEditMode, slug]);

  useEffect(() => {
    if (isEditMode && currentPage) {
      setTitle(currentPage.title || '');
      setPageSlug(currentPage.slug || '');
      setDescription(currentPage.description || '');
      setStatus(currentPage.status || 'published');
      setBlocks(currentPage.blocks || []);
    }
  }, [isEditMode, currentPage]);

  useEffect(() => {
    if (saveSuccess) {
      dispatch(resetSaveStatus());
      navigate('/dashboard');
    }
  }, [saveSuccess, dispatch, navigate]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!title || !pageSlug) {
      alert('Please fill in required page title and slug.');
      return;
    }

    const payload = {
      title,
      slug: pageSlug,
      description,
      status,
      blocks
    };

    if (isEditMode && currentPage) {
      dispatch(updatePage({ id: currentPage._id || currentPage.id, pageData: payload }));
    } else {
      dispatch(createPage(payload));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar />

        <main className="flex-1 p-6 overflow-y-auto max-w-6xl mx-auto w-full">
          {/* Header Actions */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-white">
                  {isEditMode ? `Edit Page: ${title || slug}` : 'Build New Dynamic Page'}
                </h1>
                <p className="text-xs text-slate-400">Configure content metadata and block components.</p>
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs transition-all shadow-lg shadow-sky-500/20 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isLoading ? 'Saving Page...' : 'Save & Publish Page'}
            </button>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Form Meta */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 space-y-4">
            <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider text-sky-400">
              Page Settings & Metadata
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Page Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!isEditMode) {
                      setPageSlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-'));
                    }
                  }}
                  placeholder="e.g. Technical System Documentation"
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-xl p-2.5 text-sm focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">URL Slug *</label>
                <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl overflow-hidden px-3">
                  <span className="text-xs text-slate-500 font-mono">/</span>
                  <input
                    type="text"
                    required
                    value={pageSlug}
                    onChange={(e) => setPageSlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-'))}
                    placeholder="technical-docs"
                    className="w-full bg-transparent text-slate-100 p-2.5 text-sm font-mono focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Description (SEO)</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of page content..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>

          {/* Block Editor */}
          <BlockEditor blocks={blocks} onChange={setBlocks} />
        </main>
      </div>
    </div>
  );
};

export default PageBuilderPage;
