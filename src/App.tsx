import React, { useState } from 'react';
import { ExternalLink, FileText, X, Search } from 'lucide-react';
import { VENDOR_GROUPS, TASK_PROMPT } from './data/sites';

export const App: React.FC = () => {
  const [selectedVendor, setSelectedVendor] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [showPrompt, setShowPrompt] = useState(false);

  const totalSites = VENDOR_GROUPS.reduce((sum, g) => sum + g.sites.length, 0);

  const visibleGroups = VENDOR_GROUPS.filter(
    (g) => selectedVendor === 'all' || g.id === selectedVendor
  )
    .map((g) => ({
      ...g,
      sites: g.sites.filter((s) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return (
          s.model.toLowerCase().includes(q) ||
          s.channel.toLowerCase().includes(q) ||
          s.url.toLowerCase().includes(q) ||
          g.vendor.toLowerCase().includes(q)
        );
      }),
    }))
    .filter((g) => g.sites.length > 0);

  return (
    <div className="min-h-screen bg-[#090A0D] text-[#F3F4F6]">
      <header className="border-b border-white/10 bg-[#0D0F14]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D9FF00]" />
              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                TEAM DOGS <span className="font-normal text-[#8E95A5]">// LLM 基准测试导航</span>
              </h1>
            </div>
            <p className="mt-1 font-mono-tech text-xs text-[#8E95A5]">
              team-dogs.xswt.fyi · {VENDOR_GROUPS.length} 家厂商 · {totalSites} 个已部署站点
            </p>
          </div>
          <button
            onClick={() => setShowPrompt(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#13161E] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] transition hover:border-[#D9FF00] hover:text-[#D9FF00]"
          >
            <FileText className="h-3.5 w-3.5" />
            查看统一 task.md
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedVendor('all')}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                selectedVendor === 'all'
                  ? 'border-[#D9FF00] bg-[#D9FF00] text-[#090A0D]'
                  : 'border-white/10 bg-[#111318] text-[#9CA3AF] hover:text-white'
              }`}
            >
              全部 ({totalSites})
            </button>
            {VENDOR_GROUPS.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedVendor(g.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  selectedVendor === g.id
                    ? 'border-[#D9FF00] bg-[#D9FF00] text-[#090A0D]'
                    : 'border-white/10 bg-[#111318] text-[#9CA3AF] hover:text-white'
                }`}
              >
                {g.vendor} ({g.sites.length})
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="筛选模型 / 渠道 / 域名..."
              className="w-full rounded-lg border border-white/10 bg-[#111318] py-1.5 pr-3 pl-8 text-xs text-white placeholder-[#6B7280] outline-none focus:border-[#D9FF00]"
            />
          </div>
        </div>
        <div className="mt-8 space-y-10">
          {visibleGroups.map((group) => (
            <section key={group.id}>
              <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: group.accent }}
                />
                <h2 className="text-base font-semibold text-white">{group.vendor}</h2>
                <span className="font-mono-tech text-xs text-[#6B7280]">
                  {group.sites.length}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.sites.map((site) => (
                  <a
                    key={site.id}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111318] p-5 transition hover:-translate-y-0.5 hover:border-[#D9FF00]/60"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-white group-hover:text-[#D9FF00]">
                          {site.model}
                        </h3>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#6B7280] transition group-hover:text-[#D9FF00]" />
                      </div>
                      <p className="mt-2 truncate font-mono-tech text-xs text-[#9CA3AF]">
                        {site.url.replace('https://', '')}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[11px] text-[#6B7280]">
                      <span>渠道: {site.channel}</span>
                      <span>{site.date}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
          {visibleGroups.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-[#111318] py-12 text-center text-sm text-[#8E95A5]">
              没有匹配的站点记录
            </div>
          )}
        </div>
      </main>
      {showPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/15 bg-[#111318] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-mono-tech text-sm font-semibold text-[#D9FF00]">task.md</h3>
              <button
                onClick={() => setShowPrompt(false)}
                className="rounded p-1 text-[#8E95A5] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="mt-4 whitespace-pre-wrap text-xs leading-relaxed text-[#D1D5DB]">
              {TASK_PROMPT}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
