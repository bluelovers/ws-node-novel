import { gitDiffFrom as e } from "git-diff-from";

import { resolve as t } from "upath2";

import { array_unique as r } from "array-hyper-unique";

class NovelDiffFromLogParser {
  constructor(e) {
    this.data = e;
  }
  filterPathMains(e) {
    return this.pathMains().filter(t => e(t, this.data.list[t])).reduce((e, t) => (e[t] = this.data.list[t], 
    e), {});
  }
  pathMains() {
    return r(Object.keys(this.data.list));
  }
  novelIDs() {
    return r(NovelDiffFromLogParser.novelIDs(this.data.list));
  }
  files(e) {
    return r(NovelDiffFromLogParser.files(this.data.list, e));
  }
  static novelIDs(e) {
    return r(Object.values(e).reduce((e, t) => (e.push(...Object.keys(t)), e), []));
  }
  static filterFiles(e, t) {
    return e.filter(t);
  }
  static files(e, t) {
    let o = r(Object.values(e).reduce((e, t) => (Object.values(t).forEach(t => {
      t.forEach(t => e.push(t));
    }), e), []));
    return t ? NovelDiffFromLogParser.filterFiles(o, t) : o;
  }
}

const o = 5, i = "origin/master";

function novelDiffFromLog(r) {
  let {targetTree: a = i, novelRoot: s = process.cwd(), baseHash: l = o} = r;
  s = t(s);
  let n = e(l, a, {
    cwd: s
  }), f = {
    novelRoot: s,
    baseHash: l,
    targetTree: a,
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
  return n.length && (f.list = n.reduce(function(e, t) {
    let r = t.path.split(/[\\\/]/);
    if (r.length > 2) {
      let i = r[0], a = r[1], s = r[r.length - 1], l = r.slice(2).join("/");
      var o;
      e[i] || f.count.main++, e[i] = e[i] || {}, e[i][a] || f.count.novel++, null == e[i][a] && ((o = e[i])[a] || (o[a] = []), 
      Object.defineProperties(e[i][a], {
        pathMain: {
          enumerable: !1,
          configurable: !1,
          get: () => i
        },
        novelID: {
          enumerable: !1,
          configurable: !1,
          get: () => a
        }
      })), e[i][a].push(Object.assign(t, {
        pathMain: i,
        novelID: a,
        basename: s,
        subpath: l
      })), f.count.file++;
    }
    return e;
  }, {})), f;
}

export { NovelDiffFromLogParser, novelDiffFromLog as default, novelDiffFromLog };
//# sourceMappingURL=index.esm.mjs.map
