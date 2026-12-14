/**
 * Created by user on 2019/1/6/006.
 *
 * 快取載入器工具函數模組
 * Cache Loader Utility Functions Module
 *
 * 提供時間處理、排序、物件凍結等工具函數。
 * Provides utility functions for time handling, sorting, and object freezing.
 */
import moment from 'moment';
import { naturalCompare } from '@node-novel/sort';
export { naturalCompare };
/**
 * 建立 Moment 物件
 * Create Moment Object
 *
 * 建立帶有預設時區偏移的 Moment 物件。
 * Creates a Moment object with default timezone offset.
 *
 * @param {...any} argv - Moment 建構參數 / Moment constructor arguments
 * @returns {moment.Moment} Moment 物件 / Moment object
 */
export declare function createMoment(...argv: any[]): moment.Moment;
/**
 * 今日起始時間的時間戳記
 * Timestamp for today's start time
 */
export declare let todayMomentTimestamp: number;
/**
 * 今日時間的 UTC 偏移量
 * UTC offset for today's time
 */
export declare let todayMomentOffset: number;
export default todayMomentTimestamp;
/**
 * 取得今日起始時間戳記
 * Get Today's Start Timestamp
 *
 * @returns {number} 今日起始時間的 Unix 時間戳記 / Unix timestamp for today's start time
 */
export declare function getTodayMomentTimestamp(): number;
/**
 * 刷新今日時間戳記
 * Refresh Today's Timestamp
 *
 * 檢查並更新今日時間戳記，若日期已變更則更新。
 * Checks and updates today's timestamp if the date has changed.
 *
 * @returns {boolean} 是否已更新 / Whether updated
 */
export declare function refreshTodayMoment(): boolean;
/**
 * 快取排序回呼函數
 * Cache Sort Callback Function
 *
 * 用於快取資料排序的回呼函數，支援數字排序與全形字元轉換。
 * Callback function for cache data sorting, supporting numeric sorting and full-width character conversion.
 */
export declare const cacheSortCallback: import("@node-novel/sort").IFnSortCallback;
/**
 * 凍結物件屬性
 * Freeze Object Property
 *
 * 將物件的指定屬性設為不可寫入與不可設定。
 * Sets the specified property of an object to be non-writable and non-configurable.
 *
 * @template T - 物件類型 / Object type
 * @param {T} who - 目標物件 / Target object
 * @param {keyof T} prop - 屬性名稱 / Property name
 * @param {boolean} [freeze] - 是否同時凍結屬性值 / Whether to also freeze the property value
 * @returns {T} 目標物件 / Target object
 */
export declare function freezeProperty<T>(who: T, prop: keyof T, freeze?: boolean): T;
/**
 * 基礎物件排序
 * Base Object Sort
 *
 * 依據鍵值排序物件屬性。
 * Sorts object properties by keys.
 *
 * @template T - 物件類型 / Object type
 * @param {T} data - 要排序的物件 / Object to sort
 * @returns {T} 排序後的物件 / Sorted object
 */
export declare function baseSortObject<T>(data: T): T;
/**
 * 嘗試載入 fs-extra 模組
 * Try to Require fs-extra Module
 *
 * 嘗試載入 fs-extra 模組，若失敗則返回 undefined。
 * Attempts to load fs-extra module, returns undefined on failure.
 *
 * @returns {typeof import('fs-extra') | undefined} fs-extra 模組或 undefined / fs-extra module or undefined
 */
export declare function tryRequireFS(): typeof import('fs-extra');
/**
 * 解析 pathMain 基礎名稱
 * Parse pathMain Base Name
 *
 * 解析 pathMain 字串，判斷是否為 _out 目錄並取得基礎名稱。
 * Parses pathMain string to determine if it's an _out directory and get the base name.
 *
 * @param {string} pathMain - 主路徑名稱 / Main path name
 * @returns {Object} 解析結果 / Parse result
 * @returns {boolean} returns.is_out - 是否為 _out 目錄 / Whether it's an _out directory
 * @returns {string} returns.pathMain_base - 基礎路徑名稱 / Base path name
 * @returns {string} returns.pathMain_out - _out 路徑名稱 / _out path name
 */
export declare function parsePathMainBase(pathMain: string): {
    is_out: boolean;
    pathMain_base: string;
    pathMain_out: string;
};
