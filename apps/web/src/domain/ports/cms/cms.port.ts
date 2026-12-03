import type content from '../../../../content/es-EC/site.json';
export type SiteContent=typeof content;
export interface CmsPort {read():SiteContent;}
