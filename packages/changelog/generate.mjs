import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
let entries='';
try { entries=execFileSync('git',['log','--format=- %s (%h)','-12'],{encoding:'utf8'}).trim(); } catch { entries=''; }
const dirty=execFileSync('git',['status','--porcelain'],{encoding:'utf8'}).trim();
const body='# Changelog\n\n'+(dirty?'## Unreleased\n\nImplementation changes are present in the working tree.\n\n':'')+'## Commit history\n\n'+(entries||'Initial implementation pending first commit.')+'\n';
writeFileSync('CHANGELOG.md',body);
writeFileSync('apps/docs/content/en-US/changelog.json',JSON.stringify({title:'Changelog',body},null,2)+'\n');
