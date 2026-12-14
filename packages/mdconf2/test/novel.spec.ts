/// <reference types="node" />
import { test } from 'node:test';
import * as fs from 'fs-extra';
import { readFile } from 'fs-extra';
import { parse, stringify } from '../index';
import { join } from 'path';
import { __ROOT_TEST_MDCONF } from '../../../__root_ws';

test(`novel`, async (t: test.TestContext) =>
{

	let actual = await readFile(join(__ROOT_TEST_MDCONF, './res/README.md')).then(function (buf)
	{
		return parse(buf, {
			//chk: false
		});
	});

	t.assert.snapshot(actual);
	t.assert.snapshot(stringify(actual));

});
