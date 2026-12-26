import {useEffect,useRef,useState} from 'react';
import {Link,Route,Routes,useParams} from 'react-router-dom';
import {ArrowUpRight, Github, Linkedin, Mail, Menu, X, Search, Code2, Database, BrainCircuit, Layers3, ShieldCheck, LayoutDashboard, LogOut, Trash2, Save, Bot, Send, Sparkles} from 'lucide-react';
import {api,getProjects,getContent,sendContact,setAdminCredentials,clearAdminCredentials,restoreAdminCredentials,type Project,type CmsItem} from './lib/api';
import './styles.css';
const modules=['profile','about','skills','education','experience','training','projects','analytics-showcase','certificates','achievements','services','resumes','blog','testimonials','faqs','games','social-links','project-requests','media-library','analytics'];
function Nav(){const [open,setOpen]=useState(false);return <header className="nav"><Link className="brand" to="/">HM<span>.</span></Link><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'navlinks show':'navlinks'}>{[['About','#about'],['Skills','#skills'],['Projects','#projects'],['Certificates','#certificates'],['Contact','#contact']].map(([t,h])=><a key={t} href={h} onClick={()=>setOpen(false)}>{t}</a>)}<Link to="/games">Games</Link><Link className="nav-cta" to="/recruiter">Recruiter view <ArrowUpRight size={15}/></Link><Link to="/admin" onClick={()=>setOpen(false)}>Owner Login <ArrowUpRight size={15}/></Link></nav></header>}
function Section({number,title,children}:{number:string;title:string;children:React.ReactNode}){return <section className="section wrap"><div className="section-label">{number}</div><h2 className="section-title">{title}</h2>{children}</section>}
function googleDrivePreview(url:string){const match=url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/)||url.match(/[?&]id=([a-zA-Z0-9_-]+)/)||url.match(/docs\.google\.com\/(?:document|presentation|spreadsheets)\/d\/([a-zA-Z0-9_-]+)/);return match?`https://drive.google.com/file/d/${match[1]}/preview`:'';}
function DynamicSection({module,title}:{module:string;title:string}){const [items,setItems]=useState<CmsItem[]>([]);useEffect(()=>{getContent(module).then(setItems).catch(()=>setItems([]));},[module]);if(!items.length)return null;return <Section number="PORTFOLIO / CONTENT" title={title}><div className="project-grid">{items.map(x=><article className="project-card" key={x.id}><div className="project-top"><span>{module.toUpperCase()}</span><ArrowUpRight/></div><h3>{x.title}</h3><p>{x.summary}</p>{module==='certificates'&&typeof x.data?.fileUrl==='string'&&<><a className="certificate-preview-link" href={x.data.fileUrl} target="_blank" rel="noopener noreferrer">View certificate ↗</a>{googleDrivePreview(x.data.fileUrl)&&<iframe className="drive-preview" src={googleDrivePreview(x.data.fileUrl)} title={`${x.title} preview`} loading="lazy" allow="autoplay"/>}</>}<div className="tags">{(module==='certificates'?['issuer','issuedAt','credentialId']:Object.keys(x.data||{}).slice(0,4)).filter(k=>x.data?.[k]).map(k=><span key={k}>{k}: {String(x.data[k])}</span>)}</div></article>)}</div></Section>}
function ContactForm(){const [status,setStatus]=useState('');const [form,setForm]=useState({name:'',email:'',subject:'',message:''});async function submit(e:React.FormEvent){e.preventDefault();setStatus('Sending…');try{await sendContact(form);setStatus('Message saved successfully. Thank you!');setForm({name:'',email:'',subject:'',message:''});}catch{setStatus('Unable to send. Please try again later.');}}return <form className="contact-form" onSubmit={submit}><div className="form-row"><input required maxLength={100} placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required type="email" maxLength={180} placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><input required maxLength={180} placeholder="Subject" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/><textarea required maxLength={4000} rows={5} placeholder="Tell me about your idea…" value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/><button className="button primary">Send message <ArrowUpRight size={17}/></button>{status&&<p className="notice">{status}</p>}</form>}


function ProjectRequestForm(){
 const [status,setStatus]=useState('');
 const [form,setForm]=useState({name:'',email:'',phone:'',type:'Website / Web application',title:'',budget:'Not decided',deadline:'Flexible',referenceUrl:'',details:''});
 const [attachment,setAttachment]=useState<File|null>(null);
 async function submit(e:React.FormEvent){e.preventDefault();setStatus('Submitting request…');const body=new FormData();body.set('name',form.name);body.set('email',form.email);body.set('phone',form.phone);body.set('projectType',form.type);body.set('projectTitle',form.title);body.set('budget',form.budget);body.set('deadline',form.deadline);body.set('referenceUrl',form.referenceUrl);body.set('description',form.details);if(attachment)body.set('attachment',attachment);try{await api.post('/project-requests',body,{headers:{'Content-Type':'multipart/form-data'}});setStatus('Request received. I will review it and contact you.');setForm({...form,name:'',email:'',phone:'',title:'',referenceUrl:'',details:''});setAttachment(null);}catch(err:any){setStatus(err?.response?.data?.message||'Could not submit. Please try again.');}}
 return <form className="contact-form project-request-form" onSubmit={submit}><div className="form-row"><input required maxLength={100} placeholder="Your name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><input required type="email" maxLength={180} placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></div><div className="form-row"><input maxLength={40} placeholder="Phone / WhatsApp" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Website / Web application</option><option>College / School portal</option><option>Business website</option><option>Admin dashboard</option><option>Java application</option><option>Data analytics dashboard</option><option>Other</option></select></div><input maxLength={180} placeholder="Project title (optional)" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/><div className="form-row"><select value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}><option>Not decided</option><option>Below ₹5,000</option><option>₹5,000–₹15,000</option><option>₹15,000–₹30,000</option><option>₹30,000+</option></select><input maxLength={100} placeholder="Preferred deadline" value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})}/></div><input type="url" maxLength={500} placeholder="Reference URL (optional)" value={form.referenceUrl} onChange={e=>setForm({...form,referenceUrl:e.target.value})}/><textarea required rows={5} maxLength={3000} placeholder="Describe your project, required features and expectations…" value={form.details} onChange={e=>setForm({...form,details:e.target.value})}/><label>Optional attachment (PDF/JPG/PNG/WebP, max 1.2 MB)<input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" onChange={e=>setAttachment(e.target.files?.[0]||null)}/></label><button className="button primary">Send project request <ArrowUpRight size={16}/></button>{status&&<p className="notice" role="status">{status}</p>}</form>
}

function ProjectRequestsAdmin(){
 const [rows,setRows]=useState<any[]>([]);const [notice,setNotice]=useState('');
 async function load(){try{const r=await api.get('/admin/project-requests');setRows(Array.isArray(r.data)?r.data:[]);setNotice('');}catch(e:any){setNotice(e?.response?.data?.message||'Could not load project requests. Apply migration 0005 and deploy Worker.');}}
 useEffect(()=>{load();},[]);
 async function changeStatus(id:number,status:string){try{await api.put(`/admin/project-requests/${id}`,{status});await load();}catch{setNotice('Could not update request status.');}}
 async function downloadAttachment(id:number){try{const r=await api.get(`/admin/project-requests/${id}/attachment`,{responseType:'blob'});const url=URL.createObjectURL(r.data);const a=document.createElement('a');a.href=url;a.download=`project-request-${id}-attachment`;a.click();URL.revokeObjectURL(url);}catch{setNotice('Attachment download failed.');}}
 return <section className="admin-list"><div className="row-actions"><h2>Project requests ({rows.length})</h2><button onClick={load}>Refresh</button></div>{notice&&<p className="notice">{notice}</p>}{rows.map(r=><article className="admin-row" key={r.id}><div><b>#{r.id} · {r.name} · {r.email}</b><p>{r.project_title||r.project_type} · {r.budget||'Budget not specified'} · {r.deadline||'Flexible'}</p><p>{r.description}</p>{r.phone&&<small>Phone: {r.phone} · </small>}{r.reference_url&&<a href={r.reference_url} target="_blank" rel="noreferrer">Reference link</a>}{r.attachment_id&&<button onClick={()=>downloadAttachment(r.id)}>Download attachment</button>}<small>Received: {r.created_at}</small></div><label>Status<select value={r.status} onChange={e=>changeStatus(r.id,e.target.value)}><option value="NEW">New</option><option value="REVIEWING">Reviewing</option><option value="QUOTATION_SENT">Quotation sent</option><option value="ACCEPTED">Accepted</option><option value="IN_PROGRESS">In progress</option><option value="COMPLETED">Completed</option><option value="REJECTED">Rejected</option></select></label></article>)}{!rows.length&&!notice&&<p>No project requests yet.</p>}</section>
}

function MediaLibraryAdmin(){
 const [rows,setRows]=useState<any[]>([]);const [file,setFile]=useState<File|null>(null);const [visibility,setVisibility]=useState('public');const [notice,setNotice]=useState('');
 async function load(){try{const r=await api.get('/admin/media');setRows(Array.isArray(r.data)?r.data:[]);}catch(e:any){setNotice(e?.response?.data?.message||'Could not load media library. Apply migration 0004 first.');}}
 useEffect(()=>{load();},[]);
 async function upload(e:React.FormEvent){e.preventDefault();if(!file)return;const data=new FormData();data.set('file',file);data.set('visibility',visibility);try{const r=await api.post('/admin/media',data,{headers:{'Content-Type':'multipart/form-data'}});setNotice(r.data.url?`Uploaded. Public URL: ${r.data.url}`:'Uploaded as private media.');setFile(null);await load();}catch(err:any){setNotice(err?.response?.data?.message||'Upload failed.');}}
 async function remove(id:number){if(!confirm('Delete this media item?'))return;try{await api.delete(`/admin/media/${id}`);await load();}catch{setNotice('Delete failed.');}}
 return <section className="admin-list"><h2>Media library</h2><p className="profile-help">D1 storage only. PDF/JPG/PNG/WebP, maximum 1.2 MB per file. Use public URL in a CMS record, for example resumes: data.fileUrl.</p><form className="admin-editor" onSubmit={upload}><input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" required onChange={e=>setFile(e.target.files?.[0]||null)}/><select value={visibility} onChange={e=>setVisibility(e.target.value)}><option value="public">Public (for resumes/certificates/project images)</option><option value="private">Private (not publicly accessible)</option></select><button className="button primary">Upload to D1</button></form>{notice&&<p className="notice">{notice}</p>}{rows.map(x=><article className="admin-row" key={x.id}><div><b>{x.file_name}</b><p>{x.mime_type} · {(x.file_size/1024).toFixed(1)} KB · {x.visibility}</p>{x.visibility==='public'&&<button onClick={()=>navigator.clipboard?.writeText(`${api.defaults.baseURL}/media/${x.id}`)}>Copy public URL</button>}</div><button onClick={()=>remove(x.id)}><Trash2 size={15}/></button></article>)}</section>
}

function ResumeCertificateManager({module}:{module:'resumes'|'certificates'}){
 const [items,setItems]=useState<CmsItem[]>([]);const [editing,setEditing]=useState<CmsItem|null>(null);
 const [title,setTitle]=useState('');const [slug,setSlug]=useState('');const [summary,setSummary]=useState('');
 const [issuer,setIssuer]=useState('');const [issuedAt,setIssuedAt]=useState('');const [credentialId,setCredentialId]=useState('');const [verifyUrl,setVerifyUrl]=useState('');const [role,setRole]=useState('');
 const [file,setFile]=useState<File|null>(null);const [fileUrl,setFileUrl]=useState('');const [fileName,setFileName]=useState('');const [published,setPublished]=useState(true);const [busy,setBusy]=useState(false);const [notice,setNotice]=useState('');
 async function load(){try{const rows=await getContent(module);setItems(rows);}catch{setNotice('Could not load records. Check Worker connection and Admin login.');}}
 useEffect(()=>{load();},[module]);
 function reset(){setEditing(null);setTitle('');setSlug('');setSummary('');setIssuer('');setIssuedAt('');setCredentialId('');setVerifyUrl('');setRole('');setFile(null);setFileUrl('');setFileName('');setPublished(true);}
 function edit(x:CmsItem){setEditing(x);setTitle(x.title);setSlug(x.slug);setSummary(x.summary);setIssuer(String(x.data?.issuer||''));setIssuedAt(String(x.data?.issuedAt||''));setCredentialId(String(x.data?.credentialId||''));setVerifyUrl(String(x.data?.verifyUrl||''));setRole(String(x.data?.role||''));setFileUrl(String(x.data?.fileUrl||''));setFileName(String(x.data?.fileName||''));setPublished(x.published);setFile(null);}
 async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setNotice('');try{let finalUrl=fileUrl;let finalName=fileName;if(file){const form=new FormData();form.set('file',file);form.set('visibility','public');const uploaded=await api.post('/admin/media',form);finalUrl=uploaded.data.url;finalName=uploaded.data.fileName||file.name;if(!finalUrl)throw new Error('Upload did not return a public URL.');}
  if(!finalUrl.trim())throw new Error(module==='resumes'?'Add a Google Drive share link or select a resume PDF.':'Add a Google Drive share link or select a certificate file.');
  if(!/^https:\/\//i.test(finalUrl))throw new Error('Please enter a valid HTTPS share link.');
  const data={fileUrl:finalUrl,fileName:finalName,issuer,issuedAt,credentialId,verifyUrl,role};
  const body={module,title,slug,summary,dataJson:JSON.stringify(data),published,featured:false,sortOrder:0};
  if(editing)await api.put(`/admin/content/${module}/${editing.id}`,body);else await api.post(`/admin/content/${module}`,body);
  setNotice(`${module==='resumes'?'Resume':'Certificate'} saved successfully.`);reset();await load();
 }catch(err:any){setNotice(err?.response?.data?.message||err?.message||'Save failed.');}finally{setBusy(false);}}
 async function remove(id:number){if(!confirm('Delete this resume/certificate record? The linked Google Drive file will not be deleted. Any previously uploaded D1 media file remains in Media Library.'))return;try{await api.delete(`/admin/content/${module}/${id}`);await load();setNotice('Record deleted.');}catch{setNotice('Delete failed.');}}
 const isResume=module==='resumes';
 return <section className="asset-manager"><div className="asset-manager-intro"><div><span className="section-label">OWNER / FILE MANAGEMENT</span><h2>{isResume?'Resume Manager':'Certificate Manager'}</h2><p>{isResume?'Publish role-specific PDF resumes.':'Publish certificate scans and maintain issuer and verification details.'} Paste a Google Drive share link to keep large files in Drive; only the link and details are saved in D1. Direct uploads remain optional (max 1.2 MB).</p></div><span className="asset-manager-count">{items.length} records</span></div>
 <form className="admin-editor asset-editor" onSubmit={save}><div className="row-actions"><h3>{editing?'Edit record':isResume?'Add new resume':'Add new certificate'}</h3><button type="button" onClick={reset}>New</button></div>
 <label>Title<input required maxLength={140} value={title} onChange={e=>{setTitle(e.target.value);if(!editing)setSlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));}} placeholder={isResume?'Java Full Stack Developer Resume':'Google Cloud Skills Boost Certificate'}/></label>
 <label>URL slug<input required maxLength={160} value={slug} onChange={e=>setSlug(e.target.value)}/></label>
 <label>Description<textarea rows={3} maxLength={1200} value={summary} onChange={e=>setSummary(e.target.value)} placeholder="Short public description"/></label>
 {isResume?<label>Resume role<input value={role} onChange={e=>setRole(e.target.value)} placeholder="Java Developer / Data Analyst / Full Stack Developer"/></label>:<><label>Issuer / Organization<input value={issuer} onChange={e=>setIssuer(e.target.value)} placeholder="Google / CTTC / Coursera"/></label><div className="form-row"><label>Issue date<input value={issuedAt} onChange={e=>setIssuedAt(e.target.value)} placeholder="November 2026"/></label><label>Credential ID<input value={credentialId} onChange={e=>setCredentialId(e.target.value)} placeholder="Optional ID"/></label></div><label>Verification URL<input type="url" value={verifyUrl} onChange={e=>setVerifyUrl(e.target.value)} placeholder="https://..."/></label></>}
 <label>Google Drive / external file share link<input type="url" inputMode="url" value={fileUrl} onChange={e=>setFileUrl(e.target.value)} placeholder="https://drive.google.com/file/d/FILE_ID/view?usp=sharing"/><small>Google Drive me General access → Anyone with the link → Viewer set karo. Link public viewers ke liye accessible hona chahiye.</small></label>
 <label>Or upload {isResume?'PDF resume':'certificate PDF or image'} (optional)<input type="file" accept={isResume?'application/pdf':'application/pdf,image/jpeg,image/png,image/webp'} onChange={e=>setFile(e.target.files?.[0]||null)}/></label>
 {fileUrl&&<p className="profile-help">Current / entered file: <a href={fileUrl} target="_blank" rel="noopener noreferrer">{fileName||'Open linked file'} ↗</a>. Selecting a file upload replaces this link.</p>}
 <label className="check"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)}/> Published on public website</label>
 <div className="row-actions"><button className="button primary" disabled={busy}>{busy?'Saving…':editing?'Update record':'Upload & save'}</button><button type="button" onClick={reset}>Clear</button></div>{notice&&<p className="notice" role="status">{notice}</p>}</form>
 <div className="admin-list"><h3>Existing {isResume?'resumes':'certificates'}</h3>{items.map(x=><article className="admin-row asset-record" key={x.id}><div><b>{x.title}</b><p>{x.summary}</p><small>{x.published?'Published':'Draft'} · {String(x.data?.issuer||x.data?.role||'')} · {String(x.data?.issuedAt||'')}</small>{typeof x.data?.fileUrl==='string'&&<a href={x.data.fileUrl} target="_blank" rel="noopener noreferrer">Open linked file ↗</a>}</div><div className="row-actions"><button onClick={()=>edit(x)}>Edit</button><button onClick={()=>remove(x.id)}><Trash2 size={15}/></button></div></article>)}{!items.length&&<p className="profile-help">No records yet. Add the first one above.</p>}</div></section>
}

function ResumeCenter(){const [items,setItems]=useState<CmsItem[]>([]);useEffect(()=>{getContent('resumes').then(setItems).catch(()=>setItems([]));},[]);if(!items.length)return null;return <section className="section wrap"><div className="section-label">CAREER / RESUME CENTER</div><h2 className="section-title">Choose a <span>resume.</span></h2><div className="project-grid">{items.map(r=><article className="project-card" key={r.id}><h3>{r.title}</h3><p>{r.summary}</p>{typeof r.data?.fileUrl==='string'&&/^https?:\/\//.test(r.data.fileUrl)&&<><a className="button primary" href={r.data.fileUrl} target="_blank" rel="noopener noreferrer">View / Download PDF ↗</a>{googleDrivePreview(r.data.fileUrl)&&<iframe className="drive-preview resume-drive-preview" src={googleDrivePreview(r.data.fileUrl)} title={`${r.title} preview`} loading="lazy"/>}</>}</article>)}</div></section>}

type AssistantMessage = { role: 'user' | 'assistant'; content: string };
function Assistant(){
 const [q,setQ]=useState('');
 const [open,setOpen]=useState(false);
 const [messages,setMessages]=useState<AssistantMessage[]>([{role:'assistant',content:"Hi! I'm HM AI. Ask me about Hemanta's projects, current skills, education or beginner-level programming topics."}]);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');

 useEffect(()=>{
  if(!open)return;
  const closeOnEscape=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};
  window.addEventListener('keydown',closeOnEscape);
  return ()=>window.removeEventListener('keydown',closeOnEscape);
 },[open]);

 async function ask(question=q){
  const clean=question.trim();if(!clean||busy)return;
  setMessages(prev=>[...prev,{role:'user',content:clean}]);
  setQ('');setError('');setBusy(true);
  try{
   const r=await api.post('/assistant/ask',{question:clean});
   setMessages(prev=>[...prev,{role:'assistant',content:String(r.data?.answer||'I could not create an answer. Please try again.')}]);
  }catch(e:any){
   setError(e?.response?.data?.message||'AI is temporarily unavailable. Please try again later.');
  }finally{setBusy(false);}
 }

 function submit(e:React.FormEvent){e.preventDefault();void ask();}

 return <div className="assistant-widget">
  <button type="button" className="assistant-launcher" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?'Close HM AI':'Open HM AI'}>
   <span className="assistant-launcher-icon"><Bot size={20}/></span>
   <span>HM AI Assistant</span>
   <i/>
  </button>
  {open&&<section className="assistant-widget-window" role="dialog" aria-label="HM AI Assistant">
   <div className="assistant-panel">
    <div className="assistant-head">
     <span className="assistant-avatar"><Bot size={21}/></span>
     <div><b>HM AI Assistant</b><small><i/> Cloud AI · No login required</small></div>
     <span className="assistant-powered"><Sparkles size={14}/> AI</span>
     <button type="button" className="assistant-close" onClick={()=>setOpen(false)} aria-label="Close chat"><X size={17}/></button>
    </div>
    <div className="assistant-messages" aria-live="polite">
     {messages.map((m,i)=><div className={`assistant-message ${m.role}`} key={`${m.role}-${i}`}>
      <span className="assistant-message-icon">{m.role==='assistant'?<Bot size={15}/>:<span>YOU</span>}</span>
      <p>{m.content}</p>
     </div>)}
     {busy&&<div className="assistant-message assistant"><span className="assistant-message-icon"><Bot size={15}/></span><p className="assistant-typing">Thinking<span>.</span><span>.</span><span>.</span></p></div>}
    </div>
    {error&&<p className="assistant-error" role="alert">{error}</p>}
    <div className="assistant-suggestions">
     <button type="button" onClick={()=>void ask('Tell me about my completed projects.')}>My projects</button>
     <button type="button" onClick={()=>void ask('What are my current skills?')}>My skills</button>
     <button type="button" onClick={()=>void ask('Explain Java OOP in simple words.')}>Learn Java OOP</button>
    </div>
    <form className="assistant-input-row" onSubmit={submit}>
     <input value={q} onChange={e=>setQ(e.target.value)} required maxLength={1200} placeholder="Ask HM AI something…" aria-label="Ask HM AI a question"/>
     <button className="button primary" disabled={busy||!q.trim()} aria-label="Send question"><Send size={17}/><span>Send</span></button>
    </form>
    <p className="assistant-footnote">AI answers can be imperfect. Portfolio facts are limited to verified information. Free usage has a daily limit.</p>
   </div>
  </section>}
 </div>;
}


function LiveBackground(){
 const canvasRef=useRef<HTMLCanvasElement|null>(null);
 useEffect(()=>{
  const canvas=canvasRef.current;if(!canvas)return;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=0,height=0,raf=0,frame=0,scrollY=0;
  let particles:{x:number;y:number;z:number;speed:number;size:number}[]=[];
  const onScroll=()=>{scrollY=window.scrollY||0;};
  const resize=()=>{
   const dpr=Math.min(window.devicePixelRatio||1,1.5);
   width=window.innerWidth;height=window.innerHeight;
   canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
   canvas.style.width=width+'px';canvas.style.height=height+'px';
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const count=Math.min(width<700?48:105,Math.floor(width*height/10500));
   particles=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,z:Math.random(),speed:.12+Math.random()*.38,size:.5+Math.random()*1.5}));
  };
  const draw=()=>{
   frame++;ctx.clearRect(0,0,width,height);
   const glow=ctx.createRadialGradient(width*.72,height*.28,0,width*.72,height*.28,Math.max(width,height)*.8);
   glow.addColorStop(0,'rgba(24,83,160,.19)');glow.addColorStop(.48,'rgba(70,20,130,.10)');glow.addColorStop(1,'rgba(2,5,18,0)');
   ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
   const drift=reduced?0:frame*.16+scrollY*.035;
   particles.forEach((p,i)=>{
    if(!reduced){p.y-=p.speed*.32;if(p.y<0){p.y=height;p.x=Math.random()*width;}}
    const x=p.x+Math.sin((p.y+drift+i*13)*.004)*12;
    ctx.beginPath();ctx.arc(x,p.y,p.size,0,Math.PI*2);
    ctx.fillStyle=i%5===0?'rgba(28,221,255,.85)':'rgba(175,124,255,.65)';ctx.fill();
    if(i%4===0){
     for(let j=i+1;j<Math.min(i+5,particles.length);j++){
      const q=particles[j],dx=x-q.x,dy=p.y-q.y,dist=Math.hypot(dx,dy);
      if(dist<105){ctx.beginPath();ctx.moveTo(x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(60,150,255,${(1-dist/105)*.12})`;ctx.lineWidth=.7;ctx.stroke();}
     }
    }
   });
   // Strong, full-screen flowing energy waves (not the hero's static globe/orbits).
   const waveTime=reduced?0:frame*.012;
   for(let w=0;w<5;w++){
    ctx.beginPath();
    const base=height*(.28+w*.145)+Math.sin(scrollY*.0012+w)*22;
    for(let x=0;x<=width+12;x+=12){
     const y=base+Math.sin(x*.006+waveTime+w*1.35)*(24+w*7)+Math.sin(x*.0028-waveTime*.72+w)*18;
     if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    const hue=w%2===0?'34,211,238':'168,85,247';
    ctx.strokeStyle=`rgba(${hue},${.17+w*.025})`;ctx.lineWidth=w===2?2.2:1.15;ctx.shadowBlur=18;ctx.shadowColor=`rgba(${hue},.55)`;ctx.stroke();ctx.shadowBlur=0;
   }
   // Small luminous data streaks drifting diagonally through the scene.
   if(!reduced){
    for(let s=0;s<18;s++){
     const x=((s*137+frame*(.35+(s%3)*.12))%(width+100))-50;
     const y=(s*97+frame*(.18+(s%4)*.06))%(height+80)-40;
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+18,y-30);ctx.strokeStyle=s%2?'rgba(34,211,238,.28)':'rgba(192,132,252,.25)';ctx.lineWidth=1;ctx.stroke();
    }
   }
   const cx=width*.72,cy=height*.30,r=Math.min(width*.24,210);
   ctx.save();ctx.translate(cx,cy);ctx.rotate(reduced?-.2:frame*.0018);
   [1,.78,.55].forEach((scale,k)=>{ctx.beginPath();ctx.ellipse(0,0,r*scale,r*scale*.42,k*.7,0,Math.PI*2);ctx.strokeStyle=k===0?'rgba(32,207,255,.28)':'rgba(174,79,255,.2)';ctx.lineWidth=1;ctx.stroke();});
   ctx.restore();
   if(!reduced)raf=requestAnimationFrame(draw);
  };
  resize();onScroll();draw();window.addEventListener('resize',resize);window.addEventListener('scroll',onScroll,{passive:true});
  return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);window.removeEventListener('scroll',onScroll);};
 },[]);
 return <div className="live-universe" aria-hidden="true"><canvas ref={canvasRef}/></div>;
}
function LiveClock(){
 const [now,setNow]=useState(()=>new Date());
 useEffect(()=>{const id=window.setInterval(()=>setNow(new Date()),1000);return()=>window.clearInterval(id);},[]);
 return <div className="live-clock"><span className="clock-dot"/><div><b>{new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now)}</b><small>{new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',day:'2-digit',month:'short',year:'numeric'}).format(now)} · INDIA (IST)</small></div></div>;
}
function MiniTerminal(){
 const [command,setCommand]=useState('');const [output,setOutput]=useState('Welcome, visitor. Type help to explore Hemanta’s portfolio.');
 function run(e:React.FormEvent){e.preventDefault();const c=command.trim().toLowerCase();const replies:Record<string,string>={help:'Available: about · skills · projects · education · contact · clear',about:'Hemanta Malik — B.Tech CSE student at KIST, expected to graduate in 2027. Currently strengthening Java and software fundamentals.',skills:'Core Java · OOP Concepts · Basic DSA · Operating Systems · MS Word · MS PowerPoint. Python and SQL are exploration areas.',projects:'Explore IntelliGate AI, Guardian One and KIST Digital College in the Projects section.',education:'B.Tech Computer Science & Engineering — KIST (BPUT).',contact:'Email: malikhemanta297@gmail.com'};
 if(c==='clear')setOutput('Terminal cleared. Type help to explore.');else setOutput(replies[c]||`Command not found: ${c}. Type help.`);
 setCommand('');
 }
 return <div className="terminal-window"><div className="terminal-head"><span/><span/><span/><small>hemanta@portfolio:~</small></div><div className="terminal-body"><p><i>visitor@web</i>:~$ whoami</p><b>Hemanta Malik</b><p><i>visitor@web</i>:~$ skills --list</p><b>Core Java · OOP · Basic DSA</b><p className="terminal-output">{output}</p><form onSubmit={run}><label htmlFor="terminal-command">visitor@web:~$</label><input id="terminal-command" value={command} onChange={e=>setCommand(e.target.value)} placeholder="type help..." aria-label="Terminal command"/></form></div></div>;
}

function GitHubStats(){
 const [stats,setStats]=useState<{repos:number;followers:number;following:number;created:string}|null>(null);
 const [status,setStatus]=useState('Loading public GitHub profile…');
 useEffect(()=>{
  let alive=true;
  fetch('https://api.github.com/users/hemanta143hm',{headers:{Accept:'application/vnd.github+json'}})
   .then(r=>{if(!r.ok)throw new Error('GitHub profile is temporarily unavailable');return r.json();})
   .then(d=>{if(alive){setStats({repos:d.public_repos,followers:d.followers,following:d.following,created:new Date(d.created_at).getFullYear().toString()});setStatus('Live public GitHub profile');}})
   .catch(()=>{if(alive)setStatus('Live stats unavailable right now. Open GitHub profile instead.');});
  return()=>{alive=false;};
 },[]);
 return <section className="github-live wrap"><div className="section-label">LIVE / GITHUB PROFILE</div><div className="github-live-head"><div><h2>Building in <span>public.</span></h2><p>{status}</p></div><a className="button secondary" href="https://github.com/hemanta143hm" target="_blank" rel="noreferrer"><Github size={16}/> View GitHub <ArrowUpRight size={15}/></a></div>
 {stats&&<div className="github-stat-grid"><div><b>{stats.repos}</b><small>Public repositories</small></div><div><b>{stats.followers}</b><small>Followers</small></div><div><b>{stats.following}</b><small>Following</small></div><div><b>{stats.created}</b><small>GitHub since</small></div></div>}
 </section>;
}
function CommandPalette(){
 const [open,setOpen]=useState(false);const [query,setQuery]=useState('');
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v);}if(e.key==='Escape')setOpen(false);};
  window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey);
 },[]);
 const items=[{name:'About me',hint:'Go to introduction',target:'#about'},{name:'Skills & technologies',hint:'Explore tech stack',target:'#skills'},{name:'Projects',hint:'View selected work',target:'#projects'},{name:'Certificates',hint:'View certificates',target:'#certificates'},{name:'Contact',hint:'Send a message',target:'#contact'},{name:'Recruiter view',hint:'Open recruiter profile',target:'/recruiter'},{name:'Games',hint:'Open game zone',target:'/games'},{name:'GitHub profile',hint:'Open GitHub in new tab',target:'https://github.com/hemanta143hm'}];
 const filtered=items.filter(x=>(x.name+' '+x.hint).toLowerCase().includes(query.toLowerCase()));
 function go(target:string){setOpen(false);setQuery('');if(target.startsWith('http'))window.open(target,'_blank','noopener,noreferrer');else if(target.startsWith('/'))window.location.href=target;else document.querySelector(target)?.scrollIntoView({behavior:'smooth',block:'start'});}
 return <>
  <button className="command-trigger" onClick={()=>setOpen(true)} aria-label="Open command palette"><Search size={17}/><span>Quick search</span><kbd>Ctrl K</kbd></button>
  {open&&<div className="command-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}><div className="command-panel" role="dialog" aria-modal="true" aria-label="Website quick search"><div className="command-input-row"><Search size={19}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search pages, projects, skills…"/><kbd>ESC</kbd></div><div className="command-results">{filtered.map(x=><button key={x.target} onClick={()=>go(x.target)}><span><b>{x.name}</b><small>{x.hint}</small></span><ArrowUpRight size={16}/></button>)}{!filtered.length&&<p>No matching results. Try “projects” or “contact”.</p>}</div><div className="command-footer">NAVIGATE YOUR PORTFOLIO <span>↑ ↓ ENTER · ESC</span></div></div></div>}
 </>;
}
function TiltProjectCard({project}:{project:Project}){
 const cardRef=useRef<HTMLElement|null>(null);
 function move(e:React.PointerEvent<HTMLElement>){
  if(e.pointerType!=='mouse')return;
  const el=cardRef.current;if(!el)return;
  const r=el.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;
  el.style.setProperty('--tilt-x',`${x*10}deg`);el.style.setProperty('--tilt-y',`${-y*10}deg`);
  el.style.setProperty('--glow-x',`${(x+.5)*100}%`);el.style.setProperty('--glow-y',`${(y+.5)*100}%`);
 }
 function reset(){const el=cardRef.current;if(!el)return;el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg');el.style.setProperty('--glow-x','50%');el.style.setProperty('--glow-y','50%');}
 return <article ref={cardRef} className="project-card project-card-3d" onPointerMove={move} onPointerLeave={reset}>
  <div className="project-card-shine" aria-hidden="true"/><div className="project-top"><span>{project.category}</span>{project.status&&<span className="project-status">{project.status}</span>}<ArrowUpRight/></div>
  <h3>{project.liveUrl&&/^https?:\/\//i.test(project.liveUrl)?<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open live project: ${project.title}`}>{project.title} ↗</a>:<Link to={`/projects/${project.slug}`}>{project.title}</Link>}</h3><p>{project.summary}</p><div className="tags">{(project.technologies||[]).map(t=><span key={t}>{t}</span>)}</div>
  <div className="project-links">
   {project.githubUrl&&<a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
   {project.liveUrl&&/^https?:\/\//i.test(project.liveUrl)&&<a className="button primary project-live-button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">View live project ↗</a>}<Link to={`/projects/${project.slug}`}>Project details ↗</Link>
  </div>
 </article>;
}


function PortraitTilt({children}:{children:React.ReactNode}){
 const ref=useRef<HTMLDivElement|null>(null);
 function move(e:React.PointerEvent<HTMLDivElement>){if(e.pointerType!=='mouse')return;const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--portrait-x',`${x*12}deg`);el.style.setProperty('--portrait-y',`${-y*10}deg`);}
 function reset(){const el=ref.current;if(!el)return;el.style.setProperty('--portrait-x','0deg');el.style.setProperty('--portrait-y','0deg');}
 return <div ref={ref} className="portrait-tilt" onPointerMove={move} onPointerLeave={reset} onTouchMove={e=>{const t=e.touches[0],el=ref.current;if(!t||!el)return;const r=el.getBoundingClientRect();const x=(t.clientX-r.left)/r.width-.5;const y=(t.clientY-r.top)/r.height-.5;el.style.setProperty('--portrait-x',`${x*8}deg`);el.style.setProperty('--portrait-y',`${-y*7}deg`);}} onTouchEnd={reset}>{children}</div>;
}


function HomeGames(){const [games,setGames]=useState<CmsItem[]>([]);useEffect(()=>{getContent('games').then(rows=>setGames(rows.filter(g=>g.published&&(g.featured||g.data?.featuredOnHome===true)).slice(0,3))).catch(()=>setGames([]));},[]);if(!games.length)return null;return <section className="section wrap home-games"><div className="section-label">ARCADE / FEATURED GAMES</div><div className="section-heading"><h2 className="section-title">Games <span>Arena.</span></h2><Link className="button secondary" to="/games">Explore all games ↗</Link></div><div className="project-grid">{games.map(g=><article className="project-card" key={g.id}><div className="project-top"><span>{String(g.data?.category||'BROWSER GAME')}</span><ArrowUpRight/></div><h3>{g.title}</h3><p>{g.summary}</p><Link className="button primary" to="/games">Play game ↗</Link></article>)}</div></section>}

function Home(){
 const [projects,setProjects]=useState<Project[]>([]);
 const [profile,setProfile]=useState<CmsItem|null>(null);
 const [skillItems,setSkillItems]=useState<CmsItem[]>([]);
 useEffect(()=>{getProjects().then(setProjects).catch(()=>setProjects([]));getContent('profile').then(items=>setProfile(items.find(x=>x.slug==='hemanta-malik')||items[0]||null)).catch(()=>setProfile(null));getContent('skills').then(setSkillItems).catch(()=>setSkillItems([]));},[]);
 const profileData=profile?.data||{};const profileName=profile?.title||'Hemanta Malik';const profileBio=profile?.summary||"B.Tech CSE student building practical projects while strengthening Java and software fundamentals.";const profileHeadline=String(profileData.headline||'B.Tech CSE Student | Aspiring Java Full Stack Developer | Exploring Data Analytics');const profilePhoto=String(profileData.photoUrl||'/hemanta-portrait.webp');const linkedinUrl=String(profileData.linkedinUrl||'https://www.linkedin.com/in/hemanta-malik-4bb512399/');const githubUrl=String(profileData.githubUrl||'https://github.com/hemanta143hm');const profileEmail=String(profileData.email||'malikhemanta297@gmail.com');const profileLocation=String(profileData.location||'Odisha, India');
 const fallbackSkills=[{title:'Core Java',level:'Beginner / Practicing',icon:'☕'},{title:'OOP Concepts',level:'Learning / Practicing',icon:'◇'},{title:'Basic DSA',level:'Fundamentals',icon:'⌘'},{title:'Operating Systems',level:'Fundamentals',icon:'▤'},{title:'MS Word',level:'Working knowledge',icon:'W'},{title:'MS PowerPoint',level:'Working knowledge',icon:'P'}];
 return <><LiveBackground/><div className="fixed-portrait-backdrop" aria-hidden="true"><img src={profilePhoto} alt=""/><div className="backdrop-halo"/><div className="backdrop-grid"/><div className="backdrop-wave backdrop-wave-a"/><div className="backdrop-wave backdrop-wave-b"/><div className="backdrop-wave backdrop-wave-c"/><div className="backdrop-vignette"/></div><Nav/><CommandPalette/><main className="home-main">
 <section className="hero-v2 wrap">
  <div className="hero-copy-v2"><div className="hero-pill"><span className="pulse"/> OPEN TO INTERNSHIPS & OPPORTUNITIES</div>
   <p className="hero-greeting">HELLO, I'M</p><h1>{profileName.split(' ').slice(0,-1).join(' ')||profileName}<br/><span>{profileName.split(' ').slice(-1)[0]}</span></h1>
   <h2 className="hero-role">{profileHeadline}</h2>
   <p className="hero-description">{profileBio}</p>
   <div className="actions"><a className="button primary" href="#projects">Explore My Work <ArrowUpRight size={17}/></a><a className="button secondary" href={`mailto:${profileEmail}`} ><Mail size={16}/> Contact Me</a></div>
   <div className="socials hero-socials"><a href={githubUrl} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a><a href={linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a><a href={`mailto:${profileEmail}`}><Mail size={18}/> Email</a><Link to="/recruiter">Recruiter View <ArrowUpRight size={15}/></Link></div>
  </div>
  <div className="hero-visual"><div className="globe-halo"><div className="globe-grid"/></div><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><MiniTerminal/><PortraitTilt><div className="portrait-frame"><img src={profilePhoto} alt={`${profileName} portrait`} onError={e=>{(e.currentTarget as HTMLImageElement).src="/hemanta-portrait.webp";}}/></div></PortraitTilt><div className="floating-tag tag-dev"><Code2 size={17}/> Java / Full Stack Learner</div><div className="floating-tag tag-data"><Database size={17}/> Data & Analytics</div><div className="floating-tag tag-ai"><BrainCircuit size={17}/> AI Exploration</div><div className="location-chip">⌖ {profileLocation} <small>● {String(profileData.availability||'Open to opportunities')}</small></div></div>
  <aside className="hero-sidecards" aria-label="Focus areas">
   <article className="hero-sidecard"><div className="card-icon"><Code2/></div><small>01 / DEVELOPMENT</small><strong>Java & Full Stack</strong><p>Building practical web and software projects.</p></article>
   <article className="hero-sidecard"><div className="card-icon"><Database/></div><small>02 / DATA</small><strong>Analytics & Insights</strong><p>Learning to turn data into useful decisions.</p></article>
   <article className="hero-sidecard"><div className="card-icon"><BrainCircuit/></div><small>03 / EXPLORATION</small><strong>AI & Automation</strong><p>Exploring responsible AI-powered workflows.</p></article>
  </aside>
  <div className="hero-bottom-clock"><LiveClock/></div>
 </section>
 <section className="stats-ribbon wrap"><div><Layers3/><b>B.Tech CSE</b><small>KIST (BPUT)</small></div><div><Code2/><b>Project Builder</b><small>Learning by building</small></div><div><ShieldCheck/><b>CTTC Training</b><small>Java development</small></div><div><BrainCircuit/><b>AI & Data</b><small>Exploring new tech</small></div><div><Layers3/><b>Open to Work</b><small>Internship & fresher roles</small></div></section>
 <section id="about" className="about-v2 wrap"><div className="about-art"><div className="about-art-grid"/><div className="about-code-card"><span>01</span><span>public class Hemanta {'{'}</span><span>  learn();</span><span>  build();</span><span>  improve();</span><span>{'}'}</span></div><div className="about-art-caption">BUILD • LEARN • REPEAT</div></div><div className="about-copy"><div className="section-label">01 / ABOUT ME</div><h2>Curious mind.<br/><span>Builder's mindset.</span></h2><p>{profileBio}</p><div className="quality-list"><span>✦ Problem Solver</span><span>✦ Quick Learner</span><span>✦ Consistent Builder</span></div><a className="button primary" href="#projects">See my projects <ArrowUpRight size={16}/></a></div></section>
 <section id="skills" className="section wrap skills-v2"><div className="section-label">02 / TECH STACK</div><h2 className="section-title">Skills & <span>Technologies.</span></h2><p className="section-intro">Tools I use, study and explore while building my developer skill set.</p><div className="tech-grid">{(skillItems.length?skillItems.map(x=>({title:x.title,level:String(x.data?.level||'Learning'),icon:String(x.data?.icon||'✦')})):fallbackSkills).map(item=><div className="tech-tile" key={item.title}><span>{item.icon}</span><b>{item.title}</b><small className="skill-level">{item.level}</small></div>)}</div><p className="skills-note">Skill levels are shown honestly. Learning and practice are ongoing.</p></section>
 <section id="projects" className="section wrap projects-v2"><div className="section-label">03 / SELECTED WORK</div><div className="section-heading"><h2 className="section-title">Selected <span>projects.</span></h2><p>Completed work, active development and ideas in progress.</p></div><div className="project-grid">{projects.map(p=><TiltProjectCard key={p.id} project={p}/>)}{!projects.length&&<article className="project-card"><h3>Projects are being updated</h3><p>Published project records from the portfolio database will appear here.</p></article>}</div></section>
 <GitHubStats/><HomeGames/><DynamicSection module="services" title="Services & what I can build"/><ResumeCenter/><DynamicSection module="testimonials" title="Testimonials"/><DynamicSection module="faqs" title="Frequently asked questions"/><section className="section wrap" id="build-with-hemanta"><div className="section-label">WORK WITH ME / BUILD WITH HEMANTA</div><h2 className="section-title">Have an idea? <span>Let’s build it.</span></h2><p className="section-intro">Share your requirements, budget and timeline. Your request will arrive in the owner contact inbox.</p><ProjectRequestForm/></section><DynamicSection module="education" title="Education"/><DynamicSection module="experience" title="Experience"/><DynamicSection module="training" title="Training"/><DynamicSection module="certificates" title="Certificates"/><DynamicSection module="achievements" title="Achievements"/><DynamicSection module="analytics-showcase" title="Data analytics work"/><DynamicSection module="blog" title="Latest articles"/><Assistant/>
 <section id="contact" className="section wrap contact"><div className="section-label">04 / CONTACT</div><h2>Let's build something<br/><span>meaningful.</span></h2><p>For internships, fresher opportunities, collaborations and project enquiries.</p><ContactForm/></section>
 </main><footer className="footer wrap"><span>© {new Date().getFullYear()} Hemanta Malik</span><span>Designed &amp; developed by Hemanta Malik.</span><Link to="/admin">Owner login</Link></footer></>;
}
function Login({onLogin}:{onLogin:()=>void}){const [u,setU]=useState('');const [p,setP]=useState('');const [err,setErr]=useState('');async function go(e:React.FormEvent){e.preventDefault();setAdminCredentials(u,p);try{await api.get('/admin/me');onLogin();}catch{clearAdminCredentials();setErr('Login failed. Check owner username and password configuration.');}}return <form className="admin-card" onSubmit={go}><ShieldCheck/><h2>Owner sign in</h2><p>Protected management workspace.</p><input required autoComplete="username" placeholder="Owner username" value={u} onChange={e=>setU(e.target.value)}/><input required type="password" autoComplete="current-password" placeholder="Password" value={p} onChange={e=>setP(e.target.value)}/><button className="button primary">Sign in</button>{err&&<p className="form-error">{err}</p>}</form>}
function ProfileEditor({items,onRefresh}:{items:CmsItem[];onRefresh:()=>void}){
 const current=items.find(x=>x.slug==='hemanta-malik')||items[0]||null;
 const [title,setTitle]=useState(current?.title||'Hemanta Malik');
 const [summary,setSummary]=useState(current?.summary||'B.Tech Computer Science student strengthening Java and software fundamentals through practical projects.');
 const [headline,setHeadline]=useState(String(current?.data?.headline||'B.Tech CSE Student | Aspiring Java Full Stack Developer'));
 const [location,setLocation]=useState(String(current?.data?.location||'Odisha, India'));
 const [email,setEmail]=useState(String(current?.data?.email||'malikhemanta297@gmail.com'));
 const [github,setGithub]=useState(String(current?.data?.githubUrl||'https://github.com/hemanta143hm'));
 const [linkedin,setLinkedin]=useState(String(current?.data?.linkedinUrl||'https://www.linkedin.com/in/hemanta-malik-4bb512399/'));
 const [photo,setPhoto]=useState(String(current?.data?.photoUrl||'/hemanta-portrait.webp'));
 const [availability,setAvailability]=useState(String(current?.data?.availability||'Open to internships & fresher opportunities'));
 const [busy,setBusy]=useState(false);const [notice,setNotice]=useState('');
 useEffect(()=>{if(current){setTitle(current.title);setSummary(current.summary);setHeadline(String(current.data?.headline||''));setLocation(String(current.data?.location||''));setEmail(String(current.data?.email||''));setGithub(String(current.data?.githubUrl||''));setLinkedin(String(current.data?.linkedinUrl||''));setPhoto(String(current.data?.photoUrl||'/hemanta-portrait.webp'));setAvailability(String(current.data?.availability||''));}},[current?.id,current?.updatedAt]);
 async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setNotice('Saving profile…');const data={headline,location,email,githubUrl:github,linkedinUrl:linkedin,photoUrl:photo,availability};const body={module:'profile',title,slug:'hemanta-malik',summary,dataJson:JSON.stringify(data),published:true,featured:true,sortOrder:0};try{if(current)await api.put(`/admin/content/profile/${current.id}`,body);else await api.post('/admin/content/profile',body);setNotice('Profile saved. Public homepage will use the updated details.');onRefresh();}catch(err:any){setNotice(err?.response?.data?.message||'Could not save profile. Check Worker deployment.');}finally{setBusy(false);}}
 async function upload(e:React.ChangeEvent<HTMLInputElement>){const file=e.target.files?.[0];if(!file)return;if(!['image/jpeg','image/png','image/webp'].includes(file.type)){setNotice('Choose a JPG, PNG or WebP image.');return;}if(file.size>1_500_000){setNotice('Image must be 1.5 MB or smaller for D1 storage.');return;}const form=new FormData();form.append('photo',file);setBusy(true);setNotice('Uploading photo securely…');try{const r=await api.post('/admin/profile/photo',form,{headers:{'Content-Type':'multipart/form-data'}});setPhoto(r.data.url);setNotice('Photo uploaded. Save Profile to publish the new photo.');}catch(err:any){setNotice(err?.response?.data?.message||'Photo upload failed. Apply the D1 media migration and deploy the Worker update first.');}finally{setBusy(false);e.target.value='';}}
 async function removePhoto(){if(!confirm('Remove the uploaded profile photo?'))return;try{await api.delete('/admin/profile/photo');setPhoto('/hemanta-portrait.webp');setNotice('Uploaded photo removed. Default portrait will be used after saving.');}catch(err:any){setNotice(err?.response?.data?.message||'Could not remove photo from D1 media storage.');}}
 return <div className="profile-editor-layout"><form className="admin-editor profile-editor" onSubmit={save}><h2>My Profile Editor</h2><p className="profile-help">Change your public identity here. You can edit, replace or remove these details anytime.</p><div className="profile-photo-editor"><img src={photo||'/hemanta-portrait.webp'} alt="Profile preview" onError={e=>{(e.currentTarget as HTMLImageElement).src='/hemanta-portrait.webp';}}/><div><b>Profile picture</b><small>JPG, PNG or WebP · maximum 1.5 MB</small><label className="button secondary upload-label">Choose photo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={upload} disabled={busy}/></label><button type="button" className="text-button" onClick={removePhoto}>Remove uploaded photo</button></div></div><label>Full name<input required value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Professional headline<input value={headline} onChange={e=>setHeadline(e.target.value)} placeholder="B.Tech CSE Student | Java Developer"/></label><label>About / short bio<textarea rows={4} value={summary} onChange={e=>setSummary(e.target.value)}/></label><label>Location<input value={location} onChange={e=>setLocation(e.target.value)}/></label><label>Availability text<input value={availability} onChange={e=>setAvailability(e.target.value)}/></label><label>Public email<input type="email" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>GitHub URL<input type="url" value={github} onChange={e=>setGithub(e.target.value)}/></label><label>LinkedIn URL<input type="url" value={linkedin} onChange={e=>setLinkedin(e.target.value)}/></label><button className="button primary" disabled={busy}><Save size={16}/>{busy?'Please wait…':'Save Profile'}</button>{notice&&<p className="notice">{notice}</p>}</form><aside className="profile-live-preview"><div className="section-label">LIVE PREVIEW</div><div className="profile-preview-card"><img src={photo||'/hemanta-portrait.webp'} alt="Profile preview" onError={e=>{(e.currentTarget as HTMLImageElement).src='/hemanta-portrait.webp';}}/><h3>{title||'Your name'}</h3><p>{headline||'Your professional headline'}</p><small>{location}</small><div className="profile-preview-links"><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a></div></div><p className="profile-help">Profile photo upload uses the configured portfolio media API. Text and links use your existing CMS.</p></aside></div>
}

function AnalyticsAdmin(){
 const [data,setData]=useState<any>({events:[],totalMessages:0});const [notice,setNotice]=useState('');
 async function load(){try{const r=await api.get('/admin/analytics/summary');setData(r.data||{events:[],totalMessages:0});setNotice('');}catch(e:any){setNotice(e?.response?.data?.message||'Analytics could not be loaded.');}}
 useEffect(()=>{load();},[]);
 const total=(data.events||[]).reduce((sum:number,x:any)=>sum+Number(x.total||0),0);
 return <section className="admin-list"><div className="row-actions"><h2>Website analytics</h2><button onClick={load}>Refresh</button></div>{notice&&<p className="notice">{notice}</p>}<div className="github-stat-grid"><div><b>{total}</b><small>Recorded events</small></div><div><b>{data.totalMessages||0}</b><small>Contact messages</small></div></div>{(data.events||[]).map((x:any)=><article className="admin-row" key={x.event_type}><b>{x.event_type}</b><span>{x.total}</span></article>)}<p className="profile-help">These are aggregate counts from the existing visitor_events table. No personal visitor identity or IP address is shown here.</p></section>
}

function Admin(){const [logged,setLogged]=useState(restoreAdminCredentials());const [mod,setMod]=useState('projects');const [items,setItems]=useState<CmsItem[]>([]);const [editing,setEditing]=useState<CmsItem|null>(null);const [title,setTitle]=useState('');const [slug,setSlug]=useState('');const [summary,setSummary]=useState('');const [data,setData]=useState('{}');const [liveUrl,setLiveUrl]=useState('');const [published,setPublished]=useState(true);const [message,setMessage]=useState('');const [messages,setMessages]=useState<any[]>([]);async function load(){if(mod==='project-requests'||mod==='media-library'||mod==='analytics')return;try{const r=mod==='contact-messages'?await api.get('/admin/contact'):await api.get(`/admin/content/${mod}`);const payload=r.data;const rows=Array.isArray(payload)?payload:Array.isArray(payload?.items)?payload.items:Array.isArray(payload?.content)?payload.content:Array.isArray(payload?.data)?payload.data:[];setItems(rows);if(mod==='contact-messages')setMessages(rows);}catch{setMessage('Could not load data. Verify backend, database and owner access.');}}useEffect(()=>{if(logged)load();},[logged,mod]);function reset(){setEditing(null);setTitle('');setSlug('');setSummary('');setData('{}');setLiveUrl('');setPublished(true);}function edit(x:CmsItem){setEditing(x);setTitle(x.title);setSlug(x.slug);setSummary(x.summary);setData(JSON.stringify(x.data||{},null,2));setLiveUrl(String(x.data?.liveUrl||''));setPublished(x.published);}async function save(e:React.FormEvent){e.preventDefault();try{const parsedData=JSON.parse(data);if(mod==='projects'&&liveUrl.trim())parsedData.liveUrl=liveUrl.trim();const body={module:mod, title,slug,summary,dataJson:JSON.stringify(parsedData),published,featured:false,sortOrder:0};if(editing)await api.put(`/admin/content/${mod}/${editing.id}`,body);else await api.post(`/admin/content/${mod}`,body);setMessage('Saved successfully.');reset();load();}catch(e){setMessage('Save failed. Check JSON format and backend response.');}}async function del(id:number){if(!confirm('Delete this item permanently?'))return;try{await api.delete(`/admin/content/${mod}/${id}`);load();}catch{setMessage('Delete failed.');}}if(!logged)return <main className="admin-shell"><Nav/><div className="wrap admin-page"><Login onLogin={()=>setLogged(true)}/></div></main>;return <div className="admin-shell"><header className="admin-top"><Link className="brand" to="/">HM<span>.</span></Link><span>OWNER WORKSPACE</span><button className="button secondary" onClick={()=>{clearAdminCredentials();setLogged(false);}}> <LogOut size={16}/> Sign out</button></header><div className="admin-layout"><aside className="admin-sidebar"><h3><LayoutDashboard/> Management</h3>{[...modules,'contact-messages'].map(m=><button className={mod===m?'active':''} key={m} onClick={()=>{setMod(m);reset();if(m==='games')setData(JSON.stringify({repoUrl:'https://github.com/username/game-repo',playUrl:'https://username.github.io/game-repo/',displayMode:'embed',thumbnailUrl:'',category:'Arcade',instructions:'Use the game controls to play.',featuredOnHome:true},null,2));setMessage('');}}>{m.replaceAll('-',' ')}</button>)}</aside><main className="admin-content"><div className="section-label">OWNER / CONTENT MANAGEMENT</div><h1>{mod.replaceAll('-',' ')}</h1>{message&&<p className="notice">{message}</p>}{mod==='project-requests'?<ProjectRequestsAdmin/>:mod==='media-library'?<MediaLibraryAdmin/>:mod==='analytics'?<AnalyticsAdmin/>:mod==='contact-messages'?<div className="admin-list">{messages.map(m=><article className="admin-row" key={m.id}><b>{m.name} · {m.email}</b><p>{m.subject}</p><p>{m.message}</p><small>{m.createdAt}</small></article>)}</div>:mod==='profile'?<ProfileEditor items={items} onRefresh={load}/>:mod==='resumes'||mod==='certificates'?<ResumeCertificateManager module={mod}/>:<><form className="admin-editor" onSubmit={save}><h3>{editing?'Edit record':'Create record'} <button type="button" className="text-button" onClick={reset}>New</button></h3><input required placeholder="Title" value={title} onChange={e=>{setTitle(e.target.value);if(!editing)setSlug(e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));}}/><input required placeholder="URL slug" value={slug} onChange={e=>setSlug(e.target.value)}/><textarea placeholder="Short description" value={summary} onChange={e=>setSummary(e.target.value)}/>{mod==='games'&&<div className="notice"><b>GitHub Game setup:</b> Host a browser-playable game on GitHub Pages, then enter its HTTPS Play URL below in Additional data. Repository URL alone cannot run a game. Use only games you trust and control.</div>}{mod==='projects'&&<label>Live project URL<input type="url" inputMode="url" placeholder="https://your-live-project.pages.dev" value={liveUrl} onChange={e=>setLiveUrl(e.target.value)}/><small>Public project card par “View live project” button isi link ko open karega.</small></label>}<label>Additional data (valid JSON)<textarea rows={7} value={data} onChange={e=>setData(e.target.value)}/></label><label className="check"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)}/> Published on public site</label><button className="button primary"><Save size={16}/> Save record</button></form><div className="admin-list"><h3>Existing records ({items.length})</h3>{items.map(x=><article className="admin-row" key={x.id}><div><b>{x.title}</b><p>{x.summary}</p><small>{x.published?'Published':'Draft'} · {x.slug}</small></div><div className="row-actions"><button onClick={()=>edit(x)}>Edit</button><button onClick={()=>del(x.id)}><Trash2 size={15}/></button></div></article>)}</div></>}</main></div></div>}

function ProjectDetail(){const {slug}=useParams();const [project,setProject]=useState<Project|null>(null);const [preview,setPreview]=useState(false);useEffect(()=>{getProjects().then(rows=>setProject(rows.find(p=>p.slug===slug)||null)).catch(()=>setProject(null));},[slug]);if(!project)return <><Nav/><main className="wrap admin-page"><h1>Project not found</h1><Link to="/">Return home</Link></main></>;return <><Nav/><main className="wrap admin-page project-detail"><div className="section-label">PROJECT / CASE STUDY</div><h1>{project.title}</h1><p>{project.summary}</p><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><div className="actions">{project.liveUrl&&<button className="button primary" onClick={()=>setPreview(v=>!v)}>{preview?'Close preview':'Live preview inside portfolio'} ↗</button>}{project.liveUrl&&<a className="button secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open external ↗</a>}{project.githubUrl&&<a className="button secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}</div>{preview&&project.liveUrl&&<section className="embedded-game"><iframe title={`${project.title} live preview`} src={project.liveUrl} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-forms allow-same-origin allow-popups" allow="fullscreen"/><p className="profile-help">If the website blocks embedding, use Open external.</p></section>}<Link to="/" className="text-button">← Back to portfolio</Link></main></>}

function Recruiter(){return <><Nav/><main className="wrap admin-page recruiter-page"><div className="section-label">RECRUITER PROFILE / FRESHER</div><h1>Hemanta <span>Malik.</span></h1><p className="recruiter-lead">B.Tech Computer Science & Engineering student at Konark Institute of Science and Technology (KIST), expected graduation 2027. Interested in entry-level Java development, IT support and data-related roles.</p><div className="recruiter-actions"><a className="button primary" href="mailto:malikhemanta297@gmail.com">Contact Hemanta <Mail size={16}/></a><a className="button secondary" href="https://www.linkedin.com/in/hemanta-malik-4bb512399/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a className="button secondary" href="https://github.com/hemanta143hm" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a></div><div className="recruiter-grid"><section className="project-card"><h2>Education</h2><h3>B.Tech — Computer Science & Engineering</h3><p>Konark Institute of Science and Technology (KIST)</p><span className="recruiter-meta">Pursuing · Expected 2027</span></section><section className="project-card"><h2>Current skills</h2><ul><li>Core Java</li><li>Object-Oriented Programming</li><li>Basic Data Structures & Algorithms</li><li>Operating Systems</li><li>MS Word and MS PowerPoint</li></ul></section><section className="project-card"><h2>Training</h2><h3>Core Java Training</h3><p>CTTC Rayagada</p><span className="recruiter-meta">Technical training — not employment</span></section><section className="project-card"><h2>Selected projects</h2><ul><li>KIST Digital College — Completed</li><li>IntelliGate AI Smart Security System — Completed</li><li>Guardian One — In Progress</li></ul></section></div><p className="recruiter-footnote">Fresher profile. No professional employment experience is claimed.</p><Link className="button secondary" to="/">← Back to portfolio</Link></main></>}
function Games(){
 const [games,setGames]=useState<CmsItem[]>([]);const [selected,setSelected]=useState<CmsItem|null>(null);const [error,setError]=useState('');
 useEffect(()=>{getContent('games').then(rows=>{const safe=(Array.isArray(rows)?rows:[]).filter(g=>g.published&&typeof g.data?.playUrl==='string'&&/^https:\/\//i.test(g.data.playUrl));setGames(safe);}).catch(()=>setError('Could not load published games. The built-in Tic-Tac-Toe is still available below.'));},[]);
 const playUrl=selected?.data?.playUrl;return <><Nav/><main className="wrap admin-page games-page"><div className="section-label">ARCADE / PLAY IN PORTFOLIO</div><h1>Game <span>Zone.</span></h1><p>Play browser games hosted on GitHub Pages without leaving this portfolio.</p>{Boolean(error)&&<p className="notice">{String(error)}</p>}<div className="game-library">{games.map(g=><button key={g.id} className={selected?.id===g.id?'game-tile active':'game-tile'} onClick={()=>setSelected(g)}><b>{g.title}</b><small>{String(g.summary||g.data?.category||'Browser game')}</small></button>)}</div>{Boolean(selected?.title && playUrl)&&<section className="embedded-game"><div className="game-heading"><div><h2>{String(selected?.title || "Selected game")}</h2><p>{String(selected?.data?.instructions||'Game hosted externally and embedded here.')}</p></div><a className="button secondary" href={String(playUrl)} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a></div><iframe title={String(selected?.title || "Selected game")} src={String(playUrl)} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-forms allow-pointer-lock" allow="fullscreen; gamepad"/><button className="text-button" onClick={()=>setSelected(null)}>Close game</button></section>}{!selected&&<section className="built-in-game"><h2>Built-in Tic-Tac-Toe</h2><TicTacToe/></section>}</main></>;
}
function TicTacToe(){const [cells,setCells]=useState<string[]>(Array(9).fill(''));const [turn,setTurn]=useState('X');function winner(a:string[]){for(const [x,y,z] of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(a[x]&&a[x]===a[y]&&a[x]===a[z])return a[x];return '';}function play(i:number){if(cells[i]||winner(cells))return;const next=[...cells];next[i]=turn;setCells(next);setTurn(turn==='X'?'O':'X');}return <><p>{winner(cells)?`${winner(cells)} wins!`:cells.every(Boolean)?'Draw!':`Turn: ${turn}`}</p><div className="tic-grid">{cells.map((c,i)=><button key={i} onClick={()=>play(i)}>{c}</button>)}</div><button className="button secondary" onClick={()=>{setCells(Array(9).fill(''));setTurn('X');}}>New game</button></>;}

export default function App(){useEffect(()=>{let visitorKey='';try{visitorKey=sessionStorage.getItem('hm_visitor_session')||crypto.randomUUID();sessionStorage.setItem('hm_visitor_session',visitorKey);}catch{visitorKey=`session-${Date.now()}-${Math.random().toString(36).slice(2)}`;}api.post('/analytics/events',{eventType:'page_view',path:location.pathname,referrer:document.referrer||'',visitorKey}).catch(()=>{});},[]);return <Routes><Route path="/" element={<Home/>}/><Route path="/admin/*" element={<Admin/>}/><Route path="/recruiter" element={<Recruiter/>}/><Route path="/games" element={<Games/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="*" element={<main className="wrap admin-page"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/></Routes>}
