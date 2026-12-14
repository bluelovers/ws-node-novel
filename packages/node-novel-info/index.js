"use strict";
/**
 * Created by user on 2018/1/27/027.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.mdconf_parse = exports.defaultOptionsParse = exports.envBool = exports.envVal = exports.deepmergeOptions = exports.mdconf = void 0;
exports.stringify = stringify;
exports.parse = parse;
exports._handleData = _handleData;
exports._handleDataForStringify = _handleDataForStringify;
const tslib_1 = require("tslib");
const const_1 = require("./lib/const");
Object.defineProperty(exports, "deepmergeOptions", { enumerable: true, get: function () { return const_1.deepmergeOptions; } });
const mdconf2_1 = require("mdconf2");
Object.defineProperty(exports, "mdconf", { enumerable: true, get: function () { return mdconf2_1.mdconf; } });
const crlf_normalize_1 = require("crlf-normalize");
const deepmerge_plus_1 = require("deepmerge-plus");
const array_hyper_unique_1 = require("array-hyper-unique");
const json_1 = tslib_1.__importDefault(require("./json"));
const env_bool_1 = require("env-bool");
Object.defineProperty(exports, "envVal", { enumerable: true, get: function () { return env_bool_1.envVal; } });
Object.defineProperty(exports, "envBool", { enumerable: true, get: function () { return env_bool_1.envBool; } });
const hex_lib_1 = require("hex-lib");
const chai_1 = require("chai");
const util_1 = require("./lib/util");
/**
 * node-novel-info 模組
 * node-novel-info module
 */
tslib_1.__exportStar(require("./lib/util"), exports);
tslib_1.__exportStar(require("./lib/types"), exports);
tslib_1.__exportStar(require("./version"), exports);
/**
 * 預設解析選項
 * Default parse options
 */
exports.defaultOptionsParse = {
    removeRawData: true,
    disableKeyToLowerCase: true,
};
/**
 * 將資料轉換為 mdconf 字串
 * Convert data to mdconf string
 *
 * @param {any} data - 輸入資料 / Input data
 * @param {any} [d2] - 第二個參數 / Second parameter
 * @param {...any[]} argv - 其他參數 / Other parameters
 * @returns {string} mdconf 字串 / mdconf string
 */
function stringify(data, d2, ...argv) {
    data = _handleDataForStringify(data, d2, ...argv);
    return (0, mdconf2_1.stringify)(data) + crlf_normalize_1.LF.repeat(2);
}
function parse(data, options = {}) {
    var _a;
    if (options.removeRawData) {
        options.oldParseApi = options.removeRawData;
    }
    if (options.disableKeyToLowerCase == null) {
        options.disableKeyToLowerCase = true;
    }
    let ret = (0, mdconf2_1.parse)((0, crlf_normalize_1.crlf)(data.toString()), options);
    try {
        if ((_a = ret.novel) === null || _a === void 0 ? void 0 : _a.preface) {
            ret.novel.preface = (Array.isArray(ret.novel.preface)) ? ret.novel.preface.join(crlf_normalize_1.LF) : ret.novel.preface;
        }
        if (!options.lowCheckLevel || ret.options) {
            ret.options = (0, deepmerge_plus_1.deepmerge)(ret.options || {}, {
                textlayout: {},
            }, const_1.deepmergeOptions);
        }
    }
    catch (e) {
        console.error(e.toString());
    }
    if (options.chk || options.chk == null) {
        ret = (0, util_1.chkInfo)(ret, options);
    }
    if (options.throw || options.throw == null) {
        ret = (0, util_1.chkInfo)(ret, {
            ...options,
            throw: true,
        });
        if (!ret) {
            throw new Error('not a valid node-novel-info mdconf');
        }
    }
    if (ret) {
        ret = (0, util_1.sortKeys)(ret);
        //console.log(777);
    }
    // @ts-ignore
    return ret;
}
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
function _handleData(data, d2, ...argv) {
    // @ts-ignore
    data = json_1.default.toNovelInfo(data, d2 || {}, {
        novel: {
            tags: [],
        },
    }, ...argv);
    data = (0, util_1.sortKeys)(data);
    data.novel.tags.unshift('node-novel');
    data.novel.tags = (0, array_hyper_unique_1.array_unique)(data.novel.tags);
    // @ts-ignore
    return data;
}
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
function _handleDataForStringify(data, d2, ...argv) {
    var _a;
    data = _handleData(data, d2, ...argv);
    if (typeof ((_a = data.novel) === null || _a === void 0 ? void 0 : _a.preface) == 'string') {
        data.novel.preface = new mdconf2_1.RawObject(data.novel.preface, {});
    }
    if ('novel_status' in data.novel && !(0, util_1.isHexValue)(data.novel.novel_status)) {
        (0, chai_1.expect)(data.novel.novel_status).a('number');
        data.novel.novel_status = (0, hex_lib_1.toHex)(data.novel.novel_status, 4);
    }
    // @ts-ignore
    return data;
}
/**
 * mdconf 解析函數別名
 * mdconf parse function alias
 */
exports.mdconf_parse = parse;
/**
 * node-novel-info 模組預設匯出
 * node-novel-info module default export
 */
exports.default = exports;
//# sourceMappingURL=index.js.map