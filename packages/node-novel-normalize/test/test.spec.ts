/// <reference types="node" />
import { describe, test } from 'node:test';
import { normalize_strip, normalize_val } from '../src/index';

describe(`describe`, () =>
{

	let text = '00090_2章 不希望獨占的日子結束的面具工薪族版_二百四十四話　逐漸増加的春季預予于於定.txt';

	test(`normalize_strip`, (t: test.TestContext) =>
	{

		let actual = normalize_strip(text);

		t.assert.snapshot(actual);

	});

	test(`normalize_val`, (t: test.TestContext) =>
	{

		let actual = normalize_val(text);

		t.assert.match(actual, /244/);

		t.assert.snapshot(actual);
	});

})
