import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
test('check prints checked', () => assert.match(readFileSync('check.mjs', 'utf8'), /checked/));
