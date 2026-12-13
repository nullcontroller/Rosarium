import {execFileSync} from 'node:child_process';
import ts from 'typescript';
import {caseDiagrams as current} from '../src/data/case-diagrams.ts';
const raw=execFileSync('git',['show','ec95d1fd:src/data/case-diagrams.ts'],{encoding:'utf8'});
const js=ts.transpileModule(raw,{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
const old=(await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'))).caseDiagrams;
export const preTimelineDiagrams={...current,...Object.fromEntries(['support-executive-summary','support-rag-management','support-metadata-review'].map(id=>[id,old[id]]))};

const beforeStatic=ts.transpileModule(execFileSync('git',['show','84c65766:src/data/case-diagrams.ts'],{encoding:'utf8'}),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;const staticPrior=(await import('data:text/javascript;base64,'+Buffer.from(beforeStatic).toString('base64'))).caseDiagrams;for(const id of ['system-understanding','legacy-ui-internals'])preTimelineDiagrams[id]=staticPrior[id];

const beforeReader=ts.transpileModule(execFileSync('git',['show','ea38fdfe:src/data/case-diagrams.ts'],{encoding:'utf8'}),{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;const readerPrior=(await import('data:text/javascript;base64,'+Buffer.from(beforeReader).toString('base64'))).caseDiagrams;for(const [id,model] of Object.entries(readerPrior))if(!['support-executive-summary','support-rag-management','support-metadata-review','system-understanding','legacy-ui-internals'].includes(id))preTimelineDiagrams[id]=model;
