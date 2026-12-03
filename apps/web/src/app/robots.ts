export const dynamic='force-static';
import {config} from '../lib/content';
export default function robots(){return {rules:{userAgent:'*',disallow:'/'},sitemap:config.siteUrl+'sitemap.xml'};}
