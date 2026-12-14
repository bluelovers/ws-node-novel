"use strict";
/**
 * 文字標籤解析模組
 * Text Tag Parsing Module
 *
 * 此模組提供解析文字中特殊標籤的功能，
 * 用於處理小說文字中的各種標記格式。
 *
 * This module provides functionality for parsing special tags in text,
 * used for handling various markup formats in novel text.
 *
 * @module parse-txt-tag
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parse = void 0;
const tslib_1 = require("tslib");
const parse_1 = require("./lib/parse");
Object.defineProperty(exports, "parse", { enumerable: true, get: function () { return parse_1.parse; } });
tslib_1.__exportStar(require("./lib/types"), exports);
/**
 * 預設匯出解析函數
 * Default export of parse function
 *
 * 提供便捷的預設匯出，可直接使用 parse 函數。
 * Provides convenient default export for direct use of parse function.
 *
 * @example
 * ```typescript
 * import parse from 'parse-txt-tag';
 * const result = parse('文字內容');
 * ```
 */
exports.default = parse_1.parse;
//# sourceMappingURL=index.js.map