import type {Metadata} from 'next';
import {config,content} from '../lib/content';
import './fonts.css';
import './globals.css';
export const metadata:Metadata={metadataBase:new URL(config.siteUrl),icons:{icon:config.basePath+'/icon.svg'},title:content.meta.title,description:content.meta.description,robots:{index:false,follow:false},alternates:{canonical:config.siteUrl},openGraph:{title:content.meta.title,description:content.meta.description,locale:'es_EC',type:'website'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang='es-EC'><body className='bg-surface font-body text-foreground antialiased selection:bg-accent selection:text-on-accent'>{children}</body></html>;}
