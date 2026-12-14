/**
 * Created by user on 2018/11/14/014.
 *
 * TOC 工具函數模組
 * TOC Utility Functions Module
 *
 * 提供目錄處理相關的工具函數，包括元資料載入、標題取得、連結處理等。
 * Provides utility functions for TOC processing, including metadata loading, title retrieval, and link handling.
 */
import FastGlob from '@bluelovers/fast-glob';
import { IMdconfMeta } from 'node-novel-info';
import BluebirdPromise from 'bluebird';
/**
 * 載入 README 元資料
 * Load README Metadata
 *
 * 非同步讀取 README.md 檔案並解析其元資料。
 * Asynchronously reads README.md file and parses its metadata.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {string} file - 檔案路徑 / File path
 * @returns {Promise<T>} 解析後的元資料 / Parsed metadata
 */
export declare function loadReadmeMeta<T extends IMdconfMeta = IMdconfMeta>(file: string): Promise<T>;
/**
 * 同步載入 README 元資料
 * Load README Metadata Synchronously
 *
 * 同步讀取 README.md 檔案並解析其元資料。
 * Synchronously reads README.md file and parses its metadata.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {string} file - 檔案路徑 / File path
 * @returns {T} 解析後的元資料，失敗時返回 null / Parsed metadata, returns null on failure
 */
export declare function loadReadmeMetaSync<T extends IMdconfMeta = IMdconfMeta>(file: string): T;
/**
 * 取得小說標題列表
 * Get Novel Titles List
 *
 * 從元資料中提取所有相關的標題，包括各語言版本與系列名稱。
 * Extracts all relevant titles from metadata, including various language versions and series names.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {T} meta - 小說元資料 / Novel metadata
 * @returns {string[]} 標題列表 / List of titles
 */
export declare function getNovelTitles<T extends IMdconfMeta = IMdconfMeta>(meta: T): string[];
/**
 * 取得第一個匹配的檔案
 * Get First Matched File
 *
 * 使用 FastGlob 搜尋並返回第一個匹配的檔案路徑。
 * Uses FastGlob to search and return the first matched file path.
 *
 * @param {...Parameters<typeof FastGlob["stream"]>} argv - FastGlob 參數 / FastGlob parameters
 * @returns {BluebirdPromise<string>} 第一個匹配的檔案路徑 / First matched file path
 */
export declare function globFirst(...argv: Parameters<typeof FastGlob["stream"]>): BluebirdPromise<string>;
/**
 * Markdown 連結路徑編碼
 * Markdown Link Path Encoding
 *
 * 將路徑進行 URL 編碼，保留路徑分隔符。
 * URL-encodes the path while preserving path separators.
 *
 * @param {string} href - 原始路徑 / Original path
 * @returns {string} 編碼後的路徑 / Encoded path
 */
export declare function md_href(href: string): string;
/**
 * 生成 Gitee 風格的 Markdown 錨點
 * Generate Gitee-style Markdown Anchor
 *
 * 將標題轉換為 Gitee 平台相容的錨點格式。
 * Converts title to Gitee platform-compatible anchor format.
 *
 * @param {string} title - 標題文字 / Title text
 * @returns {string} 錨點字串 / Anchor string
 */
export declare function md_anchor_gitee(title: string): string;
/**
 * 跳脫 Markdown 連結文字
 * Escape Markdown Link Text
 *
 * 跳脫 Markdown 連結中的方括號字元。
 * Escapes square bracket characters in Markdown links.
 *
 * @param {string} text - 原始文字 / Original text
 * @returns {string} 跳脫後的文字 / Escaped text
 */
export declare function md_link_escape(text: string): string;
/**
 * TOC 排序回呼函數
 * TOC Sort Callback Function
 *
 * 用於目錄排序的回呼函數，支援數字排序與全形字元轉換。
 * Callback function for TOC sorting, supporting numeric sorting and full-width character conversion.
 */
export declare const tocSortCallback: import("@node-novel/sort").IFnSortCallback;
