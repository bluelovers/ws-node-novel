/**
 * 文字分割核心模組
 * Text Split Core Module
 *
 * 此模組提供文字分割的核心功能，包括讀取、分割和輸出。
 * This module provides core functionality for text splitting, including reading, splitting, and output.
 *
 * @module txt-split/lib
 * @author user
 * @created 2018/11/11
 */
import { IDataVolume, IOptions, IOptionsWithData, IPathLike, IOptionsRequired, IRegExpLike, IOptionsRequiredUser, Overwrite } from './interface';
/**
 * 預設選項
 * Default options
 *
 * 提供分割功能的預設配置。
 * Provides default configuration for splitting functionality.
 */
export declare const defaultOptions: Readonly<IOptions<boolean | IRegExpLike>>;
/**
 * 建立選項
 * Make options
 *
 * 合併預設選項與使用者提供的選項。
 * Merges default options with user-provided options.
 *
 * @template O - 選項類型 / Options type
 * @param inputFile - 輸入檔案路徑 / Input file path
 * @param options - 使用者選項 / User options
 * @returns 合併後的選項 / Merged options
 */
export declare function makeOptions<O extends IOptions>(inputFile: IPathLike, options: O): O;
/**
 * 處理選項
 * Handle options
 *
 * 處理並標準化選項，包括正則表達式的轉換。
 * Processes and normalizes options, including regex conversion.
 *
 * @template O - 選項類型 / Options type
 * @param options - 原始選項 / Original options
 * @returns 處理後的選項 / Processed options
 */
export declare function _handleOptions<O extends IOptions | IOptionsRequiredUser>(options: O): Overwrite<O, IOptionsRequired<IRegExpLike>>;
/**
 * 自動處理檔案
 * Auto process file
 *
 * 一站式方法：讀取檔案、分割內容、輸出結果。
 * One-stop method: read file, split content, output results.
 *
 * @template O - 選項類型 / Options type
 * @param inputFile - 輸入檔案路徑 / Input file path
 * @param options - 處理選項 / Processing options
 * @returns 處理結果，包含選項、資料和輸出檔案列表 / Processing result with options, data, and output file list
 */
export declare function autoFile<O extends IOptionsRequired | IOptionsRequiredUser>(inputFile: IPathLike, options: O): Promise<{
    options: Overwrite<O, IOptionsRequired<IRegExpLike>>;
    data: IDataVolume<string>;
} & {
    ls: string[];
}>;
/**
 * 非同步讀取檔案
 * Async read file
 *
 * 讀取文字檔案並分割為卷章節結構。
 * Reads text file and splits into volume/chapter structure.
 *
 * @template O - 選項類型 / Options type
 * @param inputFile - 輸入檔案路徑 / Input file path
 * @param options - 讀取選項 / Read options
 * @returns 讀取結果，包含選項和分割資料 / Read result with options and split data
 */
export declare function readFile<O extends IOptions>(inputFile: IPathLike, options: O): Promise<{
    options: O;
    data: IDataVolume<string>;
}>;
/**
 * 同步讀取檔案
 * Sync read file
 *
 * 同步讀取文字檔案並分割為卷章節結構。
 * Synchronously reads text file and splits into volume/chapter structure.
 *
 * @template O - 選項類型 / Options type
 * @param inputFile - 輸入檔案路徑 / Input file path
 * @param options - 讀取選項 / Read options
 * @returns 讀取結果，包含選項和分割資料 / Read result with options and split data
 */
export declare function readFileSync<O extends IOptions>(inputFile: IPathLike, options: O): {
    options: O;
    data: IDataVolume<string>;
};
/**
 * 非同步輸出檔案
 * Async output file
 *
 * 將分割後的資料寫入檔案系統。
 * Writes split data to file system.
 *
 * @param data - 分割後的資料或帶資料的選項 / Split data or options with data
 * @param options - 輸出選項 / Output options
 * @returns 輸出的檔案路徑列表 / List of output file paths
 */
export declare function outputFile(data: IDataVolume | IOptionsWithData, options?: Partial<IOptionsWithData>): Promise<string[]>;
/**
 * 同步輸出檔案
 * Sync output file
 *
 * 同步將分割後的資料寫入檔案系統。
 * Synchronously writes split data to file system.
 *
 * @param data - 分割後的資料或帶資料的選項 / Split data or options with data
 * @param options - 輸出選項 / Output options
 * @returns 輸出的檔案路徑列表 / List of output file paths
 */
export declare function outputFileSync(data: IDataVolume | IOptionsWithData, options?: Partial<IOptionsWithData>): string[];
export default autoFile;
