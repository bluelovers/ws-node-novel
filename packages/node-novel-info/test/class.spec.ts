/// <reference types="node" />
import { describe, test } from 'node:test';
import fs from 'fs-extra';
import { join } from 'path';
import NodeNovelInfo from '../class';

describe(`README2.md`, () =>
{
	let md = fs.readFileSync(join(__dirname, 'res', 'README2.md'));

	let actual = NodeNovelInfo.createFromString(md);

	test(`createFromString`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual);

	});

	test(`title`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.title());

	});

	test(`titles`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.titles());

	});

	test(`illusts`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.illusts());

	});

	test(`authors`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.authors());

	});

	test(`sources`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.sources());

	});

	test(`sites`, (t: test.TestContext) =>
	{
		t.assert.snapshot(actual.sites());
	});

})
