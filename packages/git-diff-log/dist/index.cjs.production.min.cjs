"use strict";

Object.defineProperty(exports, "__esModule", {
  value: !0
});

var e = require("git-diff-from"), r = require("upath2"), t = require("array-hyper-unique");

class NovelDiffFromLogParser {
  constructor(e) {
    this.data = e;
  }
  filterPathMains(e) {
    return this.pathMains().filter(r => e(r, this.data.list[r])).reduce((e, r) => (e[r] = this.data.list[r], 
    e), {});
  }
  pathMains() {
    return t.array_unique(Object.keys(this.data.list));
  }
  novelIDs() {
    return t.array_unique(NovelDiffFromLogParser.novelIDs(this.data.list));
  }
  files(e) {
    return t.array_unique(NovelDiffFromLogParser.files(this.data.list, e));
  }
  static novelIDs(e) {
    return t.array_unique(Object.values(e).reduce((e, r) => (e.push(...Object.keys(r)), 
    e), []));
  }
  static filterFiles(e, r) {
    return e.filter(r);
  }
  static files(e, r) {
    let i = t.array_unique(Object.values(e).reduce((e, r) => (Object.values(r).forEach(r => {
      r.forEach(r => e.push(r));
    }), e), []));
    return r ? NovelDiffFromLogParser.filterFiles(i, r) : i;
  }
}

const i = 5, a = "origin/master";

function novelDiffFromLog(t) {
  let {targetTree: o = a, novelRoot: s = process.cwd(), baseHash: l = i} = t;
  s = r.resolve(s);
  let n = e.gitDiffFrom(l, o, {
    cwd: s
  }), u = {
    novelRoot: s,
    baseHash: l,
    targetTree: o,
    list: {},
    range: {
      from: n.from,
      to: n.to
    },
    count: {
      main: 0,
      novel: 0,
      file: 0
    }
  };
  return n.length && (u.list = n.reduce(function(e, r) {
    let t = r.path.split(/[\\\/]/);
    if (t.length > 2) {
      let a = t[0], o = t[1], s = t[t.length - 1], l = t.slice(2).join("/");
      var i;
      e[a] || u.count.main++, e[a] = e[a] || {}, e[a][o] || u.count.novel++, null == e[a][o] && ((i = e[a])[o] || (i[o] = []), 
      Object.defineProperties(e[a][o], {
        pathMain: {
          enumerable: !1,
          configurable: !1,
          get: () => a
        },
        novelID: {
          enumerable: !1,
          configurable: !1,
          get: () => o
        }
      })), e[a][o].push(Object.assign(r, {
        pathMain: a,
        novelID: o,
        basename: s,
        subpath: l
      })), u.count.file++;
    }
    return e;
  }, {})), u;
}

exports.NovelDiffFromLogParser = NovelDiffFromLogParser, exports.default = novelDiffFromLog, 
exports.novelDiffFromLog = novelDiffFromLog;
//# sourceMappingURL=index.cjs.production.min.cjs.map
