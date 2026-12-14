/**
 * 文字標籤解析器
 * Text Tag Parser
 *
 * 此模組提供解析文字中 HTML 標籤的功能，
 * 支援自定義標籤處理回調函數。
 *
 * This module provides functionality for parsing HTML tags in text,
 * supporting custom tag processing callback functions.
 *
 * @module parse-txt-tag/lib/parse
 * @author user
 * @created 2020/1/4
 */
import { IParseOptions, IParseOnTag, IParseCacheMap, IAttachMap } from './types';
/**
 * 解析文字中的標籤
 * Parse tags in text
 *
 * 解析來源文字中的 HTML 標籤，並根據選項中的回調函數進行處理。
 * Parses HTML tags in source text and processes them according to callback functions in options.
 *
 * @template C - 快取映射類型 / Cache map type
 * @template A - 附件映射類型 / Attachment map type
 * @template T - 標籤名稱類型 / Tag name type
 * @param source - 要解析的來源文字 / Source text to parse
 * @param options - 解析選項 / Parse options
 * @param options.on - 標籤處理回調映射 / Tag processing callback map
 * @param options.cache - 快取物件 / Cache object
 * @param options.attach - 附件物件 / Attachment object
 * @returns 解析結果，包含處理後的內容、快取和附件 / Parse result containing processed context, cache, and attach
 *
 * @example
 * ```typescript
 * const result = parse('文字內容', {
 *   on: {
 *     ruby: (data) => `<ruby>${data.innerContext}</ruby>`,
 *   }
 * });
 * ```
 */
export declare function parse<C extends IParseCacheMap = IParseCacheMap, A extends IAttachMap = IAttachMap, T extends string = IParseOnTag>(source: string, options: IParseOptions<C, A, T>): {
    context: string;
    cache: C;
    attach: A;
};
