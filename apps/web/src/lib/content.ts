import {JsonConfigManager,EnvConfigManager} from '@editorial/core';
import input from '../../config/default.json';
import {ContentFactory} from '../infra/factories/content/content.factory';
const provider=process.env.CONFIG_PROVIDER??input.infra.config.provider;
if(!['json','env'].includes(provider))throw Error('Unsupported config provider');
const manager=provider==='env'?new EnvConfigManager(input,process.env):new JsonConfigManager(input);
export const config=manager.get();
export const content=new ContentFactory(manager).make();
