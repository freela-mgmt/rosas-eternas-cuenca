export const dynamic='force-static';
import {config,content} from '../lib/content';
export default function sitemap(){return [
 {url:config.siteUrl}, {url:config.siteUrl+'catalogo/'},
 ...content.catalogue.products.map(product=>({url:`${config.siteUrl}catalogo/${product.slug}/`}))
];}
