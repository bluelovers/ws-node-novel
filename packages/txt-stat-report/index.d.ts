/**
 * 文字統計報告模組
 * Text Statistics Report Module
 *
 * 此模組提供文字統計功能，包括字數計算、行數統計、漢字/假名計數等。
 * This module provides text statistics functionality, including character count,
 * line count, kanji/kana counting, etc.
 *
 * @module txt-stat-report
 * @author user
 * @created 2019/2/23
 */
/**
 * 文字報告類型
 * Text report type
 *
 * txt-stat-report 模組的返回類型。
 * Return type of txt-stat-report module.
 */
export type ITxtReport = ReturnType<typeof txtReport>;
/**
 * 產生文字統計報告
 * Generate text statistics report
 *
 * 分析輸入文字並產生詳細的統計報告，包括：
 * Analyzes input text and generates detailed statistics report, including:
 * - Buffer 長度 / Buffer length
 * - JavaScript 字串長度 / JavaScript string length
 * - Unicode 字串長度 / Unicode string length
 * - 行數統計 / Line count statistics
 * - 漢字數量 / Kanji count
 * - 日文假名數量 / Japanese kana count
 * - 標點符號數量 / Punctuation count
 * - 空白字元數量 / Whitespace count
 *
 * @param input - 輸入文字 / Input text
 * @returns 統計報告物件 / Statistics report object
 */
export declare function txtReport(input: string): {
    /**
     * Buffer 長度（位元組）
     * Buffer length (bytes)
     */
    buf_length: number;
    /**
     * JavaScript 字串長度（轉換分行為 LF 之後的長度）
     * JavaScript string length (after converting line breaks to LF)
     */
    js_length: number;
    /**
     * Unicode 字串長度
     * Unicode string length
     *
     * 一般狀況下會等於 js string，但如果有特殊字元或者 emoji 之類就會產生差異。
     * Normally equals js string, but differs with special characters or emoji.
     */
    uni_length: number;
    /**
     * 總行數
     * Total line count
     */
    line_length: number;
    /**
     * 非空白行數
     * Non-blank line count
     */
    no_blank_line_length: number;
    /**
     * 漢字數量（包含中文以外的漢字）
     * Kanji count (including non-Chinese kanji)
     */
    hanzi_length: number;
    /**
     * 日文假名數量（平假名 + 片假名）
     * Japanese kana count (hiragana + katakana)
     */
    ja_length: number;
    /**
     * 標點符號數量
     * Punctuation count
     */
    punctuation_length: number;
    /**
     * 非斷行以外的空白數量
     * Non-line-break whitespace count
     */
    space_length: number;
};
/**
 * 將多個報告總和起來
 * Sum multiple reports
 *
 * 將多個文字統計報告合併為一個總和報告。
 * Merges multiple text statistics reports into a summed report.
 *
 * @template T - 報告型別 / Report type
 * @param arr - 報告陣列 / Report array
 * @returns 總和報告 / Summed report
 */
export declare function txtReportSum<T extends ITxtReport>(arr: T[]): T;
