'use client';
import {useEffect,useState} from 'react';
export function BotanicalScene({src,alt,caption,word}:{src:string;alt:string;caption:string;word:string}){
 const [ready,setReady]=useState(false);
 useEffect(()=>{setReady(true);},[]);
 const positions=['left-5 top-12','right-2 top-32','left-0 top-1/2','right-0 top-2/3','left-8 bottom-16','right-8 bottom-0'];
 return <div className="relative mx-auto w-full max-w-lg pb-10 pt-0 lg:pt-5">
  <div className="absolute inset-x-8 bottom-16 top-8 rounded-full border border-secondary/70 bg-primary/20"/>
  <div className="relative min-h-[26rem] sm:min-h-[32rem] lg:min-h-[37rem]">
   {word.split('').map((letter,i)=><span key={i} aria-hidden="true" style={{animationDelay:`${i*40}ms`}} className={`pointer-events-none absolute font-display text-letter font-extrabold text-surface/90 ${i===3||i===5?'z-20':'z-0'} ${positions[i%positions.length]} ${ready?'motion-safe:animate-letter':''}`}>{letter}</span>)}
   <img src={src} width="896" height="1063" alt={alt} fetchPriority="high" className={`absolute inset-x-6 bottom-3 top-6 z-10 h-[calc(100%_-_2rem)] w-[calc(100%_-_3rem)] rounded-t-full rounded-b-panel object-cover shadow-natural ${ready?'motion-safe:animate-bloom':''}`}/>
  </div>
  <p className="absolute bottom-0 left-1/2 z-20 w-56 -translate-x-1/2 text-center font-sans text-[9px] leading-4 tracking-wider text-surface/80">{caption}</p>
 </div>
}
