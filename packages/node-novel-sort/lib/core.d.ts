/**
 * Created by user on 2020/6/5.
 *
 * 小說排序核心模組
 * Novel Sorting Core Module
 *
 * 提供排序回呼函數的建立功能，支援自然排序、數字排序等。
 * Provides sorting callback function creation, supporting natural sorting, numeric sorting, etc.
 */
import { ICreateSortCallbackOptions, IFnSortCallback } from './types';
/**
 * 建立排序回呼函數
 * Create Sort Callback Function
 *
 * 建立一個排序回呼函數，處理流程為：
 * (transpileBase value) -> trigger(transpile value) -> failbackSort
 *
 * Creates a sorting callback function with the processing flow:
 * (transpileBase value) -> trigger(transpile value) -> failbackSort
 *
 * @param {ICreateSortCallbackOptions} [options={}] - 排序選項 / Sort options
 * @returns {IFnSortCallback} 排序回呼函數 / Sort callback function
 */
export declare function createSortCallback(options?: ICreateSortCallbackOptions): IFnSortCallback;
