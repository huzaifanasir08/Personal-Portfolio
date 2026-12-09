import React, { Suspense, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Eye, Layers, Loader2, Minimize2 } from 'lucide-react';
import { previews } from './registry';
import { DemoToastProvider, PreviewContext } from './kit';
import { getProject } from '../data/projects';

function PreviewNotFound() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-200 flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-white">Preview not found</h1>
      <p className="text-slate-400 text-sm">This project does not have a live preview yet.</p>
      <a href="/project" className="px-5 py-2.5 rounded-full bg-cyan-500 text-navy-950 font-bold text-sm">Browse projects</a>
    </div>
  );
}

function PreviewLoading() {
  return (
    <div data-preview-loading className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-500">
      <Loader2 className="animate-spin" size={28} />
    </div>
  );
}

function PreviewDock({ project, base, currentPath }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed bottom-4 left-4 z-[2147483001] w-11 h-11 rounded-full bg-[#040711]/90 border border-cyan-500/40 text-cyan-300 shadow-[0_8px_30px_rgba(0,0,0,0.45)] flex items-center justify-center backdrop-blur-md"
        title="Show preview controls"
      >
        <Eye size={18} />
      </button>
    );
  }

  return (
    <div
      dir="ltr"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[2147483001] w-[calc(100%-2rem)] max-w-[640px] rounded-2xl bg-[#040711]/90 border border-cyan-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md text-slate-200 px-3 py-2 flex items-center gap-2 sm:gap-3"
      style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
    >
      <a
        href={`/project/${project.id}`}
        className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5"
        title="Back to the case study"
      >
        <ArrowLeft size={14} />
        <span className="hidden sm:inline">Case study</span>
      </a>

      <div className="min-w-0 flex-1 flex items-center gap-2">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <div className="min-w-0 leading-tight">
          <div className="text-[13px] font-bold text-white truncate">{project.title}</div>
          <div className="text-[10px] text-cyan-300/80 truncate">Live preview · demo data · by Attar Projects</div>
        </div>
      </div>

      {project.pages?.length > 1 && (
        <label className="shrink-0 relative inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 pl-2 pr-1 py-1">
          <Layers size={13} className="text-cyan-400" />
          <select
            value={project.pages.some((p) => p.path === currentPath) ? currentPath : ''}
            onChange={(e) => navigate(e.target.value ? `${base}/${e.target.value}` : base)}
            className="bg-transparent text-xs font-semibold text-white outline-none max-w-[120px] sm:max-w-[180px] cursor-pointer"
            aria-label="Jump to page"
          >
            {project.pages.map((p) => (
              <option key={p.path} value={p.path} className="bg-[#0e1726]">{p.name}</option>
            ))}
          </select>
        </label>
      )}

      <button
        onClick={() => setCollapsed(true)}
        className="shrink-0 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5"
        title="Hide preview controls"
      >
        <Minimize2 size={14} />
      </button>
    </div>
  );
}

export default function PreviewShell() {
  const { id } = useParams();
  const { pathname, search } = useLocation();
  const project = getProject(id, 'en');
  const Preview = previews[id];
  const base = `/preview/${id}`;
  const currentPath = pathname.slice(base.length).replace(/^\/+|\/+$/g, '');
  const screenshotMode = new URLSearchParams(search).has('shot');

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', 'ltr');
    html.setAttribute('lang', 'en');
    html.classList.remove('scroll-smooth');
    return () => html.classList.add('scroll-smooth');
  }, []);

  useEffect(() => {
    if (project) document.title = `${project.title} · Live Preview | Attar Projects`;
  }, [project]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (!project || !Preview) return <PreviewNotFound />;

  return (
    <PreviewContext.Provider value={{ id, base }}>
      <DemoToastProvider>
        <div data-preview={id} className="min-h-screen">
          <Suspense fallback={<PreviewLoading />}>
            <Preview />
          </Suspense>
        </div>
        {!screenshotMode && <PreviewDock project={project} base={base} currentPath={currentPath} />}
      </DemoToastProvider>
    </PreviewContext.Provider>
  );
}
