'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var gitDiffFrom = require('git-diff-from');
var upath2 = require('upath2');
var arrayHyperUnique = require('array-hyper-unique');

class NovelDiffFromLogParser {
  constructor(data) {
    this.data = data;
  }
  filterPathMains(filter) {
    return this.pathMains().filter(pathMain => filter(pathMain, this.data.list[pathMain])).reduce((a, b) => {
      a[b] = this.data.list[b];
      return a;
    }, {});
  }
  pathMains() {
    return arrayHyperUnique.array_unique(Object.keys(this.data.list));
  }
  novelIDs() {
    return arrayHyperUnique.array_unique(NovelDiffFromLogParser.novelIDs(this.data.list));
  }
  files(filter) {
    return arrayHyperUnique.array_unique(NovelDiffFromLogParser.files(this.data.list, filter));
  }
  static novelIDs(list) {
    return arrayHyperUnique.array_unique(Object.values(list).reduce((a, b) => {
      a.push(...Object.keys(b));
      return a;
    }, []));
  }
  static filterFiles(list, filter) {
    return list.filter(filter);
  }
  static files(list, filter) {
    let ls = arrayHyperUnique.array_unique(Object.values(list).reduce((ls, listTop) => {
      Object.values(listTop).forEach(ls2 => {
        ls2.forEach(v => ls.push(v));
      });
      return ls;
    }, []));
    if (filter) {
      return NovelDiffFromLogParser.filterFiles(ls, filter);
    }
    return ls;
  }
}

const baseHashDefault = 5;
const targetTreeDefault = 'origin/master';
/**
 * 比對目標路徑下的 git 歷史變化
 * 適用於任何符合 `主資料夾/副資料夾/子路徑` 這種結構的資料夾
 *
 * @param {ITSPickExtra<IOptions, 'novelRoot'>} options - 選項 / Options
 * @returns {INovelDiffFromLog} 比對結果 / Comparison result
 */
function novelDiffFromLog(options) {
  let {
    targetTree = targetTreeDefault,
    novelRoot = process.cwd(),
    baseHash = baseHashDefault
  } = options;
  novelRoot = upath2.resolve(novelRoot);
  let ls = gitDiffFrom.gitDiffFrom(baseHash, targetTree, {
    cwd: novelRoot
  });
  let ret = {
    novelRoot,
    baseHash,
    targetTree,
    list: {},
    range: {
      from: ls.from,
      to: ls.to
    },
    count: {
      main: 0,
      novel: 0,
      file: 0
    }
  };
  if (ls.length) {
    ret.list = ls.reduce(function (a, value) {
      let s = value.path.split(/[\\\/]/);
      if (s.length > 2) {
        let pathMain = s[0];
        let novelID = s[1];
        let basename = s[s.length - 1];
        let subpath = s.slice(2).join('/');
        if (!a[pathMain]) {
          ret.count.main++;
        }
        a[pathMain] = a[pathMain] || {};
        if (!a[pathMain][novelID]) {
          ret.count.novel++;
        }
        if (a[pathMain][novelID] == null) {
          var _a$pathMain;
          // @ts-ignore
          (_a$pathMain = a[pathMain])[novelID] || (_a$pathMain[novelID] = []);
          Object.defineProperties(a[pathMain][novelID], {
            pathMain: {
              enumerable: false,
              configurable: false,
              get() {
                return pathMain;
              }
            },
            novelID: {
              enumerable: false,
              configurable: false,
              get() {
                return novelID;
              }
            }
          });
        }
        a[pathMain][novelID].push(Object.assign(value, {
          pathMain,
          novelID,
          basename,
          subpath
        }));
        ret.count.file++;
      }
      return a;
    }, {});
  }
  return ret;
}

exports.NovelDiffFromLogParser = NovelDiffFromLogParser;
exports.default = novelDiffFromLog;
exports.novelDiffFromLog = novelDiffFromLog;
//# sourceMappingURL=index.cjs.development.cjs.map
