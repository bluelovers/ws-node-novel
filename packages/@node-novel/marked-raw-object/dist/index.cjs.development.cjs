'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var util = require('util');

const SYMBOL_RAW_DATA = /*#__PURE__*/Symbol.for('raw_data');
const SYMBOL_RAW_VALUE = /*#__PURE__*/Symbol.for('raw_value');
class RawObject {
  /**
   * 建構子
   * Constructor
   *
   * @param {RV} source - 原始值 / Source value
   * @param {RD} [raw] - 原始資料 / Raw data
   */
  constructor(source, raw) {
    if (raw) {
      this[SYMBOL_RAW_DATA] = raw;
    }
    this[SYMBOL_RAW_VALUE] = source;
  }
  /**
   * 檢查物件
   * Inspect the object
   *
   * @returns {string} 檢查結果 / Inspection result
   */
  inspect() {
    // @ts-ignore
    let pad = this[SYMBOL_RAW_DATA] && this[SYMBOL_RAW_DATA].type;
    return 'Raw' + this.getTypeof().replace(/^[a-z]/, function (s) {
      return s.toUpperCase();
    }) + `(${util.inspect(this.getRawValue())}${pad ? ', ' + pad : ''})`;
  }
  /**
   * Node.js 自訂檢查方法
   * Node.js custom inspect method
   *
   * @returns {string} 檢查結果 / Inspection result
   */
  [Symbol.for('nodejs.util.inspect.custom')]() {
    return this.inspect();
  }
  /**
   * 轉換為 JSON
   * Convert to JSON
   *
   * @returns {string} JSON 字串 / JSON string
   */
  toJSON() {
    return this.toString();
  }
  /**
   * 轉換為字串
   * Convert to string
   *
   * @returns {string} 字串表示 / String representation
   */
  toString() {
    return this[SYMBOL_RAW_VALUE].toString();
  }
  /**
   * 取得類型
   * Get type
   *
   * @returns {string} 類型字串 / Type string
   */
  getTypeof() {
    return Array.isArray(this[SYMBOL_RAW_VALUE]) ? 'array' : typeof this[SYMBOL_RAW_VALUE];
  }
  /**
   * 取得原始資料
   * Get raw data
   *
   * @returns {RD} 原始資料 / Raw data
   */
  getRawData() {
    return this[SYMBOL_RAW_DATA];
  }
  /**
   * 取得原始值
   * Get raw value
   *
   * @returns {RV} 原始值 / Raw value
   */
  getRawValue() {
    return this[SYMBOL_RAW_VALUE];
  }
  /**
   * 檢查是否為 RawObject
   * Check if it is a RawObject
   *
   * @static
   * @param {any} v - 要檢查的值 / Value to check
   * @returns {boolean} 是否為 RawObject / Whether it is a RawObject
   */
  static isRawObject = isRawObject;
  /**
   * 移除隱藏資料並取得原始資料
   * Remove hidden data and get source data
   *
   * @static
   * @param {RawObject} data - 要處理的資料 / Data to process
   */
  static removeRawData = removeRawData;
}
/**
 * 檢查是否為 RawObject
 * Check if it is a RawObject
 *
 * @template T - RawObject 類型 / RawObject type
 * @param {any | T} v - 要檢查的值 / Value to check
 * @returns {v is T} 是否為 RawObject / Whether it is a RawObject
 */

function isRawObject(v) {
  return v instanceof RawObject;
}
/**
 * 移除隱藏資料並取得原始資料
 * Remove hidden data and get source data
 *
 * @template T - 資料類型 / Data type
 * @param {RawObject<T, any>} data - RawObject 資料 / RawObject data
 * @returns {T} 原始資料 / Source data
 */

function removeRawData(data) {
  if (isRawObject(data)) {
    data = data.getRawValue();
  }
  if (typeof data == 'object') {
    for (let i in data) {
      data[i] = removeRawData(data[i]);
    }
  }
  return data;
}

exports.RawObject = RawObject;
exports.SYMBOL_RAW_DATA = SYMBOL_RAW_DATA;
exports.SYMBOL_RAW_VALUE = SYMBOL_RAW_VALUE;
exports.default = RawObject;
exports.isRawObject = isRawObject;
exports.removeRawData = removeRawData;
//# sourceMappingURL=index.cjs.development.cjs.map
