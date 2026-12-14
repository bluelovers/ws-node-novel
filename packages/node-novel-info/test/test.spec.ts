/// <reference types="node" />
import { test } from 'node:test';
import { readFile } from 'fs-extra';
import { mdconf_parse } from '../index';
import { join } from 'path';

test(`should throw error when novel.title not exists`, async (t: test.TestContext) =>
{
	let md = await readFile(join(__dirname, 'res', 'README_BAD.md'));

	t.assert.throws(() => mdconf_parse(md));

	t.assert.doesNotThrow(() => mdconf_parse(md, {
		throw: false,
	}));

});

