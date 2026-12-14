/**
 * Created by user on 2018/1/27/027.
 */
import { deepmergeOptions } from './lib/const';
import { mdconf } from 'mdconf2';
import { envVal, envBool } from 'env-bool';
import { IOptionsParse, IMdconfMeta } from './lib/types';
/**
 * node-novel-info 模組
 * node-novel-info module
 */
export * from './lib/util';
export * from './lib/types';
export { IMdconfMeta, IOptionsParse } from './lib/types';
export * from './version';
export { mdconf };
export { deepmergeOptions };
export { envVal, envBool };
/**
 * 預設解析選項
 * Default parse options
 */
export declare const defaultOptionsParse: IOptionsParse;
/**
 * 將資料轉換為 mdconf 字串
 * Convert data to mdconf string
 *
 * @param {any} data - 輸入資料 / Input data
 * @param {any} [d2] - 第二個參數 / Second parameter
 * @param {...any[]} argv - 其他參數 / Other parameters
 * @returns {string} mdconf 字串 / mdconf string
 */
export declare function stringify(data: any, d2?: any, ...argv: any[]): string;
/**
 * 解析 mdconf 字串
 * Parse mdconf string
 *
 * @template T - 回傳型別 / Return type
 * @param {string | {toString(): string}} data - 輸入資料 / Input data
 * @param {IOptionsParse} [options] - 解析選項 / Parse options
 * @returns {T} 解析後的物件 / Parsed object
 */
export declare function parse<T = IMdconfMeta>(data: {
    toString(): string;
}, options?: IOptionsParse): T;
export declare function parse<T = IMdconfMeta>(data: string, options?: IOptionsParse): T;
/**
 * 處理資料
 * Handle data
 *
 * @template T - 回傳型別 / Return type
 * @param {any} data - 輸入資料 / Input data
 * @param {any} [d2] - 第二個參數 / Second parameter
 * @param {...any[]} argv - 其他參數 / Other parameters
 * @returns {T} 處理後的資料 / Processed data
 */
export declare function _handleData<T extends IMdconfMeta>(data: any, d2?: any, ...argv: any[]): T;
/**
 * 處理資料以供轉換為字串
 * Handle data for string conversion
 *
 * @template T - 回傳型別 / Return type
 * @param {any} data - 輸入資料 / Input data
 * @param {any} [d2] - 第二個參數 / Second parameter
 * @param {...any[]} argv - 其他參數 / Other parameters
 * @returns {T} 處理後的資料 / Processed data
 */
export declare function _handleDataForStringify<T extends IMdconfMeta>(data: any, d2?: any, ...argv: any[]): T;
/**
 * mdconf 解析函數別名
 * mdconf parse function alias
 */
export declare const mdconf_parse: typeof parse;
/**
 * node-novel-info 模組預設匯出
 * node-novel-info module default export
 */
declare const _default: typeof import("./index");
export default _default;
