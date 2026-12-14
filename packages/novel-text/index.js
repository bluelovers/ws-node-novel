"use strict";
/**
 * 小說文字處理模組
 * Novel Text Processing Module
 *
 * 此模組提供小說文字的格式化、清理和轉換功能。
 * This module provides formatting, cleaning, and conversion functions for novel text.
 *
 * 主要功能 / Main Features:
 * - 英文文字填充 / English text padding
 * - 詞語替換規則處理 / Word replacement rule processing
 * - 換行符和空白處理 / Line break and whitespace handling
 * - 段落排版調整 / Paragraph layout adjustment
 * - 貼吧和諧詞處理 / Tieba harmony word processing
 * - 空白行檢查 / Blank line checking
 *
 * @module novel-text
 * @author user
 * @created 2018/2/9
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.novelText = exports.tiebaHarmony = exports.chkBlankLine = exports.StrUtil = void 0;
const tslib_1 = require("tslib");
tslib_1.__exportStar(require("./text"), exports);
const str_util_1 = tslib_1.__importDefault(require("str-util"));
exports.StrUtil = str_util_1.default;
const text_1 = require("./text");
const tieba_harmony_1 = tslib_1.__importDefault(require("tieba-harmony"));
exports.tiebaHarmony = tieba_harmony_1.default;
const blank_line_1 = tslib_1.__importDefault(require("blank-line"));
exports.chkBlankLine = blank_line_1.default;
/**
 * 小說文字處理器實例
 * Novel Text Processor Instance
 *
 * 預設建立的 enspace 實例，可直接用於文字處理。
 * Pre-created enspace instance, can be used directly for text processing.
 *
 * @example
 * ```typescript
 * import novelText from 'novel-text';
 * const result = novelText.replace('原始文字', { words: true });
 * ```
 */
exports.novelText = text_1.enspace.create();
exports.default = exports.novelText;
//# sourceMappingURL=index.js.map