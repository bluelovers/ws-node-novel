/// <reference types="node" />
import { describe, test } from 'node:test';
import testCaseList from './data/simple';
import textLayout from '../index';
import { inspect } from 'util';

describe(`textLayout.textlayout`, () =>
{
	testCaseList
		.forEach((testCase) => {
			test(inspect(testCase[1]), (t: test.TestContext) =>
			{

				let actual = textLayout.textlayout(testCase[0]);

				let expected = testCase[1];

				if (typeof expected === 'string')
				{
					t.assert.ok(actual.includes(expected), 'actual should contain expected');
				}
				else if (typeof expected === 'function')
				{
					t.assert.ok(expected(actual, testCase), 'expected predicate should hold');
				}
				else
				{
					t.assert.match(actual, expected);
				}

				t.assert.snapshot(actual);

			});
		})
	;

})
