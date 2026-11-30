import { useEffect, useMemo, useState } from "react";
import { loadEditorProject, migrateLegacyProject, projectToLegacyScenes, saveEditorProject, type LegacyScene } from "./model/editor";
import {
  ArrowLeft, ArrowRight, AudioLines, Check, CircleHelp,
  Clapperboard, Copy, Ellipsis, Eye, Film, FolderOpen,
  Layers3, LayoutGrid, Menu, Pause, Play,
  Plus, Redo2, Save, Sparkles, Square, Undo2, WandSparkles, X
} from "lucide-react";

type StudioId = "TA" | "FM" | "PA" | "MI";
type Scene = LegacyScene;
const studios: { id: StudioId; name: string; description: string; short: string }[] = [
  { id: "TA", name: "Tavsiya akkaunt", description: "Tavsiya etiladigan profil va akkauntlar", short: "Akkaunt" },
  { id: "FM", name: "Foydali manba", description: "Sayt, kanal, kitob va foydali resurslar", short: "Manba" },
  { id: "PA", name: "Postulat va aksioma", description: "Ilmiy va falsafiy tamoyillar", short: "Postulat" },
  { id: "MI", name: "Maxsus iboralar", description: "Mazmunli iboralar va ularning talqini", short: "Iboralar" }
];
const steps = [
  { title: "Manba va mavzu", hint: "Asosiy g‘oya yoki manbani kiriting.", icon: FolderOpen },
  { title: "Matn va ssenariy", hint: "Rolik mazmunini shakllantiring.", icon: Clapperboard },
  { title: "Bayon uslubi", hint: "Auditoriya va hikoya ohangini belgilang.", icon: AudioLines },
  { title: "Vizual yo‘nalish", hint: "Rolikning vizual tilini tanlang.", icon: Eye },
  { title: "Rang profili", hint: "Ranglar va umumiy vizual kayfiyat.", icon: Layers3 },
  { title: "Animatsiya", hint: "Harakat va o‘tishlar intensivligini belgilang.", icon: WandSparkles },
  { title: "Studio", hint: "Sahnalarni ko‘ring, tahrirlang va vaqtni boshqaring.", icon: Film }
];
const initialScenes: Scene[] = [
  { id: 1, title: "Kirish", subtitle: "Diqqatni jalb qilish", duration: 5 },
  { id: 2, title: "Asosiy fikr", subtitle: "Mazmunni ochish", duration: 8 },
  { id: 3, title: "Izoh", subtitle: "Dalil va kontekst", duration: 9 },
  { id: 4, title: "Xulosa", subtitle: "Asosiy xabar", duration: 6 },
  { id: 5, title: "Savol", subtitle: "Auditoriya bilan aloqa", duration: 5 },
  { id: 6, title: "NEX outro", subtitle: "Brend yakuni", duration: 5 }
];

function App() {
  const [restoredProject] = useState(() => loadEditorProject());
  const [studio, setStudio] = useState<StudioId>(restoredProject?.studioId ?? "TA");
  const [step, setStep] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [scenes, setScenes] = useState<Scene[]>(() => restoredProject ? projectToLegacyScenes(restoredProject) : initialScenes);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [projectName, setProjectName] = useState(restoredProject?.name ?? "Yangi Reels loyihasi");
  const [mobilePanel, setMobilePanel] = useState(false);
  const [mobileTool, setMobileTool] = useState("");
  const [animationProfile, setAnimationProfile] = useState(restoredProject?.settings.animationProfile ?? "Liquid Metal");
  const [notice, setNotice] = useState("Lokal avtomatik saqlash faol");
  const currentStudio = studios.find(s => s.id === studio)!;
  const totalDuration = useMemo(() => scenes.reduce((sum, s) => sum + s.duration, 0), [scenes]);
  const activeScene = scenes[sceneIndex];
  const currentTime = Math.min(elapsed, totalDuration);

  useEffect(() => {
    try {
      const migrated = migrateLegacyProject({ name: projectName, studioId: studio, scenes, animationProfile });
      const project = restoredProject ? { ...migrated, id: restoredProject.id, createdAt: restoredProject.createdAt } : migrated;
      saveEditorProject(project);
      setNotice("Loyiha qurilmada saqlandi");
    } catch {
      setNotice("Saqlash imkonsiz — brauzer xotirasini tekshiring");
    }
  }, [scenes, projectName, studio, animationProfile, restoredProject]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setElapsed(value => {
        if (value + 1 >= totalDuration) {
          setPlaying(false);
          return totalDuration;
        }
        return value + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, totalDuration]);

  useEffect(() => {
    let remaining = currentTime;
    let found = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (remaining < scenes[i].duration) { found = i; break; }
      remaining -= scenes[i].duration;
      found = Math.min(i + 1, scenes.length - 1);
    }
    setSceneIndex(found);
  }, [currentTime, scenes]);

  const formatTime = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const selectStudio = (id: StudioId) => {
    setStudio(id); setStep(0); setElapsed(0); setPlaying(false); setSceneIndex(0);
    setNotice(`${studios.find(s => s.id === id)?.name} ochildi`);
  };
  const changeDuration = (delta: number) => setScenes(old => old.map((s, i) => i === sceneIndex ? { ...s, duration: Math.max(1, Math.min(600, s.duration + delta)) } : s));
  const seekScene = (index: number) => {
    setPlaying(false);
    setElapsed(scenes.slice(0, index).reduce((sum, s) => sum + s.duration, 0));
    setSceneIndex(index);
  };
  const nextStep = () => setStep(s => Math.min(6, s + 1));
  const previousStep = () => setStep(s => Math.max(0, s - 1));

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <button className="mobile-icon" aria-label="Menyu" onClick={() => setMobilePanel(v => !v)}><Menu size={19}/></button>
          <div className="brand-mark">N</div>
          <span className="brand-name">NEX</span>
          <span className="brand-divider" />
          <span className="product-label">CREATIVE EDITOR</span>
        </div>
        <div className="project-title">
          <input aria-label="Loyiha nomi" value={projectName} onChange={e => setProjectName(e.target.value)} />
          <span className="save-state"><span className="save-dot"/>{notice}</span>
        </div>
        <div className="top-actions">
          <button className="icon-button" title="Ortga qaytarish"><Undo2 size={17}/></button>
          <button className="icon-button" title="Qayta bajarish"><Redo2 size={17}/></button>
          <span className="top-separator"/>
          <button className="top-button" onClick={() => { try { saveEditorProject(migrateLegacyProject({ name: projectName, studioId: studio, scenes, animationProfile })); setNotice("Loyiha qurilmada saqlandi"); } catch { setNotice("Saqlash imkonsiz — brauzer xotirasini tekshiring"); } }}><Save size={15}/> Saqlash</button>
          <button className="avatar">P</button>
        </div>
      </header>

      <div className="workspace">
        <aside className={`left-rail ${mobilePanel ? "mobile-open" : ""}`}>
          <div className="rail-heading"><span>STUDIYALAR</span><button className="tiny-icon" title="Studiyalar"><LayoutGrid size={15}/></button></div>
          <div className="studio-list">
            {studios.map(item => (
              <button key={item.id} className={`studio-item ${studio === item.id ? "selected" : ""}`} onClick={() => selectStudio(item.id)}>
                <span className="studio-symbol">{item.id}</span>
                <span className="studio-item-copy"><strong>{item.name}</strong><small>{item.description}</small></span>
                {studio === item.id && <span className="active-indicator"/>}
              </button>
            ))}
          </div>
          <div className="rail-divider"/>
          <div className="rail-heading"><span>LOYIHA</span><button className="tiny-icon"><Plus size={15}/></button></div>
          <button className="rail-link active-link"><Film size={16}/> Joriy loyiha</button>
          <button className="rail-link"><FolderOpen size={16}/> Loyihalarim</button>
          <div className="rail-bottom">
            <div className="help-card"><CircleHelp size={17}/><span><b>Yordam kerakmi?</b><small>NEX muharriri bo‘yicha qo‘llanma</small></span><ArrowRight size={14}/></div>
            <div className="version-label">NEX EDITOR <span>PREVIEW 0.1.0</span></div>
          </div>
        </aside>

        <main className={`main-area ${step === 6 ? "studio-mode" : ""}`}>
          <div className="editor-heading">
            <div className="heading-left">
              <div className="breadcrumb">NEX <span>/</span> STUDIYALAR <span>/</span> <b>{studio}</b></div>
              <h1>{currentStudio.name}</h1>
              <p>{currentStudio.description}</p>
            </div>
            <div className="heading-actions">
              <button className="subtle-button"><Copy size={15}/> Nusxa olish</button>
              <button className="subtle-button"><Ellipsis size={17}/></button>
            </div>
          </div>

          <section className="step-navigation" aria-label="Yetti bosqichli sozlamalar">
            {steps.map((item, index) => {
              const Icon = item.icon;
              return <button key={item.title} className={`step-tab ${step === index ? "active" : ""} ${step > index ? "completed" : ""}`} onClick={() => setStep(index)}>
                <span className="step-number">{step > index ? <Check size={13}/> : String(index + 1).padStart(2, "0")}</span>
                <span className="step-tab-text">{item.title}</span>
                {index < 6 && <span className="step-connector"/>}
                <Icon className="step-mobile-icon" size={15}/>
              </button>;
            })}
          </section>

          {step < 6 ? (
            <section className="setup-card">
              <div className="setup-card-head">
                <div><div className="eyebrow">SOZLAMA {String(step + 1).padStart(2, "0")} / 07</div><h2>{steps[step].title}</h2><p>{steps[step].hint}</p></div>
                <div className="step-count">{String(step + 1).padStart(2, "0")} <span>/ 07</span></div>
              </div>
              <div className="setup-content">
                {step === 0 && <div className="form-grid">
                  <label className="field full"><span>{studio === "TA" ? "Akkaunt nomi yoki havolasi" : studio === "FM" ? "Manba nomi yoki havolasi" : studio === "PA" ? "Postulat yoki aksioma" : "Iboraning matni"}</span><input placeholder={studio === "TA" ? "@username yoki profil havolasi" : "Mavzu yoki manbani kiriting..."}/></label>
                  <label className="field"><span>Kontent yo‘nalishi</span><select defaultValue="Ilm-fan"><option>Ilm-fan</option><option>Texnologiya</option><option>Kreativ</option><option>Ta’lim</option><option>Madaniyat</option></select></label>
                  <label className="field"><span>Auditoriya</span><select defaultValue="Keng auditoriya"><option>Keng auditoriya</option><option>Talabalar</option><option>Mutaxassislar</option><option>Yoshlar</option></select></label>
                  <label className="field full"><span>Izoh va qo‘shimcha ma’lumot</span><textarea rows={3} placeholder="Muhim tafsilotlar, kontekst yoki qidiruv yo‘nalishi..."/></label>
                </div>}
                {step === 1 && <div className="form-grid"><label className="field full"><span>Rolikning asosiy matni</span><textarea rows={6} placeholder="Ssenariy matnini kiriting yoki keyingi bosqichda generatsiya qiling..."/></label><div className="inline-note"><Sparkles size={16}/> Ssenariy sahnalarga ajratiladi. Har bir sahna 07-Studio oynasida alohida tahrirlanadi.</div></div>}
                {step === 2 && <div className="choice-grid">{["Professional va jiddiy","Sodda va tushunarli","Ilmiy va tahliliy","Hikoyaviy va kreativ"].map((v,i)=><button key={v} className={`choice-card ${i===0?"choice-selected":""}`}><span className="choice-radio"/><b>{v}</b><small>{["Aniq, ishonchli va ortiqcha bezaksiz bayon","Murakkab fikrlarni sodda tilda tushuntirish","Dalil, mantiq va izchil izohga urg‘u","Qiziqarli kirish va ravon hikoya"][i]}</small></button>)}</div>}
                {step === 3 && <div className="choice-grid">{["Gibrid 3D / Liquid Metal","Minimal va tipografik","Kinematik va realistik","Editorial / Glass"].map((v,i)=><button key={v} className={`choice-card visual-choice ${i===0?"choice-selected":""}`}><span className={`visual-swatch swatch-${i+1}`}/><b>{v}</b><small>{["Metall, shisha va chuqur fazoviy qatlamlar","Toza kompozitsiya va kuchli matn iyerarxiyasi","Kadrga o‘xshash yorug‘lik va atmosfera","Shaffof qatlamlar va zamonaviy jurnal estetikasi"][i]}</small></button>)}</div>}
                {step === 4 && <div className="palette-row">{[{name:"NEX Blue",colors:["#101722","#1769E8","#B9D5FF","#E8EDF5"]},{name:"Liquid Chrome",colors:["#252B35","#7F8A99","#DCE4EE","#FFFFFF"]},{name:"Deep Contrast",colors:["#080D16","#243B65","#557FC3","#EAF1FF"]}].map(p=><button key={p.name} className="palette-card"><div className="palette-colors">{p.colors.map(c=><span key={c} style={{background:c}}/>)}</div><b>{p.name}</b><small>Avtomatik uyg‘unlashtirilgan</small></button>)}</div>}
                {step === 5 && <div className="form-grid"><label className="field"><span>Animatsiya intensivligi</span><select defaultValue="Aqlli avtomatik"><option>Aqlli avtomatik</option><option>Yengil</option><option>O‘rtacha</option><option>Faol</option></select></label><label className="field"><span>Harakat tezligi</span><select defaultValue="Muvozanatli"><option>Muvozanatli</option><option>Sokin</option><option>Tezkor</option></select></label><div className="motion-preview full"><div className="motion-orb"/><div><b>Liquid motion tizimi</b><small>Harakatlar kontent va sahna mazmuniga mos ravishda tanlanadi.</small></div><span className="status-pill"><span/> Aqlli</span></div></div>}
              </div>
              <div className="setup-footer"><span className="autosave"><Check size={14}/> Sozlamalar avtomatik saqlanadi</span><div className="footer-actions"><button className="secondary-button" onClick={previousStep} disabled={step===0}><ArrowLeft size={15}/> Orqaga</button><button className="primary-button" onClick={nextStep}>Keyingi bosqich <ArrowRight size={15}/></button></div></div>
            </section>
          ) : (
            <section className="studio-workspace">
              <div className="studio-toolbar" aria-hidden="true"></div>
              <div className="editor-body">
                <aside className="scene-library"><div className="scene-library-head"><span className="eyebrow">SAHNALAR</span><b>{scenes.length}</b></div><div className="scene-library-list">{scenes.map((s,i)=><button key={s.id} className={`library-scene ${sceneIndex===i?"library-scene-active":""}`} onClick={()=>seekScene(i)}><span className="library-thumb"><span className="thumb-shape"/><small>{String(i+1).padStart(2,"0")}</small></span><span><b>{s.title}</b><small>{s.duration} soniya</small></span></button>)}</div><button className="library-add" onClick={()=>{setScenes(old=>[...old,{id:Date.now(),title:"Yangi sahna",subtitle:"Yangi mazmun",duration:5}]);setMobileTool("scene");}}><Plus size={14}/> Sahna qo‘shish</button></aside>
                <div className="preview-column">
                  <div className="preview-topline"><span>JONLI SAHNA · {activeScene?.title}</span><span className="aspect-tag">{activeScene?.duration ?? 0}s · 9:16</span></div>
                  <div className="preview-stage">
                    <div className="preview-glow"/>
                    <div className="preview-orb orb-one"/><div className="preview-orb orb-two"/>
                    <div className="preview-grain"/>
                    <div className="preview-content">
                      <div className="preview-brand">NEX <span>• {studio}</span></div>
                      <div className="preview-kicker">{activeScene?.title.toUpperCase()}</div>
                      <h2>{studio === "TA" ? "Yangi imkoniyatlarni kashf eting" : studio === "FM" ? "Bilimga eltuvchi foydali manba" : studio === "PA" ? "Har bir tamoyil — fikr poydevori" : "So‘z ortida chuqur ma’no bor"}</h2>
                      <div className="preview-rule"/>
                      <p>{activeScene?.subtitle}. Mazmunni aniq, ravon va ta’sirchan yetkazish.</p>
                      <div className="preview-footer"><span>FIKR VA IMKONIYAT</span><span>0{sceneIndex+1} / 0{scenes.length}</span></div>
                    </div>
                    
                  </div>
                  <div className="playback-bar">
                    <button className="play-main" onClick={() => { if (currentTime >= totalDuration) setElapsed(0); setPlaying(v => !v); }}>{playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}</button>
                    <button className="stop-button" onClick={() => {setPlaying(false);setElapsed(0);}}><Square size={13} fill="currentColor"/></button>
                    <span className="time-readout">{formatTime(currentTime)} <i>/</i> {formatTime(totalDuration)}</span>
                    <div className="playback-spacer"/>
                    
                  </div>
                  <div className="scrub-track"><span style={{width:`${totalDuration ? currentTime/totalDuration*100 : 0}%`}}/></div>
                </div>
                <aside className={`inspector mobile-tool-${mobileTool} ${mobileTool ? "panel-open" : ""}`}>
                  <div className="inspector-head"><div><span className="eyebrow">TAHRIRLASH</span><h3>{mobileTool === "scene" ? "Sahna" : mobileTool === "text" ? "Matn" : mobileTool === "motion" ? "Animatsiya" : "Vaqt"}</h3></div><button className="tiny-icon panel-close" aria-label="Sozlamalarni yopish" onClick={()=>setMobileTool("")}><X size={17}/></button></div>
                  <div className="inspector-group" data-tool="scene">
                    <label className="field"><span>Sahna nomi</span><input value={activeScene?.title ?? ""} onChange={e=>setScenes(old=>old.map((s,i)=>i===sceneIndex?{...s,title:e.target.value}:s))}/></label>
                    <div className="field"><span>Davomiyligi</span><div className="duration-control"><button onClick={()=>changeDuration(-1)}>−</button><strong>{activeScene?.duration ?? 0} <small>soniya</small></strong><button onClick={()=>changeDuration(1)}>+</button></div></div>
                  </div>
                  <div className="inspector-group" data-tool="text">
                    <label className="field"><span>Matn / qisqa tavsif</span><textarea rows={3} value={activeScene?.subtitle ?? ""} onChange={e=>setScenes(old=>old.map((s,i)=>i===sceneIndex?{...s,subtitle:e.target.value}:s))}/></label>
                    <div className="inline-note">Matn preview’da darhol yangilanadi.</div>
                  </div>
                  <div className="inspector-group" data-tool="motion">
                    <label className="field"><span>Animatsiya profili</span><select value={animationProfile} onChange={e=>setAnimationProfile(e.target.value)}><option>Liquid Metal</option><option>Soft Glass</option><option>Kinematic</option><option>Minimal Fade</option></select></label>
                    <div className="inspector-tip"><Sparkles size={15}/><span>Tanlangan profil sahna animatsiyasiga qo‘llanadi.</span></div>
                  </div>
                  <div className="inspector-group" data-tool="time">
                    <div className="field"><span>Sahna davomiyligi</span><div className="duration-control"><button onClick={()=>changeDuration(-1)}>−</button><strong>{activeScene?.duration ?? 0} <small>soniya</small></strong><button onClick={()=>changeDuration(1)}>+</button></div></div>
                    <label className="field"><span>Vaqt bo‘yicha joylashuv</span><input type="range" min="0" max={totalDuration} value={currentTime} onChange={e=>{setPlaying(false);setElapsed(Number(e.target.value));}}/></label>
                  </div>
                </aside>
              </div>
              <div className="timeline-panel">
                <div className="timeline-head"><div><b>VIDEO TIMELINE</b><span>{scenes.length} ta kadr · {formatTime(totalDuration)}</span></div><span className="timeline-hint">Kadrni tanlang yoki playhead’ni suring</span></div>
                <div className="scene-track">{scenes.map((s,i)=><button key={s.id} className={`scene-card ${sceneIndex===i?"scene-active":""}`} onClick={()=>seekScene(i)}><span className="scene-thumb"><span className="thumb-shape"/><small>{String(i+1).padStart(2,"0")}</small></span><span className="scene-meta"><b>{s.title}</b><small>{s.duration}s</small></span></button>)}</div>
                <div className="mobile-multitrack">
                  <div className="track-ruler"><span>00:00</span><span>{formatTime(Math.round(totalDuration/2))}</span><span>{formatTime(totalDuration)}</span></div>
                  {["VIDEO","MATN","EFFEKT"].map((track,trackIndex)=><div className="track-lane" key={track}><b>{track}</b><div className="track-clips">{scenes.map((scene,i)=><button key={scene.id} className={`track-clip track-clip-${trackIndex} ${sceneIndex===i?"selected":""}`} style={{flexGrow:scene.duration,flexBasis:Math.max(42,scene.duration*7)}} onClick={()=>seekScene(i)}><span>{trackIndex===0?scene.title:trackIndex===1?"Matn "+(i+1):"FX "+(i+1)}</span><small>{scene.duration}s</small></button>)}</div></div>)}
                  <div className="track-playhead" style={{left:`calc(58px + (100% - 58px) * ${totalDuration ? currentTime/totalDuration : 0})`}}/>
                </div>
                <div className="timeline-ruler"><span>00:00</span><span>{formatTime(Math.round(totalDuration/2))}</span><span>{formatTime(totalDuration)}</span></div><label className="timeline-scrubber"><span>PLAYHEAD</span><input aria-label="Rolik vaqt chizig‘i" type="range" min="0" max={totalDuration} value={currentTime} onChange={e=>{setPlaying(false);setElapsed(Number(e.target.value));}}/><b>{formatTime(currentTime)}</b></label>
              </div>
              <nav className="mobile-edit-tools" aria-label="Montaj asboblari">
                  <button className={mobileTool==="scene"?"active":""} onClick={()=>setMobileTool(v=>v==="scene"?"":"scene")}><Film size={18}/><span>Sahna</span></button>
                  <button className={mobileTool==="text"?"active":""} onClick={()=>setMobileTool(v=>v==="text"?"":"text")}><Clapperboard size={18}/><span>Matn</span></button>
                  <button className={mobileTool==="motion"?"active":""} onClick={()=>setMobileTool(v=>v==="motion"?"":"motion")}><WandSparkles size={18}/><span>Effekt</span></button>
                  <button className={mobileTool==="time"?"active":""} onClick={()=>setMobileTool(v=>v==="time"?"":"time")}><AudioLines size={18}/><span>Vaqt</span></button>
                  <button onClick={()=>setScenes(old=>[...old,{id:Date.now(),title:"Yangi sahna",subtitle:"Yangi mazmun",duration:5}])}><Plus size={18}/><span>Qo‘shish</span></button>
                </nav>
                <div className="studio-footer"><button className="secondary-button" onClick={previousStep}><ArrowLeft size={15}/> Sozlamalarga qaytish</button><span className="autosave"><Check size={14}/> Loyiha saqlandi</span><div className="footer-actions"><button className="secondary-button" onClick={()=>{setPlaying(false);setElapsed(0);setSceneIndex(0);}}>Qayta boshlash</button><button className="primary-button" onClick={()=>setNotice("Yozuv rejimiga tayyorlanmoqda")}>Yozuvga tayyorlash <ArrowRight size={15}/></button></div></div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
export default App;