import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';
import ts from 'typescript';
import YAML from 'yaml';

// Fixed pre-renewal release; never a moving remote branch or a second archive.
export const renewalBase = '9fa597b0dc8f9b213fe629e12c5ec2ec49f25977';
export const originalSource = file => execFileSync('git', ['show', `${renewalBase}:${file}`], { encoding: 'utf8' }).replaceAll('\r\n', '\n');
export const metadata = source => YAML.parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
export const currentSource = id => fs.readFileSync(`src/content/${id}.md`, 'utf8').replaceAll('\r\n', '\n');
export const contentExists = id => fs.existsSync(`src/content/${id}.md`);
export const sourceFiles = () => fs.readdirSync('src/content', { recursive: true }).filter(file => file.endsWith('.md')).map(file => `src/content/${file.replaceAll('\\', '/')}`);
export const withoutLinks = text => text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, '$1');

export function originalHistory() {
  const module = { exports: {} };
  vm.runInNewContext(ts.transpileModule(originalSource('src/data/recent-growth.ts'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports: module.exports });
  return JSON.parse(JSON.stringify(module.exports.recentGrowth));
}

export const changeText = change => typeof change === 'string' ? change : change.text;
export const changeTargets = change => typeof change === 'string' ? [] : change.contentIds;
