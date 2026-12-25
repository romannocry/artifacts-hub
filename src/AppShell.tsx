import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Activity, ArrowDownUp, ArrowLeft, ArrowUpRight, Bell, Bookmark, Check, ChevronDown,
  ChevronRight, Clock3, Command, Compass, Filter, LayoutDashboard, Layers3, Menu,
  PanelLeftClose, PanelLeftOpen, PanelRightClose, PanelRightOpen, Plus, Search,
  Settings2, ShieldCheck, SlidersHorizontal, Sparkles, Star, Tag, TrendingUp,
  UserRound, Users, X, Database, Workflow, FileText, Wrench, CalendarDays,
} from 'lucide-react'
import { artifacts, type Artifact, type ArtifactStatus } from './data'

type QuickMode = 'all' | 'popular' | 'recent' | 'favorites' | 'created' | 'owned' | 'new'
const statusClass: Record<ArtifactStatus, string> = { Current:'current', Draft:'draft', Archived:'archived' }
const iconFor = (type: string) => type === 'Dashboard' ? LayoutDashboard : type === 'Workflow' ? Workflow : type === 'Report' ? FileText : type === 'Data Tool' ? Database : Wrench
const dateLabel = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })

export default function AppShell({ children }: { children?: ReactNode }) {
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [leftOpen, setLeftOpen] = useState(false)
  const [rightOpen, setRightOpen] = useState(false)
  const [selected, setSelected] = useState<Artifact>(artifacts[0])
  const [quickMode, setQuickMode] = useState<QuickMode>('all')
  const [category, setCategory] = useState('All categories')
  const [team, setTeam] = useState('All teams')
  const [status, setStatus] = useState('All statuses')
  const [type, setType] = useState('All types')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [favorites, setFavorites] = useState<string[]>(['market-data', 'risk-monitor'])
  const [recent, setRecent] = useState<string[]>(['sales-performance', 'onboarding', 'market-data'])
  const [showAll, setShowAll] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const openSearch = () => { setExpanded(true); setLeftOpen(false); setRightOpen(false); window.setTimeout(() => inputRef.current?.focus(), 40) }
  const closeSurfaces = () => { setExpanded(false); setLeftOpen(false); setRightOpen(false); setQuery('') }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch() }
      if (event.key === 'Escape') { if (expanded || leftOpen || rightOpen) closeSurfaces() }
      if (event.key === '/' && !['INPUT','TEXTAREA'].includes((event.target as HTMLElement)?.tagName)) { event.preventDefault(); openSearch() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded, leftOpen, rightOpen])

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (expanded && panelRef.current && !panelRef.current.contains(event.target as Node)) setExpanded(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [expanded])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    let rows = artifacts.filter(a => {
      const haystack = [a.title,a.description,a.category,a.type,a.team,a.owner,a.createdBy,...a.tags].join(' ').toLowerCase()
      return (!q || haystack.includes(q)) && (category === 'All categories' || a.category === category) && (team === 'All teams' || a.team === team) && (status === 'All statuses' || a.status === status) && (type === 'All types' || a.type === type)
    })
    if (quickMode === 'popular') rows = rows.filter(a => a.status === 'Current').sort((a,b) => b.usage-a.usage)
    if (quickMode === 'recent') rows = rows.filter(a => recent.includes(a.id)).sort((a,b) => recent.indexOf(a.id)-recent.indexOf(b.id))
    if (quickMode === 'favorites') rows = rows.filter(a => favorites.includes(a.id))
    if (quickMode === 'created') rows = rows.filter(a => a.createdBy === 'You')
    if (quickMode === 'owned') rows = rows.filter(a => a.owner === 'You')
    if (quickMode === 'new') rows = [...rows].sort((a,b) => b.created.localeCompare(a.created))
    if (quickMode === 'all' && !q) rows = [...rows].sort((a,b) => b.usage-a.usage)
    return rows
  }, [query, category, team, status, type, quickMode, recent, favorites])

  const chooseArtifact = (artifact: Artifact) => {
    const url = (artifact as Artifact & { url?: string }).url
    if (url) window.location.href = url
    setSelected(artifact); setRecent(old => [artifact.id, ...old.filter(id => id !== artifact.id)].slice(0,8)); setExpanded(false); setLeftOpen(false); setRightOpen(false); setQuery('')
  }
  const toggleFavorite = (id: string) => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old,id])
  const clearFilters = () => { setCategory('All categories'); setTeam('All teams'); setStatus('All statuses'); setType('All types') }
  const quickItems: {key:QuickMode; label:string; icon:typeof TrendingUp}[] = [
    {key:'popular',label:'Popular',icon:TrendingUp},{key:'recent',label:'Recent',icon:Clock3},{key:'favorites',label:'Favorites',icon:Star},{key:'created',label:'Created by me',icon:UserRound},
  ]
  const quickLabel = ({all:'Discover',popular:'Popular artifacts',recent:'Recently viewed',favorites:'Your favorites',created:'Created by me',owned:'Owned by me',new:'Recently added'} as Record<QuickMode,string>)[quickMode]

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="top-context">
      <div className="brand"><div className="brand-mark"><Layers3 size={17}/></div><span>ARTIFACT HUB</span><span className="brand-divider"/><span className="brand-sub">UNIVERSAL DISCOVERY</span></div>
      <div className="top-actions"><button className="icon-button" aria-label="Details" onClick={() => setRightOpen(true)}><PanelRightOpen size={17}/></button><span className="connection"><i/> Registry connected</span><button className="icon-button" aria-label="Notifications"><Bell size={17}/></button><div className="avatar">RM</div></div>
    </header>

    <div className="dock-wrap" ref={panelRef}>
      <div className={`search-dock ${expanded ? 'dock-active' : ''}`}>
        <button className="dock-search" onClick={openSearch}><Search size={19}/><span>Find an artifact, team, owner or topic...</span><kbd><Command size={11}/> K</kbd></button>
        <div className="dock-divider"/>
        {quickItems.map(item => <button key={item.key} className={`dock-icon ${quickMode===item.key && !expanded ? 'selected' : ''}`} title={item.label} aria-label={item.label} onClick={() => {setQuickMode(item.key);setExpanded(true);setLeftOpen(false);setRightOpen(false);setQuery('')}}><item.icon size={17}/></button>)}
        <div className="dock-divider"/>
        <button className={`dock-icon ${leftOpen?'selected':''}`} title="My workspace" aria-label="My workspace" onClick={() => {setLeftOpen(!leftOpen);setExpanded(false);setRightOpen(false)}}><PanelLeftOpen size={17}/></button>
      </div>
      {expanded && <section className="discovery-panel glass-panel">
        <div className="panel-search-row"><Search size={19}/><input ref={inputRef} value={query} onChange={e=>{setQuery(e.target.value);setQuickMode('all')}} placeholder="Search by name, purpose, team, owner, tag..."/><kbd>ESC</kbd><button className="tiny-icon" onClick={()=>setExpanded(false)} aria-label="Close search"><X size={16}/></button></div>
        <div className="panel-toolbar"><div className="eyebrow">{query ? 'SEARCH RESULTS' : quickLabel.toUpperCase()}</div><div className="toolbar-actions"><span>{visible.length} artifacts</span><button className={`filter-toggle ${filtersOpen?'active':''}`} onClick={()=>setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={14}/> Filters</button></div></div>
        {filtersOpen && <div className="filter-row">
          <select value={category} onChange={e=>setCategory(e.target.value)}><option>All categories</option>{['Data & Analytics','Technology','Operations','Risk','Trading'].map(x=><option key={x}>{x}</option>)}</select>
          <select value={team} onChange={e=>setTeam(e.target.value)}><option>All teams</option>{['Sales','Technology','Operations','Risk','Trading'].map(x=><option key={x}>{x}</option>)}</select>
          <select value={type} onChange={e=>setType(e.target.value)}><option>All types</option>{['Dashboard','Data Tool','Workflow','Report','Tool'].map(x=><option key={x}>{x}</option>)}</select>
          <select value={status} onChange={e=>setStatus(e.target.value)}><option>All statuses</option>{['Current','Draft','Archived'].map(x=><option key={x}>{x}</option>)}</select>
          <button className="clear-filters" onClick={clearFilters}>Clear</button>
        </div>}
        {!query && quickMode==='all' && <div className="quick-categories">{quickItems.map(item=><button key={item.key} className="quick-chip" onClick={()=>setQuickMode(item.key)}><item.icon size={14}/>{item.label}<ChevronRight size={13}/></button>)}</div>}
        <div className="results-heading"><span>{query ? 'BEST MATCHES' : quickMode==='all'?'TOP ARTIFACTS': 'ARTIFACTS'}</span><span>ENTER TO OPEN</span></div>
        <div className="result-list">
          {visible.slice(0,showAll?visible.length:6).map((artifact,index)=>{const Icon=iconFor(artifact.type);return <button key={artifact.id} className={`result-row ${selected.id===artifact.id?'current-result':''}`} onClick={()=>chooseArtifact(artifact)}>
            <div className="result-icon"><Icon size={17}/></div><div className="result-main"><div className="result-title">{artifact.title}{index===0 && quickMode==='popular' && <span className="mini-label">TOP USED</span>}</div><div className="result-description">{artifact.description}</div><div className="result-meta"><span>{artifact.team}</span><b>·</b><span>{artifact.type}</span><b>·</b><span>{artifact.owner}</span></div></div>
            <div className="result-trailing"><span className={`status-pill ${statusClass[artifact.status]}`}>{artifact.status}</span><span className="rating">{artifact.rating>0?<><Star size={12} fill="currentColor"/>{artifact.rating.toFixed(1)}</>:'—'}</span><button className={`favorite-action ${favorites.includes(artifact.id)?'is-favorite':''}`} onClick={e=>{e.stopPropagation();toggleFavorite(artifact.id)}} aria-label="Toggle favorite"><Star size={16} fill={favorites.includes(artifact.id)?'currentColor':'none'}/></button></div>
          </button>})}
          {visible.length===0 && <div className="empty-state"><Search size={25}/><strong>No matching artifacts</strong><span>Try another search term or remove a filter.</span><button onClick={()=>{setQuery('');clearFilters();setQuickMode('all')}}>Clear search and filters</button></div>}
        </div>
        {visible.length>6 && <button className="show-more" onClick={()=>setShowAll(!showAll)}>{showAll?'Show fewer':'Show all '+visible.length+' results'} <ChevronDown size={14}/></button>}
        <div className="panel-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open artifact</span><span><kbd>ESC</kbd> Close</span><button onClick={()=>{setQuickMode('all');setQuery('');setFiltersOpen(true)}}>Advanced discovery <ArrowUpRight size={13}/></button></div>
      </section>}
    </div>

    {leftOpen && <><button className="surface-scrim" onClick={()=>setLeftOpen(false)} aria-label="Close workspace"/><aside className="workspace-pane glass-panel"><div className="pane-heading"><div><div className="eyebrow">PERSONAL SPACE</div><h2>My Workspace</h2></div><button className="tiny-icon" onClick={()=>setLeftOpen(false)}><PanelLeftClose size={17}/></button></div>
      <div className="workspace-profile"><div className="avatar large">RM</div><div><strong>Roman Medioni</strong><span>Technology · Member</span></div><span className="profile-menu">•••</span></div>
      <div className="pane-section-label">LIBRARY</div>
      <nav className="workspace-nav">
        <button onClick={()=>{setQuickMode('recent');setLeftOpen(false);openSearch()}}><Clock3 size={17}/> Recently viewed <span>{recent.length}</span></button>
        <button onClick={()=>{setQuickMode('favorites');setLeftOpen(false);openSearch()}}><Star size={17}/> Favorites <span>{favorites.length}</span></button>
        <button onClick={()=>{setQuickMode('created');setLeftOpen(false);openSearch()}}><UserRound size={17}/> Created by me <span>{artifacts.filter(a=>a.createdBy==='You').length}</span></button>
        <button onClick={()=>{setQuickMode('owned');setLeftOpen(false);openSearch()}}><ShieldCheck size={17}/> Owned by me <span>{artifacts.filter(a=>a.owner==='You').length}</span></button>
      </nav>
      <div className="pane-section-label spaced">YOUR RECENT ARTIFACTS</div>
      <div className="recent-list">{recent.slice(0,5).map(id=>{const a=artifacts.find(x=>x.id===id);if(!a)return null;const Icon=iconFor(a.type);return <button key={id} onClick={()=>chooseArtifact(a)}><Icon size={15}/><span>{a.title}</span></button>})}</div>
      <div className="pane-bottom"><button><Settings2 size={16}/> Preferences</button><span>Artifact Hub · Prototype</span></div>
    </aside></>}

    {rightOpen && <><button className="surface-scrim" onClick={()=>setRightOpen(false)} aria-label="Close inspector"/><aside className="inspector-pane glass-panel"><div className="pane-heading"><div><div className="eyebrow">ARTIFACT INSPECTOR</div><h2>Details</h2></div><button className="tiny-icon" onClick={()=>setRightOpen(false)}><PanelRightClose size={17}/></button></div>
      <div className="inspector-hero"><div className="result-icon big">{(()=>{const Icon=iconFor(selected.type);return <Icon size={23}/>})()}</div><span className={`status-pill ${statusClass[selected.status]}`}>{selected.status}</span><h3>{selected.title}</h3><p>{selected.description}</p></div>
      <div className="inspector-rating"><div><strong>{selected.rating?selected.rating.toFixed(1):'—'}</strong><span>Community rating</span></div><div className="stars">{[1,2,3,4,5].map(n=><Star key={n} size={15} fill={n<=Math.round(selected.rating)?'currentColor':'none'}/>)}</div></div>
      <div className="detail-grid">{[['Category',selected.category],['Type',selected.type],['Team',selected.team],['Owner',selected.owner],['Created by',selected.createdBy],['Created',dateLabel(selected.created)],['Last updated',dateLabel(selected.updated)],['Next review',dateLabel(selected.reviewDate)]].map(([label,value])=><div className="detail-cell" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      <div className="inspector-actions"><button className="primary-button" onClick={()=>setRightOpen(false)}>Open artifact <ArrowUpRight size={15}/></button><button className={`secondary-button ${favorites.includes(selected.id)?'saved':''}`} onClick={()=>toggleFavorite(selected.id)}><Star size={15} fill={favorites.includes(selected.id)?'currentColor':'none'}/>{favorites.includes(selected.id)?'Saved to favorites':'Add to favorites'}</button></div>
    </aside></>}

    <main>{children}</main>

    <div className="bottom-hint"><span>Tip</span> Press <kbd>⌘ K</kbd> to search from anywhere</div>
  </div>
}
