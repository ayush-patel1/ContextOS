import React,{useMemo,useState}from"react";
import{createRoot}from"react-dom/client";
import{ArrowDownToLine,ArrowRightLeft,Check,Copy,Sparkles,WandSparkles}from"lucide-react";
import type{CapturedConversation,ContextPackage,PromptMode}from"../shared/types";
import{createContextPackage,formatHandoffMarkdown}from"../core/context";
import{getLocalPromptHints,optimizePrompt,validatePrompt}from"../core/prompt-optimizer";
import"./styles.css";
type Tab="prompt"|"handoff";
function App(){
 const[tab,setTab]=useState<Tab>("prompt"),[prompt,setPrompt]=useState(""),[mode,setMode]=useState<PromptMode>("smart"),[optimized,setOptimized]=useState(""),[improvements,setImprovements]=useState<string[]>([]),[conversation,setConversation]=useState<CapturedConversation|null>(null),[handoff,setHandoff]=useState<ContextPackage|null>(null),[busy,setBusy]=useState(false),[notice,setNotice]=useState("");
 const hints=useMemo(()=>getLocalPromptHints(prompt),[prompt]);
 async function runOptimize(){const error=validatePrompt(prompt);if(error){setNotice(error);return;}setBusy(true);setNotice("");try{const result=await optimizePrompt({prompt,mode,taskType:"general"});setOptimized(result.optimizedPrompt);setImprovements(result.improvements);setNotice("Prompt optimized. Review it before applying.");}catch(e){setNotice(e instanceof Error?e.message:"Optimization failed.");}finally{setBusy(false);}}
 async function captureContext(){setBusy(true);setNotice("");try{const response=await chrome.runtime.sendMessage({type:"CAPTURE_ACTIVE_TAB"});if(!response?.ok)throw new Error(response?.error??"Could not capture this conversation.");const captured=response.data as CapturedConversation;if(!captured.text||captured.text.length<80)throw new Error("Not enough visible conversation text was found. Scroll through the conversation and try again.");setConversation(captured);setHandoff(createContextPackage(captured));setNotice("Conversation captured. Review the handoff before sharing it.");}catch(e){setNotice(e instanceof Error?e.message:"Capture failed.");}finally{setBusy(false);}}
 async function copyHandoff(){if(!handoff)return;await navigator.clipboard.writeText(formatHandoffMarkdown(handoff));setNotice("Handoff copied. Open another AI platform and paste it into a new conversation.");}
 async function openDestination(platform:string){await copyHandoff();const urls:Record<string,string>={chatgpt:"https://chatgpt.com/",claude:"https://claude.ai/new",gemini:"https://gemini.google.com/app",perplexity:"https://www.perplexity.ai/"};await chrome.tabs.create({url:urls[platform],active:true});}
 async function applyPrompt(){const response=await chrome.runtime.sendMessage({type:"INSERT_PROMPT",prompt:optimized});setNotice(response?.ok?"Optimized prompt inserted. Review it before sending.":response?.error??"Could not insert prompt.");}
 return <main className="app-shell">
  <header className="topbar"><div className="brand-mark"><Sparkles size={17}/></div><div><div className="brand-name">ContextOS</div><div className="brand-tagline">YOUR AI WORKSPACE COMPANION</div></div><span className="local-pill"><span/> LOCAL</span></header>
  <section className="hero"><div className="eyebrow">ONE WORKSPACE. EVERY AI.</div><h1>Keep your thinking<br/><span>in motion.</span></h1><p>Make prompts clearer. Carry useful context wherever you work.</p></section>
  <nav className="tabs"><button className={tab==="prompt"?"active":""} onClick={()=>setTab("prompt")}><WandSparkles size={15}/> Prompt studio</button><button className={tab==="handoff"?"active":""} onClick={()=>setTab("handoff")}><ArrowRightLeft size={15}/> Context handoff</button></nav>
  {tab==="prompt"?<section className="panel">
   <div className="section-heading"><div><h2>Prompt intelligence</h2><p>Turn rough instructions into clear requests.</p></div><span className="step-tag">01 / WRITE</span></div>
   <label htmlFor="prompt">YOUR ORIGINAL PROMPT</label><textarea id="prompt" value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="e.g. fix this code but don't change anything else..." rows={6}/>
   <div className="prompt-controls"><select value={mode} onChange={e=>setMode(e.target.value as PromptMode)} aria-label="Optimization mode"><option value="quick">Quick fix</option><option value="smart">Smart optimize</option><option value="expert">Expert mode</option></select><button className="primary-button" disabled={busy||!prompt.trim()} onClick={runOptimize}><Sparkles size={15}/>{busy?"Working...":"Optimize prompt"}</button></div>
   {hints.length>0&&<div className="hint-box"><strong>Live suggestions</strong>{hints.map(h=><p key={h}>· {h}</p>)}</div>}
   {optimized&&<div className="result-box"><div className="result-title"><span>OPTIMIZED PROMPT</span><button className="icon-button" onClick={()=>navigator.clipboard.writeText(optimized)} aria-label="Copy optimized prompt"><Copy size={15}/></button></div><pre>{optimized}</pre>{improvements.map(x=><div className="improvement" key={x}><Check size={13}/>{x}</div>)}<button className="primary-button full" onClick={applyPrompt}>Insert into current AI chat <ArrowDownToLine size={15}/></button></div>}
  </section>:<section className="panel">
   <div className="section-heading"><div><h2>Context handoff</h2><p>Carry the work, not just the chat history.</p></div><span className="step-tag">02 / TRANSFER</span></div>
   <div className="capture-card"><div className="capture-icon"><ArrowRightLeft size={19}/></div><div><strong>Capture active conversation</strong><p>Reads visible text from the current supported AI tab. Nothing is sent until you choose to share it.</p></div></div>
   <button className="primary-button full" disabled={busy} onClick={captureContext}>{busy?"Capturing...":"Capture conversation"}</button>
   {conversation&&handoff&&<div className="result-box"><div className="result-title"><span>HANDOFF PREVIEW</span><span className="small-muted">{conversation.platform.toUpperCase()}</span></div><strong>{handoff.title}</strong><p className="small-muted">{conversation.text.length.toLocaleString()} characters captured · Review before sharing</p><label>DESTINATION MODEL</label><div className="destination-grid">{["chatgpt","claude","gemini","perplexity"].filter(x=>x!==conversation.platform).map(p=><button key={p} onClick={()=>openDestination(p)}>{p[0].toUpperCase()+p.slice(1)} <ArrowRightLeft size={13}/></button>)}</div><button className="secondary-button full" onClick={copyHandoff}><Copy size={15}/> Copy complete handoff</button><p className="privacy-note">The handoff is generated locally from visible page text. It may include unrelated page content; review and edit before pasting.</p></div>}
  </section>}
  {notice&&<div className="notice" role="status">{notice}</div>}<footer><span>ContextOS beta · Local-first</span><span>Built for thoughtful AI work</span></footer>
 </main>;
}
createRoot(document.getElementById("root")!).render(<App/>);