export const dynamic='force-static';
import {config} from '../lib/content';
export default function sitemap(){return [{url:config.siteUrl}];}
