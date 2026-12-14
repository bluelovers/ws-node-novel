"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NodeNovelInfo = void 0;
const tslib_1 = require("tslib");
/**
 * Created by user on 2019/1/21/021.
 *
 * 小說資訊處理類別
 * Novel Information Processing Class
 *
 * 提供小說元資料的封裝與便捷存取方法。
 * Provides encapsulation and convenient access methods for novel metadata.
 */
const index_1 = require("./index");
const bind_1 = tslib_1.__importDefault(require("lodash-decorators/bind"));
const lib_1 = require("./lib");
const cloneDeep_1 = tslib_1.__importDefault(require("lodash/cloneDeep"));
const util_1 = require("./lib/util");
const index_2 = require("./lib/index");
/**
 * 預設選項
 * Default options
 */
const defaultOptions = Object.freeze({});
/**
 * 小說資訊類別
 * Novel Information Class
 *
 * 封裝小說元資料，提供便捷的存取方法。
 * Encapsulates novel metadata and provides convenient access methods.
 *
 * @template T - 元資料類型 / Metadata type
 */
class NodeNovelInfo {
    /**
     * 建構子
     * Constructor
     *
     * @param {T} mdconf - 元資料 / Metadata
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @param {...any} argv - 額外參數 / Additional arguments
     */
    constructor(mdconf, options = defaultOptions, ...argv) {
        options = NodeNovelInfo.fixOptions(options);
        let ret = (0, cloneDeep_1.default)(mdconf);
        // 檢查元資料 / Check metadata
        if (options.chk || options.chk == null) {
            ret = (0, util_1.chkInfo)(ret, options);
        }
        // 若需要拋出錯誤 / If need to throw error
        if (options.throw || options.throw == null) {
            ret = (0, util_1.chkInfo)(ret, options);
            if (!ret) {
                throw new Error('not a valid NovelInfo data');
            }
        }
        this.raw = ret;
    }
    /**
     * 修正選項
     * Fix Options
     *
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @returns {INodeNovelInfoOptions} 修正後的選項 / Fixed options
     */
    static fixOptions(options) {
        return Object.assign({}, defaultOptions, options || {});
    }
    /**
     * 建立實例
     * Create Instance
     *
     * @template T - 元資料類型 / Metadata type
     * @param {T} mdconf - 元資料 / Metadata
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @param {...any} argv - 額外參數 / Additional arguments
     * @returns {NodeNovelInfo<T>} 實例 / Instance
     */
    static create(mdconf, options = defaultOptions, ...argv) {
        return new this(mdconf, options, ...argv);
    }
    /**
     * 從字串建立實例
     * Create Instance from String
     *
     * @param {string | Buffer} input - 輸入內容 / Input content
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @param {...any} argv - 額外參數 / Additional arguments
     * @returns {NodeNovelInfo<any>} 實例 / Instance
     */
    static createFromString(input, options, ...argv) {
        if (typeof input != 'string') {
            input = input.toString();
        }
        options = this.fixOptions(options);
        let json = (0, index_1.parse)(input, options);
        return this.create(json, options, ...argv);
    }
    /**
     * 解析 pathMain 基礎名稱
     * Parse pathMain base name
     *
     * @protected
     * @returns {Object} 解析結果 / Parse result
     */
    _pathMain_base() {
        let is_out = null;
        let pathMain_base = undefined;
        if (this.pathMain != null) {
            let _m = this.pathMain.match(/^(.+?)(_out)?$/);
            is_out = !!_m[2];
            pathMain_base = _m[1];
        }
        return {
            is_out,
            pathMain_base,
        };
    }
    /**
     * 是否為 _out 目錄
     * Whether it's an _out directory
     */
    get is_out() {
        return this._pathMain_base().is_out;
    }
    /**
     * pathMain 基礎名稱
     * pathMain base name
     */
    get pathMain_base() {
        return this._pathMain_base().pathMain_base;
    }
    /**
     * 取得小說標題
     * Get Novel Title
     *
     * @param {...string[]} titles - 額外標題 / Additional titles
     * @returns {string} 小說標題 / Novel title
     */
    title(...titles) {
        let novel = this.raw.novel;
        // 標題優先順序列表 / Title priority list
        let arr = [
            novel.title_output,
            novel.title_zh,
            novel.title_short,
            novel.title_tw,
            ...titles,
            novel.title,
            novel.title_source,
            novel.title_jp,
            // @ts-ignore
            novel.title_ja,
            novel.title_cn,
        ];
        for (let v of arr) {
            if ((0, index_2.cb_title_filter)(v)) {
                return v;
            }
        }
        return this.titles()[0];
    }
    /**
     * 取得所有小說標題
     * Get All Novel Titles
     *
     * @returns {string[]} 標題列表 / Title list
     */
    titles() {
        return (0, util_1.getNovelTitleFromMeta)(this.raw)
            .filter(index_2.cb_title_filter);
    }
    /**
     * 取得系列名稱
     * Get Series Names
     *
     * @returns {string[]} 系列名稱列表 / Series name list
     */
    series_titles() {
        var _a, _b, _c, _d;
        return (0, index_2.arr_filter)([
            (_b = (_a = this.raw.novel) === null || _a === void 0 ? void 0 : _a.series) === null || _b === void 0 ? void 0 : _b.name,
            (_d = (_c = this.raw.novel) === null || _c === void 0 ? void 0 : _c.series) === null || _d === void 0 ? void 0 : _d.name_short,
        ].concat([]))
            .filter(index_2.cb_title_filter);
    }
    /**
     * 取得作者列表
     * Get Authors List
     *
     * @returns {string[]} 作者列表 / Authors list
     */
    authors() {
        var _a;
        return (0, index_2.arr_filter)([
            (_a = this.raw.novel) === null || _a === void 0 ? void 0 : _a.author,
        ].concat(this.raw.novel.authors || []));
    }
    /**
     * 取得繪師列表
     * Get Illustrators List
     *
     * @returns {string[]} 繪師列表 / Illustrators list
     */
    illusts() {
        let novel = this.raw.novel;
        // 收集所有繪師相關欄位 / Collect all illustrator-related fields
        let arr = (0, index_2.arr_filter)([
            'illust',
            'illusts',
        ]
            .concat(Object.keys(novel))
            .reduce(function (a, key) {
            if (key.indexOf('illust') === 0) {
                a.push(key);
            }
            return a;
        }, []))
            .reduce(function (a, key) {
            let v = novel[key];
            if (Array.isArray(v)) {
                a.push(...v);
            }
            else {
                a.push(v);
            }
            return a;
        }, []);
        return (0, index_2.arr_filter)(arr).filter(index_2.cb_title_filter);
    }
    /**
     * 取得標籤列表
     * Get Tags List
     *
     * @returns {string[]} 標籤列表 / Tags list
     */
    tags() {
        var _a;
        return (0, index_2.arr_filter)(((_a = this.raw.novel) === null || _a === void 0 ? void 0 : _a.tags) || []);
    }
    /**
     * 取得貢獻者/翻譯者列表
     * Get Contributors/Translators List
     *
     * @returns {string[]} 貢獻者列表 / Contributors list
     */
    contributes() {
        return (0, index_2.arr_filter)(this.raw.contribute || []);
    }
    /**
     * 取得發布網站名稱或者出版社名稱列表
     * Get Publishers List
     *
     * @returns {string[]} 發布者列表 / Publishers list
     */
    publishers() {
        var _a;
        return (0, index_2.arr_filter)([
            (_a = this.raw.novel) === null || _a === void 0 ? void 0 : _a.publisher,
        ].concat(this.raw.novel.publishers || []));
    }
    /**
     * 取得發布或者來源網址
     * Get Source URLs
     *
     * @returns {string[]} 來源網址列表 / Source URLs list
     */
    sources() {
        return (0, index_2.arr_filter)((0, lib_1.filterByPrefixReturnValues)(/^source(?:_.+)?$/, this.raw.novel)
            .concat(this.raw.novel.sources || []));
    }
    /**
     * 小說來源的網站資料
     * Novel Source Site Data
     *
     * 請查閱 novel-downloader
     * Please refer to novel-downloader
     *
     * @returns {Array<{site: string, data: IMdconfMetaOptionsNovelSite}>} 網站資料列表 / Site data list
     */
    sites() {
        return (0, index_2.arr_filter)(Object.entries(this.raw.options || {})
            .reduce(function (ls, [site, data]) {
            if (data && ('novel_id' in data)) {
                ls.push({
                    site,
                    data,
                });
            }
            return ls;
        }, []));
    }
    /**
     * 取得小說狀態
     * Get Novel Status
     *
     * @returns {EnumNovelStatus | number} 小說狀態 / Novel status
     */
    status() {
        var _a;
        return (_a = this.raw.novel) === null || _a === void 0 ? void 0 : _a.novel_status;
    }
    toJSON(clone) {
        if (clone) {
            return (0, cloneDeep_1.default)(this.raw);
        }
        // @ts-ignore
        return this.raw;
    }
    /**
     * 轉換為 Markdown 字串
     * Convert to Markdown String
     *
     * @returns {string} Markdown 字串 / Markdown string
     */
    stringify() {
        return (0, index_1.stringify)(this.raw);
    }
}
exports.NodeNovelInfo = NodeNovelInfo;
NodeNovelInfo.parse = index_1.parse;
NodeNovelInfo.stringify = index_1.stringify;
tslib_1.__decorate([
    bind_1.default,
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", void 0)
], NodeNovelInfo, "fixOptions", null);
tslib_1.__decorate([
    bind_1.default,
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], NodeNovelInfo, "create", null);
tslib_1.__decorate([
    bind_1.default,
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, Object, Object]),
    tslib_1.__metadata("design:returntype", void 0)
], NodeNovelInfo, "createFromString", null);
exports.default = NodeNovelInfo;
//# sourceMappingURL=class.js.map