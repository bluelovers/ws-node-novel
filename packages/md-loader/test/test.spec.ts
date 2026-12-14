/// <reference types="node" />
import { describe, test } from 'node:test';
import { parse } from '../index';

describe(`simple`, () =>
{
	let k = parse(`
---
title: Home
---
# novel

- title: 破滅の魔導王とゴーレムの蛮妃
`, {
		parseOptions: {
			//lowCheckLevel: true,
			throw: false,
		},
	});

	test(`parse`, (t: test.TestContext) =>
	{
		t.assert.snapshot(k);
	});

	test(`k.stringify(k)`, (t: test.TestContext) =>
	{

		let actual = k.stringify(k);
		let expected;

		t.assert.snapshot(actual);

	});

	test(`k.stringify v2`, (t: test.TestContext) =>
	{

		let actual = k.stringify({
			data: {
				//...k.data,
				//kkk: 777,
			},
			//content: k.content,
			mdconf: {
				...k.mdconf,
				aaa: {
					bbb: 777,
				},
			},
		});;
		let expected;

		t.assert.snapshot(actual);

	});

})
