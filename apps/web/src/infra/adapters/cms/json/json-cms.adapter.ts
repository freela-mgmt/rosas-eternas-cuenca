import {z} from 'zod';
import data from '../../../../../content/es-EC/site.json';
import catalogue from '../../../../../content/es-EC/catalogue.json';
import type {CmsPort,SiteContent} from '../../../../domain/ports/cms/cms.port';

const imageSchema = z.object({
 src: z.string().startsWith('/media/whatsapp-catalog/'),
 thumbnail: z.string().startsWith('/media/whatsapp-catalog/'),
 thumbnailWidth: z.number().int().positive(),
 width: z.number().int().positive(), height: z.number().int().positive(), alt: z.string().min(1)
});
const catalogueSchema = z.object({
 date: z.iso.date(), sourceUrl: z.url(), labels: z.record(z.string(), z.string()),
 categories: z.array(z.object({id: z.string().min(1), name: z.string().min(1)})),
 products: z.array(z.object({
  id: z.string().regex(/^\d+$/), slug: z.string().regex(/^[a-z0-9-]+$/), name: z.string().min(1),
  description: z.string(), price: z.number().nonnegative().nullable(),
  previousPrice: z.number().nonnegative().nullable(), currency: z.literal('USD').nullable(),
  categories: z.array(z.string()), images: z.array(imageSchema).min(1),
  sourceUrl: z.url().refine(url => url.startsWith('https://wa.me/p/')),
  code: z.string().nullable(), availability: z.string().nullable()
 }))
});

export class JsonCmsAdapter implements CmsPort {
 read(): SiteContent {
  z.object({name:z.string().min(1),contact:z.object({whatsapp:z.url(),email:z.email()}),shopping:z.object({cards:z.array(z.object({title:z.string(),filter:z.string()}))})}).parse(data);
  const parsed = catalogueSchema.parse(catalogue);
  const ids = new Set(parsed.products.map(product => product.id));
  const slugs = new Set(parsed.products.map(product => product.slug));
  const categories = new Set(parsed.categories.map(category => category.id));
  if (ids.size !== parsed.products.length || slugs.size !== parsed.products.length) throw Error('Duplicate catalogue product');
  if (parsed.products.some(product => product.categories.some(category => !categories.has(category)))) throw Error('Unknown product collection');
  return {...data, catalogue: {...catalogue, products: parsed.products, categories: parsed.categories}};
 }
}
