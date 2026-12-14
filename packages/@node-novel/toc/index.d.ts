/**
 * Created by user on 2018/5/1/001.
 */
import Bluebird from 'bluebird';
import { Console } from 'debug-color2';
import { md_href } from './lib/util';
/**
 * 匯出 md_href 函數
 * Export md_href function
 */
export { md_href };
/**
 * 建立除錯控制台
 * Create debug console
 */
export declare const console: Console;
/**
 * 匯出 Bluebird 為 Promise
 * Export Bluebird as Promise
 */
export { Bluebird as Promise };
/**
 * 取得目錄 ID 列表
 * Get directory ID list
 *
 * @param {string} cwd - 工作目錄 / Working directory
 * @param {typeof defaultFilter} [filter] - 過濾函數 / Filter function
 * @returns {Bluebird<string[]>} 目錄 ID 列表 / Directory ID list
 */
export declare function get_ids(cwd: string, filter?: typeof defaultFilter): any;
/**
 * 處理目錄結構並建立 TOC
 * Process directory structure and create TOC
 *
 * @param {string} DIST_NOVEL_ROOT - 目錄根路徑 / Directory root path
 * @param {typeof defaultFilter} [filter] - 過濾函數 / Filter function
 * @returns {Bluebird<{[k: string]: IRet}>} TOC 列表 / TOC list
 */
export declare function processToc(DIST_NOVEL_ROOT: string, filter?: typeof defaultFilter): any;
/**
 * 回傳資料列介面
 * Return data row interface
 */
export interface IRetRow {
    titles: string[];
    tags?: string[];
    link?: string;
}
/**
 * 回傳資料介面
 * Return data interface
 */
export interface IRet {
    [k: string]: IRetRow;
}
/**
 * 建立 README 資料
 * Create README data
 *
 * @param {string} cwd - 工作目錄 / Working directory
 * @param {IRet} ret - 回傳資料 / Return data
 * @param {string} item - 項目路徑 / Item path
 * @returns {Bluebird<IRet>} 更新後的回傳資料 / Updated return data
 */
export declare function createReadmeData(cwd: string, ret: IRet, item: string): Bluebird<IRet>;
/**
 * 預設過濾函數
 * Default filter function
 *
 * @param {string} value - 要過濾的值 / Value to filter
 * @returns {boolean} 是否通過過濾 / Whether it passes the filter
 */
export declare function defaultFilter(value: string): boolean;
declare const _default: typeof import("./index");
export default _default;
