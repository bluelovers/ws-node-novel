/**
 * Created by user on 2019/2/1/001.
 */
import GrayMatter from 'gray-matter';
import { IOptionsParse } from 'node-novel-info';
/**
 * md-loader 模組
 * md-loader module
 */
/**
 * 解析選項介面
 * Parse options interface
 */
export interface IOptions<I extends IInput, OUT extends any, PO, GO> {
    /**
     * 傳給 gray-matter 的 options
     * @see https://www.npmjs.com/package/gray-matter
     */
    matterOptions?: GrayMatter.GrayMatterOption<I, GO>;
    /**
     * 自訂 mdconf 的解析函數
     * 預設狀況下為 node-novel-info
     */
    parser?(input: I, parseOptions?: IParseOptions<PO>): IObject<OUT>;
    /**
     * 傳給 parser 的 options
     * 預設狀況下為 node-novel-info 的 IOptionsParse
     */
    parseOptions?: IParseOptions<PO>;
    /**
     * 用來將 mdconf 轉換回 md 的函數
     * 預設狀況下為 node-novel-info
     */
    stringify?(input: any): string;
}
/**
 * 解析 markdown 檔案
 * Parse markdown file
 *
 * @param {I} inputContent - 輸入內容 / Input content
 * @param {IOptions<I, OUT, PO, GO>} [options] - 選項 / Options
 * @returns {object} 解析結果 / Parse result
 */
export declare function parse<I extends IInput, D, OUT, PO, GO>(inputContent: I, options?: IOptions<I, OUT, PO, GO>): {
    /**
     * 經由 gray-matter 解析後的物件
     */
    matter: GrayMatter.GrayMatterFile<I>;
    /**
     * 排除 Front Matter 後的原始內容
     */
    content: string;
    /**
     * Front Matter 資料
     */
    data: IObject<D>;
    /**
     * 回傳的 mdconf 資料 預設為 node-novel-info
     * 如果回傳的 為 {} 空物件則會被轉換為 null
     */
    mdconf: import("node-novel-info").IMdconfMeta | IObject<OUT, {
        [key: string]: any;
    }>;
    /**
     * 用來將取得的物件轉換回 md
     * 當 content, mdconf 同時存在時 content > mdconf
     */
    stringify<T1 = D, T2 = OUT>(inputData: IStringifyData<T1, T2>): string;
};
/**
 * 將物件轉換回 markdown
 * Convert object back to markdown
 * 當 content, mdconf 同時存在時 content > mdconf
 *
 * @param {IStringifyData<T1, T2>} inputData - 輸入資料 / Input data
 * @param {object} [options] - 選項 / Options
 * @returns {string} markdown 字串 / Markdown string
 */
export declare function stringify<T1, T2>(inputData: IStringifyData<T1, T2>, options?: IObject<{
    matterOptions?: GrayMatter.GrayMatterOption<IInput, any>;
    stringify?(input: any): string;
}>): string;
/**
 * 將輸入內容轉為 string
 * Convert input content to string
 *
 * @param {I} inputContent - 輸入內容 / Input content
 * @returns {string} 處理後的字串 / Processed string
 */
export declare function fixContent<I extends IInput>(inputContent: I): string;
/**
 * 最後處理時 都會被轉為 string
 * Will be converted to string at final processing
 */
export type IInput = Buffer | string;
export type IParseOptions<PO> = (IOptionsParse | object) | PO;
/**
 * 當 content, mdconf 同時存在時 content > mdconf
 * When content and mdconf exist simultaneously, content > mdconf
 */
export type IStringifyData<T extends any, OUT extends any> = IObject<{
    data?: IObject<T>;
} & ({
    content: IInput;
} | {
    mdconf: OUT;
})>;
export type IObject<T extends any, B extends {
    [key: string]: any;
} = {
    [key: string]: any;
}> = B & T;
declare const _default: typeof import("./index");
export default _default;
