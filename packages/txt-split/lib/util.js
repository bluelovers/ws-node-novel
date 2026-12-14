"use strict";
/**
 * 文字分割工具函數
 * Text Split Utility Functions
 *
 * 此模組提供文字分割所需的各種工具函數。
 * This module provides various utility functions for text splitting.
 *
 * @module txt-split/lib/util
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.logWarn = logWarn;
exports.chkEncoding = chkEncoding;
exports.padIndex = padIndex;
exports.padIndexStart = padIndexStart;
exports.padIndexEnd = padIndexEnd;
exports._wrapMethod = _wrapMethod;
exports._handleReadFile = _handleReadFile;
exports._outputFile = _outputFile;
exports.fix_name = fix_name;
const tslib_1 = require("tslib");
const layout_1 = tslib_1.__importDefault(require("@node-novel/layout"));
const console_1 = require("./console");
const index_1 = require("./index");
const bluebird_1 = tslib_1.__importDefault(require("bluebird"));
const iconv_jschardet_1 = require("iconv-jschardet");
const zh2num_1 = require("@lazy-cjk/zh2num");
const crlf_normalize_1 = require("crlf-normalize");
const jp_1 = require("cjk-conv/lib/jp");
/**
 * 輸出警告訊息
 * Output warning message
 *
 * @param argv - 警告訊息參數 / Warning message arguments
 * @returns 警告訊息輸出結果 / Warning message output result
 */
function logWarn(...argv) {
    return console_1.console.warn(...argv);
}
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
function chkEncoding(data, file, options) {
    let chk = (0, iconv_jschardet_1.detect)(data);
    // 檢查空內容 / Check empty content
    if (data.length === 0) {
        logWarn(file, '此檔案沒有內容');
    }
    // 檢查非 UTF-8 編碼 / Check non-UTF-8 encoding
    else if (chk.encoding !== 'UTF-8') {
        logWarn(file, '此檔案可能不是 UTF8 請檢查編碼或利用 MadEdit 等工具轉換', chk);
    }
    return chk;
}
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
function padIndex(n, maxLength = 5, fillString = '0') {
    let s = padIndexStart(n, maxLength - 1, fillString);
    return padIndexEnd(s, maxLength, fillString);
}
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
function padIndexStart(n, maxLength = 4, fillString = '0') {
    if (!['number', 'string'].includes(typeof n)) {
        throw TypeError(`n must is string | number`);
    }
    return String(n).padStart(maxLength, String(fillString));
}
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
function padIndexEnd(n, maxLength = 5, fillString = '0') {
    if (!['number', 'string'].includes(typeof n)) {
        throw TypeError(`n must is string | number`);
    }
    return String(n).padEnd(maxLength, String(fillString));
}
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
function _wrapMethod(fn) {
    return bluebird_1.default.method(fn);
}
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
function _handleReadFile(data, file, options) {
    let chk = chkEncoding(data, file, options);
    let txt;
    // 自動轉換編碼 / Auto convert encoding
    if (options && options.autoFsIconv && chk.encoding !== 'UTF-8') {
        logWarn('嘗試自動將內容轉換為 UTF-8', chk);
        let buf = (0, iconv_jschardet_1.encode)(data);
        let bool = buf.equals((Buffer.isBuffer(data) ? data : Buffer.from(data)));
        if (bool) {
            let chk2 = (0, iconv_jschardet_1.detect)(buf);
            logWarn(`內容變更`, chk, '=>', chk2);
            data = buf;
        }
        else {
            logWarn(`內容無變化`);
        }
    }
    txt = String(data);
    // 統一換行符並清理文字 / Unify line breaks and clean text
    return (0, crlf_normalize_1.crlf)(layout_1.default.trim(txt), crlf_normalize_1.LF);
}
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
function _outputFile(data, options) {
    // 處理帶選項的資料 / Handle data with options
    if (data.data) {
        options = Object.assign({}, data.options, options);
        data = data.data;
    }
    options = (0, index_1.makeOptions)(options.file, options);
    return { data, options };
}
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
function fix_name(name) {
    name = layout_1.default.trim(name, {
        trim: true,
    }).trim();
    // 將中文數字轉換為阿拉伯數字 / Convert Chinese numbers to Arabic numbers
    if (!/^\d+/.test(name)) {
        name = (0, zh2num_1.zh2num)(name).toString();
    }
    name = name
        //.replace(/^(\d+)[\-話话\s]*/, '$1　')
        .replace(/[“”]/g, '');
    // 轉換為日文漢字 / Convert to Japanese kanji
    name = (0, jp_1.zh2jp)(name);
    //console.log([name]);
    return name;
}
//# sourceMappingURL=util.js.map