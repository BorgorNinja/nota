import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Archive, Check, ChevronDown, CircleHelp, FileText, Hash, Lightbulb,
  Menu, Moon, MoreHorizontal, Pin, Plus, Search, Settings2, Sun, Trash2,
  X, LayoutGrid
} from 'lucide-react';

const initialNotes = [
  { id: 1, title: 'A little less, but better', body: 'Make room for the things that actually matter.\n\nA calmer interface. Fewer decisions. More space to think.', color: 'sage', pinned: true, tags: ['ideas'], updated: 'Just now' },
  { id: 2, title: 'Things to build', body: 'A tiny reading list\nA better notes app\nA place for half-finished thoughts', color: 'paper', pinned: false, tags: ['projects'], updated: '12 min ago' },
  { id: 3, title: 'Remember', body: 'The best tools get out of the way. They feel obvious after you use them.', color: 'lavender', pinned: true, tags: ['quotes'], updated: 'Yesterday' },
  { id: 4, title: 'Weekend list', body: 'Pick up groceries\nClean the desk\nRead for an hour\nGo somewhere new', color: 'butter', pinned: false, tags: ['personal'], updated: 'Yesterday' },
  { id: 5, title: 'Design notes', body: 'Warm neutrals, quiet borders, expressive type. Motion should explain a change, not decorate it.', color: 'rose', pinned: false, tags: ['design'], updated: '2 days ago' },
  { id: 6, title: 'One thought', body: 'Start before everything feels ready.', color: 'paper', pinned: false, tags: [], updated: '3 days ago' },
];

const navItems = [
  { id: 'notes', label: 'All notes', icon: LayoutGrid },
  { id: 'pinned', label: 'Pinned', icon: Pin },
  { id: 'archive', label: 'Archive', icon: Archive },
  { id: 'trash', label: 'Trash', icon: Trash2 },
];

export default function App() {
  const [notes, setNotes] = useState(initialNotes);
  const [active, setActive] = useState('notes');
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState(null);
  const [dark, setDark] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [sort, setSort] = useState('recent');

  const visible = useMemo(() => {
    let list = notes.filter(n => active !== 'pinned' || n.pinned);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(n => (n.title + ' ' + n.body + ' ' + n.tags.join(' ')).toLowerCase().includes(q));
    }
    return [...list].sort((a, b) => sort === 'title' ? a.title.localeCompare(b.title) : Number(b.pinned) - Number(a.pinned));
  }, [notes, active, query, sort]);

  function saveNote() {
    if (!draft) return;
    const title = draft.title.trim();
    const body = draft.body.trim();
    if (!title && !body) { setDraft(null); return; }
    if (draft.id) setNotes(old => old.map(n => n.id === draft.id ? { ...n, ...draft, title: title || 'Untitled', body } : n));
    else setNotes(old => [{ ...draft, id: Date.now(), title: title || 'Untitled', body, color: 'paper', pinned: false, tags: [], updated: 'Just now' }, ...old]);
    setDraft(null);
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <aside className={mobileNav ? 'sidebar open' : 'sidebar'}>
        <div className="brand"><span className="brand-mark"><FileText size={18}/></span><span>nota<span className="brand-period">.</span></span><button className="icon-btn mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
        <button className="new-note" onClick={() => setDraft({ title: '', body: '' })}><Plus size={17}/> New note <kbd>⌘ N</kbd></button>
        <div className="nav-label">WORKSPACE</div>
        <nav>{navItems.map(item => <button key={item.id} className={active === item.id ? 'nav-item active' : 'nav-item'} onClick={() => { setActive(item.id); setMobileNav(false); }}><item.icon size={17}/>{item.label}{item.id === 'notes' && <span className="nav-count">{notes.length}</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="profile"><div className="avatar">N</div><div><strong>My workspace</strong><span>Personal space</span></div><MoreHorizontal size={18}/></div><div className="sidebar-foot"><span>NOTA · PREVIEW</span><button className="icon-btn" title="Settings"><Settings2 size={17}/></button></div></div>
      </aside>
      {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
      <main className="main">
        <header className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)}><Menu size={19}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{navItems.find(n => n.id === active)?.label || 'All notes'}</strong></div>
          <div className="top-actions"><label className="search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your notes..." /><kbd>⌘ K</kbd></label><button className="icon-btn theme-toggle" onClick={() => setDark(!dark)} title="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><button className="help-btn"><CircleHelp size={17}/><span>Help</span></button></div>
        </header>
        <section className="content">
          <div className="page-heading"><div><div className="eyebrow">YOUR SPACE, YOUR PACE</div><h1>{active === 'pinned' ? 'Pinned notes' : 'All notes'}<span className="heading-dot">.</span></h1><p>A place to keep the thoughts worth keeping.</p></div><div className="sort-wrap"><span>Sort by</span><button onClick={() => setSort(sort === 'recent' ? 'title' : 'recent')}>{sort === 'recent' ? 'Recently edited' : 'Title'}<ChevronDown size={15}/></button></div></div>
          <motion.button layout className="capture" onClick={() => setDraft({ title: '', body: '' })}><span className="capture-icon"><Plus size={19}/></span><span>Start with a thought...</span><span className="capture-hint">Click to write</span></motion.button>
          {visible.some(n => n.pinned) && active !== 'pinned' && <div className="section-label"><Pin size={13}/> PINNED</div>}
          <div className="notes-grid">
            <AnimatePresence mode="popLayout">{visible.map(note => <motion.article layout initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.96}} transition={{duration:.22}} key={note.id} className={'note-card '+note.color} onClick={() => setDraft({...note})}>
              {note.pinned && <span className="pin-indicator"><Pin size={13} fill="currentColor"/></span>}
              {note.title && <h3>{note.title}</h3>}<p>{note.body}</p>
              <div className="note-footer"><div className="tags">{note.tags.map(tag => <span key={tag}>#{tag}</span>)}</div><button className="card-more" onClick={e => {e.stopPropagation(); setNotes(old => old.map(n => n.id === note.id ? {...n,pinned:!n.pinned} : n));}} title={note.pinned ? 'Unpin note' : 'Pin note'}><Pin size={15}/></button></div>
            </motion.article>)}</AnimatePresence>
          </div>
          {visible.length === 0 && <div className="empty"><div className="empty-icon"><Lightbulb size={23}/></div><h3>Nothing here yet</h3><p>Try another search, or start with a fresh thought.</p><button onClick={() => setDraft({title:'',body:''})}><Plus size={16}/> Create a note</button></div>}
          <div className="end-note"><span/> That's everything for now <span/></div>
        </section>
      </main>
      <AnimatePresence>{draft && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e => e.target === e.currentTarget && setDraft(null)}><motion.div className="editor" initial={{opacity:0,y:18,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.98}} transition={{duration:.18}}><div className="editor-top"><span>{draft.id ? 'EDITING NOTE' : 'NEW NOTE'}</span><button className="icon-btn" onClick={() => setDraft(null)}><X size={18}/></button></div><input className="editor-title" placeholder="Title" value={draft.title} onChange={e => setDraft({...draft,title:e.target.value})}/><textarea autoFocus placeholder="Write something worth remembering..." value={draft.body} onChange={e => setDraft({...draft,body:e.target.value})}/><div className="editor-bottom"><span>Changes stay in this preview</span><div><button className="cancel-btn" onClick={() => setDraft(null)}>Cancel</button><button className="save-btn" onClick={saveNote}><Check size={16}/> Save note</button></div></div></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}
