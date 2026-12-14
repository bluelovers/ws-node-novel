/// <reference types="node" />
import { describe, it, test } from 'node:test';
import { AssertionError } from 'node:assert';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import * as testUtils from './test-utils';
import { RawObject, stringify } from '../index';
import { parse } from '../core';
import { getTestCasesSync } from './test-utils';
import { __ROOT_TEST_MDCONF } from '../../../__root_ws';
import { dirname, join } from 'path';

// 檔案快照：檔案不存在時寫入作為基準，存在時嚴格比對內容
test.assert.register('toMatchFile', (actual: string, file: string) =>
{
	if (!existsSync(file))
	{
		mkdirSync(dirname(file), { recursive: true });
		writeFileSync(file, actual);
		return;
	}

	const expected = readFileSync(file, 'utf8');

	if (expected !== actual)
	{
		throw new AssertionError({
			message: `output does not match file snapshot: ${file}`,
		});
	}
});

describe(`mdconf integration tests`, () =>
{
	let allTestCases = getTestCasesSync();

	describe(`should pass integration tests`, () =>
	{
		allTestCases.forEach(testCase =>
		{
			describe('Test Case(s) for ' + testCase.testName, function ()
			{
				it('should match expected output with no options', (t: test.TestContext) =>
				{
					let data = parse(testCase.md);

					t.assert.snapshot(data);

					let output = stringify(data);

					t.assert.snapshot(output);
					t.assert['toMatchFile'](output, join(__ROOT_TEST_MDCONF, '__file_snapshots__', 'cases', testCase.filename));

					let data3 = parse(stringify(data));

					let data2 = RawObject.removeRawData(data);

					t.assert.deepStrictEqual(data2, testCase.json);
					t.assert.deepStrictEqual(data2, RawObject.removeRawData(data3));

					t.assert.snapshot(data2);
					t.assert.snapshot(data3);

				});
			});
		});

	});

})
