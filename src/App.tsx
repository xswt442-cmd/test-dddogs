import { useEffect, useState, type CSSProperties } from 'react';
import { ExternalLink, FileText, Palette, Search, X } from 'lucide-react';
import { VENDOR_GROUPS, TASK_PROMPT } from './data/sites';
import { themes, defaultTheme, themeKey } from './data/themes';

export default function App() {
  const [vendor, setVendor] = useState('all');
  const [query, setQuery] = useState('');
  const [themeId, setThemeId] = useState(() => localStorage.getItem(themeKey) ?? defaultTheme);
  const [showPrompt, setShowPrompt] = useState(false);

  const theme = themes.find(({ id }) => id === themeId) ?? themes[0];
  const search = query.trim().toLowerCase();
  const groups = VENDOR_GROUPS
    .filter((group) => vendor === 'all' || group.id === vendor)
    .map((group) => ({
      ...group,
      sites: group.sites.filter((site) => [group.vendor, site.model, site.channel, site.url]
        .some((value) => value.toLowerCase().includes(search))),
    }))
    .filter((group) => group.sites.length > 0);

  useEffect(() => {
    if (!showPrompt) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowPrompt(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPrompt]);

  const themeVars = {
    '--bg': theme.background,
    '--panel': theme.panel,
    '--text': theme.text,
    '--muted': theme.muted,
    '--line': theme.line,
    '--accent': theme.accent,
    '--on-accent': theme.onAccent,
    colorScheme: theme.mode,
  } as CSSProperties;

  return (
    <div
      className="site min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200 selection:bg-[var(--accent)] selection:text-[var(--on-accent)]"
      style={themeVars}
      data-theme={theme.id}
    >
      <header
        className="sticky top-0 z-30 border-b border-[var(--line)] backdrop-blur-md"
        style={{ backgroundColor: 'color-mix(in srgb, var(--bg) 86%, transparent)' }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]" />
              <h1 className="truncate text-lg font-bold tracking-tight text-[var(--text)] sm:text-xl">
                TEAM DOGS <span className="font-normal text-[var(--muted)]">// LLM Benchmark</span>
              </h1>
            </div>
            <p className="mt-0.5 font-mono-tech text-xs text-[var(--muted)]">
              team-dogs.xswt.fyi
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)]">
              <Palette className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <select
                aria-label="配色方案"
                value={theme.id}
                onChange={(event) => {
                  const next = event.target.value;
                  localStorage.setItem(themeKey, next);
                  setThemeId(next);
                }}
                className="cursor-pointer bg-[var(--panel)] text-xs text-[var(--text)] outline-none"
              >
                <optgroup label="Preset">
                  {themes
                    .filter((item) => !item.cappulune)
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Cappulune">
                  {themes
                    .filter((item) => item.cappulune)
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                </optgroup>
              </select>
            </label>

            <button
              type="button"
              onClick={() => setShowPrompt(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--panel)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5" />
              task.md
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="按厂商筛选">
            <button
              type="button"
              aria-pressed={vendor === 'all'}
              onClick={() => setVendor('all')}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                vendor === 'all'
                  ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]'
                  : 'border-[var(--line)] bg-[var(--panel)] text-[var(--muted)] hover:border-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              全部
            </button>
            {VENDOR_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={vendor === group.id}
                onClick={() => setVendor(group.id)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  vendor === group.id
                    ? 'border-[var(--accent)] bg-[var(--accent)] font-semibold text-[var(--on-accent)]'
                    : 'border-[var(--line)] bg-[var(--panel)] text-[var(--muted)] hover:border-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {group.vendor}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              aria-label="搜索模型、渠道或域名"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="筛选模型 / 渠道 / 域名..."
              className="w-full rounded-lg border border-[var(--line)] bg-[var(--panel)] py-1.5 pr-3 pl-8 text-xs text-[var(--text)] placeholder-[var(--muted)] outline-none transition focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`vendor-${group.id}`}>
              <div className="mb-4 flex items-center gap-3 border-b border-[var(--line)] pb-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: group.id === 'xai' ? 'var(--text)' : group.accent }}
                />
                <h2 id={`vendor-${group.id}`} className="text-base font-semibold text-[var(--text)]">
                  {group.vendor}
                </h2>
              </div>

              <div className="cards grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.sites.map((site) => (
                  <a
                    key={site.id}
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="card group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--panel)] p-5 transition duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                          {site.model}
                        </h3>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]" />
                      </div>
                      <p className="mt-2 truncate font-mono-tech text-xs text-[var(--muted)]">
                        {site.url.replace('https://', '')}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3 font-mono-tech text-[11px] text-[var(--muted)]">
                      <span>渠道: {site.channel}</span>
                      <time dateTime={site.date}>{site.date}</time>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}

          {groups.length === 0 && (
            <div className="rounded-xl border border-[var(--line)] bg-[var(--panel)] py-12 text-center text-sm text-[var(--muted)]">
              没有匹配的站点记录
            </div>
          )}
        </div>
      </main>

      {showPrompt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="prompt-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setShowPrompt(false);
          }}
        >
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h3 id="prompt-title" className="font-mono-tech text-sm font-semibold text-[var(--accent)]">
                task.md
              </h3>
              <button
                type="button"
                aria-label="关闭 task.md"
                onClick={() => setShowPrompt(false)}
                className="cursor-pointer rounded p-1 text-[var(--muted)] transition hover:bg-white/10 hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="mt-4 whitespace-pre-wrap text-xs leading-relaxed text-[var(--text)] opacity-90">
              {TASK_PROMPT}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
