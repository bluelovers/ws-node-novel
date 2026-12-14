/**
 * Created by user on 2019/5/29.
 *
 * 文字排版處理模組
 * Text Layout Processing Module
 *
 * 提供文字排版、替換、修剪等功能，適用於小說文字處理。
 * Provides text layout, replacement, and trimming functions for novel text processing.
 */
import { ICacheMap, IConstructorOptions, IReplaceOptions, ITextLayoutOptions, IToStrOptions, ITrimOptionsUser, IWordsAll, IWordsParsed, IWordsRuntime } from './types';
/**
 * 特殊分隔鍵
 * Special separator key
 *
 * 用於標記需要特殊處理的分隔符位置。
 * Used to mark positions requiring special separator handling.
 */
export declare const SP_KEY = "#_@_#";
/**
 * 特殊分隔符正則表達式
 * Special separator regex pattern
 *
 * 匹配各種可能的分隔符，包括和諧字、特殊符號等。
 * Matches various possible separators, including harmonized characters and special symbols.
 */
export declare const SP_REGEXP = "(?:@|\uFF08\u00B7?\uFF09|-|/|\\(\\)|%|\uFFE5|_|\\?|\uFF1F|\\||#|\\$|[\uFF08\\(](?:\u548C\u8C10|\u6CB3\u87F9)[\\)\uFF09]|\uFF08\u6CB3\uFF09\uFF08\u87F9\uFF09|[\uFF08\\(][\u6CB3\u87F9]{1,2}[\\)\uFF09]| |\\.|[\u30FB\u00B7]|\\*|\u25A1|\u570C|[=\uFF1D]|\\\\\\\\|\\/\\/|\uFF5C)";
/**
 * 文字排版處理類別
 * Text Layout Processing Class
 *
 * 提供文字排版處理的核心功能，包括：
 * - 文字替換與正則處理
 * - 空白與換行調整
 * - 英文文字間距處理
 *
 * Provides core functionality for text layout processing, including:
 * - Text replacement and regex processing
 * - Whitespace and line break adjustment
 * - English text spacing handling
 */
export declare class TextLayout {
    readonly SP_KEY: string;
    readonly SP_REGEXP: string;
    protected _RegExpClass: typeof RegExp;
    protected _cache_: {
        replace: {
            old: string[];
            new: string[];
            data?: any;
        }[];
        words: ICacheMap;
    };
    protected _data_: {
        m0: RegExp;
        r1: RegExp;
        rtrim: RegExp;
        words: IWordsRuntime[];
    };
    protected options: IConstructorOptions;
    constructor(options?: IConstructorOptions, ...argv: any[]);
    static create(options?: IConstructorOptions, ...argv: any[]): TextLayout;
    protected _init(arr: string[]): void;
    get RegExp(): typeof RegExp;
    /**
     * 簡易型樣式處理 適用於 屏蔽字或者人名或者因為編碼問題而變成 ? 那些之類的點
     *
     * @private
     */
    _words1(arr: string[], words?: IWordsParsed[]): IWordsRuntime[];
    /**
     * 將樣式轉換成實際使用的樣式物件
     *
     * @private
     */
    _words2(words: IWordsAll[]): IWordsRuntime[];
    replace(text: any, options?: IReplaceOptions): string;
    /**
     * for run rule one by one
     */
    replace_row(_ret: string, value: IWordsRuntime, cacheMap?: ICacheMap): string;
    replace_words(_ret: string, words: IWordsRuntime[], cacheMap?: ICacheMap | true): {
        value: string;
        cache: ICacheMap;
    };
    /**
     * @deprecated
     */
    paddingEng(text: string): string;
    /**
     * @deprecated
     */
    clearLF(text: string): string;
    trim(text: Buffer | string | number, options?: ITrimOptionsUser): string;
    /**
     * 轉換為文字並且標準化
     */
    toStr(str: Buffer | string | number | unknown, options?: string | IToStrOptions): string;
    fixOptions(options: ITextLayoutOptions): ITextLayoutOptions;
    /**
     * @deprecated
     */
    reduceLine<T>(html: T, options?: ITextLayoutOptions): string | T;
    /**
     * 通用型段落調整
     *
     * @returns {string}
     */
    textlayout(input: any, options?: ITextLayoutOptions): string;
}
export declare const create: typeof TextLayout.create;
export default TextLayout;
