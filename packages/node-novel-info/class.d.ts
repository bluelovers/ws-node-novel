/**
 * Created by user on 2019/1/21/021.
 *
 * 小說資訊處理類別
 * Novel Information Processing Class
 *
 * 提供小說元資料的封裝與便捷存取方法。
 * Provides encapsulation and convenient access methods for novel metadata.
 */
import { parse, stringify } from './index';
import { EnumNovelStatus } from './lib/const';
import { IOptionsParse, IMdconfMeta, IMdconfMetaOptionsNovelSite } from './lib/types';
/**
 * NodeNovelInfo 選項類型
 * NodeNovelInfo options type
 */
export type INodeNovelInfoOptions = IOptionsParse & {};
/**
 * 小說資訊類別
 * Novel Information Class
 *
 * 封裝小說元資料，提供便捷的存取方法。
 * Encapsulates novel metadata and provides convenient access methods.
 *
 * @template T - 元資料類型 / Metadata type
 */
export declare class NodeNovelInfo<T extends IMdconfMeta> {
    /**
     * 原始元資料
     * Raw metadata
     */
    raw: T;
    /**
     * 主路徑名稱
     * Main path name
     */
    pathMain?: string;
    /**
     * 小說 ID
     * Novel ID
     */
    novelID?: string;
    /**
     * 建構子
     * Constructor
     *
     * @param {T} mdconf - 元資料 / Metadata
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @param {...any} argv - 額外參數 / Additional arguments
     */
    constructor(mdconf: T, options?: INodeNovelInfoOptions, ...argv: any[]);
    /**
     * 修正選項
     * Fix Options
     *
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @returns {INodeNovelInfoOptions} 修正後的選項 / Fixed options
     */
    static fixOptions(options?: INodeNovelInfoOptions): Readonly<INodeNovelInfoOptions> & import("mdconf2").IOptionsParse & {
        chk?: boolean;
        throw?: boolean;
        removeRawData?: boolean;
        lowCheckLevel?: boolean;
    };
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
    static create<T extends IMdconfMeta>(mdconf: T, options?: INodeNovelInfoOptions, ...argv: any[]): NodeNovelInfo<T>;
    /**
     * 從字串建立實例
     * Create Instance from String
     *
     * @param {string | Buffer} input - 輸入內容 / Input content
     * @param {INodeNovelInfoOptions} [options] - 選項 / Options
     * @param {...any} argv - 額外參數 / Additional arguments
     * @returns {NodeNovelInfo<any>} 實例 / Instance
     */
    static createFromString(input: string | Buffer, options?: INodeNovelInfoOptions, ...argv: any[]): NodeNovelInfo<IMdconfMeta>;
    /**
     * 解析 pathMain 基礎名稱
     * Parse pathMain base name
     *
     * @protected
     * @returns {Object} 解析結果 / Parse result
     */
    protected _pathMain_base(): {
        is_out: boolean;
        pathMain_base: string;
    };
    /**
     * 是否為 _out 目錄
     * Whether it's an _out directory
     */
    get is_out(): boolean;
    /**
     * pathMain 基礎名稱
     * pathMain base name
     */
    get pathMain_base(): string;
    /**
     * 取得小說標題
     * Get Novel Title
     *
     * @param {...string[]} titles - 額外標題 / Additional titles
     * @returns {string} 小說標題 / Novel title
     */
    title(...titles: string[]): string;
    /**
     * 取得所有小說標題
     * Get All Novel Titles
     *
     * @returns {string[]} 標題列表 / Title list
     */
    titles(): string[];
    /**
     * 取得系列名稱
     * Get Series Names
     *
     * @returns {string[]} 系列名稱列表 / Series name list
     */
    series_titles(): string[];
    /**
     * 取得作者列表
     * Get Authors List
     *
     * @returns {string[]} 作者列表 / Authors list
     */
    authors(): string[];
    /**
     * 取得繪師列表
     * Get Illustrators List
     *
     * @returns {string[]} 繪師列表 / Illustrators list
     */
    illusts(): string[];
    /**
     * 取得標籤列表
     * Get Tags List
     *
     * @returns {string[]} 標籤列表 / Tags list
     */
    tags(): string[];
    /**
     * 取得貢獻者/翻譯者列表
     * Get Contributors/Translators List
     *
     * @returns {string[]} 貢獻者列表 / Contributors list
     */
    contributes(): string[];
    /**
     * 取得發布網站名稱或者出版社名稱列表
     * Get Publishers List
     *
     * @returns {string[]} 發布者列表 / Publishers list
     */
    publishers(): string[];
    /**
     * 取得發布或者來源網址
     * Get Source URLs
     *
     * @returns {string[]} 來源網址列表 / Source URLs list
     */
    sources(): string[];
    /**
     * 小說來源的網站資料
     * Novel Source Site Data
     *
     * 請查閱 novel-downloader
     * Please refer to novel-downloader
     *
     * @returns {Array<{site: string, data: IMdconfMetaOptionsNovelSite}>} 網站資料列表 / Site data list
     */
    sites(): {
        site: string;
        data: IMdconfMetaOptionsNovelSite;
    }[];
    /**
     * 取得小說狀態
     * Get Novel Status
     *
     * @returns {EnumNovelStatus | number} 小說狀態 / Novel status
     */
    status(): EnumNovelStatus | number;
    /**
     * 轉換為 JSON
     * Convert to JSON
     *
     * @template R - 回傳類型 / Return type
     * @param {boolean} [clone] - 是否複製 / Whether to clone
     * @returns {R} JSON 物件 / JSON object
     */
    toJSON<R>(clone?: boolean): R;
    toJSON(clone?: boolean): T;
    /**
     * 轉換為 Markdown 字串
     * Convert to Markdown String
     *
     * @returns {string} Markdown 字串 / Markdown string
     */
    stringify(): string;
    static parse: typeof parse;
    static stringify: typeof stringify;
}
export default NodeNovelInfo;
