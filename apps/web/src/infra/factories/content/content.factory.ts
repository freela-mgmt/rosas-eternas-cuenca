import {AbstractFactory} from '@editorial/core';
import type {CmsPort,SiteContent} from '../../../domain/ports/cms/cms.port';
import {JsonCmsAdapter} from '../../adapters/cms/json/json-cms.adapter';
export class ContentFactory extends AbstractFactory<SiteContent,CmsPort>{protected makeInfra(){const c=this.config.get();if(c.infra.cms.provider!=='json'||c.infra.cms.json.locale!=='es-EC')throw Error('Unsupported CMS provider or locale');return new JsonCmsAdapter();}protected makeService(cms:CmsPort){return cms.read();}}
