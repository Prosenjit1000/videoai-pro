import React, { useMemo, useState } from 'react';
import {Clapperboard, ImagePlus, Mic2, Captions, Send, CreditCard, LayoutDashboard, Settings, Sparkles, Play, Upload, Languages, Volume2, PawPrint, Crown, Menu, X, Check, Film, WandSparkles, Download, Youtube, Facebook, LockKeyhole, ChevronDown} from 'lucide-react';

const copy = {
  bn: {
    subtitle:'AI ভিডিও তৈরি, ভয়েস, সাবটাইটেল ও পাবলিশিং—এক জায়গায়।',
    create:'ভিডিও তৈরি করুন', dashboard:'ড্যাশবোর্ড', voice:'ভয়েস স্টুডিও', plans:'সাবস্ক্রিপশন', admin:'অ্যাডমিন', welcome:'আপনার পরবর্তী ভিডিও তৈরি করুন',
    upload:'ছবি বা ভিডিও আপলোড', uploadHint:'JPG, PNG, MP4 — ডেমোতে ফাইল শুধু ব্রাউজারে থাকবে',
    script:'ভিডিওর স্ক্রিপ্ট / বর্ণনা', scriptHint:'আপনার গল্প বা ভিডিওর বর্ণনা লিখুন…',
    voiceType:'ভয়েসের ধরন', voiceStyle:'ভয়েস ক্যাটাগরি', language:'ভাষা', format:'ভিডিও ফরম্যাট',
    subtitles:'স্বয়ংক্রিয় সাবটাইটেল', music:'ব্যাকগ্রাউন্ড মিউজিক', generate:'ভিডিও তৈরির অনুরোধ তৈরি করুন',
    preview:'প্রিভিউ', previewHint:'আপনার তৈরি ভিডিও এখানে দেখা যাবে', recent:'সাম্প্রতিক প্রজেক্ট',
    plansTitle:'আপনার সৃজনশীলতার জন্য সঠিক প্ল্যান', free:'ফ্রি', starter:'স্টার্টার', pro:'প্রো', business:'বিজনেস',
    monthly:'/মাস', choose:'প্ল্যান বেছে নিন', features:'যা থাকছে', payment:'পেমেন্ট পদ্ধতি',
    notice:'এটি একটি প্রাথমিক UI প্রোটোটাইপ। AI রেন্ডারিং, পেমেন্ট ও সোশ্যাল পাবলিশিং চালু করতে সার্ভার, API কী এবং অনুমোদিত অ্যাকাউন্ট সংযোগ করতে হবে।',
    queued:'ডেমো অনুরোধ তৈরি হয়েছে। বাস্তব AI রেন্ডারিং এখনো সংযুক্ত নয়।', voicePreview:'ভয়েস প্রিভিউ', animal:'প্রাণীর ভয়েস', human:'মানুষের ভয়েস',
    adminTitle:'অ্যাডমিন ও আয়ের সারাংশ', users:'ব্যবহারকারী', revenue:'মাসিক আয়', active:'সক্রিয় সাবস্ক্রিপশন', integrations:'ইন্টিগ্রেশন অবস্থা',
    connect:'সংযোগ প্রয়োজন', home:'হোম', export:'এক্সপোর্ট', publish:'পাবলিশিং'
  },
  en: {
    subtitle:'Create AI videos, narration, subtitles and publish from one studio.',
    create:'Create video', dashboard:'Dashboard', voice:'Voice studio', plans:'Subscriptions', admin:'Admin', welcome:'Create your next video',
    upload:'Upload images or video', uploadHint:'JPG, PNG, MP4 — demo files stay in your browser',
    script:'Video script / narration', scriptHint:'Write your story or video description…',
    voiceType:'Voice type', voiceStyle:'Voice category', language:'Language', format:'Video format',
    subtitles:'Auto subtitles', music:'Background music', generate:'Prepare video request',
    preview:'Preview', previewHint:'Your generated video will appear here', recent:'Recent projects',
    plansTitle:'Choose a plan for your creativity', free:'Free', starter:'Starter', pro:'Pro', business:'Business',
    monthly:'/month', choose:'Choose plan', features:'Included', payment:'Payment methods',
    notice:'This is an initial UI prototype. AI rendering, payments and social publishing require a backend, API keys and authorized account connections.',
    queued:'Demo request created. Live AI rendering is not connected yet.', voicePreview:'Voice preview', animal:'Animal voices', human:'Human voices',
    adminTitle:'Admin & revenue overview', users:'Users', revenue:'Monthly revenue', active:'Active subscriptions', integrations:'Integration status',
    connect:'Connection required', home:'Home', export:'Export', publish:'Publishing'
  }
};

const voices = {
  bn: {
    human:[['Male','পুরুষ'],['Female','নারী'],['Baby / Child','শিশু'],['Old Man','বৃদ্ধ পুরুষ'],['Old Woman','বৃদ্ধ নারী'],['Cartoon','কার্টুন'],['Narrator','ন্যারেটর']],
    animal:[['Dog','কুকুর'],['Cat','বিড়াল'],['Bird / Parrot','পাখি / টিয়া'],['Lion','সিংহ'],['Cow','গরু'],['Monkey','বানর'],['Fantasy talking animal','কথা বলা কাল্পনিক প্রাণী']]
  },
  en: {
    human:[['Male','Male'],['Female','Female'],['Baby / Child','Baby / Child'],['Old Man','Old man'],['Old Woman','Old woman'],['Cartoon','Cartoon'],['Narrator','Narrator']],
    animal:[['Dog','Dog'],['Cat','Cat'],['Bird / Parrot','Bird / Parrot'],['Lion','Lion'],['Cow','Cow'],['Monkey','Monkey'],['Fantasy talking animal','Fantasy talking animal']]
  }
};

function App(){
  const [lang,setLang]=useState('bn');
  const [page,setPage]=useState('create');
  const [voiceGroup,setVoiceGroup]=useState('human');
  const [voice,setVoice]=useState('Female');
  const [script,setScript]=useState('');
  const [file,setFile]=useState(null);
  const [format,setFormat]=useState('9:16');
  const [subtitle,setSubtitle]=useState(true);
  const [music,setMusic]=useState(true);
  const [notice,setNotice]=useState('');
  const [videoUrl,setVideoUrl]=useState('');
  const [videoStatus,setVideoStatus]=useState('');
  const [mobileMenu,setMobileMenu]=useState(false);
  const t=copy[lang];
  const voiceOptions=voices[lang][voiceGroup];
  const plans=[
    {name:t.free,price:'৳0',desc:lang==='bn'?'শুরু করার জন্য':'For trying it out',items:lang==='bn'?['সীমিত প্রজেক্ট','ওয়াটারমার্কসহ এক্সপোর্ট','বেসিক ভয়েস']:['Limited projects','Watermarked export','Basic voices']},
    {name:t.starter,price:'৳299',desc:lang==='bn'?'নতুন ক্রিয়েটরদের জন্য':'For new creators',items:lang==='bn'?['মাসে ২০টি ভিডিও ক্রেডিট','HD এক্সপোর্ট','বেসিক ভয়েস লাইব্রেরি']:['20 video credits/month','HD export','Core voice library']},
    {name:t.pro,price:'৳699',desc:lang==='bn'?'নিয়মিত কনটেন্ট নির্মাতাদের জন্য':'For active creators',popular:true,items:lang==='bn'?['মাসে ৬০টি ভিডিও ক্রেডিট','প্রিমিয়াম ভয়েস ও সাবটাইটেল','ওয়াটারমার্ক ছাড়া এক্সপোর্ট']:['60 video credits/month','Premium voices & subtitles','No watermark export']},
    {name:t.business,price:'৳1,499',desc:lang==='bn'?'টিম ও ব্যবসার জন্য':'For teams and businesses',items:lang==='bn'?['মাসে ১৫০টি ভিডিও ক্রেডিট','টিম ওয়ার্কস্পেস','অগ্রাধিকার সাপোর্ট']:['150 video credits/month','Team workspace','Priority support']}
  ];
  const nav=[['create',WandSparkles,t.create],['dashboard',LayoutDashboard,t.dashboard],['voice',Mic2,t.voice],['plans',Crown,t.plans],['admin',Settings,t.admin]];
  const submit = async () => {
  if (!script.trim()) {
    setNotice(lang === 'bn' ? 'আগে ভিডিওর বর্ণনা লিখুন।' : 'Please enter a video prompt.');
    return;
  }

  setVideoUrl('');
  setVideoStatus('processing');
  setNotice(lang === 'bn' ? 'ভিডিও তৈরি হচ্ছে, অপেক্ষা করুন...' : 'Creating video, please wait...');

  try {
    const response = await fetch(
      'https://videoai-pro-backend.ptalukder1000.workers.dev/api/text-to-video',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: script,
          aspect_ratio: format,
          end_seconds: 5
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Video request failed');
    }

    console.log('VideoAI Pro response:', data);

    setVideoStatus('submitted');
    setNotice(lang === 'bn'
      ? 'অনুরোধ পাঠানো হয়েছে।'
      : 'Video request submitted.');

  } catch (error) {
    setVideoStatus('error');
    setNotice((lang === 'bn' ? 'সমস্যা হয়েছে: ' : 'Error: ') + error.message);
  }
};
  const label=(en,bn)=>lang==='bn'?bn:en;
  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu?'open':''}`}>
      <div className="brand"><div className="brand-icon"><Clapperboard size={22}/></div><div><b>VideoAI Pro</b><small>AI CREATOR STUDIO</small></div><button className="close-menu" onClick={()=>setMobileMenu(false)}><X/></button></div>
      <div className="workspace"><span className="avatar">V</span><div><b>Creator workspace</b><small>Free plan</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">{label('WORKSPACE','ওয়ার্কস্পেস')}</div>
      {nav.map(([id,Icon,name])=><button key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>{setPage(id);setMobileMenu(false);}}><Icon size={18}/><span>{name}</span>{id==='plans'&&<i>৳</i>}</button>)}
      <div className="sidebar-bottom"><div className="credits"><div className="credit-head"><span>{label('Monthly credits','মাসিক ক্রেডিট')}</span><b>3 / 10</b></div><div className="progress"><i/></div><small>{label('Upgrade for more video credits','আরও ভিডিও ক্রেডিট পেতে আপগ্রেড করুন')}</small><button onClick={()=>setPage('plans')}>{label('View plans','প্ল্যান দেখুন')} <span>→</span></button></div><div className="profile"><div className="avatar user">U</div><div><b>{label('Your account','আপনার অ্যাকাউন্ট')}</b><small>user@example.com</small></div><Settings size={17}/></div></div>
    </aside>
    {mobileMenu&&<div className="scrim" onClick={()=>setMobileMenu(false)}/>}
    <main className="main">
      <header className="topbar"><button className="hamburger" onClick={()=>setMobileMenu(true)}><Menu/></button><div className="crumb">VideoAI Pro <span>/</span> {nav.find(n=>n[0]===page)?.[2]}</div><div className="top-actions"><button className="language" onClick={()=>setLang(lang==='bn'?'en':'bn')}><Languages size={16}/>{lang==='bn'?'বাংলা':'English'}</button><button className="help">?</button><div className="avatar user">U</div></div></header>
      <div className="content">
        {page==='create'&&<><div className="page-heading"><div><div className="eyebrow"><Sparkles size={14}/> AI VIDEO WORKSPACE</div><h1>{t.welcome}</h1><p>{t.subtitle}</p></div><div className="heading-chip"><span className="live-dot"/> {label('Studio ready','স্টুডিও প্রস্তুত')}</div></div>
          <div className="studio-grid">
            <section className="panel editor">
              <div className="panel-title"><div className="title-icon"><Film size={18}/></div><div><h2>{t.create}</h2><p>{label('Set up your video in a few steps','কয়েকটি ধাপে ভিডিও সেটআপ করুন')}</p></div><span className="step">01 / 04</span></div>
              <div className="field"><div className="field-head"><label>{t.upload}</label><span>{label('Optional','ঐচ্ছিক')}</span></div><label className="upload-zone"><input type="file" accept="image/*,video/*" onChange={e=>setFile(e.target.files?.[0]||null)}/><div className="upload-icon"><ImagePlus size={23}/></div><b>{file?file.name:label('Click to upload or drag files here','আপলোড করতে ক্লিক করুন')}</b><small>{t.uploadHint}</small></label></div>
              <div className="field"><div className="field-head"><label>{t.script}</label><span>{script.length} {label('characters','অক্ষর')}</span></div><textarea value={script} onChange={e=>setScript(e.target.value)} placeholder={t.scriptHint}/></div>
              <div className="two-fields"><div className="field"><label>{t.language}</label><select><option>বাংলা (Bangla)</option><option>English (US)</option><option>हिन्दी (Hindi)</option></select></div><div className="field"><label>{t.format}</label><select value={format} onChange={e=>setFormat(e.target.value)}><option value="9:16">9:16 · Reels / Shorts</option><option value="16:9">16:9 · YouTube</option><option value="1:1">1:1 · Square</option></select></div></div>
              <div className="field"><div className="field-head"><label>{t.voiceType}</label><span className="pro-tag">AI VOICE</span></div><div className="segmented"><button className={voiceGroup==='human'?'selected':''} onClick={()=>{setVoiceGroup('human');setVoice('Female')}}><Mic2 size={15}/>{t.human}</button><button className={voiceGroup==='animal'?'selected':''} onClick={()=>{setVoiceGroup('animal');setVoice('Dog')}}><PawPrint size={15}/>{t.animal}</button></div><div className="voice-grid">{voiceOptions.map(([id,name])=><button key={id} className={`voice-option ${voice===id?'chosen':''}`} onClick={()=>setVoice(id)}><span className="voice-avatar">{voiceGroup==='animal'?'🐾':id.includes('Male')?'👨':id.includes('Female')?'👩':id.includes('Baby')?'👶':id.includes('Old')?'🧓':id==='Cartoon'?'🎭':'🎙️'}</span><span>{name}</span>{voice===id&&<Check size={15}/>}</button>)}</div></div>
              <div className="toggles"><label className="toggle-row"><span className="toggle-icon"><Captions size={17}/></span><span><b>{t.subtitles}</b><small>{label('Sync captions with narration','ন্যারেশনের সঙ্গে ক্যাপশন মিলিয়ে দিন')}</small></span><input type="checkbox" checked={subtitle} onChange={e=>setSubtitle(e.target.checked)}/><i/></label><label className="toggle-row"><span className="toggle-icon"><Volume2 size={17}/></span><span><b>{t.music}</b><small>{label('Add royalty-cleared background track','লাইসেন্সসম্মত ব্যাকগ্রাউন্ড ট্র্যাক')}</small></span><input type="checkbox" checked={music} onChange={e=>setMusic(e.target.checked)}/><i/></label></div>
              <button className="primary-btn" onClick={submit}><WandSparkles size={17}/>{t.generate}<span>→</span></button>
              {notice&&<div className="notice"><Check size={16}/>{notice}</div>}
              <p className="fineprint"><LockKeyhole size={12}/>{label('Your uploads are not sent anywhere in this demo.','এই ডেমোতে আপনার ফাইল কোথাও পাঠানো হয় না।')}</p>
            </section>
            <section className="right-column"><div className="panel preview-panel"><div className="preview-head"><div><h2>{t.preview}</h2><p>{label('Live canvas','লাইভ ক্যানভাস')}</p></div><span className="draft-pill">DRAFT</span></div><div className={`video-canvas ratio-${format.replace(':','-')}`}><div className="canvas-glow"/><div className="canvas-content"><div className="play-circle"><Play size={22} fill="currentColor"/></div><b>VideoAI <span>Pro</span></b><small>{t.previewHint}</small></div><div className="canvas-footer"><span>{format}</span><span>1080p · HD</span></div></div><div className="preview-actions"><button disabled><Download size={15}/>{t.export}</button><button disabled><Send size={15}/>{t.publish}</button></div><div className="disabled-note">{label('Export becomes available after rendering is connected.','রেন্ডারিং যুক্ত হলে এক্সপোর্ট চালু হবে।')}</div></div>
              <div className="panel quick-panel"><div className="quick-title"><h2>{t.recent}</h2><button>{label('View all','সব দেখুন')} →</button></div><div className="empty-project"><div><Film size={19}/></div><span><b>{label('No projects yet','এখনো কোনো প্রজেক্ট নেই')}</b><small>{label('Your videos will show up here.','আপনার ভিডিও এখানে দেখা যাবে।')}</small></span></div></div>
            </section>
          </div>
          <div className="integration-strip"><div><span className="integration-logo yt"><Youtube size={18}/></span><span><b>YouTube</b><small>{t.connect}</small></span></div><div><span className="integration-logo fb"><Facebook size={18}/></span><span><b>Facebook</b><small>{t.connect}</small></span></div><div className="connect-cta">{label('Connect accounts after setup','সেটআপের পর অ্যাকাউন্ট সংযুক্ত করুন')} <span>→</span></div></div>
        </>}
        {page==='voice'&&<><div className="page-heading"><div><div className="eyebrow"><Mic2 size={14}/> VOICE LIBRARY</div><h1>{t.voice}</h1><p>{label('Choose a voice personality for every character in your video.','ভিডিওর প্রতিটি চরিত্রের জন্য আলাদা কণ্ঠ বেছে নিন।')}</p></div></div><div className="panel voice-library"><div className="segmented"><button className={voiceGroup==='human'?'selected':''} onClick={()=>setVoiceGroup('human')}>{t.human}</button><button className={voiceGroup==='animal'?'selected':''} onClick={()=>setVoiceGroup('animal')}>{t.animal}</button></div><div className="voice-grid large">{voiceOptions.map(([id,name])=><button key={id} className={`voice-option ${voice===id?'chosen':''}`} onClick={()=>setVoice(id)}><span className="voice-avatar">{voiceGroup==='animal'?'🐾':id.includes('Male')?'👨':id.includes('Female')?'👩':id.includes('Baby')?'👶':'🧓'}</span><span>{name}</span>{voice===id&&<Check size={15}/>}</button>)}</div><div className="voice-settings"><div><label>{label('Voice speed','কণ্ঠের গতি')}</label><input type="range" min="0.7" max="1.3" step="0.1" defaultValue="1"/></div><div><label>{label('Pitch','কণ্ঠের স্বর')}</label><input type="range" min="-5" max="5" defaultValue="0"/></div><div><label>{label('Emotion','আবেগ')}</label><select><option>{label('Natural','স্বাভাবিক')}</option><option>{label('Happy','আনন্দিত')}</option><option>{label('Serious','গম্ভীর')}</option><option>{label('Excited','উত্তেজিত')}</option></select></div></div><div className="notice info"><Volume2 size={16}/>{label('Voice samples and synthesis will be connected through a licensed text-to-speech provider. Animal sounds and fictional talking-animal voices are separate voice modes.','লাইসেন্সপ্রাপ্ত TTS সেবার মাধ্যমে ভয়েস যুক্ত হবে। বাস্তব প্রাণীর ডাক ও কাল্পনিক কথা বলা প্রাণীর ভয়েস আলাদা মোড।')}</div></div></>}
        {page==='plans'&&<><div className="page-heading centered"><div><div className="eyebrow"><Crown size={14}/> CREATOR MEMBERSHIP</div><h1>{t.plansTitle}</h1><p>{label('Flexible plans for creators, teams and growing businesses.','ক্রিয়েটর, টিম ও ব্যবসার জন্য সহজ প্ল্যান।')}</p></div></div><div className="plans-grid">{plans.map(p=><div className={`plan-card ${p.popular?'popular':''}`} key={p.name}>{p.popular&&<div className="popular-label">{label('MOST POPULAR','সবচেয়ে জনপ্রিয়')}</div>}<h3>{p.name}</h3><p>{p.desc}</p><div className="price">{p.price}<small>{t.monthly}</small></div><button className={p.popular?'primary-btn':'secondary-btn'} onClick={()=>setNotice(label('Checkout will be enabled after payment gateway setup.','পেমেন্ট গেটওয়ে সেটআপ হলে চেকআউট চালু হবে।'))}>{t.choose} →</button><div className="plan-features"><b>{t.features}</b>{p.items.map(x=><span key={x}><Check size={15}/>{x}</span>)}</div></div>)}</div><div className="panel payment-panel"><div><h2>{t.payment}</h2><p>{label('Payment gateway onboarding and merchant verification required.','মার্চেন্ট অ্যাকাউন্ট ও যাচাইকরণ প্রয়োজন।')}</p></div><div className="payment-logos"><b>bKash</b><b>Nagad</b><b>VISA</b><b>Mastercard</b></div></div>{notice&&<div className="notice">{notice}</div>}</>}
        {page==='dashboard'&&<><div className="page-heading"><div><div className="eyebrow"><LayoutDashboard size={14}/> CREATOR OVERVIEW</div><h1>{t.dashboard}</h1><p>{label('Your workspace at a glance.','আপনার কাজের সারাংশ।')}</p></div></div><div className="stats-grid"><div className="panel stat"><small>{label('Video credits','ভিডিও ক্রেডিট')}</small><b>3 / 10</b><span>{label('Resets monthly','প্রতি মাসে রিসেট')}</span></div><div className="panel stat"><small>{label('Projects created','তৈরি প্রজেক্ট')}</small><b>0</b><span>{label('Start your first video','প্রথম ভিডিও তৈরি করুন')}</span></div><div className="panel stat"><small>{label('Current plan','বর্তমান প্ল্যান')}</small><b>Free</b><span>{label('Upgrade any time','যেকোনো সময় আপগ্রেড')}</span></div></div><div className="panel"><h2>{label('Getting started','শুরু করুন')}</h2><div className="getting-started"><span>01</span><div><b>{label('Create your first video','প্রথম ভিডিও তৈরি করুন')}</b><small>{label('Upload an image and add a script.','ছবি আপলোড করে স্ক্রিপ্ট লিখুন।')}</small></div><button onClick={()=>setPage('create')}>{label('Start','শুরু করুন')} →</button></div><div className="getting-started"><span>02</span><div><b>{label('Choose an AI voice','AI ভয়েস বেছে নিন')}</b><small>{label('Pick a narrator or character voice.','ন্যারেটর বা চরিত্রের ভয়েস বেছে নিন।')}</small></div><button onClick={()=>setPage('voice')}>{label('Explore','দেখুন')} →</button></div></div></>}
        {page==='admin'&&<><div className="page-heading"><div><div className="eyebrow"><Settings size={14}/> ADMIN CONSOLE</div><h1>{t.adminTitle}</h1><p>{label('Platform owner overview — demo data only.','প্ল্যাটফর্ম মালিকের সারাংশ — ডেমো ডেটা।')}</p></div><span className="draft-pill">DEMO</span></div><div className="stats-grid"><div className="panel stat"><small>{t.users}</small><b>0</b><span>{label('No live users connected','লাইভ ব্যবহারকারী নেই')}</span></div><div className="panel stat"><small>{t.revenue}</small><b>৳0</b><span>{label('No payments connected','পেমেন্ট সংযুক্ত নয়')}</span></div><div className="panel stat"><small>{t.active}</small><b>0</b><span>{label('Awaiting subscriptions','সাবস্ক্রিপশনের অপেক্ষায়')}</span></div></div><div className="panel"><h2>{t.integrations}</h2>{[['AI video generation','AI ভিডিও জেনারেশন'],['Text-to-speech voices','AI ভয়েস'],['Subtitle transcription','সাবটাইটেল'],['bKash / Nagad payments','bKash / Nagad পেমেন্ট'],['Card payments','কার্ড পেমেন্ট'],['YouTube / Facebook publishing','YouTube / Facebook পাবলিশিং']].map(([a,b])=><div className="integration-row" key={a}><span>{label(a,b)}</span><span className="status-pending"><i/>{t.connect}</span></div>)}</div></>}
        <footer><span>© 2026 VideoAI Pro</span><span>{label('Built for creators','ক্রিয়েটরদের জন্য তৈরি')} · {label('Prototype','প্রোটোটাইপ')}</span></footer>
      </div>
    </main>
  </div>
}
export default App;
