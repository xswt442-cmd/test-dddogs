import { useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, FileText, Palette, Search, X } from 'lucide-react';
import { VENDOR_GROUPS, TASK_PROMPT } from './data/sites';
import { themes, defaultTheme, themeKey } from './data/themes';

export default function App() {
  const [vendor, setVendor] = useState('all');
  const [query, setQuery] = useState('');
  const [themeId, setThemeId] = useState(() => localStorage.getItem(themeKey) ?? defaultTheme);
  const prompt = useRef<HTMLDialogElement>(null);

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

  const colors = {
    '--background': theme.background,
    '--panel': theme.panel,
    '--text': theme.text,
    '--muted': theme.muted,
    '--line': theme.line,
    '--accent': theme.accent,
    '--flare': theme.flare,
    '--on-accent': theme.onAccent,
    colorScheme: theme.mode,
  } as CSSProperties;

  return (
    <div className="site" style={colors} data-theme={theme.id}>
      <header className="topbar shell">
        <a className="brand" href="./"><span aria-hidden="true">TD</span> TEAM DOGS</a>
        <div className="tools">
          <label className="control">
            <Palette size={16} aria-hidden="true" />
            <select aria-label="配色方案" value={theme.id} onChange={(event) => {
              const next = event.target.value;
              localStorage.setItem(themeKey, next);
              setThemeId(next);
            }}>
              <optgroup label="Team Dogs">
                {themes.filter((item) => !item.cappulune).map((item) =>
                  <option key={item.id} value={item.id}>{item.name}</option>)}
              </optgroup>
              <optgroup label="Cappulune">
                {themes.filter((item) => item.cappulune).map((item) =>
                  <option key={item.id} value={item.id}>{item.name}</option>)}
              </optgroup>
            </select>
          </label>
          <button className="control" onClick={() => prompt.current?.showModal()}>
            <FileText size={16} aria-hidden="true" /> task.md
          </button>
        </div>
      </header>
      <main className="shell">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-art" aria-hidden="true">
            <div className="orbit" />
            <div className="slashes"><i /><i /><i /></div>
          </div>
          <div className="hero-copy">
            <h1 id="page-title">TEAM <em>DOGS</em></h1>
            <p>同一个任务，不同模型的电竞官网作品。</p>
          </div>
        </section>

        <section className="directory" aria-labelledby="directory-title">
          <div className="directory-head">
            <h2 id="directory-title">作品索引</h2>
            <label className="search">
              <Search size={17} aria-hidden="true" />
              <input type="search" aria-label="搜索作品" placeholder="搜索模型、渠道或域名" value={query}
                onChange={(event) => setQuery(event.target.value)} />
            </label>
          </div>
          <div className="filters" role="group" aria-label="按厂商筛选">
            {[{ id: 'all', vendor: '全部' }, ...VENDOR_GROUPS].map((group) => (
              <button key={group.id} aria-pressed={vendor === group.id} onClick={() => setVendor(group.id)}>
                {group.vendor}
              </button>
            ))}
          </div>
          <div className="groups">
            {groups.map((group) => (
              <section key={group.id} aria-labelledby={'vendor-' + group.id}>
                <h3 className="vendor" id={'vendor-' + group.id}>{group.vendor}</h3>
                <div className="cards">
                  {group.sites.map((site) => (
                    <a className="card" key={site.id} href={site.url} target="_blank" rel="noreferrer">
                      <span className="card-title">{site.model}</span>
                      <ArrowUpRight className="card-arrow" size={20} aria-hidden="true" />
                      <span className="hostname">{new URL(site.url).hostname}</span>
                      <span className="card-meta"><span>渠道 {site.channel}</span><time dateTime={site.date}>{site.date}</time></span>
                    </a>
                  ))}
                </div>
              </section>
            ))}
            {!groups.length && <p className="empty" role="status">没有匹配的作品</p>}
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <a href="https://github.com/xswt442-cmd/test-dddogs">GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
      <dialog ref={prompt} aria-labelledby="prompt-title">
        <div className="dialog-head">
          <h2 id="prompt-title">task.md</h2>
          <button className="control" aria-label="关闭任务原文" onClick={() => prompt.current?.close()}><X size={19} /></button>
        </div>
        <pre>{TASK_PROMPT}</pre>
      </dialog>
    </div>
  );
}
