import {z} from 'zod';
import data from '../../../../../content/es-EC/site.json';
import type {CmsPort,SiteContent} from '../../../../domain/ports/cms/cms.port';
export class JsonCmsAdapter implements CmsPort {read():SiteContent {z.object({name:z.string().min(1),contact:z.object({whatsapp:z.url(),email:z.email()}),shopping:z.object({cards:z.array(z.object({title:z.string(),filter:z.string()}))})}).parse(data);return data;}}
