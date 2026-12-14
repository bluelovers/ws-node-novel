/**
 * 文字分割工具函數
 * Text Split Utility Functions
 *
 * 此模組提供文字分割所需的各種工具函數。
 * This module provides various utility functions for text splitting.
 *
 * @module txt-split/lib/util
 */
import { IContext, IDataVolume, IOptions, IOptionsWithData, IPathLike, Resolvable } from './interface';
import Bluebird from 'bluebird';
import { IDetectData } from 'iconv-jschardet';
/**
 * 輸出警告訊息
 * Output warning message
 *
 * @param argv - 警告訊息參數 / Warning message arguments
 * @returns 警告訊息輸出結果 / Warning message output result
 */
export declare function logWarn(...argv: any[]): void;
/**
 * 檢查編碼
 * Check encoding
 *
 * 檢測資料的編碼格式並輸出警告訊息。
 * Detects the encoding format of data and outputs warning messages.
 *
 * @template O - 選項類型 / Options type
 * @param data - 要檢查的資料 / Data to check
 * @param file - 檔案路徑（可選）/ File path (optional)
 * @param options - 選項（可選）/ Options (optional)
 * @returns 編碼檢測結果 / Encoding detection result
 */
export declare function chkEncoding<O extends IOptions>(data: IContext, file?: string, options?: O): IDetectData;
/**
 * 填充索引
 * Pad index
 *
 * 將數字填充為指定長度的字串，前後都會填充。
 * Pads a number to a string of specified length, padding both front and back.
 *
 * @param n - 要填充的數字或字串 / Number or string to pad
 * @param maxLength - 最大長度，預設為 5 / Maximum length, default is 5
 * @param fillString - 填充字元，預設為 '0' / Fill character, default is '0'
 * @returns 填充後的字串 / Padded string
 */
export declare function padIndex(n: number | string, maxLength?: number, fillString?: string | number): string;
/**
 * 前置填充索引
 * Pad index start
 *
 * 在字串前面填充指定字元。
 * Pads the front of a string with specified character.
 *
 * @param n - 要填充的數字或字串 / Number or string to pad
 * @param maxLength - 最大長度，預設為 4 / Maximum length, default is 4
 * @param fillString - 填充字元，預設為 '0' / Fill character, default is '0'
 * @returns 填充後的字串 / Padded string
 */
export declare function padIndexStart(n: number | string, maxLength?: number, fillString?: string | number): string;
/**
 * 後置填充索引
 * Pad index end
 *
 * 在字串後面填充指定字元。
 * Pads the end of a string with specified character.
 *
 * @param n - 要填充的數字或字串 / Number or string to pad
 * @param maxLength - 最大長度，預設為 5 / Maximum length, default is 5
 * @param fillString - 填充字元，預設為 '0' / Fill character, default is '0'
 * @returns 填充後的字串 / Padded string
 */
export declare function padIndexEnd(n: number | string, maxLength?: number, fillString?: string | number): string;
/**
 * 包裝方法為 Bluebird Promise
 * Wrap method as Bluebird Promise
 *
 * 將普通函數轉換為返回 Bluebird Promise 的函數。
 * Converts a regular function to a function that returns a Bluebird Promise.
 *
 * @template R - 返回類型 / Return type
 * @template F - 函數類型 / Function type
 * @param fn - 要包裝的函數 / Function to wrap
 * @returns 包裝後的函數 / Wrapped function
 */
export declare function _wrapMethod<R, F extends (...args: unknown[]) => Resolvable<R>>(fn: F): (...args: Parameters<F>) => Bluebird<R>;
/**
 * 處理讀取檔案
 * Handle read file
 *
 * 處理讀取的檔案內容，包括編碼檢測、轉換和文字清理。
 * Processes read file content, including encoding detection, conversion, and text cleaning.
 *
 * @template O - 選項類型 / Options type
 * @param data - 檔案內容 / File content
 * @param file - 檔案路徑 / File path
 * @param options - 選項 / Options
 * @returns 處理後的文字內容 / Processed text content
 */
export declare function _handleReadFile<O extends IOptions>(data: IContext, file: IPathLike, options?: O): string;
/**
 * 輸出檔案處理
 * Output file handling
 *
 * 處理輸出檔案的資料和選項。
 * Handles output file data and options.
 *
 * @template O - 選項類型 / Options type
 * @param data - 分割後的資料或帶選項的資料 / Split data or data with options
 * @param options - 選項 / Options
 * @returns 處理後的資料和選項 / Processed data and options
 */
export declare function _outputFile<O extends Partial<IOptionsWithData>>(data: IDataVolume | IOptionsWithData, options?: O): {
    data: IDataVolume;
    options: O;
};
/**
 * 修正名稱
 * Fix name
 *
 * 清理和標準化章節名稱，包括繁簡轉換和數字轉換。
 * Cleans and standardizes chapter names, including traditional/simplified conversion and number conversion.
 *
 * @param name - 原始名稱 / Original name
 * @returns 修正後的名稱 / Fixed name
 */
export declare function fix_name(name: string): string;
