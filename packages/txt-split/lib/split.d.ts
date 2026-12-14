/**
 * 文字分割核心功能
 * Text Split Core Functionality
 *
 * 此模組提供文字分割的核心實現，包括卷和章節的分割邏輯。
 * This module provides core implementation for text splitting, including volume and chapter splitting logic.
 *
 * @module txt-split/lib/split
 */
import { IContext, IDataChapter, IDataVolume, ISplitCache, ISplitMatch, ISplitOption } from './interface';
/**
 * 同步分割卷
 * Split volume synchronously
 *
 * 將文字內容根據卷和章節規則進行分割。
 * Splits text content according to volume and chapter rules.
 *
 * @template O - 快取類型 / Cache type
 * @param txt - 要分割的文字內容 / Text content to split
 * @param cache - 分割快取和選項 / Split cache and options
 * @returns 分割後的卷資料結構 / Split volume data structure
 */
export declare function splitVolumeSync<O extends Partial<ISplitCache>>(txt: IContext, cache: O): IDataVolume;
/**
 * 同步分割章節
 * Split chapter synchronously
 *
 * 將文字內容根據章節規則進行分割。
 * Splits text content according to chapter rules.
 *
 * @template O - 快取類型 / Cache type
 * @param txt - 要分割的文字內容 / Text content to split
 * @param cache - 分割快取和選項 / Split cache and options
 * @param _m - 匹配結果列表 / Match result list
 * @param splitOption - 分割選項 / Split options
 * @returns 分割後的章節資料結構 / Split chapter data structure
 */
export declare function splitChapterSync<O extends Partial<ISplitCache>>(txt: IContext, cache: O, _m: ISplitMatch, splitOption: ISplitOption): IDataChapter<string>;
