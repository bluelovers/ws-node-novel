/**
 * Created by user on 2018/2/14/014.
 */
/**
 * node-novel-normalize 模組
 * node-novel-normalize module
 */
/**
 * 設定選項介面
 * Options interface for normalization settings
 */
export interface IOptions {
	/**
	 * 數字填充位數
	 * Number padding length
	 * @default 5
	 */
	padNum?: number;
	/**
	 * 是否檢查羅馬數字
	 * Whether to check for Roman numerals
	 * @default false
	 */
	checkRoman?: boolean;
}
/**
 * 去除字串中的數字前綴與特殊標記
 * Strip numeric prefixes and special markers from string
 *
 * @param {string} str - 要處理的字串 / Input string to process
 * @param {boolean} [isDir=false] - 是否為目錄路徑 / Whether the input is a directory path
 * @returns {string} 處理後的字串 / Processed string
 */
export declare function normalize_strip(str: string, isDir?: boolean): string;
/**
 * 將字串標準化為統一格式
 * Normalize string to a standardized format
 *
 * @param {string} str - 要處理的字串 / Input string to process
 * @param {number} [padNum=5] - 數字填充位數 / Number padding length
 * @param {IOptions} [options={}] - 處理選項 / Processing options
 * @returns {string} 標準化後的字串 / Normalized string
 */
export declare function normalize_val(str: string, padNum?: number, options?: IOptions): string;

export {
	normalize_val as default,
};

export {};
