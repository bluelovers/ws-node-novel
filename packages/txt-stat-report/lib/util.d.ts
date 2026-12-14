/**
 * 文字統計報告工具函數
 * Text Statistics Report Utility Functions
 *
 * 此模組提供文字統計所需的各種工具函數。
 * This module provides various utility functions for text statistics.
 *
 * @module txt-stat-report/lib/util
 * @author user
 * @created 2019/2/23
 */
/**
 * 標點符號正則表達式
 * Punctuation regular expression
 *
 * 匹配各種標點符號和特殊符號。
 * Matches various punctuation and special symbols.
 */
export declare const regexpPunctuation: RegExp;
/**
 * 移除標點符號
 * Remove punctuation
 *
 * 從輸入文字中移除所有標點符號和特殊符號。
 * Removes all punctuation and special symbols from input text.
 *
 * @param input - 輸入文字 / Input text
 * @returns 移除標點符號後的文字 / Text with punctuation removed
 */
export declare function removePunctuation(input: string): string;
/**
 * 移除空白字元
 * Remove whitespace
 *
 * 從輸入文字中移除空白字元，但保留換行符。
 * Removes whitespace from input text, but preserves line breaks.
 *
 * @param input - 輸入文字 / Input text
 * @returns 移除空白後的文字 / Text with whitespace removed
 */
export declare function removeSpace(input: string): string;
/**
 * 移除換行符
 * Remove line breaks
 *
 * 從輸入文字中移除所有換行符。
 * Removes all line breaks from input text.
 *
 * @param input - 輸入文字 / Input text
 * @returns 移除換行符後的文字 / Text with line breaks removed
 */
export declare function removeLine(input: string): string;
/**
 * 合併多個正則表達式
 * Merge multiple regular expressions
 *
 * 將多個正則表達式合併為一個，使用 | 運算符連接。
 * Merges multiple regular expressions into one, using | operator.
 *
 * @template T - 正則表達式類型 / RegExp type
 * @param list - 正則表達式陣列 / Array of regular expressions
 * @returns 合併後的正則表達式 / Merged regular expression
 */
export declare function regexMerge<T extends RegExp>(list: T[]): RegExp;
/**
 * 移除 BOM 字元
 * Remove BOM character
 *
 * 從輸入文字中移除 UTF-8 BOM 字元。
 * Removes UTF-8 BOM character from input text.
 *
 * @param input - 輸入文字 / Input text
 * @returns 移除 BOM 後的文字 / Text with BOM removed
 */
export declare function removeBom(input: string): string;
