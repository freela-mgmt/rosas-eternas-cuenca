import type {AnchorHTMLAttributes,ButtonHTMLAttributes,ReactNode} from 'react';
export {MediaRail} from './media-rail';
export function Arrow({diagonal=false}:{diagonal?:boolean}){return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" className={diagonal?'rotate-[-45deg]':''}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5"/></svg>}
export function Button({children,outline=false,...props}:AnchorHTMLAttributes<HTMLAnchorElement>&{children:ReactNode;outline?:boolean}){return <a {...props} className={`inline-flex min-h-12 items-center justify-between gap-5 rounded-full border px-6 py-4 font-sans text-xs font-semibold motion-safe:transition-transform motion-safe:duration-release motion-safe:ease-out motion-safe:[&:active:not(:focus-visible)]:scale-[.97] motion-safe:[&:active]:duration-press ${outline?'border-current bg-transparent':'border-transparent bg-accent text-on-accent'} ${props.className??''}`}>{children}<Arrow diagonal/></a>}
export function Eyebrow({children}:{children:ReactNode}){return <p className="font-sans text-eyebrow font-medium uppercase">{children}</p>}
export function PressButton({className = '', ...props}: ButtonHTMLAttributes<HTMLButtonElement>) {
 return <button {...props} className={`motion-safe:transition-transform motion-safe:duration-release motion-safe:ease-out motion-safe:[&:active:not(:focus-visible)]:scale-[.97] motion-safe:[&:active]:duration-press ${className}`}/>;
}
