/**
 * Created by user on 2018/11/14/014.
 *
 * 根目錄 TOC 處理模組
 * Root Directory TOC Processing Module
 *
 * 此模組用於從根目錄掃描並生成整個小說庫的目錄結構。
 * This module scans from the root directory and generates the TOC structure for the entire novel library.
 */
import { IMdconfMeta } from 'node-novel-info';
/**
 * 依根目錄搜尋小說
 * Search Novels by Root Directory
 *
 * 掃描根目錄下所有符合條件的 README.md 檔案，找出所有小說項目。
 * Scans all matching README.md files under the root directory to find all novel entries.
 *
 * @param {string} rootPath - 根目錄路徑 / Root directory path
 * @returns {BluebirdPromise<string[]>} 小說路徑陣列 / Array of novel paths
 */
export declare function searchByRoot(rootPath: string): any;
/**
 * 檢查是否為小說 ID
 * Check if it is a Novel ID
 *
 * 判斷指定目錄是否包含 .txt 檔案，以確認是否為有效的小說目錄。
 * Determines if the specified directory contains .txt files to confirm it's a valid novel directory.
 *
 * @param {string} dir - 目錄路徑 / Directory path
 * @param {string} [rootPath] - 選填，根目錄路徑 / Optional, root directory path
 * @returns {BluebirdPromise<string>} 找到的第一個 .txt 檔案路徑 / First .txt file path found
 */
export declare function isNovelID(dir: string, rootPath?: string): BluebirdPromise<string>;
/**
 * 過濾列表
 * Filter List
 *
 * 過濾小說路徑列表，移除重複項目（如 _out 目錄的重複）。
 * Filters novel path list, removing duplicates (such as _out directory duplicates).
 *
 * @param {string[]} ls - 路徑列表 / Path list
 * @param {string} [rootPath] - 選填，根目錄路徑 / Optional, root directory path
 * @returns {BluebirdPromise<string[]>} 過濾後的路徑陣列 / Filtered path array
 */
export declare function filterList(ls: string[], rootPath?: string): any;
/**
 * 依作者處理資料
 * Process Data by Author
 *
 * 將小說列表依照作者分組整理，並讀取每本小說的元資料。
 * Groups novels by author and reads metadata for each novel.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {string[]} ls - 小說路徑列表 / Novel path list
 * @param {string} rootPath - 根目錄路徑 / Root directory path
 * @param {IOptions<T>} [options] - 選項 / Options
 * @returns {BluebirdPromise<IDataAuthor<T>>} 依作者分組的資料 / Data grouped by author
 */
export declare function processDataByAuthor<T extends IMdconfMeta = IMdconfMeta>(ls: string[], rootPath: string, options?: IOptions<T>): any;
/**
 * 依作者分組的資料介面
 * Data grouped by author interface
 */
export interface IDataAuthor<T extends IMdconfMeta = IMdconfMeta> {
    /**
     * 作者名稱對應的小說資料
     * Novel data mapped by author name
     */
    [author: string]: IDataAuthorNovel<T>;
    /**
     * 未知作者的小說資料
     * Novel data for unknown authors
     */
    unknow?: IDataAuthorNovel<T>;
}
/**
 * 單一作者的小說資料介面
 * Single author's novel data interface
 */
export interface IDataAuthorNovel<T extends IMdconfMeta = IMdconfMeta> {
    /**
     * 小說 ID 對應的項目列表
     * Item list mapped by novel ID
     */
    [novelID: string]: IDataAuthorNovelItem<T>[];
}
/**
 * 單一小說項目資料介面
 * Single novel item data interface
 */
export interface IDataAuthorNovelItem<T extends IMdconfMeta = IMdconfMeta> {
    /**
     * 小說 ID
     * Novel ID
     */
    novelID: string;
    /**
     * 主路徑
     * Main path
     */
    pathMain: string;
    /**
     * 檔案路徑
     * File path
     */
    file: string;
    /**
     * 作者名稱
     * Author name
     */
    author: string | 'unknow';
    /**
     * 元資料
     * Metadata
     */
    meta: T;
}
/**
 * 選項介面
 * Options interface
 */
export interface IOptions<T extends IMdconfMeta> {
    /**
     * 處理每個子小說的回呼函數
     * Callback function for processing each sub-novel
     */
    cbForEachSubNovel?(text: string, item: IDataAuthorNovelItem<T>): void | string;
}
/**
 * 將作者資料轉換為字串
 * Stringify Author Data
 *
 * 將依作者分組的資料轉換為 Markdown 格式的字串。
 * Converts author-grouped data to Markdown-formatted string.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {IDataAuthor<T>} data - 作者資料 / Author data
 * @param {string} rootPath - 根目錄路徑 / Root directory path
 * @param {IOptions<T>} [options] - 選項 / Options
 * @returns {string} Markdown 格式的目錄字串 / Markdown-formatted TOC string
 */
export declare function stringifyDataAuthor<T extends IMdconfMeta = IMdconfMeta>(data: IDataAuthor<T>, rootPath: string, options?: IOptions<T>): string;
/**
 * 建立根目錄 TOC
 * Create Root TOC
 *
 * 掃描根目錄並生成完整的目錄結構，可選擇輸出至檔案。
 * Scans root directory and generates complete TOC structure, optionally outputting to file.
 *
 * @template T - 元資料類型 / Metadata type
 * @param {string} _root - 根目錄路徑 / Root directory path
 * @param {string} [outputFile] - 選填，輸出檔案路徑 / Optional, output file path
 * @param {IOptions<T>} [options] - 選項 / Options
 * @returns {BluebirdPromise<string>} 生成的目錄內容 / Generated TOC content
 */
export declare function createTocRoot<T extends IMdconfMeta = IMdconfMeta>(_root: string, outputFile?: string, options?: IOptions<T>): any;
export default createTocRoot;
