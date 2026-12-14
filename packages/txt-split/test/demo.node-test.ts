import { test, TestContext } from 'node:test';
import path from 'path';
import { __TEST_ROOT, __TEST_TEMP } from './__root';
import { emptyDirSync } from 'fs-iconv';
import { autoFile } from '../lib';
import { createSnapshotStringify, _regexpSerializeHook } from '@lazy-assert/node-snapshot-serializers';
import { _normalizePathForSnapshot } from '../../../test/lib/normalizePathForSnapshot';

test('demo: 八男', async (t: TestContext) =>
{

	const { tplFile, tplOptions } = await import('./tpl/八男');

	/**
	 * 輸出資料夾位置
	 */
	let outDir = path.join(__TEST_TEMP, './res/out', path.parse(tplFile).name);

	/**
	 * 清除目標資料夾內容
	 */
	emptyDirSync(path.join(outDir, '00000_unknow'));

	/**
	 * 開始執行
	 */
	let output = await autoFile(path.join(__TEST_ROOT, './res', tplFile), {
		...tplOptions,
		outDir,
	});

	t.assert.snapshot(output, createSnapshotStringify({
		hooks: [
			_regexpSerializeHook,
			(value: unknown) =>
			{
				if (!value || typeof value !== 'object') return;

				if ('file' in value)
				{
					let options = value as any as Awaited<ReturnType<typeof autoFile>>["options"];

					options.file = _normalizePathForSnapshot(options.file);
					options.dirname = _normalizePathForSnapshot(options.dirname);
					options.outDir = _normalizePathForSnapshot(options.outDir);

					options['txt'] = '<txt>';

					return {
						newValue: options,
					};
				}
				else if ('data' in value)
				{
					let data = value['data'] as any as Awaited<ReturnType<typeof autoFile>>["data"];

					for (const key in data)
					{
						for (const key2 in data[key])
						{
							data[key][key2] = '<content>';
						}
					}

					(value as any)['data'] = data;

					return {
						newValue: value,
					};
				}
			}
		],
	}));

});
