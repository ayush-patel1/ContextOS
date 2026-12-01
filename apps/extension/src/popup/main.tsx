import React from "react";
import{createRoot}from"react-dom/client";
import{ArrowUpRight,Sparkles}from"lucide-react";
import"./styles.css";
function Popup(){return <main className="popup"><div className="icon"><Sparkles size={19}/></div><h1>ContextOS</h1><p>Your AI workspace companion.</p><button onClick={()=>chrome.runtime.sendMessage({type:"OPEN_SIDE_PANEL"})}>Open workspace <ArrowUpRight size={14}/></button><small>Local-first · Public beta</small></main>;}
createRoot(document.getElementById("root")!).render(<Popup/>);