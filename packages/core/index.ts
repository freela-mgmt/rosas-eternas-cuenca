import {z} from 'zod';
export const configSchema=z.object({basePath:z.string().regex(/^$|^\/[a-zA-Z0-9/-]+$/),siteUrl:z.url(),infra:z.object({config:z.object({provider:z.enum(['json','env'])}),cms:z.object({provider:z.string(),json:z.object({locale:z.string()})})})});
export type SiteConfig=z.infer<typeof configSchema>;
export interface ConfigManager {get():SiteConfig;}
export class JsonConfigManager implements ConfigManager {constructor(private input:unknown){}get(){return configSchema.parse(this.input);}}
export class EnvConfigManager implements ConfigManager {constructor(private input:unknown,private env:Record<string,string|undefined>){}get(){const c=configSchema.parse(this.input);return configSchema.parse({...c,basePath:this.env.SITE_BASE_PATH??c.basePath});}}
export abstract class AbstractFactory<S,I>{constructor(protected config:ConfigManager){}make():S{return this.makeService(this.makeInfra());}protected abstract makeService(infra:I):S;protected abstract makeInfra():I;}
