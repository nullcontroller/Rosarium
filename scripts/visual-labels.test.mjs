import test from 'node:test';import assert from 'node:assert/strict';import {visualLabelTokens} from '../src/lib/visual-labels.mjs';
test('diagram labels retain Japanese words and atomic mathematical notation',()=>{
 for(const text of ['人間が仕様レビュー','前提設定・論点整理','確率 0.5 と N⁻½ と OSS','Windows / Android','人間が\n仕様レビュー'])assert.equal(visualLabelTokens(text).join(''),text);
 assert(visualLabelTokens('人間が仕様レビュー').includes('レビュー'));
 assert(!visualLabelTokens('人間が仕様レビュー').includes('ー'));
 const math=visualLabelTokens('確率 0.5 と N⁻½ と OSS');for(const value of ['0.5','N⁻½','OSS'])assert(math.includes(value),value);
});

test('function arguments and complexity notation remain together',()=>{const tokens=visualLabelTokens('深さ O(log n) ／ 総演算 O(n) ／ p(x) / q(x)');for(const value of ['O(log n)','O(n)','p(x)','q(x)'])assert(tokens.includes(value),value);});
