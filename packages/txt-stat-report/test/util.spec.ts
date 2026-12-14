/// <reference types="node" />
import { test } from 'node:test';
import { readFileSync } from 'fs';
import { removePunctuation } from '../lib/util';
import { join } from 'path';
import { txtReport } from '../index';

const source = readFileSync(join(__dirname, 'res/punctuation.txt'))
	.toString()
;

test(`removePunctuation`, (t: test.TestContext) =>
{
	let actual = removePunctuation(source.replace(/\s+/g, ''));
	let expected = '';

	t.assert.deepStrictEqual(actual, expected);
	//expect(actual).toBeInstanceOf(Date);
	t.assert.snapshot(actual);

});

test(`txtReport`, (t: test.TestContext) =>
{
	let actual = txtReport(source);

	t.assert.snapshot(actual);

});
