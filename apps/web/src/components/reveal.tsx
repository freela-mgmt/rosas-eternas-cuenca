'use client';
import {useEffect,useRef} from 'react';
import type {ReactNode} from 'react';
export function Reveal({children,className=''}:{children:ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{const node=ref.current;if(!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){node.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'cubic-bezier(0.23,1,0.32,1)'});observer.disconnect();}},{threshold:.15});observer.observe(node);return()=>observer.disconnect();},[]);return <div ref={ref} className={className}>{children}</div>}
