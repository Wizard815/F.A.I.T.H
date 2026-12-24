var Xf = Object.defineProperty;
var Zf = (c, a, s) => a in c ? Xf(c, a, { enumerable: !0, configurable: !0, writable: !0, value: s }) : c[a] = s;
var Ke = (c, a, s) => Zf(c, typeof a != "symbol" ? a + "" : a, s);
var ns = { exports: {} }, Br = {}, rs = { exports: {} }, fe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pu;
function qf() {
  if (pu) return fe;
  pu = 1;
  var c = Symbol.for("react.element"), a = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), w = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), N = Symbol.iterator;
  function L(g) {
    return g === null || typeof g != "object" ? null : (g = N && g[N] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var x = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, D = Object.assign, O = {};
  function A(g, M, B) {
    this.props = g, this.context = M, this.refs = O, this.updater = B || x;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(g, M) {
    if (typeof g != "object" && typeof g != "function" && g != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, g, M, "setState");
  }, A.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function V() {
  }
  V.prototype = A.prototype;
  function q(g, M, B) {
    this.props = g, this.context = M, this.refs = O, this.updater = B || x;
  }
  var ke = q.prototype = new V();
  ke.constructor = q, D(ke, A.prototype), ke.isPureReactComponent = !0;
  var ge = Array.isArray, ze = Object.prototype.hasOwnProperty, ve = { current: null }, ce = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Pe(g, M, B) {
    var te, ie = {}, le = null, pe = null;
    if (M != null) for (te in M.ref !== void 0 && (pe = M.ref), M.key !== void 0 && (le = "" + M.key), M) ze.call(M, te) && !ce.hasOwnProperty(te) && (ie[te] = M[te]);
    var ee = arguments.length - 2;
    if (ee === 1) ie.children = B;
    else if (1 < ee) {
      for (var se = Array(ee), Ee = 0; Ee < ee; Ee++) se[Ee] = arguments[Ee + 2];
      ie.children = se;
    }
    if (g && g.defaultProps) for (te in ee = g.defaultProps, ee) ie[te] === void 0 && (ie[te] = ee[te]);
    return { $$typeof: c, type: g, key: le, ref: pe, props: ie, _owner: ve.current };
  }
  function ae(g, M) {
    return { $$typeof: c, type: g.type, key: M, ref: g.ref, props: g.props, _owner: g._owner };
  }
  function J(g) {
    return typeof g == "object" && g !== null && g.$$typeof === c;
  }
  function Q(g) {
    var M = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(B) {
      return M[B];
    });
  }
  var ue = /\/+/g;
  function G(g, M) {
    return typeof g == "object" && g !== null && g.key != null ? Q("" + g.key) : M.toString(36);
  }
  function de(g, M, B, te, ie) {
    var le = typeof g;
    (le === "undefined" || le === "boolean") && (g = null);
    var pe = !1;
    if (g === null) pe = !0;
    else switch (le) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (g.$$typeof) {
          case c:
          case a:
            pe = !0;
        }
    }
    if (pe) return pe = g, ie = ie(pe), g = te === "" ? "." + G(pe, 0) : te, ge(ie) ? (B = "", g != null && (B = g.replace(ue, "$&/") + "/"), de(ie, M, B, "", function(Ee) {
      return Ee;
    })) : ie != null && (J(ie) && (ie = ae(ie, B + (!ie.key || pe && pe.key === ie.key ? "" : ("" + ie.key).replace(ue, "$&/") + "/") + g)), M.push(ie)), 1;
    if (pe = 0, te = te === "" ? "." : te + ":", ge(g)) for (var ee = 0; ee < g.length; ee++) {
      le = g[ee];
      var se = te + G(le, ee);
      pe += de(le, M, B, se, ie);
    }
    else if (se = L(g), typeof se == "function") for (g = se.call(g), ee = 0; !(le = g.next()).done; ) le = le.value, se = te + G(le, ee++), pe += de(le, M, B, se, ie);
    else if (le === "object") throw M = String(g), Error("Objects are not valid as a React child (found: " + (M === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : M) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function De(g, M, B) {
    if (g == null) return g;
    var te = [], ie = 0;
    return de(g, te, "", "", function(le) {
      return M.call(B, le, ie++);
    }), te;
  }
  function Se(g) {
    if (g._status === -1) {
      var M = g._result;
      M = M(), M.then(function(B) {
        (g._status === 0 || g._status === -1) && (g._status = 1, g._result = B);
      }, function(B) {
        (g._status === 0 || g._status === -1) && (g._status = 2, g._result = B);
      }), g._status === -1 && (g._status = 0, g._result = M);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var ye = { current: null }, H = { transition: null }, b = { ReactCurrentDispatcher: ye, ReactCurrentBatchConfig: H, ReactCurrentOwner: ve };
  function C() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return fe.Children = { map: De, forEach: function(g, M, B) {
    De(g, function() {
      M.apply(this, arguments);
    }, B);
  }, count: function(g) {
    var M = 0;
    return De(g, function() {
      M++;
    }), M;
  }, toArray: function(g) {
    return De(g, function(M) {
      return M;
    }) || [];
  }, only: function(g) {
    if (!J(g)) throw Error("React.Children.only expected to receive a single React element child.");
    return g;
  } }, fe.Component = A, fe.Fragment = s, fe.Profiler = d, fe.PureComponent = q, fe.StrictMode = v, fe.Suspense = p, fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = b, fe.act = C, fe.cloneElement = function(g, M, B) {
    if (g == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + g + ".");
    var te = D({}, g.props), ie = g.key, le = g.ref, pe = g._owner;
    if (M != null) {
      if (M.ref !== void 0 && (le = M.ref, pe = ve.current), M.key !== void 0 && (ie = "" + M.key), g.type && g.type.defaultProps) var ee = g.type.defaultProps;
      for (se in M) ze.call(M, se) && !ce.hasOwnProperty(se) && (te[se] = M[se] === void 0 && ee !== void 0 ? ee[se] : M[se]);
    }
    var se = arguments.length - 2;
    if (se === 1) te.children = B;
    else if (1 < se) {
      ee = Array(se);
      for (var Ee = 0; Ee < se; Ee++) ee[Ee] = arguments[Ee + 2];
      te.children = ee;
    }
    return { $$typeof: c, type: g.type, key: ie, ref: le, props: te, _owner: pe };
  }, fe.createContext = function(g) {
    return g = { $$typeof: w, _currentValue: g, _currentValue2: g, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, g.Provider = { $$typeof: f, _context: g }, g.Consumer = g;
  }, fe.createElement = Pe, fe.createFactory = function(g) {
    var M = Pe.bind(null, g);
    return M.type = g, M;
  }, fe.createRef = function() {
    return { current: null };
  }, fe.forwardRef = function(g) {
    return { $$typeof: m, render: g };
  }, fe.isValidElement = J, fe.lazy = function(g) {
    return { $$typeof: S, _payload: { _status: -1, _result: g }, _init: Se };
  }, fe.memo = function(g, M) {
    return { $$typeof: k, type: g, compare: M === void 0 ? null : M };
  }, fe.startTransition = function(g) {
    var M = H.transition;
    H.transition = {};
    try {
      g();
    } finally {
      H.transition = M;
    }
  }, fe.unstable_act = C, fe.useCallback = function(g, M) {
    return ye.current.useCallback(g, M);
  }, fe.useContext = function(g) {
    return ye.current.useContext(g);
  }, fe.useDebugValue = function() {
  }, fe.useDeferredValue = function(g) {
    return ye.current.useDeferredValue(g);
  }, fe.useEffect = function(g, M) {
    return ye.current.useEffect(g, M);
  }, fe.useId = function() {
    return ye.current.useId();
  }, fe.useImperativeHandle = function(g, M, B) {
    return ye.current.useImperativeHandle(g, M, B);
  }, fe.useInsertionEffect = function(g, M) {
    return ye.current.useInsertionEffect(g, M);
  }, fe.useLayoutEffect = function(g, M) {
    return ye.current.useLayoutEffect(g, M);
  }, fe.useMemo = function(g, M) {
    return ye.current.useMemo(g, M);
  }, fe.useReducer = function(g, M, B) {
    return ye.current.useReducer(g, M, B);
  }, fe.useRef = function(g) {
    return ye.current.useRef(g);
  }, fe.useState = function(g) {
    return ye.current.useState(g);
  }, fe.useSyncExternalStore = function(g, M, B) {
    return ye.current.useSyncExternalStore(g, M, B);
  }, fe.useTransition = function() {
    return ye.current.useTransition();
  }, fe.version = "18.3.1", fe;
}
var hu;
function ps() {
  return hu || (hu = 1, rs.exports = qf()), rs.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mu;
function Jf() {
  if (mu) return Br;
  mu = 1;
  var c = ps(), a = Symbol.for("react.element"), s = Symbol.for("react.fragment"), v = Object.prototype.hasOwnProperty, d = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function w(m, p, k) {
    var S, N = {}, L = null, x = null;
    k !== void 0 && (L = "" + k), p.key !== void 0 && (L = "" + p.key), p.ref !== void 0 && (x = p.ref);
    for (S in p) v.call(p, S) && !f.hasOwnProperty(S) && (N[S] = p[S]);
    if (m && m.defaultProps) for (S in p = m.defaultProps, p) N[S] === void 0 && (N[S] = p[S]);
    return { $$typeof: a, type: m, key: L, ref: x, props: N, _owner: d.current };
  }
  return Br.Fragment = s, Br.jsx = w, Br.jsxs = w, Br;
}
var gu;
function ep() {
  return gu || (gu = 1, ns.exports = Jf()), ns.exports;
}
var l = ep(), z = ps(), rl = {}, is = { exports: {} }, st = {}, ls = { exports: {} }, os = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vu;
function tp() {
  return vu || (vu = 1, (function(c) {
    function a(H, b) {
      var C = H.length;
      H.push(b);
      e: for (; 0 < C; ) {
        var g = C - 1 >>> 1, M = H[g];
        if (0 < d(M, b)) H[g] = b, H[C] = M, C = g;
        else break e;
      }
    }
    function s(H) {
      return H.length === 0 ? null : H[0];
    }
    function v(H) {
      if (H.length === 0) return null;
      var b = H[0], C = H.pop();
      if (C !== b) {
        H[0] = C;
        e: for (var g = 0, M = H.length, B = M >>> 1; g < B; ) {
          var te = 2 * (g + 1) - 1, ie = H[te], le = te + 1, pe = H[le];
          if (0 > d(ie, C)) le < M && 0 > d(pe, ie) ? (H[g] = pe, H[le] = C, g = le) : (H[g] = ie, H[te] = C, g = te);
          else if (le < M && 0 > d(pe, C)) H[g] = pe, H[le] = C, g = le;
          else break e;
        }
      }
      return b;
    }
    function d(H, b) {
      var C = H.sortIndex - b.sortIndex;
      return C !== 0 ? C : H.id - b.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var w = Date, m = w.now();
      c.unstable_now = function() {
        return w.now() - m;
      };
    }
    var p = [], k = [], S = 1, N = null, L = 3, x = !1, D = !1, O = !1, A = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ke(H) {
      for (var b = s(k); b !== null; ) {
        if (b.callback === null) v(k);
        else if (b.startTime <= H) v(k), b.sortIndex = b.expirationTime, a(p, b);
        else break;
        b = s(k);
      }
    }
    function ge(H) {
      if (O = !1, ke(H), !D) if (s(p) !== null) D = !0, Se(ze);
      else {
        var b = s(k);
        b !== null && ye(ge, b.startTime - H);
      }
    }
    function ze(H, b) {
      D = !1, O && (O = !1, V(Pe), Pe = -1), x = !0;
      var C = L;
      try {
        for (ke(b), N = s(p); N !== null && (!(N.expirationTime > b) || H && !Q()); ) {
          var g = N.callback;
          if (typeof g == "function") {
            N.callback = null, L = N.priorityLevel;
            var M = g(N.expirationTime <= b);
            b = c.unstable_now(), typeof M == "function" ? N.callback = M : N === s(p) && v(p), ke(b);
          } else v(p);
          N = s(p);
        }
        if (N !== null) var B = !0;
        else {
          var te = s(k);
          te !== null && ye(ge, te.startTime - b), B = !1;
        }
        return B;
      } finally {
        N = null, L = C, x = !1;
      }
    }
    var ve = !1, ce = null, Pe = -1, ae = 5, J = -1;
    function Q() {
      return !(c.unstable_now() - J < ae);
    }
    function ue() {
      if (ce !== null) {
        var H = c.unstable_now();
        J = H;
        var b = !0;
        try {
          b = ce(!0, H);
        } finally {
          b ? G() : (ve = !1, ce = null);
        }
      } else ve = !1;
    }
    var G;
    if (typeof q == "function") G = function() {
      q(ue);
    };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), De = de.port2;
      de.port1.onmessage = ue, G = function() {
        De.postMessage(null);
      };
    } else G = function() {
      A(ue, 0);
    };
    function Se(H) {
      ce = H, ve || (ve = !0, G());
    }
    function ye(H, b) {
      Pe = A(function() {
        H(c.unstable_now());
      }, b);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, c.unstable_continueExecution = function() {
      D || x || (D = !0, Se(ze));
    }, c.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ae = 0 < H ? Math.floor(1e3 / H) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, c.unstable_getFirstCallbackNode = function() {
      return s(p);
    }, c.unstable_next = function(H) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var b = 3;
          break;
        default:
          b = L;
      }
      var C = L;
      L = b;
      try {
        return H();
      } finally {
        L = C;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(H, b) {
      switch (H) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          H = 3;
      }
      var C = L;
      L = H;
      try {
        return b();
      } finally {
        L = C;
      }
    }, c.unstable_scheduleCallback = function(H, b, C) {
      var g = c.unstable_now();
      switch (typeof C == "object" && C !== null ? (C = C.delay, C = typeof C == "number" && 0 < C ? g + C : g) : C = g, H) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = C + M, H = { id: S++, callback: b, priorityLevel: H, startTime: C, expirationTime: M, sortIndex: -1 }, C > g ? (H.sortIndex = C, a(k, H), s(p) === null && H === s(k) && (O ? (V(Pe), Pe = -1) : O = !0, ye(ge, C - g))) : (H.sortIndex = M, a(p, H), D || x || (D = !0, Se(ze))), H;
    }, c.unstable_shouldYield = Q, c.unstable_wrapCallback = function(H) {
      var b = L;
      return function() {
        var C = L;
        L = b;
        try {
          return H.apply(this, arguments);
        } finally {
          L = C;
        }
      };
    };
  })(os)), os;
}
var xu;
function np() {
  return xu || (xu = 1, ls.exports = tp()), ls.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yu;
function rp() {
  if (yu) return st;
  yu = 1;
  var c = ps(), a = np();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var v = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    w(e, t), w(e + "Capture", t);
  }
  function w(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) v.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, N = {};
  function L(e) {
    return p.call(N, e) ? !0 : p.call(S, e) ? !1 : k.test(e) ? N[e] = !0 : (S[e] = !0, !1);
  }
  function x(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function D(e, t, n, r) {
    if (t === null || typeof t > "u" || x(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function O(e, t, n, r, i, o, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = u;
  }
  var A = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    A[e] = new O(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    A[t] = new O(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    A[e] = new O(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    A[e] = new O(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    A[e] = new O(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    A[e] = new O(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    A[e] = new O(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    A[e] = new O(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    A[e] = new O(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var V = /[\-:]([a-z])/g;
  function q(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      V,
      q
    );
    A[t] = new O(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(V, q);
    A[t] = new O(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(V, q);
    A[t] = new O(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    A[e] = new O(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new O("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    A[e] = new O(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ke(e, t, n, r) {
    var i = A.hasOwnProperty(t) ? A[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (D(t, n, i, r) && (n = null), r || i === null ? L(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ge = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ze = Symbol.for("react.element"), ve = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), Pe = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), J = Symbol.for("react.provider"), Q = Symbol.for("react.context"), ue = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), de = Symbol.for("react.suspense_list"), De = Symbol.for("react.memo"), Se = Symbol.for("react.lazy"), ye = Symbol.for("react.offscreen"), H = Symbol.iterator;
  function b(e) {
    return e === null || typeof e != "object" ? null : (e = H && e[H] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var C = Object.assign, g;
  function M(e) {
    if (g === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      g = t && t[1] || "";
    }
    return `
` + g + e;
  }
  var B = !1;
  function te(e, t) {
    if (!e || B) return "";
    B = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (T) {
          var r = T;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (T) {
          r = T;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (T) {
          r = T;
        }
        e();
      }
    } catch (T) {
      if (T && r && typeof T.stack == "string") {
        for (var i = T.stack.split(`
`), o = r.stack.split(`
`), u = i.length - 1, h = o.length - 1; 1 <= u && 0 <= h && i[u] !== o[h]; ) h--;
        for (; 1 <= u && 0 <= h; u--, h--) if (i[u] !== o[h]) {
          if (u !== 1 || h !== 1)
            do
              if (u--, h--, 0 > h || i[u] !== o[h]) {
                var y = `
` + i[u].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= u && 0 <= h);
          break;
        }
      }
    } finally {
      B = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? M(e) : "";
  }
  function ie(e) {
    switch (e.tag) {
      case 5:
        return M(e.type);
      case 16:
        return M("Lazy");
      case 13:
        return M("Suspense");
      case 19:
        return M("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = te(e.type, !1), e;
      case 11:
        return e = te(e.type.render, !1), e;
      case 1:
        return e = te(e.type, !0), e;
      default:
        return "";
    }
  }
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case ve:
        return "Portal";
      case ae:
        return "Profiler";
      case Pe:
        return "StrictMode";
      case G:
        return "Suspense";
      case de:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Q:
        return (e.displayName || "Context") + ".Consumer";
      case J:
        return (e._context.displayName || "Context") + ".Provider";
      case ue:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case De:
        return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
      case Se:
        t = e._payload, e = e._init;
        try {
          return le(e(t));
        } catch {
        }
    }
    return null;
  }
  function pe(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return le(t);
      case 8:
        return t === Pe ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function ee(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function se(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ee(e) {
    var t = se(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
      }, set: function(u) {
        r = "" + u, o.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function tt(e) {
    e._valueTracker || (e._valueTracker = Ee(e));
  }
  function Vt(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = se(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function P(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function U(e, t) {
    var n = t.checked;
    return C({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function he(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ee(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ne(e, t) {
    t = t.checked, t != null && ke(e, "checked", t, !1);
  }
  function me(e, t) {
    Ne(e, t);
    var n = ee(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Dt(e, t.type, n) : t.hasOwnProperty("defaultValue") && Dt(e, t.type, ee(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function ht(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Dt(e, t, n) {
    (t !== "number" || P(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ir = Array.isArray;
  function zn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ee(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function dl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return C({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ss(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (ir(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ee(n) };
  }
  function Ns(e, t) {
    var n = ee(t.value), r = ee(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Cs(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Es(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function fl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Es(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Gr, _s = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Gr = Gr || document.createElement("div"), Gr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Gr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function lr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var or = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Ju = ["Webkit", "ms", "Moz", "O"];
  Object.keys(or).forEach(function(e) {
    Ju.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), or[t] = or[e];
    });
  });
  function bs(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || or.hasOwnProperty(e) && or[e] ? ("" + t).trim() : t + "px";
  }
  function Ts(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = bs(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var ed = C({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function pl(e, t) {
    if (t) {
      if (ed[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function hl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ml = null;
  function gl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var vl = null, Pn = null, Mn = null;
  function zs(e) {
    if (e = br(e)) {
      if (typeof vl != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = xi(t), vl(e.stateNode, e.type, t));
    }
  }
  function Ps(e) {
    Pn ? Mn ? Mn.push(e) : Mn = [e] : Pn = e;
  }
  function Ms() {
    if (Pn) {
      var e = Pn, t = Mn;
      if (Mn = Pn = null, zs(e), t) for (e = 0; e < t.length; e++) zs(t[e]);
    }
  }
  function Ls(e, t) {
    return e(t);
  }
  function Is() {
  }
  var xl = !1;
  function Ds(e, t, n) {
    if (xl) return e(t, n);
    xl = !0;
    try {
      return Ls(e, t, n);
    } finally {
      xl = !1, (Pn !== null || Mn !== null) && (Is(), Ms());
    }
  }
  function sr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = xi(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var yl = !1;
  if (m) try {
    var ar = {};
    Object.defineProperty(ar, "passive", { get: function() {
      yl = !0;
    } }), window.addEventListener("test", ar, ar), window.removeEventListener("test", ar, ar);
  } catch {
    yl = !1;
  }
  function td(e, t, n, r, i, o, u, h, y) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (R) {
      this.onError(R);
    }
  }
  var cr = !1, Xr = null, Zr = !1, wl = null, nd = { onError: function(e) {
    cr = !0, Xr = e;
  } };
  function rd(e, t, n, r, i, o, u, h, y) {
    cr = !1, Xr = null, td.apply(nd, arguments);
  }
  function id(e, t, n, r, i, o, u, h, y) {
    if (rd.apply(this, arguments), cr) {
      if (cr) {
        var T = Xr;
        cr = !1, Xr = null;
      } else throw Error(s(198));
      Zr || (Zr = !0, wl = T);
    }
  }
  function mn(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Rs(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function As(e) {
    if (mn(e) !== e) throw Error(s(188));
  }
  function ld(e) {
    var t = e.alternate;
    if (!t) {
      if (t = mn(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (r = i.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === n) return As(i), e;
          if (o === r) return As(i), t;
          o = o.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = i, r = o;
      else {
        for (var u = !1, h = i.child; h; ) {
          if (h === n) {
            u = !0, n = i, r = o;
            break;
          }
          if (h === r) {
            u = !0, r = i, n = o;
            break;
          }
          h = h.sibling;
        }
        if (!u) {
          for (h = o.child; h; ) {
            if (h === n) {
              u = !0, n = o, r = i;
              break;
            }
            if (h === r) {
              u = !0, r = o, n = i;
              break;
            }
            h = h.sibling;
          }
          if (!u) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function Fs(e) {
    return e = ld(e), e !== null ? $s(e) : null;
  }
  function $s(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = $s(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Os = a.unstable_scheduleCallback, Hs = a.unstable_cancelCallback, od = a.unstable_shouldYield, sd = a.unstable_requestPaint, Ae = a.unstable_now, ad = a.unstable_getCurrentPriorityLevel, kl = a.unstable_ImmediatePriority, Us = a.unstable_UserBlockingPriority, qr = a.unstable_NormalPriority, cd = a.unstable_LowPriority, Bs = a.unstable_IdlePriority, Jr = null, zt = null;
  function ud(e) {
    if (zt && typeof zt.onCommitFiberRoot == "function") try {
      zt.onCommitFiberRoot(Jr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : pd, dd = Math.log, fd = Math.LN2;
  function pd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (dd(e) / fd | 0) | 0;
  }
  var ei = 64, ti = 4194304;
  function ur(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function ni(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, i = e.suspendedLanes, o = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var h = u & ~i;
      h !== 0 ? r = ur(h) : (o &= u, o !== 0 && (r = ur(o)));
    } else u = n & ~i, u !== 0 ? r = ur(u) : o !== 0 && (r = ur(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, o = t & -t, i >= o || i === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - jt(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function hd(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function md(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var u = 31 - jt(o), h = 1 << u, y = i[u];
      y === -1 ? ((h & n) === 0 || (h & r) !== 0) && (i[u] = hd(h, t)) : y <= t && (e.expiredLanes |= h), o &= ~h;
    }
  }
  function jl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ws() {
    var e = ei;
    return ei <<= 1, (ei & 4194240) === 0 && (ei = 64), e;
  }
  function Sl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function dr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function gd(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - jt(n), o = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~o;
    }
  }
  function Nl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - jt(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var je = 0;
  function Vs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Qs, Cl, Ks, Ys, Gs, El = !1, ri = [], Qt = null, Kt = null, Yt = null, fr = /* @__PURE__ */ new Map(), pr = /* @__PURE__ */ new Map(), Gt = [], vd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Xs(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Qt = null;
        break;
      case "dragenter":
      case "dragleave":
        Kt = null;
        break;
      case "mouseover":
      case "mouseout":
        Yt = null;
        break;
      case "pointerover":
      case "pointerout":
        fr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pr.delete(t.pointerId);
    }
  }
  function hr(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = br(t), t !== null && Cl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function xd(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Qt = hr(Qt, e, t, n, r, i), !0;
      case "dragenter":
        return Kt = hr(Kt, e, t, n, r, i), !0;
      case "mouseover":
        return Yt = hr(Yt, e, t, n, r, i), !0;
      case "pointerover":
        var o = i.pointerId;
        return fr.set(o, hr(fr.get(o) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return o = i.pointerId, pr.set(o, hr(pr.get(o) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function Zs(e) {
    var t = gn(e.target);
    if (t !== null) {
      var n = mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Rs(n), t !== null) {
            e.blockedOn = t, Gs(e.priority, function() {
              Ks(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ii(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = bl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ml = r, n.target.dispatchEvent(r), ml = null;
      } else return t = br(n), t !== null && Cl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function qs(e, t, n) {
    ii(e) && n.delete(t);
  }
  function yd() {
    El = !1, Qt !== null && ii(Qt) && (Qt = null), Kt !== null && ii(Kt) && (Kt = null), Yt !== null && ii(Yt) && (Yt = null), fr.forEach(qs), pr.forEach(qs);
  }
  function mr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, El || (El = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, yd)));
  }
  function gr(e) {
    function t(i) {
      return mr(i, e);
    }
    if (0 < ri.length) {
      mr(ri[0], e);
      for (var n = 1; n < ri.length; n++) {
        var r = ri[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Qt !== null && mr(Qt, e), Kt !== null && mr(Kt, e), Yt !== null && mr(Yt, e), fr.forEach(t), pr.forEach(t), n = 0; n < Gt.length; n++) r = Gt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Gt.length && (n = Gt[0], n.blockedOn === null); ) Zs(n), n.blockedOn === null && Gt.shift();
  }
  var Ln = ge.ReactCurrentBatchConfig, li = !0;
  function wd(e, t, n, r) {
    var i = je, o = Ln.transition;
    Ln.transition = null;
    try {
      je = 1, _l(e, t, n, r);
    } finally {
      je = i, Ln.transition = o;
    }
  }
  function kd(e, t, n, r) {
    var i = je, o = Ln.transition;
    Ln.transition = null;
    try {
      je = 4, _l(e, t, n, r);
    } finally {
      je = i, Ln.transition = o;
    }
  }
  function _l(e, t, n, r) {
    if (li) {
      var i = bl(e, t, n, r);
      if (i === null) Vl(e, t, r, oi, n), Xs(e, r);
      else if (xd(i, e, t, n, r)) r.stopPropagation();
      else if (Xs(e, r), t & 4 && -1 < vd.indexOf(e)) {
        for (; i !== null; ) {
          var o = br(i);
          if (o !== null && Qs(o), o = bl(e, t, n, r), o === null && Vl(e, t, r, oi, n), o === i) break;
          i = o;
        }
        i !== null && r.stopPropagation();
      } else Vl(e, t, r, null, n);
    }
  }
  var oi = null;
  function bl(e, t, n, r) {
    if (oi = null, e = gl(r), e = gn(e), e !== null) if (t = mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Rs(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return oi = e, null;
  }
  function Js(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (ad()) {
          case kl:
            return 1;
          case Us:
            return 4;
          case qr:
          case cd:
            return 16;
          case Bs:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, Tl = null, si = null;
  function ea() {
    if (si) return si;
    var e, t = Tl, n = t.length, r, i = "value" in Xt ? Xt.value : Xt.textContent, o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === i[o - r]; r++) ;
    return si = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ci() {
    return !0;
  }
  function ta() {
    return !1;
  }
  function at(e) {
    function t(n, r, i, o, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = u, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ci : ta, this.isPropagationStopped = ta, this;
    }
    return C(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ci);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ci);
    }, persist: function() {
    }, isPersistent: ci }), t;
  }
  var In = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, zl = at(In), vr = C({}, In, { view: 0, detail: 0 }), jd = at(vr), Pl, Ml, xr, ui = C({}, vr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Il, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== xr && (xr && e.type === "mousemove" ? (Pl = e.screenX - xr.screenX, Ml = e.screenY - xr.screenY) : Ml = Pl = 0, xr = e), Pl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ml;
  } }), na = at(ui), Sd = C({}, ui, { dataTransfer: 0 }), Nd = at(Sd), Cd = C({}, vr, { relatedTarget: 0 }), Ll = at(Cd), Ed = C({}, In, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _d = at(Ed), bd = C({}, In, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Td = at(bd), zd = C({}, In, { data: 0 }), ra = at(zd), Pd = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Md = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Ld = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Id(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ld[e]) ? !!t[e] : !1;
  }
  function Il() {
    return Id;
  }
  var Dd = C({}, vr, { key: function(e) {
    if (e.key) {
      var t = Pd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Md[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Il, charCode: function(e) {
    return e.type === "keypress" ? ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Rd = at(Dd), Ad = C({}, ui, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ia = at(Ad), Fd = C({}, vr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Il }), $d = at(Fd), Od = C({}, In, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = at(Od), Ud = C({}, ui, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Bd = at(Ud), Wd = [9, 13, 27, 32], Dl = m && "CompositionEvent" in window, yr = null;
  m && "documentMode" in document && (yr = document.documentMode);
  var Vd = m && "TextEvent" in window && !yr, la = m && (!Dl || yr && 8 < yr && 11 >= yr), oa = " ", sa = !1;
  function aa(e, t) {
    switch (e) {
      case "keyup":
        return Wd.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ca(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dn = !1;
  function Qd(e, t) {
    switch (e) {
      case "compositionend":
        return ca(t);
      case "keypress":
        return t.which !== 32 ? null : (sa = !0, oa);
      case "textInput":
        return e = t.data, e === oa && sa ? null : e;
      default:
        return null;
    }
  }
  function Kd(e, t) {
    if (Dn) return e === "compositionend" || !Dl && aa(e, t) ? (e = ea(), si = Tl = Xt = null, Dn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return la && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Yd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ua(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yd[e.type] : t === "textarea";
  }
  function da(e, t, n, r) {
    Ps(r), t = mi(t, "onChange"), 0 < t.length && (n = new zl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var wr = null, kr = null;
  function Gd(e) {
    Ta(e, 0);
  }
  function di(e) {
    var t = On(e);
    if (Vt(t)) return e;
  }
  function Xd(e, t) {
    if (e === "change") return t;
  }
  var fa = !1;
  if (m) {
    var Rl;
    if (m) {
      var Al = "oninput" in document;
      if (!Al) {
        var pa = document.createElement("div");
        pa.setAttribute("oninput", "return;"), Al = typeof pa.oninput == "function";
      }
      Rl = Al;
    } else Rl = !1;
    fa = Rl && (!document.documentMode || 9 < document.documentMode);
  }
  function ha() {
    wr && (wr.detachEvent("onpropertychange", ma), kr = wr = null);
  }
  function ma(e) {
    if (e.propertyName === "value" && di(kr)) {
      var t = [];
      da(t, kr, e, gl(e)), Ds(Gd, t);
    }
  }
  function Zd(e, t, n) {
    e === "focusin" ? (ha(), wr = t, kr = n, wr.attachEvent("onpropertychange", ma)) : e === "focusout" && ha();
  }
  function qd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return di(kr);
  }
  function Jd(e, t) {
    if (e === "click") return di(t);
  }
  function ef(e, t) {
    if (e === "input" || e === "change") return di(t);
  }
  function tf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : tf;
  function jr(e, t) {
    if (St(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!p.call(t, i) || !St(e[i], t[i])) return !1;
    }
    return !0;
  }
  function ga(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function va(e, t) {
    var n = ga(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = ga(n);
    }
  }
  function xa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ya() {
    for (var e = window, t = P(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = P(e.document);
    }
    return t;
  }
  function Fl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function nf(e) {
    var t = ya(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && xa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Fl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, o = Math.min(r.start, i);
          r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = va(n, o);
          var u = va(
            n,
            r
          );
          i && u && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var rf = m && "documentMode" in document && 11 >= document.documentMode, Rn = null, $l = null, Sr = null, Ol = !1;
  function wa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ol || Rn == null || Rn !== P(r) || (r = Rn, "selectionStart" in r && Fl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Sr && jr(Sr, r) || (Sr = r, r = mi($l, "onSelect"), 0 < r.length && (t = new zl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Rn)));
  }
  function fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var An = { animationend: fi("Animation", "AnimationEnd"), animationiteration: fi("Animation", "AnimationIteration"), animationstart: fi("Animation", "AnimationStart"), transitionend: fi("Transition", "TransitionEnd") }, Hl = {}, ka = {};
  m && (ka = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function pi(e) {
    if (Hl[e]) return Hl[e];
    if (!An[e]) return e;
    var t = An[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ka) return Hl[e] = t[n];
    return e;
  }
  var ja = pi("animationend"), Sa = pi("animationiteration"), Na = pi("animationstart"), Ca = pi("transitionend"), Ea = /* @__PURE__ */ new Map(), _a = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    Ea.set(e, t), f(t, [e]);
  }
  for (var Ul = 0; Ul < _a.length; Ul++) {
    var Bl = _a[Ul], lf = Bl.toLowerCase(), of = Bl[0].toUpperCase() + Bl.slice(1);
    Zt(lf, "on" + of);
  }
  Zt(ja, "onAnimationEnd"), Zt(Sa, "onAnimationIteration"), Zt(Na, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(Ca, "onTransitionEnd"), w("onMouseEnter", ["mouseout", "mouseover"]), w("onMouseLeave", ["mouseout", "mouseover"]), w("onPointerEnter", ["pointerout", "pointerover"]), w("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Nr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), sf = new Set("cancel close invalid load scroll toggle".split(" ").concat(Nr));
  function ba(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, id(r, t, void 0, e), e.currentTarget = null;
  }
  function Ta(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var h = r[u], y = h.instance, T = h.currentTarget;
          if (h = h.listener, y !== o && i.isPropagationStopped()) break e;
          ba(i, h, T), o = y;
        }
        else for (u = 0; u < r.length; u++) {
          if (h = r[u], y = h.instance, T = h.currentTarget, h = h.listener, y !== o && i.isPropagationStopped()) break e;
          ba(i, h, T), o = y;
        }
      }
    }
    if (Zr) throw e = wl, Zr = !1, wl = null, e;
  }
  function _e(e, t) {
    var n = t[Zl];
    n === void 0 && (n = t[Zl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (za(t, e, 2, !1), n.add(r));
  }
  function Wl(e, t, n) {
    var r = 0;
    t && (r |= 4), za(n, e, r, t);
  }
  var hi = "_reactListening" + Math.random().toString(36).slice(2);
  function Cr(e) {
    if (!e[hi]) {
      e[hi] = !0, v.forEach(function(n) {
        n !== "selectionchange" && (sf.has(n) || Wl(n, !1, e), Wl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[hi] || (t[hi] = !0, Wl("selectionchange", !1, t));
    }
  }
  function za(e, t, n, r) {
    switch (Js(t)) {
      case 1:
        var i = wd;
        break;
      case 4:
        i = kd;
        break;
      default:
        i = _l;
    }
    n = i.bind(null, t, n, e), i = void 0, !yl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Vl(e, t, n, r, i) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var h = r.stateNode.containerInfo;
        if (h === i || h.nodeType === 8 && h.parentNode === i) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var y = u.tag;
          if ((y === 3 || y === 4) && (y = u.stateNode.containerInfo, y === i || y.nodeType === 8 && y.parentNode === i)) return;
          u = u.return;
        }
        for (; h !== null; ) {
          if (u = gn(h), u === null) return;
          if (y = u.tag, y === 5 || y === 6) {
            r = o = u;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    Ds(function() {
      var T = o, R = gl(n), F = [];
      e: {
        var I = Ea.get(e);
        if (I !== void 0) {
          var W = zl, Y = e;
          switch (e) {
            case "keypress":
              if (ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              W = Rd;
              break;
            case "focusin":
              Y = "focus", W = Ll;
              break;
            case "focusout":
              Y = "blur", W = Ll;
              break;
            case "beforeblur":
            case "afterblur":
              W = Ll;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              W = na;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              W = Nd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              W = $d;
              break;
            case ja:
            case Sa:
            case Na:
              W = _d;
              break;
            case Ca:
              W = Hd;
              break;
            case "scroll":
              W = jd;
              break;
            case "wheel":
              W = Bd;
              break;
            case "copy":
            case "cut":
            case "paste":
              W = Td;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              W = ia;
          }
          var X = (t & 4) !== 0, Fe = !X && e === "scroll", E = X ? I !== null ? I + "Capture" : null : I;
          X = [];
          for (var j = T, _; j !== null; ) {
            _ = j;
            var $ = _.stateNode;
            if (_.tag === 5 && $ !== null && (_ = $, E !== null && ($ = sr(j, E), $ != null && X.push(Er(j, $, _)))), Fe) break;
            j = j.return;
          }
          0 < X.length && (I = new W(I, Y, null, n, R), F.push({ event: I, listeners: X }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", W = e === "mouseout" || e === "pointerout", I && n !== ml && (Y = n.relatedTarget || n.fromElement) && (gn(Y) || Y[Rt])) break e;
          if ((W || I) && (I = R.window === R ? R : (I = R.ownerDocument) ? I.defaultView || I.parentWindow : window, W ? (Y = n.relatedTarget || n.toElement, W = T, Y = Y ? gn(Y) : null, Y !== null && (Fe = mn(Y), Y !== Fe || Y.tag !== 5 && Y.tag !== 6) && (Y = null)) : (W = null, Y = T), W !== Y)) {
            if (X = na, $ = "onMouseLeave", E = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (X = ia, $ = "onPointerLeave", E = "onPointerEnter", j = "pointer"), Fe = W == null ? I : On(W), _ = Y == null ? I : On(Y), I = new X($, j + "leave", W, n, R), I.target = Fe, I.relatedTarget = _, $ = null, gn(R) === T && (X = new X(E, j + "enter", Y, n, R), X.target = _, X.relatedTarget = Fe, $ = X), Fe = $, W && Y) t: {
              for (X = W, E = Y, j = 0, _ = X; _; _ = Fn(_)) j++;
              for (_ = 0, $ = E; $; $ = Fn($)) _++;
              for (; 0 < j - _; ) X = Fn(X), j--;
              for (; 0 < _ - j; ) E = Fn(E), _--;
              for (; j--; ) {
                if (X === E || E !== null && X === E.alternate) break t;
                X = Fn(X), E = Fn(E);
              }
              X = null;
            }
            else X = null;
            W !== null && Pa(F, I, W, X, !1), Y !== null && Fe !== null && Pa(F, Fe, Y, X, !0);
          }
        }
        e: {
          if (I = T ? On(T) : window, W = I.nodeName && I.nodeName.toLowerCase(), W === "select" || W === "input" && I.type === "file") var Z = Xd;
          else if (ua(I)) if (fa) Z = ef;
          else {
            Z = qd;
            var ne = Zd;
          }
          else (W = I.nodeName) && W.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (Z = Jd);
          if (Z && (Z = Z(e, T))) {
            da(F, Z, n, R);
            break e;
          }
          ne && ne(e, I, T), e === "focusout" && (ne = I._wrapperState) && ne.controlled && I.type === "number" && Dt(I, "number", I.value);
        }
        switch (ne = T ? On(T) : window, e) {
          case "focusin":
            (ua(ne) || ne.contentEditable === "true") && (Rn = ne, $l = T, Sr = null);
            break;
          case "focusout":
            Sr = $l = Rn = null;
            break;
          case "mousedown":
            Ol = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ol = !1, wa(F, n, R);
            break;
          case "selectionchange":
            if (rf) break;
          case "keydown":
          case "keyup":
            wa(F, n, R);
        }
        var re;
        if (Dl) e: {
          switch (e) {
            case "compositionstart":
              var oe = "onCompositionStart";
              break e;
            case "compositionend":
              oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              oe = "onCompositionUpdate";
              break e;
          }
          oe = void 0;
        }
        else Dn ? aa(e, n) && (oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (oe = "onCompositionStart");
        oe && (la && n.locale !== "ko" && (Dn || oe !== "onCompositionStart" ? oe === "onCompositionEnd" && Dn && (re = ea()) : (Xt = R, Tl = "value" in Xt ? Xt.value : Xt.textContent, Dn = !0)), ne = mi(T, oe), 0 < ne.length && (oe = new ra(oe, e, null, n, R), F.push({ event: oe, listeners: ne }), re ? oe.data = re : (re = ca(n), re !== null && (oe.data = re)))), (re = Vd ? Qd(e, n) : Kd(e, n)) && (T = mi(T, "onBeforeInput"), 0 < T.length && (R = new ra("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: T }), R.data = re));
      }
      Ta(F, t);
    });
  }
  function Er(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function mi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, o = i.stateNode;
      i.tag === 5 && o !== null && (i = o, o = sr(e, n), o != null && r.unshift(Er(e, o, i)), o = sr(e, t), o != null && r.push(Er(e, o, i))), e = e.return;
    }
    return r;
  }
  function Fn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Pa(e, t, n, r, i) {
    for (var o = t._reactName, u = []; n !== null && n !== r; ) {
      var h = n, y = h.alternate, T = h.stateNode;
      if (y !== null && y === r) break;
      h.tag === 5 && T !== null && (h = T, i ? (y = sr(n, o), y != null && u.unshift(Er(n, y, h))) : i || (y = sr(n, o), y != null && u.push(Er(n, y, h)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var af = /\r\n?/g, cf = /\u0000|\uFFFD/g;
  function Ma(e) {
    return (typeof e == "string" ? e : "" + e).replace(af, `
`).replace(cf, "");
  }
  function gi(e, t, n) {
    if (t = Ma(t), Ma(e) !== t && n) throw Error(s(425));
  }
  function vi() {
  }
  var Ql = null, Kl = null;
  function Yl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Gl = typeof setTimeout == "function" ? setTimeout : void 0, uf = typeof clearTimeout == "function" ? clearTimeout : void 0, La = typeof Promise == "function" ? Promise : void 0, df = typeof queueMicrotask == "function" ? queueMicrotask : typeof La < "u" ? function(e) {
    return La.resolve(null).then(e).catch(ff);
  } : Gl;
  function ff(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Xl(e, t) {
    var n = t, r = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), gr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = i;
    } while (n);
    gr(t);
  }
  function qt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Ia(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var $n = Math.random().toString(36).slice(2), Pt = "__reactFiber$" + $n, _r = "__reactProps$" + $n, Rt = "__reactContainer$" + $n, Zl = "__reactEvents$" + $n, pf = "__reactListeners$" + $n, hf = "__reactHandles$" + $n;
  function gn(e) {
    var t = e[Pt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Rt] || n[Pt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ia(e); e !== null; ) {
          if (n = e[Pt]) return n;
          e = Ia(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function br(e) {
    return e = e[Pt] || e[Rt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function On(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function xi(e) {
    return e[_r] || null;
  }
  var ql = [], Hn = -1;
  function Jt(e) {
    return { current: e };
  }
  function be(e) {
    0 > Hn || (e.current = ql[Hn], ql[Hn] = null, Hn--);
  }
  function Ce(e, t) {
    Hn++, ql[Hn] = e.current, e.current = t;
  }
  var en = {}, Ge = Jt(en), nt = Jt(!1), vn = en;
  function Un(e, t) {
    var n = e.type.contextTypes;
    if (!n) return en;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, o;
    for (o in n) i[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function rt(e) {
    return e = e.childContextTypes, e != null;
  }
  function yi() {
    be(nt), be(Ge);
  }
  function Da(e, t, n) {
    if (Ge.current !== en) throw Error(s(168));
    Ce(Ge, t), Ce(nt, n);
  }
  function Ra(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(s(108, pe(e) || "Unknown", i));
    return C({}, n, r);
  }
  function wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, vn = Ge.current, Ce(Ge, e), Ce(nt, nt.current), !0;
  }
  function Aa(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Ra(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, be(nt), be(Ge), Ce(Ge, e)) : be(nt), Ce(nt, n);
  }
  var At = null, ki = !1, Jl = !1;
  function Fa(e) {
    At === null ? At = [e] : At.push(e);
  }
  function mf(e) {
    ki = !0, Fa(e);
  }
  function tn() {
    if (!Jl && At !== null) {
      Jl = !0;
      var e = 0, t = je;
      try {
        var n = At;
        for (je = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        At = null, ki = !1;
      } catch (i) {
        throw At !== null && (At = At.slice(e + 1)), Os(kl, tn), i;
      } finally {
        je = t, Jl = !1;
      }
    }
    return null;
  }
  var Bn = [], Wn = 0, ji = null, Si = 0, mt = [], gt = 0, xn = null, Ft = 1, $t = "";
  function yn(e, t) {
    Bn[Wn++] = Si, Bn[Wn++] = ji, ji = e, Si = t;
  }
  function $a(e, t, n) {
    mt[gt++] = Ft, mt[gt++] = $t, mt[gt++] = xn, xn = e;
    var r = Ft;
    e = $t;
    var i = 32 - jt(r) - 1;
    r &= ~(1 << i), n += 1;
    var o = 32 - jt(t) + i;
    if (30 < o) {
      var u = i - i % 5;
      o = (r & (1 << u) - 1).toString(32), r >>= u, i -= u, Ft = 1 << 32 - jt(t) + i | n << i | r, $t = o + e;
    } else Ft = 1 << o | n << i | r, $t = e;
  }
  function eo(e) {
    e.return !== null && (yn(e, 1), $a(e, 1, 0));
  }
  function to(e) {
    for (; e === ji; ) ji = Bn[--Wn], Bn[Wn] = null, Si = Bn[--Wn], Bn[Wn] = null;
    for (; e === xn; ) xn = mt[--gt], mt[gt] = null, $t = mt[--gt], mt[gt] = null, Ft = mt[--gt], mt[gt] = null;
  }
  var ct = null, ut = null, Me = !1, Nt = null;
  function Oa(e, t) {
    var n = wt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ha(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ct = e, ut = qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ct = e, ut = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = xn !== null ? { id: Ft, overflow: $t } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = wt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ct = e, ut = null, !0) : !1;
      default:
        return !1;
    }
  }
  function no(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ro(e) {
    if (Me) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Ha(e, t)) {
          if (no(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = ct;
          t && Ha(e, t) ? Oa(r, n) : (e.flags = e.flags & -4097 | 2, Me = !1, ct = e);
        }
      } else {
        if (no(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Me = !1, ct = e;
      }
    }
  }
  function Ua(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ct = e;
  }
  function Ni(e) {
    if (e !== ct) return !1;
    if (!Me) return Ua(e), Me = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Yl(e.type, e.memoizedProps)), t && (t = ut)) {
      if (no(e)) throw Ba(), Error(s(418));
      for (; t; ) Oa(e, t), t = qt(t.nextSibling);
    }
    if (Ua(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ut = qt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ut = null;
      }
    } else ut = ct ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ba() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Vn() {
    ut = ct = null, Me = !1;
  }
  function io(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var gf = ge.ReactCurrentBatchConfig;
  function Tr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var i = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(u) {
          var h = i.refs;
          u === null ? delete h[o] : h[o] = u;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Ci(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Wa(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Va(e) {
    function t(E, j) {
      if (e) {
        var _ = E.deletions;
        _ === null ? (E.deletions = [j], E.flags |= 16) : _.push(j);
      }
    }
    function n(E, j) {
      if (!e) return null;
      for (; j !== null; ) t(E, j), j = j.sibling;
      return null;
    }
    function r(E, j) {
      for (E = /* @__PURE__ */ new Map(); j !== null; ) j.key !== null ? E.set(j.key, j) : E.set(j.index, j), j = j.sibling;
      return E;
    }
    function i(E, j) {
      return E = un(E, j), E.index = 0, E.sibling = null, E;
    }
    function o(E, j, _) {
      return E.index = _, e ? (_ = E.alternate, _ !== null ? (_ = _.index, _ < j ? (E.flags |= 2, j) : _) : (E.flags |= 2, j)) : (E.flags |= 1048576, j);
    }
    function u(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function h(E, j, _, $) {
      return j === null || j.tag !== 6 ? (j = Xo(_, E.mode, $), j.return = E, j) : (j = i(j, _), j.return = E, j);
    }
    function y(E, j, _, $) {
      var Z = _.type;
      return Z === ce ? R(E, j, _.props.children, $, _.key) : j !== null && (j.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Se && Wa(Z) === j.type) ? ($ = i(j, _.props), $.ref = Tr(E, j, _), $.return = E, $) : ($ = Gi(_.type, _.key, _.props, null, E.mode, $), $.ref = Tr(E, j, _), $.return = E, $);
    }
    function T(E, j, _, $) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== _.containerInfo || j.stateNode.implementation !== _.implementation ? (j = Zo(_, E.mode, $), j.return = E, j) : (j = i(j, _.children || []), j.return = E, j);
    }
    function R(E, j, _, $, Z) {
      return j === null || j.tag !== 7 ? (j = _n(_, E.mode, $, Z), j.return = E, j) : (j = i(j, _), j.return = E, j);
    }
    function F(E, j, _) {
      if (typeof j == "string" && j !== "" || typeof j == "number") return j = Xo("" + j, E.mode, _), j.return = E, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case ze:
            return _ = Gi(j.type, j.key, j.props, null, E.mode, _), _.ref = Tr(E, null, j), _.return = E, _;
          case ve:
            return j = Zo(j, E.mode, _), j.return = E, j;
          case Se:
            var $ = j._init;
            return F(E, $(j._payload), _);
        }
        if (ir(j) || b(j)) return j = _n(j, E.mode, _, null), j.return = E, j;
        Ci(E, j);
      }
      return null;
    }
    function I(E, j, _, $) {
      var Z = j !== null ? j.key : null;
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return Z !== null ? null : h(E, j, "" + _, $);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case ze:
            return _.key === Z ? y(E, j, _, $) : null;
          case ve:
            return _.key === Z ? T(E, j, _, $) : null;
          case Se:
            return Z = _._init, I(
              E,
              j,
              Z(_._payload),
              $
            );
        }
        if (ir(_) || b(_)) return Z !== null ? null : R(E, j, _, $, null);
        Ci(E, _);
      }
      return null;
    }
    function W(E, j, _, $, Z) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return E = E.get(_) || null, h(j, E, "" + $, Z);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case ze:
            return E = E.get($.key === null ? _ : $.key) || null, y(j, E, $, Z);
          case ve:
            return E = E.get($.key === null ? _ : $.key) || null, T(j, E, $, Z);
          case Se:
            var ne = $._init;
            return W(E, j, _, ne($._payload), Z);
        }
        if (ir($) || b($)) return E = E.get(_) || null, R(j, E, $, Z, null);
        Ci(j, $);
      }
      return null;
    }
    function Y(E, j, _, $) {
      for (var Z = null, ne = null, re = j, oe = j = 0, We = null; re !== null && oe < _.length; oe++) {
        re.index > oe ? (We = re, re = null) : We = re.sibling;
        var we = I(E, re, _[oe], $);
        if (we === null) {
          re === null && (re = We);
          break;
        }
        e && re && we.alternate === null && t(E, re), j = o(we, j, oe), ne === null ? Z = we : ne.sibling = we, ne = we, re = We;
      }
      if (oe === _.length) return n(E, re), Me && yn(E, oe), Z;
      if (re === null) {
        for (; oe < _.length; oe++) re = F(E, _[oe], $), re !== null && (j = o(re, j, oe), ne === null ? Z = re : ne.sibling = re, ne = re);
        return Me && yn(E, oe), Z;
      }
      for (re = r(E, re); oe < _.length; oe++) We = W(re, E, oe, _[oe], $), We !== null && (e && We.alternate !== null && re.delete(We.key === null ? oe : We.key), j = o(We, j, oe), ne === null ? Z = We : ne.sibling = We, ne = We);
      return e && re.forEach(function(dn) {
        return t(E, dn);
      }), Me && yn(E, oe), Z;
    }
    function X(E, j, _, $) {
      var Z = b(_);
      if (typeof Z != "function") throw Error(s(150));
      if (_ = Z.call(_), _ == null) throw Error(s(151));
      for (var ne = Z = null, re = j, oe = j = 0, We = null, we = _.next(); re !== null && !we.done; oe++, we = _.next()) {
        re.index > oe ? (We = re, re = null) : We = re.sibling;
        var dn = I(E, re, we.value, $);
        if (dn === null) {
          re === null && (re = We);
          break;
        }
        e && re && dn.alternate === null && t(E, re), j = o(dn, j, oe), ne === null ? Z = dn : ne.sibling = dn, ne = dn, re = We;
      }
      if (we.done) return n(
        E,
        re
      ), Me && yn(E, oe), Z;
      if (re === null) {
        for (; !we.done; oe++, we = _.next()) we = F(E, we.value, $), we !== null && (j = o(we, j, oe), ne === null ? Z = we : ne.sibling = we, ne = we);
        return Me && yn(E, oe), Z;
      }
      for (re = r(E, re); !we.done; oe++, we = _.next()) we = W(re, E, oe, we.value, $), we !== null && (e && we.alternate !== null && re.delete(we.key === null ? oe : we.key), j = o(we, j, oe), ne === null ? Z = we : ne.sibling = we, ne = we);
      return e && re.forEach(function(Gf) {
        return t(E, Gf);
      }), Me && yn(E, oe), Z;
    }
    function Fe(E, j, _, $) {
      if (typeof _ == "object" && _ !== null && _.type === ce && _.key === null && (_ = _.props.children), typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case ze:
            e: {
              for (var Z = _.key, ne = j; ne !== null; ) {
                if (ne.key === Z) {
                  if (Z = _.type, Z === ce) {
                    if (ne.tag === 7) {
                      n(E, ne.sibling), j = i(ne, _.props.children), j.return = E, E = j;
                      break e;
                    }
                  } else if (ne.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Se && Wa(Z) === ne.type) {
                    n(E, ne.sibling), j = i(ne, _.props), j.ref = Tr(E, ne, _), j.return = E, E = j;
                    break e;
                  }
                  n(E, ne);
                  break;
                } else t(E, ne);
                ne = ne.sibling;
              }
              _.type === ce ? (j = _n(_.props.children, E.mode, $, _.key), j.return = E, E = j) : ($ = Gi(_.type, _.key, _.props, null, E.mode, $), $.ref = Tr(E, j, _), $.return = E, E = $);
            }
            return u(E);
          case ve:
            e: {
              for (ne = _.key; j !== null; ) {
                if (j.key === ne) if (j.tag === 4 && j.stateNode.containerInfo === _.containerInfo && j.stateNode.implementation === _.implementation) {
                  n(E, j.sibling), j = i(j, _.children || []), j.return = E, E = j;
                  break e;
                } else {
                  n(E, j);
                  break;
                }
                else t(E, j);
                j = j.sibling;
              }
              j = Zo(_, E.mode, $), j.return = E, E = j;
            }
            return u(E);
          case Se:
            return ne = _._init, Fe(E, j, ne(_._payload), $);
        }
        if (ir(_)) return Y(E, j, _, $);
        if (b(_)) return X(E, j, _, $);
        Ci(E, _);
      }
      return typeof _ == "string" && _ !== "" || typeof _ == "number" ? (_ = "" + _, j !== null && j.tag === 6 ? (n(E, j.sibling), j = i(j, _), j.return = E, E = j) : (n(E, j), j = Xo(_, E.mode, $), j.return = E, E = j), u(E)) : n(E, j);
    }
    return Fe;
  }
  var Qn = Va(!0), Qa = Va(!1), Ei = Jt(null), _i = null, Kn = null, lo = null;
  function oo() {
    lo = Kn = _i = null;
  }
  function so(e) {
    var t = Ei.current;
    be(Ei), e._currentValue = t;
  }
  function ao(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yn(e, t) {
    _i = e, lo = Kn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (it = !0), e.firstContext = null);
  }
  function vt(e) {
    var t = e._currentValue;
    if (lo !== e) if (e = { context: e, memoizedValue: t, next: null }, Kn === null) {
      if (_i === null) throw Error(s(308));
      Kn = e, _i.dependencies = { lanes: 0, firstContext: e };
    } else Kn = Kn.next = e;
    return t;
  }
  var wn = null;
  function co(e) {
    wn === null ? wn = [e] : wn.push(e);
  }
  function Ka(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, co(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ot(e, r);
  }
  function Ot(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nn = !1;
  function uo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ya(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ht(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function rn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (xe & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Ot(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, co(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ot(e, n);
  }
  function bi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Nl(e, n);
    }
  }
  function Ga(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var i = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? i = o = u : o = o.next = u, n = n.next;
        } while (n !== null);
        o === null ? i = o = t : o = o.next = t;
      } else i = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ti(e, t, n, r) {
    var i = e.updateQueue;
    nn = !1;
    var o = i.firstBaseUpdate, u = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var y = h, T = y.next;
      y.next = null, u === null ? o = T : u.next = T, u = y;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, h = R.lastBaseUpdate, h !== u && (h === null ? R.firstBaseUpdate = T : h.next = T, R.lastBaseUpdate = y));
    }
    if (o !== null) {
      var F = i.baseState;
      u = 0, R = T = y = null, h = o;
      do {
        var I = h.lane, W = h.eventTime;
        if ((r & I) === I) {
          R !== null && (R = R.next = {
            eventTime: W,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var Y = e, X = h;
            switch (I = t, W = n, X.tag) {
              case 1:
                if (Y = X.payload, typeof Y == "function") {
                  F = Y.call(W, F, I);
                  break e;
                }
                F = Y;
                break e;
              case 3:
                Y.flags = Y.flags & -65537 | 128;
              case 0:
                if (Y = X.payload, I = typeof Y == "function" ? Y.call(W, F, I) : Y, I == null) break e;
                F = C({}, F, I);
                break e;
              case 2:
                nn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, I = i.effects, I === null ? i.effects = [h] : I.push(h));
        } else W = { eventTime: W, lane: I, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, R === null ? (T = R = W, y = F) : R = R.next = W, u |= I;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null) break;
          I = h, h = I.next, I.next = null, i.lastBaseUpdate = I, i.shared.pending = null;
        }
      } while (!0);
      if (R === null && (y = F), i.baseState = y, i.firstBaseUpdate = T, i.lastBaseUpdate = R, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else o === null && (i.shared.lanes = 0);
      Sn |= u, e.lanes = u, e.memoizedState = F;
    }
  }
  function Xa(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(s(191, i));
        i.call(r);
      }
    }
  }
  var zr = {}, Mt = Jt(zr), Pr = Jt(zr), Mr = Jt(zr);
  function kn(e) {
    if (e === zr) throw Error(s(174));
    return e;
  }
  function fo(e, t) {
    switch (Ce(Mr, t), Ce(Pr, e), Ce(Mt, zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : fl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fl(t, e);
    }
    be(Mt), Ce(Mt, t);
  }
  function Gn() {
    be(Mt), be(Pr), be(Mr);
  }
  function Za(e) {
    kn(Mr.current);
    var t = kn(Mt.current), n = fl(t, e.type);
    t !== n && (Ce(Pr, e), Ce(Mt, n));
  }
  function po(e) {
    Pr.current === e && (be(Mt), be(Pr));
  }
  var Le = Jt(0);
  function zi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ho = [];
  function mo() {
    for (var e = 0; e < ho.length; e++) ho[e]._workInProgressVersionPrimary = null;
    ho.length = 0;
  }
  var Pi = ge.ReactCurrentDispatcher, go = ge.ReactCurrentBatchConfig, jn = 0, Ie = null, Oe = null, Ue = null, Mi = !1, Lr = !1, Ir = 0, vf = 0;
  function Xe() {
    throw Error(s(321));
  }
  function vo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!St(e[n], t[n])) return !1;
    return !0;
  }
  function xo(e, t, n, r, i, o) {
    if (jn = o, Ie = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Pi.current = e === null || e.memoizedState === null ? kf : jf, e = n(r, i), Lr) {
      o = 0;
      do {
        if (Lr = !1, Ir = 0, 25 <= o) throw Error(s(301));
        o += 1, Ue = Oe = null, t.updateQueue = null, Pi.current = Sf, e = n(r, i);
      } while (Lr);
    }
    if (Pi.current = Di, t = Oe !== null && Oe.next !== null, jn = 0, Ue = Oe = Ie = null, Mi = !1, t) throw Error(s(300));
    return e;
  }
  function yo() {
    var e = Ir !== 0;
    return Ir = 0, e;
  }
  function Lt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ue === null ? Ie.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function xt() {
    if (Oe === null) {
      var e = Ie.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = Ue === null ? Ie.memoizedState : Ue.next;
    if (t !== null) Ue = t, Oe = e;
    else {
      if (e === null) throw Error(s(310));
      Oe = e, e = { memoizedState: Oe.memoizedState, baseState: Oe.baseState, baseQueue: Oe.baseQueue, queue: Oe.queue, next: null }, Ue === null ? Ie.memoizedState = Ue = e : Ue = Ue.next = e;
    }
    return Ue;
  }
  function Dr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function wo(e) {
    var t = xt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Oe, i = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (i !== null) {
        var u = i.next;
        i.next = o.next, o.next = u;
      }
      r.baseQueue = i = o, n.pending = null;
    }
    if (i !== null) {
      o = i.next, r = r.baseState;
      var h = u = null, y = null, T = o;
      do {
        var R = T.lane;
        if ((jn & R) === R) y !== null && (y = y.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var F = {
            lane: R,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          y === null ? (h = y = F, u = r) : y = y.next = F, Ie.lanes |= R, Sn |= R;
        }
        T = T.next;
      } while (T !== null && T !== o);
      y === null ? u = r : y.next = h, St(r, t.memoizedState) || (it = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = y, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        o = i.lane, Ie.lanes |= o, Sn |= o, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ko(e) {
    var t = xt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, o = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var u = i = i.next;
      do
        o = e(o, u.action), u = u.next;
      while (u !== i);
      St(o, t.memoizedState) || (it = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function qa() {
  }
  function Ja(e, t) {
    var n = Ie, r = xt(), i = t(), o = !St(r.memoizedState, i);
    if (o && (r.memoizedState = i, it = !0), r = r.queue, jo(nc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Ue !== null && Ue.memoizedState.tag & 1) {
      if (n.flags |= 2048, Rr(9, tc.bind(null, n, r, i, t), void 0, null), Be === null) throw Error(s(349));
      (jn & 30) !== 0 || ec(n, t, i);
    }
    return i;
  }
  function ec(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ie.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function tc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, rc(t) && ic(e);
  }
  function nc(e, t, n) {
    return n(function() {
      rc(t) && ic(e);
    });
  }
  function rc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !St(e, n);
    } catch {
      return !0;
    }
  }
  function ic(e) {
    var t = Ot(e, 1);
    t !== null && bt(t, e, 1, -1);
  }
  function lc(e) {
    var t = Lt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Dr, lastRenderedState: e }, t.queue = e, e = e.dispatch = wf.bind(null, Ie, e), [t.memoizedState, e];
  }
  function Rr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ie.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ie.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function oc() {
    return xt().memoizedState;
  }
  function Li(e, t, n, r) {
    var i = Lt();
    Ie.flags |= e, i.memoizedState = Rr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ii(e, t, n, r) {
    var i = xt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Oe !== null) {
      var u = Oe.memoizedState;
      if (o = u.destroy, r !== null && vo(r, u.deps)) {
        i.memoizedState = Rr(t, n, o, r);
        return;
      }
    }
    Ie.flags |= e, i.memoizedState = Rr(1 | t, n, o, r);
  }
  function sc(e, t) {
    return Li(8390656, 8, e, t);
  }
  function jo(e, t) {
    return Ii(2048, 8, e, t);
  }
  function ac(e, t) {
    return Ii(4, 2, e, t);
  }
  function cc(e, t) {
    return Ii(4, 4, e, t);
  }
  function uc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function dc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ii(4, 4, uc.bind(null, t, e), n);
  }
  function So() {
  }
  function fc(e, t) {
    var n = xt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function pc(e, t) {
    var n = xt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function hc(e, t, n) {
    return (jn & 21) === 0 ? (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = n) : (St(n, t) || (n = Ws(), Ie.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function xf(e, t) {
    var n = je;
    je = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = go.transition;
    go.transition = {};
    try {
      e(!1), t();
    } finally {
      je = n, go.transition = r;
    }
  }
  function mc() {
    return xt().memoizedState;
  }
  function yf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, gc(e)) vc(t, n);
    else if (n = Ka(e, t, n, r), n !== null) {
      var i = et();
      bt(n, e, r, i), xc(n, t, r);
    }
  }
  function wf(e, t, n) {
    var r = an(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (gc(e)) vc(t, i);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var u = t.lastRenderedState, h = o(u, n);
        if (i.hasEagerState = !0, i.eagerState = h, St(h, u)) {
          var y = t.interleaved;
          y === null ? (i.next = i, co(t)) : (i.next = y.next, y.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = Ka(e, t, i, r), n !== null && (i = et(), bt(n, e, r, i), xc(n, t, r));
    }
  }
  function gc(e) {
    var t = e.alternate;
    return e === Ie || t !== null && t === Ie;
  }
  function vc(e, t) {
    Lr = Mi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function xc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Nl(e, n);
    }
  }
  var Di = { readContext: vt, useCallback: Xe, useContext: Xe, useEffect: Xe, useImperativeHandle: Xe, useInsertionEffect: Xe, useLayoutEffect: Xe, useMemo: Xe, useReducer: Xe, useRef: Xe, useState: Xe, useDebugValue: Xe, useDeferredValue: Xe, useTransition: Xe, useMutableSource: Xe, useSyncExternalStore: Xe, useId: Xe, unstable_isNewReconciler: !1 }, kf = { readContext: vt, useCallback: function(e, t) {
    return Lt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: vt, useEffect: sc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Li(
      4194308,
      4,
      uc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Li(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Li(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Lt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Lt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = yf.bind(null, Ie, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Lt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: lc, useDebugValue: So, useDeferredValue: function(e) {
    return Lt().memoizedState = e;
  }, useTransition: function() {
    var e = lc(!1), t = e[0];
    return e = xf.bind(null, e[1]), Lt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Ie, i = Lt();
    if (Me) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (jn & 30) !== 0 || ec(r, t, n);
    }
    i.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return i.queue = o, sc(nc.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, Rr(9, tc.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Lt(), t = Be.identifierPrefix;
    if (Me) {
      var n = $t, r = Ft;
      n = (r & ~(1 << 32 - jt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ir++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = vf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, jf = {
    readContext: vt,
    useCallback: fc,
    useContext: vt,
    useEffect: jo,
    useImperativeHandle: dc,
    useInsertionEffect: ac,
    useLayoutEffect: cc,
    useMemo: pc,
    useReducer: wo,
    useRef: oc,
    useState: function() {
      return wo(Dr);
    },
    useDebugValue: So,
    useDeferredValue: function(e) {
      var t = xt();
      return hc(t, Oe.memoizedState, e);
    },
    useTransition: function() {
      var e = wo(Dr)[0], t = xt().memoizedState;
      return [e, t];
    },
    useMutableSource: qa,
    useSyncExternalStore: Ja,
    useId: mc,
    unstable_isNewReconciler: !1
  }, Sf = { readContext: vt, useCallback: fc, useContext: vt, useEffect: jo, useImperativeHandle: dc, useInsertionEffect: ac, useLayoutEffect: cc, useMemo: pc, useReducer: ko, useRef: oc, useState: function() {
    return ko(Dr);
  }, useDebugValue: So, useDeferredValue: function(e) {
    var t = xt();
    return Oe === null ? t.memoizedState = e : hc(t, Oe.memoizedState, e);
  }, useTransition: function() {
    var e = ko(Dr)[0], t = xt().memoizedState;
    return [e, t];
  }, useMutableSource: qa, useSyncExternalStore: Ja, useId: mc, unstable_isNewReconciler: !1 };
  function Ct(e, t) {
    if (e && e.defaultProps) {
      t = C({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function No(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : C({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ri = { isMounted: function(e) {
    return (e = e._reactInternals) ? mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = et(), i = an(e), o = Ht(r, i);
    o.payload = t, n != null && (o.callback = n), t = rn(e, o, i), t !== null && (bt(t, e, i, r), bi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = et(), i = an(e), o = Ht(r, i);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = rn(e, o, i), t !== null && (bt(t, e, i, r), bi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = et(), r = an(e), i = Ht(n, r);
    i.tag = 2, t != null && (i.callback = t), t = rn(e, i, r), t !== null && (bt(t, e, r, n), bi(t, e, r));
  } };
  function yc(e, t, n, r, i, o, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, u) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, o) : !0;
  }
  function wc(e, t, n) {
    var r = !1, i = en, o = t.contextType;
    return typeof o == "object" && o !== null ? o = vt(o) : (i = rt(t) ? vn : Ge.current, r = t.contextTypes, o = (r = r != null) ? Un(e, i) : en), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ri, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function kc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ri.enqueueReplaceState(t, t.state, null);
  }
  function Co(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, uo(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? i.context = vt(o) : (o = rt(t) ? vn : Ge.current, i.context = Un(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (No(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ri.enqueueReplaceState(i, i.state, null), Ti(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xn(e, t) {
    try {
      var n = "", r = t;
      do
        n += ie(r), r = r.return;
      while (r);
      var i = n;
    } catch (o) {
      i = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function Eo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function _o(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Nf = typeof WeakMap == "function" ? WeakMap : Map;
  function jc(e, t, n) {
    n = Ht(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Bi || (Bi = !0, Uo = r), _o(e, t);
    }, n;
  }
  function Sc(e, t, n) {
    n = Ht(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        _o(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      _o(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Nc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Nf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = Ff.bind(null, e, t, n), t.then(e, e));
  }
  function Cc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ec(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ht(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Cf = ge.ReactCurrentOwner, it = !1;
  function Je(e, t, n, r) {
    t.child = e === null ? Qa(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function _c(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return Yn(t, i), r = xo(e, t, n, r, o, i), n = yo(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Ut(e, t, i)) : (Me && n && eo(t), t.flags |= 1, Je(e, t, r, i), t.child);
  }
  function bc(e, t, n, r, i) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Go(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Tc(e, t, o, r, i)) : (e = Gi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & i) === 0) {
      var u = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : jr, n(u, r) && e.ref === t.ref) return Ut(e, t, i);
    }
    return t.flags |= 1, e = un(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Tc(e, t, n, r, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (jr(o, r) && e.ref === t.ref) if (it = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (it = !0);
      else return t.lanes = e.lanes, Ut(e, t, i);
    }
    return bo(e, t, n, r, i);
  }
  function zc(e, t, n) {
    var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ce(qn, dt), dt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ce(qn, dt), dt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Ce(qn, dt), dt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Ce(qn, dt), dt |= r;
    return Je(e, t, i, n), t.child;
  }
  function Pc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function bo(e, t, n, r, i) {
    var o = rt(n) ? vn : Ge.current;
    return o = Un(t, o), Yn(t, i), n = xo(e, t, n, r, o, i), r = yo(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Ut(e, t, i)) : (Me && r && eo(t), t.flags |= 1, Je(e, t, n, i), t.child);
  }
  function Mc(e, t, n, r, i) {
    if (rt(n)) {
      var o = !0;
      wi(t);
    } else o = !1;
    if (Yn(t, i), t.stateNode === null) Fi(e, t), wc(t, n, r), Co(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, h = t.memoizedProps;
      u.props = h;
      var y = u.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = vt(T) : (T = rt(n) ? vn : Ge.current, T = Un(t, T));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== r || y !== T) && kc(t, u, r, T), nn = !1;
      var I = t.memoizedState;
      u.state = I, Ti(t, r, u, i), y = t.memoizedState, h !== r || I !== y || nt.current || nn ? (typeof R == "function" && (No(t, n, R, r), y = t.memoizedState), (h = nn || yc(t, n, h, r, I, y, T)) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = y), u.props = r, u.state = y, u.context = T, r = h) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, Ya(e, t), h = t.memoizedProps, T = t.type === t.elementType ? h : Ct(t.type, h), u.props = T, F = t.pendingProps, I = u.context, y = n.contextType, typeof y == "object" && y !== null ? y = vt(y) : (y = rt(n) ? vn : Ge.current, y = Un(t, y));
      var W = n.getDerivedStateFromProps;
      (R = typeof W == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== F || I !== y) && kc(t, u, r, y), nn = !1, I = t.memoizedState, u.state = I, Ti(t, r, u, i);
      var Y = t.memoizedState;
      h !== F || I !== Y || nt.current || nn ? (typeof W == "function" && (No(t, n, W, r), Y = t.memoizedState), (T = nn || yc(t, n, T, r, I, Y, y) || !1) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, Y, y), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, Y, y)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Y), u.props = r, u.state = Y, u.context = y, r = T) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return To(e, t, n, r, o, i);
  }
  function To(e, t, n, r, i, o) {
    Pc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && Aa(t, n, !1), Ut(e, t, o);
    r = t.stateNode, Cf.current = t;
    var h = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Qn(t, e.child, null, o), t.child = Qn(t, null, h, o)) : Je(e, t, h, o), t.memoizedState = r.state, i && Aa(t, n, !0), t.child;
  }
  function Lc(e) {
    var t = e.stateNode;
    t.pendingContext ? Da(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Da(e, t.context, !1), fo(e, t.containerInfo);
  }
  function Ic(e, t, n, r, i) {
    return Vn(), io(i), t.flags |= 256, Je(e, t, n, r), t.child;
  }
  var zo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Po(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Dc(e, t, n) {
    var r = t.pendingProps, i = Le.current, o = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), h ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Ce(Le, i & 1), e === null)
      return ro(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = u) : o = Xi(u, r, 0, null), e = _n(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Po(n), t.memoizedState = zo, e) : Mo(t, u));
    if (i = e.memoizedState, i !== null && (h = i.dehydrated, h !== null)) return Ef(e, t, u, r, h, i, n);
    if (o) {
      o = r.fallback, u = t.mode, i = e.child, h = i.sibling;
      var y = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = y, t.deletions = null) : (r = un(i, y), r.subtreeFlags = i.subtreeFlags & 14680064), h !== null ? o = un(h, o) : (o = _n(o, u, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, u = e.child.memoizedState, u = u === null ? Po(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, o.memoizedState = u, o.childLanes = e.childLanes & ~n, t.memoizedState = zo, r;
    }
    return o = e.child, e = o.sibling, r = un(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Mo(e, t) {
    return t = Xi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ai(e, t, n, r) {
    return r !== null && io(r), Qn(t, e.child, null, n), e = Mo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ef(e, t, n, r, i, o, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Eo(Error(s(422))), Ai(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, i = t.mode, r = Xi({ mode: "visible", children: r.children }, i, 0, null), o = _n(o, i, u, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && Qn(t, e.child, null, u), t.child.memoizedState = Po(u), t.memoizedState = zo, o);
    if ((t.mode & 1) === 0) return Ai(e, t, u, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var h = r.dgst;
      return r = h, o = Error(s(419)), r = Eo(o, r, void 0), Ai(e, t, u, r);
    }
    if (h = (u & e.childLanes) !== 0, it || h) {
      if (r = Be, r !== null) {
        switch (u & -u) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        i = (i & (r.suspendedLanes | u)) !== 0 ? 0 : i, i !== 0 && i !== o.retryLane && (o.retryLane = i, Ot(e, i), bt(r, e, i, -1));
      }
      return Yo(), r = Eo(Error(s(421))), Ai(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = $f.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, ut = qt(i.nextSibling), ct = t, Me = !0, Nt = null, e !== null && (mt[gt++] = Ft, mt[gt++] = $t, mt[gt++] = xn, Ft = e.id, $t = e.overflow, xn = t), t = Mo(t, r.children), t.flags |= 4096, t);
  }
  function Rc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ao(e.return, t, n);
  }
  function Lo(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
  }
  function Ac(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, o = r.tail;
    if (Je(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Rc(e, n, t);
        else if (e.tag === 19) Rc(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Ce(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && zi(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Lo(t, !1, i, n, o);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && zi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Lo(t, !0, n, null, o);
        break;
      case "together":
        Lo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Fi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Ut(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = un(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = un(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function _f(e, t, n) {
    switch (t.tag) {
      case 3:
        Lc(t), Vn();
        break;
      case 5:
        Za(t);
        break;
      case 1:
        rt(t.type) && wi(t);
        break;
      case 4:
        fo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Ce(Ei, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ce(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Dc(e, t, n) : (Ce(Le, Le.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
        Ce(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Ac(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ce(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, zc(e, t, n);
    }
    return Ut(e, t, n);
  }
  var Fc, Io, $c, Oc;
  Fc = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Io = function() {
  }, $c = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, kn(Mt.current);
      var o = null;
      switch (n) {
        case "input":
          i = U(e, i), r = U(e, r), o = [];
          break;
        case "select":
          i = C({}, i, { value: void 0 }), r = C({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          i = dl(e, i), r = dl(e, r), o = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = vi);
      }
      pl(n, r);
      var u;
      n = null;
      for (T in i) if (!r.hasOwnProperty(T) && i.hasOwnProperty(T) && i[T] != null) if (T === "style") {
        var h = i[T];
        for (u in h) h.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (d.hasOwnProperty(T) ? o || (o = []) : (o = o || []).push(T, null));
      for (T in r) {
        var y = r[T];
        if (h = i != null ? i[T] : void 0, r.hasOwnProperty(T) && y !== h && (y != null || h != null)) if (T === "style") if (h) {
          for (u in h) !h.hasOwnProperty(u) || y && y.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in y) y.hasOwnProperty(u) && h[u] !== y[u] && (n || (n = {}), n[u] = y[u]);
        } else n || (o || (o = []), o.push(
          T,
          n
        )), n = y;
        else T === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, h = h ? h.__html : void 0, y != null && h !== y && (o = o || []).push(T, y)) : T === "children" ? typeof y != "string" && typeof y != "number" || (o = o || []).push(T, "" + y) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (d.hasOwnProperty(T) ? (y != null && T === "onScroll" && _e("scroll", e), o || h === y || (o = [])) : (o = o || []).push(T, y));
      }
      n && (o = o || []).push("style", n);
      var T = o;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, Oc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Ar(e, t) {
    if (!Me) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ze(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function bf(e, t, n) {
    var r = t.pendingProps;
    switch (to(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ze(t), null;
      case 1:
        return rt(t.type) && yi(), Ze(t), null;
      case 3:
        return r = t.stateNode, Gn(), be(nt), be(Ge), mo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ni(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Vo(Nt), Nt = null))), Io(e, t), Ze(t), null;
      case 5:
        po(t);
        var i = kn(Mr.current);
        if (n = t.type, e !== null && t.stateNode != null) $c(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Ze(t), null;
          }
          if (e = kn(Mt.current), Ni(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[Pt] = t, r[_r] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                _e("cancel", r), _e("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                _e("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Nr.length; i++) _e(Nr[i], r);
                break;
              case "source":
                _e("error", r);
                break;
              case "img":
              case "image":
              case "link":
                _e(
                  "error",
                  r
                ), _e("load", r);
                break;
              case "details":
                _e("toggle", r);
                break;
              case "input":
                he(r, o), _e("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, _e("invalid", r);
                break;
              case "textarea":
                Ss(r, o), _e("invalid", r);
            }
            pl(n, o), i = null;
            for (var u in o) if (o.hasOwnProperty(u)) {
              var h = o[u];
              u === "children" ? typeof h == "string" ? r.textContent !== h && (o.suppressHydrationWarning !== !0 && gi(r.textContent, h, e), i = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (o.suppressHydrationWarning !== !0 && gi(
                r.textContent,
                h,
                e
              ), i = ["children", "" + h]) : d.hasOwnProperty(u) && h != null && u === "onScroll" && _e("scroll", r);
            }
            switch (n) {
              case "input":
                tt(r), ht(r, o, !0);
                break;
              case "textarea":
                tt(r), Cs(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = vi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Es(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Pt] = t, e[_r] = r, Fc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = hl(n, r), n) {
                case "dialog":
                  _e("cancel", e), _e("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  _e("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Nr.length; i++) _e(Nr[i], e);
                  i = r;
                  break;
                case "source":
                  _e("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  _e(
                    "error",
                    e
                  ), _e("load", e), i = r;
                  break;
                case "details":
                  _e("toggle", e), i = r;
                  break;
                case "input":
                  he(e, r), i = U(e, r), _e("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = C({}, r, { value: void 0 }), _e("invalid", e);
                  break;
                case "textarea":
                  Ss(e, r), i = dl(e, r), _e("invalid", e);
                  break;
                default:
                  i = r;
              }
              pl(n, i), h = i;
              for (o in h) if (h.hasOwnProperty(o)) {
                var y = h[o];
                o === "style" ? Ts(e, y) : o === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && _s(e, y)) : o === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && lr(e, y) : typeof y == "number" && lr(e, "" + y) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (d.hasOwnProperty(o) ? y != null && o === "onScroll" && _e("scroll", e) : y != null && ke(e, o, y, u));
              }
              switch (n) {
                case "input":
                  tt(e), ht(e, r, !1);
                  break;
                case "textarea":
                  tt(e), Cs(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ee(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? zn(e, !!r.multiple, o, !1) : r.defaultValue != null && zn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = vi);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ze(t), null;
      case 6:
        if (e && t.stateNode != null) Oc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = kn(Mr.current), kn(Mt.current), Ni(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Pt] = t, (o = r.nodeValue !== n) && (e = ct, e !== null)) switch (e.tag) {
              case 3:
                gi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && gi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Pt] = t, t.stateNode = r;
        }
        return Ze(t), null;
      case 13:
        if (be(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ba(), Vn(), t.flags |= 98560, o = !1;
          else if (o = Ni(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(s(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[Pt] = t;
            } else Vn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ze(t), o = !1;
          } else Nt !== null && (Vo(Nt), Nt = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? He === 0 && (He = 3) : Yo())), t.updateQueue !== null && (t.flags |= 4), Ze(t), null);
      case 4:
        return Gn(), Io(e, t), e === null && Cr(t.stateNode.containerInfo), Ze(t), null;
      case 10:
        return so(t.type._context), Ze(t), null;
      case 17:
        return rt(t.type) && yi(), Ze(t), null;
      case 19:
        if (be(Le), o = t.memoizedState, o === null) return Ze(t), null;
        if (r = (t.flags & 128) !== 0, u = o.rendering, u === null) if (r) Ar(o, !1);
        else {
          if (He !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = zi(e), u !== null) {
              for (t.flags |= 128, Ar(o, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, u = o.alternate, u === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = u.childLanes, o.lanes = u.lanes, o.child = u.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = u.memoizedProps, o.memoizedState = u.memoizedState, o.updateQueue = u.updateQueue, o.type = u.type, e = u.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ce(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Ae() > Jn && (t.flags |= 128, r = !0, Ar(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = zi(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ar(o, !0), o.tail === null && o.tailMode === "hidden" && !u.alternate && !Me) return Ze(t), null;
          } else 2 * Ae() - o.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, Ar(o, !1), t.lanes = 4194304);
          o.isBackwards ? (u.sibling = t.child, t.child = u) : (n = o.last, n !== null ? n.sibling = u : t.child = u, o.last = u);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ae(), t.sibling = null, n = Le.current, Ce(Le, r ? n & 1 | 2 : n & 1), t) : (Ze(t), null);
      case 22:
      case 23:
        return Ko(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (dt & 1073741824) !== 0 && (Ze(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ze(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Tf(e, t) {
    switch (to(t), t.tag) {
      case 1:
        return rt(t.type) && yi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gn(), be(nt), be(Ge), mo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return po(t), null;
      case 13:
        if (be(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return be(Le), null;
      case 4:
        return Gn(), null;
      case 10:
        return so(t.type._context), null;
      case 22:
      case 23:
        return Ko(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var $i = !1, qe = !1, zf = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Re(e, t, r);
    }
    else n.current = null;
  }
  function Do(e, t, n) {
    try {
      n();
    } catch (r) {
      Re(e, t, r);
    }
  }
  var Hc = !1;
  function Pf(e, t) {
    if (Ql = li, e = ya(), Fl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var u = 0, h = -1, y = -1, T = 0, R = 0, F = e, I = null;
          t: for (; ; ) {
            for (var W; F !== n || i !== 0 && F.nodeType !== 3 || (h = u + i), F !== o || r !== 0 && F.nodeType !== 3 || (y = u + r), F.nodeType === 3 && (u += F.nodeValue.length), (W = F.firstChild) !== null; )
              I = F, F = W;
            for (; ; ) {
              if (F === e) break t;
              if (I === n && ++T === i && (h = u), I === o && ++R === r && (y = u), (W = F.nextSibling) !== null) break;
              F = I, I = F.parentNode;
            }
            F = W;
          }
          n = h === -1 || y === -1 ? null : { start: h, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Kl = { focusedElem: e, selectionRange: n }, li = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var Y = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Y !== null) {
              var X = Y.memoizedProps, Fe = Y.memoizedState, E = t.stateNode, j = E.getSnapshotBeforeUpdate(t.elementType === t.type ? X : Ct(t.type, X), Fe);
              E.__reactInternalSnapshotBeforeUpdate = j;
            }
            break;
          case 3:
            var _ = t.stateNode.containerInfo;
            _.nodeType === 1 ? _.textContent = "" : _.nodeType === 9 && _.documentElement && _.removeChild(_.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch ($) {
        Re(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return Y = Hc, Hc = !1, Y;
  }
  function Fr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var o = i.destroy;
          i.destroy = void 0, o !== void 0 && Do(t, n, o);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function Oi(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Ro(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Uc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Uc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Pt], delete t[_r], delete t[Zl], delete t[pf], delete t[hf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Bc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Wc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Bc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ao(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vi));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ao(e, t, n), e = e.sibling; e !== null; ) Ao(e, t, n), e = e.sibling;
  }
  function Fo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Fo(e, t, n), e = e.sibling; e !== null; ) Fo(e, t, n), e = e.sibling;
  }
  var Ve = null, Et = !1;
  function ln(e, t, n) {
    for (n = n.child; n !== null; ) Vc(e, t, n), n = n.sibling;
  }
  function Vc(e, t, n) {
    if (zt && typeof zt.onCommitFiberUnmount == "function") try {
      zt.onCommitFiberUnmount(Jr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        qe || Zn(n, t);
      case 6:
        var r = Ve, i = Et;
        Ve = null, ln(e, t, n), Ve = r, Et = i, Ve !== null && (Et ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ve.removeChild(n.stateNode));
        break;
      case 18:
        Ve !== null && (Et ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? Xl(e.parentNode, n) : e.nodeType === 1 && Xl(e, n), gr(e)) : Xl(Ve, n.stateNode));
        break;
      case 4:
        r = Ve, i = Et, Ve = n.stateNode.containerInfo, Et = !0, ln(e, t, n), Ve = r, Et = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!qe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var o = i, u = o.destroy;
            o = o.tag, u !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Do(n, t, u), i = i.next;
          } while (i !== r);
        }
        ln(e, t, n);
        break;
      case 1:
        if (!qe && (Zn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (h) {
          Re(n, t, h);
        }
        ln(e, t, n);
        break;
      case 21:
        ln(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (qe = (r = qe) || n.memoizedState !== null, ln(e, t, n), qe = r) : ln(e, t, n);
        break;
      default:
        ln(e, t, n);
    }
  }
  function Qc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new zf()), t.forEach(function(r) {
        var i = Of.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var o = e, u = t, h = u;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 5:
              Ve = h.stateNode, Et = !1;
              break e;
            case 3:
              Ve = h.stateNode.containerInfo, Et = !0;
              break e;
            case 4:
              Ve = h.stateNode.containerInfo, Et = !0;
              break e;
          }
          h = h.return;
        }
        if (Ve === null) throw Error(s(160));
        Vc(o, u, i), Ve = null, Et = !1;
        var y = i.alternate;
        y !== null && (y.return = null), i.return = null;
      } catch (T) {
        Re(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Kc(t, e), t = t.sibling;
  }
  function Kc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), It(e), r & 4) {
          try {
            Fr(3, e, e.return), Oi(3, e);
          } catch (X) {
            Re(e, e.return, X);
          }
          try {
            Fr(5, e, e.return);
          } catch (X) {
            Re(e, e.return, X);
          }
        }
        break;
      case 1:
        _t(t, e), It(e), r & 512 && n !== null && Zn(n, n.return);
        break;
      case 5:
        if (_t(t, e), It(e), r & 512 && n !== null && Zn(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            lr(i, "");
          } catch (X) {
            Re(e, e.return, X);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var o = e.memoizedProps, u = n !== null ? n.memoizedProps : o, h = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            h === "input" && o.type === "radio" && o.name != null && Ne(i, o), hl(h, u);
            var T = hl(h, o);
            for (u = 0; u < y.length; u += 2) {
              var R = y[u], F = y[u + 1];
              R === "style" ? Ts(i, F) : R === "dangerouslySetInnerHTML" ? _s(i, F) : R === "children" ? lr(i, F) : ke(i, R, F, T);
            }
            switch (h) {
              case "input":
                me(i, o);
                break;
              case "textarea":
                Ns(i, o);
                break;
              case "select":
                var I = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!o.multiple;
                var W = o.value;
                W != null ? zn(i, !!o.multiple, W, !1) : I !== !!o.multiple && (o.defaultValue != null ? zn(
                  i,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : zn(i, !!o.multiple, o.multiple ? [] : "", !1));
            }
            i[_r] = o;
          } catch (X) {
            Re(e, e.return, X);
          }
        }
        break;
      case 6:
        if (_t(t, e), It(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          i = e.stateNode, o = e.memoizedProps;
          try {
            i.nodeValue = o;
          } catch (X) {
            Re(e, e.return, X);
          }
        }
        break;
      case 3:
        if (_t(t, e), It(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          gr(t.containerInfo);
        } catch (X) {
          Re(e, e.return, X);
        }
        break;
      case 4:
        _t(t, e), It(e);
        break;
      case 13:
        _t(t, e), It(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Ho = Ae())), r & 4 && Qc(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (qe = (T = qe) || R, _t(t, e), qe = T) : _t(t, e), It(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !R && (e.mode & 1) !== 0) for (K = e, R = e.child; R !== null; ) {
            for (F = K = R; K !== null; ) {
              switch (I = K, W = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fr(4, I, I.return);
                  break;
                case 1:
                  Zn(I, I.return);
                  var Y = I.stateNode;
                  if (typeof Y.componentWillUnmount == "function") {
                    r = I, n = I.return;
                    try {
                      t = r, Y.props = t.memoizedProps, Y.state = t.memoizedState, Y.componentWillUnmount();
                    } catch (X) {
                      Re(r, n, X);
                    }
                  }
                  break;
                case 5:
                  Zn(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    Xc(F);
                    continue;
                  }
              }
              W !== null ? (W.return = I, K = W) : Xc(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  i = F.stateNode, T ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (h = F.stateNode, y = F.memoizedProps.style, u = y != null && y.hasOwnProperty("display") ? y.display : null, h.style.display = bs("display", u));
                } catch (X) {
                  Re(e, e.return, X);
                }
              }
            } else if (F.tag === 6) {
              if (R === null) try {
                F.stateNode.nodeValue = T ? "" : F.memoizedProps;
              } catch (X) {
                Re(e, e.return, X);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              R === F && (R = null), F = F.return;
            }
            R === F && (R = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        _t(t, e), It(e), r & 4 && Qc(e);
        break;
      case 21:
        break;
      default:
        _t(
          t,
          e
        ), It(e);
    }
  }
  function It(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Bc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (lr(i, ""), r.flags &= -33);
            var o = Wc(e);
            Fo(e, o, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, h = Wc(e);
            Ao(e, h, u);
            break;
          default:
            throw Error(s(161));
        }
      } catch (y) {
        Re(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mf(e, t, n) {
    K = e, Yc(e);
  }
  function Yc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var i = K, o = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || $i;
        if (!u) {
          var h = i.alternate, y = h !== null && h.memoizedState !== null || qe;
          h = $i;
          var T = qe;
          if ($i = u, (qe = y) && !T) for (K = i; K !== null; ) u = K, y = u.child, u.tag === 22 && u.memoizedState !== null ? Zc(i) : y !== null ? (y.return = u, K = y) : Zc(i);
          for (; o !== null; ) K = o, Yc(o), o = o.sibling;
          K = i, $i = h, qe = T;
        }
        Gc(e);
      } else (i.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = i, K = o) : Gc(e);
    }
  }
  function Gc(e) {
    for (; K !== null; ) {
      var t = K;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              qe || Oi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !qe) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : Ct(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && Xa(t, o, r);
              break;
            case 3:
              var u = t.updateQueue;
              if (u !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Xa(t, u, n);
              }
              break;
            case 5:
              var h = t.stateNode;
              if (n === null && t.flags & 4) {
                n = h;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var T = t.alternate;
                if (T !== null) {
                  var R = T.memoizedState;
                  if (R !== null) {
                    var F = R.dehydrated;
                    F !== null && gr(F);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(s(163));
          }
          qe || t.flags & 512 && Ro(t);
        } catch (I) {
          Re(t, t.return, I);
        }
      }
      if (t === e) {
        K = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Xc(e) {
    for (; K !== null; ) {
      var t = K;
      if (t === e) {
        K = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, K = n;
        break;
      }
      K = t.return;
    }
  }
  function Zc(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Oi(4, t);
            } catch (y) {
              Re(t, n, y);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (y) {
                Re(t, i, y);
              }
            }
            var o = t.return;
            try {
              Ro(t);
            } catch (y) {
              Re(t, o, y);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Ro(t);
            } catch (y) {
              Re(t, u, y);
            }
        }
      } catch (y) {
        Re(t, t.return, y);
      }
      if (t === e) {
        K = null;
        break;
      }
      var h = t.sibling;
      if (h !== null) {
        h.return = t.return, K = h;
        break;
      }
      K = t.return;
    }
  }
  var Lf = Math.ceil, Hi = ge.ReactCurrentDispatcher, $o = ge.ReactCurrentOwner, yt = ge.ReactCurrentBatchConfig, xe = 0, Be = null, $e = null, Qe = 0, dt = 0, qn = Jt(0), He = 0, $r = null, Sn = 0, Ui = 0, Oo = 0, Or = null, lt = null, Ho = 0, Jn = 1 / 0, Bt = null, Bi = !1, Uo = null, on = null, Wi = !1, sn = null, Vi = 0, Hr = 0, Bo = null, Qi = -1, Ki = 0;
  function et() {
    return (xe & 6) !== 0 ? Ae() : Qi !== -1 ? Qi : Qi = Ae();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (xe & 2) !== 0 && Qe !== 0 ? Qe & -Qe : gf.transition !== null ? (Ki === 0 && (Ki = Ws()), Ki) : (e = je, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Js(e.type)), e);
  }
  function bt(e, t, n, r) {
    if (50 < Hr) throw Hr = 0, Bo = null, Error(s(185));
    dr(e, n, r), ((xe & 2) === 0 || e !== Be) && (e === Be && ((xe & 2) === 0 && (Ui |= n), He === 4 && cn(e, Qe)), ot(e, r), n === 1 && xe === 0 && (t.mode & 1) === 0 && (Jn = Ae() + 500, ki && tn()));
  }
  function ot(e, t) {
    var n = e.callbackNode;
    md(e, t);
    var r = ni(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Hs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Hs(n), t === 1) e.tag === 0 ? mf(Jc.bind(null, e)) : Fa(Jc.bind(null, e)), df(function() {
        (xe & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Vs(r)) {
          case 1:
            n = kl;
            break;
          case 4:
            n = Us;
            break;
          case 16:
            n = qr;
            break;
          case 536870912:
            n = Bs;
            break;
          default:
            n = qr;
        }
        n = su(n, qc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function qc(e, t) {
    if (Qi = -1, Ki = 0, (xe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = ni(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Yi(e, r);
    else {
      t = r;
      var i = xe;
      xe |= 2;
      var o = tu();
      (Be !== e || Qe !== t) && (Bt = null, Jn = Ae() + 500, Cn(e, t));
      do
        try {
          Rf();
          break;
        } catch (h) {
          eu(e, h);
        }
      while (!0);
      oo(), Hi.current = o, xe = i, $e !== null ? t = 0 : (Be = null, Qe = 0, t = He);
    }
    if (t !== 0) {
      if (t === 2 && (i = jl(e), i !== 0 && (r = i, t = Wo(e, i))), t === 1) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
      if (t === 6) cn(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !If(i) && (t = Yi(e, r), t === 2 && (o = jl(e), o !== 0 && (r = o, t = Wo(e, o))), t === 1)) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            En(e, lt, Bt);
            break;
          case 3:
            if (cn(e, r), (r & 130023424) === r && (t = Ho + 500 - Ae(), 10 < t)) {
              if (ni(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                et(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = Gl(En.bind(null, e, lt, Bt), t);
              break;
            }
            En(e, lt, Bt);
            break;
          case 4:
            if (cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var u = 31 - jt(r);
              o = 1 << u, u = t[u], u > i && (i = u), r &= ~o;
            }
            if (r = i, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Lf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Gl(En.bind(null, e, lt, Bt), r);
              break;
            }
            En(e, lt, Bt);
            break;
          case 5:
            En(e, lt, Bt);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return ot(e, Ae()), e.callbackNode === n ? qc.bind(null, e) : null;
  }
  function Wo(e, t) {
    var n = Or;
    return e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256), e = Yi(e, t), e !== 2 && (t = lt, lt = n, t !== null && Vo(t)), e;
  }
  function Vo(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function If(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], o = i.getSnapshot;
          i = i.value;
          try {
            if (!St(o(), i)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function cn(e, t) {
    for (t &= ~Oo, t &= ~Ui, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Jc(e) {
    if ((xe & 6) !== 0) throw Error(s(327));
    er();
    var t = ni(e, 0);
    if ((t & 1) === 0) return ot(e, Ae()), null;
    var n = Yi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = jl(e);
      r !== 0 && (t = r, n = Wo(e, r));
    }
    if (n === 1) throw n = $r, Cn(e, 0), cn(e, t), ot(e, Ae()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), ot(e, Ae()), null;
  }
  function Qo(e, t) {
    var n = xe;
    xe |= 1;
    try {
      return e(t);
    } finally {
      xe = n, xe === 0 && (Jn = Ae() + 500, ki && tn());
    }
  }
  function Nn(e) {
    sn !== null && sn.tag === 0 && (xe & 6) === 0 && er();
    var t = xe;
    xe |= 1;
    var n = yt.transition, r = je;
    try {
      if (yt.transition = null, je = 1, e) return e();
    } finally {
      je = r, yt.transition = n, xe = t, (xe & 6) === 0 && tn();
    }
  }
  function Ko() {
    dt = qn.current, be(qn);
  }
  function Cn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, uf(n)), $e !== null) for (n = $e.return; n !== null; ) {
      var r = n;
      switch (to(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && yi();
          break;
        case 3:
          Gn(), be(nt), be(Ge), mo();
          break;
        case 5:
          po(r);
          break;
        case 4:
          Gn();
          break;
        case 13:
          be(Le);
          break;
        case 19:
          be(Le);
          break;
        case 10:
          so(r.type._context);
          break;
        case 22:
        case 23:
          Ko();
      }
      n = n.return;
    }
    if (Be = e, $e = e = un(e.current, null), Qe = dt = t, He = 0, $r = null, Oo = Ui = Sn = 0, lt = Or = null, wn !== null) {
      for (t = 0; t < wn.length; t++) if (n = wn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, o = n.pending;
        if (o !== null) {
          var u = o.next;
          o.next = i, r.next = u;
        }
        n.pending = r;
      }
      wn = null;
    }
    return e;
  }
  function eu(e, t) {
    do {
      var n = $e;
      try {
        if (oo(), Pi.current = Di, Mi) {
          for (var r = Ie.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Mi = !1;
        }
        if (jn = 0, Ue = Oe = Ie = null, Lr = !1, Ir = 0, $o.current = null, n === null || n.return === null) {
          He = 1, $r = t, $e = null;
          break;
        }
        e: {
          var o = e, u = n.return, h = n, y = t;
          if (t = Qe, h.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var T = y, R = h, F = R.tag;
            if ((R.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var I = R.alternate;
              I ? (R.updateQueue = I.updateQueue, R.memoizedState = I.memoizedState, R.lanes = I.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var W = Cc(u);
            if (W !== null) {
              W.flags &= -257, Ec(W, u, h, o, t), W.mode & 1 && Nc(o, T, t), t = W, y = T;
              var Y = t.updateQueue;
              if (Y === null) {
                var X = /* @__PURE__ */ new Set();
                X.add(y), t.updateQueue = X;
              } else Y.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Nc(o, T, t), Yo();
                break e;
              }
              y = Error(s(426));
            }
          } else if (Me && h.mode & 1) {
            var Fe = Cc(u);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), Ec(Fe, u, h, o, t), io(Xn(y, h));
              break e;
            }
          }
          o = y = Xn(y, h), He !== 4 && (He = 2), Or === null ? Or = [o] : Or.push(o), o = u;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var E = jc(o, y, t);
                Ga(o, E);
                break e;
              case 1:
                h = y;
                var j = o.type, _ = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof j.getDerivedStateFromError == "function" || _ !== null && typeof _.componentDidCatch == "function" && (on === null || !on.has(_)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var $ = Sc(o, h, t);
                  Ga(o, $);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        ru(n);
      } catch (Z) {
        t = Z, $e === n && n !== null && ($e = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function tu() {
    var e = Hi.current;
    return Hi.current = Di, e === null ? Di : e;
  }
  function Yo() {
    (He === 0 || He === 3 || He === 2) && (He = 4), Be === null || (Sn & 268435455) === 0 && (Ui & 268435455) === 0 || cn(Be, Qe);
  }
  function Yi(e, t) {
    var n = xe;
    xe |= 2;
    var r = tu();
    (Be !== e || Qe !== t) && (Bt = null, Cn(e, t));
    do
      try {
        Df();
        break;
      } catch (i) {
        eu(e, i);
      }
    while (!0);
    if (oo(), xe = n, Hi.current = r, $e !== null) throw Error(s(261));
    return Be = null, Qe = 0, He;
  }
  function Df() {
    for (; $e !== null; ) nu($e);
  }
  function Rf() {
    for (; $e !== null && !od(); ) nu($e);
  }
  function nu(e) {
    var t = ou(e.alternate, e, dt);
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : $e = t, $o.current = null;
  }
  function ru(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = bf(n, t, dt), n !== null) {
          $e = n;
          return;
        }
      } else {
        if (n = Tf(n, t), n !== null) {
          n.flags &= 32767, $e = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          He = 6, $e = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        $e = t;
        return;
      }
      $e = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function En(e, t, n) {
    var r = je, i = yt.transition;
    try {
      yt.transition = null, je = 1, Af(e, t, n, r);
    } finally {
      yt.transition = i, je = r;
    }
    return null;
  }
  function Af(e, t, n, r) {
    do
      er();
    while (sn !== null);
    if ((xe & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (gd(e, o), e === Be && ($e = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Wi || (Wi = !0, su(qr, function() {
      return er(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = yt.transition, yt.transition = null;
      var u = je;
      je = 1;
      var h = xe;
      xe |= 4, $o.current = null, Pf(e, n), Kc(n, e), nf(Kl), li = !!Ql, Kl = Ql = null, e.current = n, Mf(n), sd(), xe = h, je = u, yt.transition = o;
    } else e.current = n;
    if (Wi && (Wi = !1, sn = e, Vi = i), o = e.pendingLanes, o === 0 && (on = null), ud(n.stateNode), ot(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Bi) throw Bi = !1, e = Uo, Uo = null, e;
    return (Vi & 1) !== 0 && e.tag !== 0 && er(), o = e.pendingLanes, (o & 1) !== 0 ? e === Bo ? Hr++ : (Hr = 0, Bo = e) : Hr = 0, tn(), null;
  }
  function er() {
    if (sn !== null) {
      var e = Vs(Vi), t = yt.transition, n = je;
      try {
        if (yt.transition = null, je = 16 > e ? 16 : e, sn === null) var r = !1;
        else {
          if (e = sn, sn = null, Vi = 0, (xe & 6) !== 0) throw Error(s(331));
          var i = xe;
          for (xe |= 4, K = e.current; K !== null; ) {
            var o = K, u = o.child;
            if ((K.flags & 16) !== 0) {
              var h = o.deletions;
              if (h !== null) {
                for (var y = 0; y < h.length; y++) {
                  var T = h[y];
                  for (K = T; K !== null; ) {
                    var R = K;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fr(8, R, o);
                    }
                    var F = R.child;
                    if (F !== null) F.return = R, K = F;
                    else for (; K !== null; ) {
                      R = K;
                      var I = R.sibling, W = R.return;
                      if (Uc(R), R === T) {
                        K = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = W, K = I;
                        break;
                      }
                      K = W;
                    }
                  }
                }
                var Y = o.alternate;
                if (Y !== null) {
                  var X = Y.child;
                  if (X !== null) {
                    Y.child = null;
                    do {
                      var Fe = X.sibling;
                      X.sibling = null, X = Fe;
                    } while (X !== null);
                  }
                }
                K = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && u !== null) u.return = o, K = u;
            else e: for (; K !== null; ) {
              if (o = K, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  Fr(9, o, o.return);
              }
              var E = o.sibling;
              if (E !== null) {
                E.return = o.return, K = E;
                break e;
              }
              K = o.return;
            }
          }
          var j = e.current;
          for (K = j; K !== null; ) {
            u = K;
            var _ = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && _ !== null) _.return = u, K = _;
            else e: for (u = j; K !== null; ) {
              if (h = K, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Oi(9, h);
                }
              } catch (Z) {
                Re(h, h.return, Z);
              }
              if (h === u) {
                K = null;
                break e;
              }
              var $ = h.sibling;
              if ($ !== null) {
                $.return = h.return, K = $;
                break e;
              }
              K = h.return;
            }
          }
          if (xe = i, tn(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
            zt.onPostCommitFiberRoot(Jr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        je = n, yt.transition = t;
      }
    }
    return !1;
  }
  function iu(e, t, n) {
    t = Xn(n, t), t = jc(e, t, 1), e = rn(e, t, 1), t = et(), e !== null && (dr(e, 1, t), ot(e, t));
  }
  function Re(e, t, n) {
    if (e.tag === 3) iu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        iu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Xn(n, e), e = Sc(t, e, 1), t = rn(t, e, 1), e = et(), t !== null && (dr(t, 1, e), ot(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ff(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = et(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (He === 4 || He === 3 && (Qe & 130023424) === Qe && 500 > Ae() - Ho ? Cn(e, 0) : Oo |= n), ot(e, t);
  }
  function lu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ti, ti <<= 1, (ti & 130023424) === 0 && (ti = 4194304)));
    var n = et();
    e = Ot(e, t), e !== null && (dr(e, t, n), ot(e, n));
  }
  function $f(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), lu(e, n);
  }
  function Of(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), lu(e, n);
  }
  var ou;
  ou = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || nt.current) it = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return it = !1, _f(e, t, n);
      it = (e.flags & 131072) !== 0;
    }
    else it = !1, Me && (t.flags & 1048576) !== 0 && $a(t, Si, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Fi(e, t), e = t.pendingProps;
        var i = Un(t, Ge.current);
        Yn(t, n), i = xo(null, t, r, e, i, n);
        var o = yo();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, rt(r) ? (o = !0, wi(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, uo(t), i.updater = Ri, t.stateNode = i, i._reactInternals = t, Co(t, r, e, n), t = To(null, t, r, !0, o, n)) : (t.tag = 0, Me && o && eo(t), Je(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Fi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Uf(r), e = Ct(r, e), i) {
            case 0:
              t = bo(null, t, r, e, n);
              break e;
            case 1:
              t = Mc(null, t, r, e, n);
              break e;
            case 11:
              t = _c(null, t, r, e, n);
              break e;
            case 14:
              t = bc(null, t, r, Ct(r.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), bo(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), Mc(e, t, r, i, n);
      case 3:
        e: {
          if (Lc(t), e === null) throw Error(s(387));
          r = t.pendingProps, o = t.memoizedState, i = o.element, Ya(e, t), Ti(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            i = Xn(Error(s(423)), t), t = Ic(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Xn(Error(s(424)), t), t = Ic(e, t, r, n, i);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), ct = t, Me = !0, Nt = null, n = Qa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Vn(), r === i) {
              t = Ut(e, t, n);
              break e;
            }
            Je(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Za(t), e === null && ro(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, u = i.children, Yl(r, i) ? u = null : o !== null && Yl(r, o) && (t.flags |= 32), Pc(e, t), Je(e, t, u, n), t.child;
      case 6:
        return e === null && ro(t), null;
      case 13:
        return Dc(e, t, n);
      case 4:
        return fo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : Je(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), _c(e, t, r, i, n);
      case 7:
        return Je(e, t, t.pendingProps, n), t.child;
      case 8:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, u = i.value, Ce(Ei, r._currentValue), r._currentValue = u, o !== null) if (St(o.value, u)) {
            if (o.children === i.children && !nt.current) {
              t = Ut(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var h = o.dependencies;
            if (h !== null) {
              u = o.child;
              for (var y = h.firstContext; y !== null; ) {
                if (y.context === r) {
                  if (o.tag === 1) {
                    y = Ht(-1, n & -n), y.tag = 2;
                    var T = o.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var R = T.pending;
                      R === null ? y.next = y : (y.next = R.next, R.next = y), T.pending = y;
                    }
                  }
                  o.lanes |= n, y = o.alternate, y !== null && (y.lanes |= n), ao(
                    o.return,
                    n,
                    t
                  ), h.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (o.tag === 10) u = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (u = o.return, u === null) throw Error(s(341));
              u.lanes |= n, h = u.alternate, h !== null && (h.lanes |= n), ao(u, n, t), u = o.sibling;
            } else u = o.child;
            if (u !== null) u.return = o;
            else for (u = o; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (o = u.sibling, o !== null) {
                o.return = u.return, u = o;
                break;
              }
              u = u.return;
            }
            o = u;
          }
          Je(e, t, i.children, n), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, Yn(t, n), i = vt(i), r = r(i), t.flags |= 1, Je(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = Ct(r, t.pendingProps), i = Ct(r.type, i), bc(e, t, r, i, n);
      case 15:
        return Tc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), Fi(e, t), t.tag = 1, rt(r) ? (e = !0, wi(t)) : e = !1, Yn(t, n), wc(t, r, i), Co(t, r, i, n), To(null, t, r, !0, e, n);
      case 19:
        return Ac(e, t, n);
      case 22:
        return zc(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function su(e, t) {
    return Os(e, t);
  }
  function Hf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function wt(e, t, n, r) {
    return new Hf(e, t, n, r);
  }
  function Go(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Uf(e) {
    if (typeof e == "function") return Go(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ue) return 11;
      if (e === De) return 14;
    }
    return 2;
  }
  function un(e, t) {
    var n = e.alternate;
    return n === null ? (n = wt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Gi(e, t, n, r, i, o) {
    var u = 2;
    if (r = e, typeof e == "function") Go(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ce:
        return _n(n.children, i, o, t);
      case Pe:
        u = 8, i |= 8;
        break;
      case ae:
        return e = wt(12, n, t, i | 2), e.elementType = ae, e.lanes = o, e;
      case G:
        return e = wt(13, n, t, i), e.elementType = G, e.lanes = o, e;
      case de:
        return e = wt(19, n, t, i), e.elementType = de, e.lanes = o, e;
      case ye:
        return Xi(n, i, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case J:
            u = 10;
            break e;
          case Q:
            u = 9;
            break e;
          case ue:
            u = 11;
            break e;
          case De:
            u = 14;
            break e;
          case Se:
            u = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = wt(u, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function _n(e, t, n, r) {
    return e = wt(7, e, r, t), e.lanes = n, e;
  }
  function Xi(e, t, n, r) {
    return e = wt(22, e, r, t), e.elementType = ye, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Xo(e, t, n) {
    return e = wt(6, e, null, t), e.lanes = n, e;
  }
  function Zo(e, t, n) {
    return t = wt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Bf(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Sl(0), this.expirationTimes = Sl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Sl(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function qo(e, t, n, r, i, o, u, h, y) {
    return e = new Bf(e, t, n, h, y), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = wt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, uo(o), e;
  }
  function Wf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ve, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function au(e) {
    if (!e) return en;
    e = e._reactInternals;
    e: {
      if (mn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (rt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (rt(n)) return Ra(e, n, t);
    }
    return t;
  }
  function cu(e, t, n, r, i, o, u, h, y) {
    return e = qo(n, r, !0, e, i, o, u, h, y), e.context = au(null), n = e.current, r = et(), i = an(n), o = Ht(r, i), o.callback = t ?? null, rn(n, o, i), e.current.lanes = i, dr(e, i, r), ot(e, r), e;
  }
  function Zi(e, t, n, r) {
    var i = t.current, o = et(), u = an(i);
    return n = au(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ht(o, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(i, t, u), e !== null && (bt(e, i, u, o), bi(e, i, u)), u;
  }
  function qi(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function uu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Jo(e, t) {
    uu(e, t), (e = e.alternate) && uu(e, t);
  }
  function Vf() {
    return null;
  }
  var du = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function es(e) {
    this._internalRoot = e;
  }
  Ji.prototype.render = es.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Zi(e, t, null, null);
  }, Ji.prototype.unmount = es.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nn(function() {
        Zi(null, e, null, null);
      }), t[Rt] = null;
    }
  };
  function Ji(e) {
    this._internalRoot = e;
  }
  Ji.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ys();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gt.length && t !== 0 && t < Gt[n].priority; n++) ;
      Gt.splice(n, 0, e), n === 0 && Zs(e);
    }
  };
  function ts(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function el(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function fu() {
  }
  function Qf(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var T = qi(u);
          o.call(T);
        };
      }
      var u = cu(t, r, e, 0, null, !1, !1, "", fu);
      return e._reactRootContainer = u, e[Rt] = u.current, Cr(e.nodeType === 8 ? e.parentNode : e), Nn(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var T = qi(y);
        h.call(T);
      };
    }
    var y = qo(e, 0, !1, null, null, !1, !1, "", fu);
    return e._reactRootContainer = y, e[Rt] = y.current, Cr(e.nodeType === 8 ? e.parentNode : e), Nn(function() {
      Zi(t, y, n, r);
    }), y;
  }
  function tl(e, t, n, r, i) {
    var o = n._reactRootContainer;
    if (o) {
      var u = o;
      if (typeof i == "function") {
        var h = i;
        i = function() {
          var y = qi(u);
          h.call(y);
        };
      }
      Zi(t, u, e, i);
    } else u = Qf(n, t, e, i, r);
    return qi(u);
  }
  Qs = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ur(t.pendingLanes);
          n !== 0 && (Nl(t, n | 1), ot(t, Ae()), (xe & 6) === 0 && (Jn = Ae() + 500, tn()));
        }
        break;
      case 13:
        Nn(function() {
          var r = Ot(e, 1);
          if (r !== null) {
            var i = et();
            bt(r, e, 1, i);
          }
        }), Jo(e, 1);
    }
  }, Cl = function(e) {
    if (e.tag === 13) {
      var t = Ot(e, 134217728);
      if (t !== null) {
        var n = et();
        bt(t, e, 134217728, n);
      }
      Jo(e, 134217728);
    }
  }, Ks = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = Ot(e, t);
      if (n !== null) {
        var r = et();
        bt(n, e, t, r);
      }
      Jo(e, t);
    }
  }, Ys = function() {
    return je;
  }, Gs = function(e, t) {
    var n = je;
    try {
      return je = e, t();
    } finally {
      je = n;
    }
  }, vl = function(e, t, n) {
    switch (t) {
      case "input":
        if (me(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = xi(r);
              if (!i) throw Error(s(90));
              Vt(r), me(r, i);
            }
          }
        }
        break;
      case "textarea":
        Ns(e, n);
        break;
      case "select":
        t = n.value, t != null && zn(e, !!n.multiple, t, !1);
    }
  }, Ls = Qo, Is = Nn;
  var Kf = { usingClientEntryPoint: !1, Events: [br, On, xi, Ps, Ms, Qo] }, Ur = { findFiberByHostInstance: gn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Yf = { bundleType: Ur.bundleType, version: Ur.version, rendererPackageName: Ur.rendererPackageName, rendererConfig: Ur.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ge.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Fs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ur.findFiberByHostInstance || Vf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var nl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!nl.isDisabled && nl.supportsFiber) try {
      Jr = nl.inject(Yf), zt = nl;
    } catch {
    }
  }
  return st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Kf, st.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ts(t)) throw Error(s(200));
    return Wf(e, t, null, n);
  }, st.createRoot = function(e, t) {
    if (!ts(e)) throw Error(s(299));
    var n = !1, r = "", i = du;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = qo(e, 1, !1, null, null, n, !1, r, i), e[Rt] = t.current, Cr(e.nodeType === 8 ? e.parentNode : e), new es(t);
  }, st.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Fs(t), e = e === null ? null : e.stateNode, e;
  }, st.flushSync = function(e) {
    return Nn(e);
  }, st.hydrate = function(e, t, n) {
    if (!el(t)) throw Error(s(200));
    return tl(null, e, t, !0, n);
  }, st.hydrateRoot = function(e, t, n) {
    if (!ts(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, i = !1, o = "", u = du;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = cu(t, null, e, 1, n ?? null, i, !1, o, u), e[Rt] = t.current, Cr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new Ji(t);
  }, st.render = function(e, t, n) {
    if (!el(t)) throw Error(s(200));
    return tl(null, e, t, !1, n);
  }, st.unmountComponentAtNode = function(e) {
    if (!el(e)) throw Error(s(40));
    return e._reactRootContainer ? (Nn(function() {
      tl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Rt] = null;
      });
    }), !0) : !1;
  }, st.unstable_batchedUpdates = Qo, st.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!el(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return tl(e, t, n, !1, r);
  }, st.version = "18.3.1-next-f1338f8080-20240426", st;
}
var wu;
function ip() {
  if (wu) return is.exports;
  wu = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (a) {
        console.error(a);
      }
  }
  return c(), is.exports = rp(), is.exports;
}
var ku;
function lp() {
  if (ku) return rl;
  ku = 1;
  var c = ip();
  return rl.createRoot = c.createRoot, rl.hydrateRoot = c.hydrateRoot, rl;
}
var op = lp();
const sp = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}', us = (c) => `faith.hub.${c}`, Fu = (c) => {
  if (c)
    try {
      return localStorage.getItem(us(c)) || void 0;
    } catch {
      return;
    }
};
function hs(c, a) {
  try {
    a ? localStorage.setItem(us(c), a) : localStorage.removeItem(us(c));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
const $u = (c) => `faith.device.${c}`, ap = (c) => {
  if (c)
    try {
      return localStorage.getItem($u(c)) || void 0;
    } catch {
      return;
    }
};
function cp(c, a) {
  try {
    localStorage.setItem($u(c), a);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
function up(c, a) {
  return {
    screen: a.screen,
    get user() {
      var s;
      return (s = c()) == null ? void 0 : s.user;
    },
    get dark() {
      var s, v;
      return !!((v = (s = c()) == null ? void 0 : s.themes) != null && v.darkMode);
    },
    call: async (s, v = {}) => {
      const d = c();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = Fu(a.screen), w = ap(a.screen);
      try {
        return await d.callWS({ type: "faith/call", path: s, body: { ...v, ...a.screen ? { screen: a.screen } : {}, ...f ? { hub_session: f } : {}, ...w ? { device_token: w } : {} } });
      } catch (m) {
        throw new Error((m == null ? void 0 : m.message) || (m == null ? void 0 : m.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Wr = (1 + Math.sqrt(5)) / 2, ft = Math.PI * 2, ds = (() => {
  const c = Math.hypot(1, Wr), a = [];
  for (const s of [-1, 1]) for (const v of [-Wr, Wr]) a.push([0, s / c, v / c], [s / c, v / c, 0], [v / c, 0, s / c]);
  return a;
})(), dp = (c, a) => (c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2 + (c[2] - a[2]) ** 2, fp = 4 / (1 + Wr * Wr), ms = [];
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) Math.abs(dp(ds[c], ds[a]) - fp) < 0.01 && ms.push([c, a]);
const Ou = [], ss = (c, a) => ms.some(([s, v]) => s === c && v === a || s === a && v === c);
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) for (let s = a + 1; s < 12; s++) ss(c, a) && ss(a, s) && ss(c, s) && Ou.push([c, a, s]);
const Vr = 7, pn = (c) => {
  const a = Math.sin(c * 127.1 + 311.7) * 43758.5453;
  return a - Math.floor(a);
}, ju = Array.from({ length: Vr }, (c, a) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * pn(a * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * pn(a * 9 + s + 3)),
  p: [0, 1, 2].map((s) => ft * pn(a * 9 + s + 6)),
  flap: ft * pn(a * 3 + 100)
})), Hu = -1, Qr = [];
for (let c = 0; c < Vr; c++) Qr.push({ a: Hu, b: c, kind: "core", seed: pn(c + 40) });
for (let c = 0; c < Vr; c++) Qr.push({ a: c, b: (c + 1) % Vr, kind: "bee", seed: pn(c + 60) });
for (const [c, a] of [[0, 3], [2, 5], [4, 6]]) Qr.push({ a: c, b: a, kind: "bee", seed: pn(c * 7 + a) });
for (const [c, a] of [[1, 0], [3, 7], [5, 10]]) Qr.push({ a: c, b: a, kind: "shell", seed: pn(c + a * 3) });
const pp = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], Su = ([c, a, s], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c, a * d - s * f, a * f + s * d];
}, Nu = ([c, a, s], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c * d + s * f, a, -c * f + s * d];
}, Cu = ([c, a, s], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c * d - a * f, c * f + a * d, s];
}, hp = {
  dark: {
    edge: [244, 214, 140],
    edgeBack: [176, 132, 62],
    face: [226, 178, 88],
    thread: [238, 206, 140],
    spark: [255, 236, 180],
    ringHi: [246, 216, 132],
    ringLo: [128, 92, 38],
    glow: [232, 166, 58],
    bee: [[232, 184, 82], [246, 212, 128], [196, 146, 58]],
    stripe: [46, 30, 18],
    head: [52, 34, 20],
    wing: [255, 242, 214],
    core: [255, 222, 140]
  },
  light: {
    edge: [112, 74, 20],
    edgeBack: [168, 130, 76],
    face: [176, 128, 44],
    thread: [104, 70, 36],
    spark: [204, 136, 26],
    ringHi: [176, 122, 30],
    ringLo: [138, 104, 60],
    glow: [222, 170, 80],
    bee: [[214, 160, 60], [236, 192, 102], [176, 124, 40]],
    stripe: [52, 34, 20],
    head: [58, 38, 22],
    wing: [255, 248, 230],
    core: [214, 156, 50]
  }
}, Te = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`, il = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class mp {
  constructor(a, s = {}) {
    Ke(this, "ctx");
    Ke(this, "opts");
    Ke(this, "raf", 0);
    Ke(this, "last", 0);
    Ke(this, "t", 0);
    Ke(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Ke(this, "cur", { ...il.idle });
    Ke(this, "ro");
    Ke(this, "heading", new Array(Vr).fill(0));
    Ke(this, "w", 0);
    Ke(this, "h", 0);
    Ke(this, "dpr", 1);
    this.canvas = a, this.ctx = a.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, ...s }, this.cur = { ...il[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(a)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(a) {
    const s = this.opts.still;
    this.opts = { ...this.opts, ...a }, this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...il[this.opts.state] }, this.frame(0)) : (s || !this.raf) && this.loop();
  }
  destroy() {
    var a;
    cancelAnimationFrame(this.raf), this.raf = 0, (a = this.ro) == null || a.disconnect();
  }
  resize() {
    this.dpr = Math.min(2, typeof devicePixelRatio == "number" && devicePixelRatio || 1);
    const a = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round((a.width || this.canvas.width) * this.dpr)), this.h = Math.max(1, Math.round((a.height || this.canvas.height) * this.dpr)), this.canvas.width !== this.w && (this.canvas.width = this.w), this.canvas.height !== this.h && (this.canvas.height = this.h);
  }
  loop() {
    this.last = performance.now();
    const a = (s) => {
      const v = Math.min(0.05, (s - this.last) / 1e3);
      this.last = s, this.frame(v), this.raf = requestAnimationFrame(a);
    };
    this.raf = requestAnimationFrame(a);
  }
  frame(a) {
    const s = il[this.opts.state], v = Math.min(1, a * 2.5);
    for (const d of Object.keys(s)) this.cur[d] += (s[d] - this.cur[d]) * v;
    this.t += a, this.acc.spin += this.cur.spin * a, this.acc.bees += this.cur.bees * a, this.acc.rings += this.cur.rings * a, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * a, this.draw();
  }
  level() {
    const a = this.opts.state;
    if (a !== "listening" && a !== "speaking") return 0;
    const s = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof s == "number") return Math.max(0, Math.min(1, s));
    const v = this.t;
    return a === "speaking" ? 0.5 + 0.5 * Math.sin(v * 9) * Math.sin(v * 2.3) : 0.3 + 0.2 * Math.sin(v * 3);
  }
  draw() {
    const { ctx: a, w: s, h: v } = this, d = hp[this.opts.tone], f = s / 2, w = v / 2, m = Math.min(s, v) / 2 / 1.86, p = 5, k = this.level(), S = this.acc.spin, N = 0.38 + 0.12 * Math.sin(this.t * 0.31), L = 0.08 * Math.sin(this.t * 0.23), x = (b) => Su(Cu(Nu(b, S), L), N), D = (b) => {
      const C = p / (p - b[2]);
      return { x: f + b[0] * m * C, y: w - b[1] * m * C, z: b[2], s: C };
    }, O = (b) => (b + 1) / 2;
    a.clearRect(0, 0, s, v);
    const A = this.cur.glow + k * 0.5, V = a.createRadialGradient(f, w, 0, f, w, m * 1.6);
    V.addColorStop(0, Te(d.glow, 0.26 * A)), V.addColorStop(0.45, Te(d.glow, 0.1 * A)), V.addColorStop(1, Te(d.glow, 0)), a.fillStyle = V, a.fillRect(0, 0, s, v);
    const q = [], ke = [], ge = [];
    pp.forEach((b, C) => {
      const g = b.phase + this.acc.rings * b.precess, M = (ee, se = b.r) => Nu(Cu(Su([Math.cos(ee) * se, 0, Math.sin(ee) * se], b.tiltX), b.tiltZ), g), B = 96, te = [];
      let ie = D(M(0));
      for (let ee = 1; ee <= B; ee++) {
        const se = M(ee / B * ft), Ee = D(se);
        te.push({ a: ie, b: Ee, z: (ie.z + Ee.z) / 2, wd: b.width }), ie = Ee;
      }
      q.push(te);
      const le = [], pe = this.acc.rings * 0.35 * (C ? -1 : 1);
      for (let ee = 0; ee < b.ticks; ee++) {
        const se = ee / b.ticks * ft + pe, Ee = ee % 3 === 0 ? 0.07 : 0.035, tt = D(M(se, b.r - Ee)), Vt = D(M(se, b.r + Ee));
        le.push({ a: tt, b: Vt, z: (tt.z + Vt.z) / 2 });
      }
      if (ke.push(le), C === 0) for (const ee of [0, Math.PI]) ge.push(D(M(pe * 1.6 + ee)));
      else ge.push(D(M(-pe * 1.2 + 1)));
    });
    const ze = (b) => {
      a.lineCap = "round", q.forEach((C) => {
        for (const g of C) {
          if (g.z >= 0 !== b) continue;
          const M = O(g.z);
          a.strokeStyle = `rgb(${d.ringLo.map((B, te) => Math.round(B + (d.ringHi[te] - B) * M)).join(",")})`, a.globalAlpha = b ? 1 : 0.55, a.lineWidth = Math.max(this.dpr * 1.2, m * g.wd * g.a.s), a.beginPath(), a.moveTo(g.a.x, g.a.y), a.lineTo(g.b.x, g.b.y), a.stroke();
        }
      }), a.lineWidth = m * 8e-3;
      for (const C of ke) for (const g of C)
        g.z >= 0 === b && (a.strokeStyle = Te(d.ringHi, (b ? 0.9 : 0.35) * (0.4 + 0.6 * O(g.z))), a.beginPath(), a.moveTo(g.a.x, g.a.y), a.lineTo(g.b.x, g.b.y), a.stroke());
      for (const C of ge) {
        if (C.z >= 0 !== b) continue;
        a.globalAlpha = b ? 1 : 0.5;
        const g = m * 0.034 * C.s, M = a.createRadialGradient(C.x - g * 0.3, C.y - g * 0.3, g * 0.1, C.x, C.y, g);
        M.addColorStop(0, Te(d.spark, 1)), M.addColorStop(1, Te(d.ringLo, 1)), a.fillStyle = M, a.beginPath(), a.arc(C.x, C.y, g, 0, ft), a.fill();
      }
      a.globalAlpha = 1;
    };
    ze(!1);
    const ve = ds.map(x), ce = ve.map(D), Pe = (b) => {
      for (const [C, g] of ms) {
        const M = (ve[C][2] + ve[g][2]) / 2;
        M >= -0.05 === b && (a.strokeStyle = b ? Te(d.edge, 0.55 + 0.45 * O(M)) : Te(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), a.lineWidth = Math.max(this.dpr * (b ? 1 : 0.6), m * (b ? 0.013 : 8e-3)), a.beginPath(), a.moveTo(ce[C].x, ce[C].y), a.lineTo(ce[g].x, ce[g].y), a.stroke());
      }
    };
    Pe(!1);
    const ae = 1 - this.cur.gather, J = ju.map((b) => {
      const C = (B) => [b.a[0] * Math.sin(b.w[0] * B + b.p[0]) * ae, b.a[1] * Math.sin(b.w[1] * B + b.p[1]) * ae, b.a[2] * Math.cos(b.w[2] * B + b.p[2]) * ae], g = x(C(this.acc.bees)), M = D(x(C(this.acc.bees + 0.05)));
      return { v: g, p: D(g), next: M };
    }), Q = D([0, 0, 0]), ue = (b, C, g) => g === "a" && b === Hu ? Q : C === "shell" && g === "b" ? ce[b] : J[b].p, G = Qr.map((b) => ({ l: b, A: ue(b.a, b.kind, "a"), B: ue(b.b, b.kind, "b") })), de = (b, C) => {
      const g = Math.hypot(C.x - b.x, C.y - b.y);
      return { mx: (b.x + C.x) / 2, my: (b.y + C.y) / 2 + g * 0.12 };
    };
    a.lineCap = "round";
    for (const { l: b, A: C, B: g } of G) {
      const { mx: M, my: B } = de(C, g), te = (C.z + g.z) / 2;
      a.strokeStyle = Te(d.thread, (b.kind === "core" ? 0.6 : b.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * O(te))), a.lineWidth = Math.max(this.dpr * 0.6, m * (b.kind === "core" ? 9e-3 : 65e-4)), a.beginPath(), a.moveTo(C.x, C.y), a.quadraticCurveTo(M, B, g.x, g.y), a.stroke();
    }
    for (const { l: b, A: C, B: g } of G) {
      if (b.kind === "shell") continue;
      const M = this.cur.sparks;
      if (b.seed > M + 0.15) continue;
      const B = (this.acc.sparks * (0.6 + b.seed) + b.seed * 7) % 1, { mx: te, my: ie } = de(C, g), le = 1 - B, pe = le * le * C.x + 2 * le * B * te + B * B * g.x, ee = le * le * C.y + 2 * le * B * ie + B * B * g.y, se = m * 0.018 * (0.6 + M * 0.6), Ee = Math.sin(B * Math.PI), tt = a.createRadialGradient(pe, ee, 0, pe, ee, se * 2.4);
      tt.addColorStop(0, Te(d.spark, 0.95 * Ee)), tt.addColorStop(1, Te(d.spark, 0)), a.fillStyle = tt, a.beginPath(), a.arc(pe, ee, se * 2.4, 0, ft), a.fill();
    }
    const De = m * (0.085 + 0.035 * k + 0.01 * Math.sin(this.t * 2)), Se = a.createRadialGradient(Q.x, Q.y, 0, Q.x, Q.y, De * 3.2);
    Se.addColorStop(0, Te(d.core, 0.55 * A)), Se.addColorStop(1, Te(d.core, 0)), a.fillStyle = Se, a.beginPath(), a.arc(Q.x, Q.y, De * 3.2, 0, ft), a.fill(), this.hex(Q.x, Q.y, De, this.acc.spin * 0.5, d);
    const ye = J.map((b, C) => C).sort((b, C) => J[b].v[2] - J[C].v[2]);
    for (const b of ye) {
      const C = J[b];
      let M = Math.atan2(C.next.y - C.p.y, C.next.x - C.p.x) - this.heading[b];
      M = ((M + Math.PI) % ft + ft) % ft - Math.PI, this.heading[b] += this.opts.still ? M : M * 0.15;
      const B = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + ju[b].flap));
      this.bee(C.p.x, C.p.y, m * 0.15 * C.p.s, this.heading[b], B, 0.55 + 0.45 * O(C.v[2]), d);
    }
    const H = [-0.4, 0.6, 0.7];
    for (const [b, C, g] of Ou) {
      const M = ve[b], B = ve[C], te = ve[g], ie = [(M[0] + B[0] + te[0]) / 3, (M[1] + B[1] + te[1]) / 3, (M[2] + B[2] + te[2]) / 3];
      if (ie[2] <= 0) continue;
      const le = Math.max(0, (ie[0] * H[0] + ie[1] * H[1] + ie[2] * H[2]) / Math.hypot(...ie));
      a.fillStyle = Te(d.face, 0.03 + 0.07 * le * le), a.beginPath(), a.moveTo(ce[b].x, ce[b].y), a.lineTo(ce[C].x, ce[C].y), a.lineTo(ce[g].x, ce[g].y), a.closePath(), a.fill();
    }
    Pe(!0);
    for (let b = 0; b < 12; b++)
      ve[b][2] < -0.05 || (a.fillStyle = Te(d.edge, 0.6 + 0.4 * O(ve[b][2])), a.beginPath(), a.arc(ce[b].x, ce[b].y, m * 0.02 * ce[b].s, 0, ft), a.fill());
    ze(!0);
  }
  hex(a, s, v, d, f) {
    const { ctx: w } = this, m = Array.from({ length: 6 }, (p, k) => [a + v * Math.cos(d + k * ft / 6), s + v * Math.sin(d + k * ft / 6)]);
    for (let p = 0; p < 6; p++) {
      const [k, S] = m[p], [N, L] = m[(p + 1) % 6];
      w.fillStyle = Te(f.bee[p % 3], 1), w.beginPath(), w.moveTo(a, s), w.lineTo(k, S), w.lineTo(N, L), w.closePath(), w.fill();
    }
    w.strokeStyle = Te(f.spark, 0.9), w.lineWidth = v * 0.12, w.beginPath(), m.forEach(([p, k], S) => S ? w.lineTo(p, k) : w.moveTo(p, k)), w.closePath(), w.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(a, s, v, d, f, w, m) {
    const { ctx: p } = this;
    p.save(), p.translate(a, s), p.rotate(d), p.scale(v, v), p.globalAlpha = w;
    const k = (L) => {
      p.beginPath(), L.forEach(([x, D], O) => O ? p.lineTo(x, D) : p.moveTo(x, D)), p.closePath();
    };
    p.fillStyle = Te(m.head, 1), k([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), p.fill();
    const S = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], N = [-0.3, 0];
    for (let L = 0; L < S.length; L++)
      p.fillStyle = Te(m.bee[L % 3], 1), k([N, S[L], S[(L + 1) % S.length]]), p.fill();
    p.save(), k(S), p.clip(), p.fillStyle = Te(m.stripe, 0.92), k([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), p.fill(), k([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), p.fill(), p.restore(), p.fillStyle = Te(m.head, 1), k([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), p.fill(), p.fillStyle = Te(m.bee[1], 0.9), k([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), p.fill(), k([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), p.fill(), p.strokeStyle = Te(m.head, 1), p.lineWidth = 0.06, p.lineCap = "round", p.beginPath(), p.moveTo(0.9, -0.1), p.lineTo(1.08, -0.2), p.lineTo(1.2, -0.4), p.moveTo(0.9, 0.1), p.lineTo(1.08, 0.2), p.lineTo(1.2, 0.4), p.stroke();
    for (const L of [-1, 1]) {
      const x = L * f, D = [[0.22, 0.16 * L], [0.05, 1.08 * x], [-0.5, 0.92 * x], [-0.22, 0.24 * L]];
      p.fillStyle = Te(m.wing, 0.38), k(D), p.fill(), p.strokeStyle = Te(m.bee[1], 0.85), p.lineWidth = 0.04, p.stroke(), p.beginPath(), p.moveTo(0.05, 0.2 * L), p.lineTo(-0.22, 0.95 * x), p.stroke();
    }
    p.restore();
  }
}
const Eu = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function nr({ size: c = 160, state: a = "idle", level: s, tone: v = "dark", still: d, className: f }) {
  const w = z.useRef(null), m = z.useRef();
  return z.useEffect(() => (m.current = new mp(w.current, { state: a, level: s, tone: v, still: d ?? Eu() }), () => {
    var p;
    return (p = m.current) == null ? void 0 : p.destroy();
  }), []), z.useEffect(() => {
    var p;
    (p = m.current) == null || p.set({ state: a, level: s, tone: v, still: d ?? Eu() });
  }, [a, s, v, d]), /* @__PURE__ */ l.jsx("canvas", { ref: w, className: f, style: { width: c, height: c, display: "block" }, role: "img", "aria-label": `FAITH (${a})` });
}
const _u = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], bu = (c) => String(c).padStart(2, "0"), Tt = (c) => `${c.getFullYear()}-${bu(c.getMonth() + 1)}-${bu(c.getDate())}`, Wt = (c) => /* @__PURE__ */ new Date(`${c}T00:00:00`), hn = (c, a) => {
  const s = new Date(c);
  return s.setDate(s.getDate() + a), s;
}, kt = (c) => /^\d{4}-\d{2}-\d{2}$/.test(c) ? Wt(c) : new Date(c), Tn = (c) => c.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (a, s) => s.toLowerCase() + "m"), Tu = (c, a) => hn(c, -((c.getDay() - (a === "monday" ? 1 : 0) + 7) % 7));
function gp(c, a, s) {
  const v = Wt(a);
  return c === "day" ? { start: a, days: 1 } : c === "week" ? { start: Tt(Tu(v, s)), days: 7 } : { start: Tt(Tu(new Date(v.getFullYear(), v.getMonth(), 1), s)), days: 42 };
}
function as(c, a) {
  const s = kt(c.start), v = kt(c.end), d = hn(a, 1);
  return c.all_day ? s < d && v > a : s < d && (v > a || s >= a);
}
const zu = (c, a, s, v) => {
  const d = Wt(a), f = hn(d, s - 1);
  if (c === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (c === "month") return Wt(v).toLocaleDateString([], { month: "long", year: "numeric" });
  const w = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], w ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, vp = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, xp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function yp({ api: c, config: a }) {
  const s = ["day", "week", "month"].includes(String(a.view)) ? a.view : "week", [v, d] = z.useState(/* @__PURE__ */ new Date()), f = Tt(v), [w, m] = z.useState(s), [p, k] = z.useState(f), [S, N] = z.useState(a.week_starts === "monday" ? "monday" : "sunday"), L = gp(w, p, S), { data: x, err: D, load: O } = rr(c, "/api/ha/wall", L, 6e4), [A, V] = z.useState([]), [q, ke] = z.useState(null), [ge, ze] = z.useState(!1), [ve, ce] = z.useState(!1), [Pe, ae] = z.useState(!1), [J, Q] = z.useState(null), [ue, G] = z.useState(!1), [de, De] = z.useState(""), Se = z.useRef(Date.now());
  z.useEffect(() => {
    const P = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(P);
  }, []), z.useEffect(() => {
    x && x.week_starts !== S && N(x.week_starts);
  }, [x == null ? void 0 : x.week_starts]), z.useEffect(() => {
    if (ge || q || ve || Pe || J) {
      Se.current = Date.now();
      return;
    }
    const P = Date.now() - Se.current;
    P > 12e4 && (w !== s || p !== f || A.length) && (m(s), k(f), V([])), x != null && x.photos.enabled && !ue && P > x.photos.after_minutes * 6e4 && G(!0);
  }, [v]);
  const ye = (P, U) => c.call("/api/ha/wall/zone", { phase: P, chore: U.chore, minutes: U.minutes, ...U.person ? { person: U.person.id } : {} }).then((he) => {
    he != null && he.note && De(he.note);
  }).catch((he) => De(Ye(he.message)));
  z.useEffect(() => {
    if (!J || J.over) return;
    const P = setInterval(() => {
      Date.now() >= J.ends && (Q((U) => U && { ...U, over: !0 }), ye("end", J));
    }, 500);
    return () => clearInterval(P);
  }, [J]);
  const H = (P) => c.call("/api/ha/wall/note", P).then(() => (O(), "")).catch((U) => Ye(U.message)), b = z.useMemo(() => {
    const P = /* @__PURE__ */ new Map();
    return ((x == null ? void 0 : x.people) ?? []).forEach((U, he) => P.set(U.id, U.color || _u[he % _u.length])), P;
  }, [x == null ? void 0 : x.people]), C = (P) => x == null ? void 0 : x.people.find((U) => U.id === P), g = (P) => {
    var U;
    return (P.people.length ? b.get(P.people[0]) : (U = x == null ? void 0 : x.calendars.find((he) => he.entity === P.calendar)) == null ? void 0 : U.color) || "var(--fc-accent)";
  }, M = (P) => !A.length || P.people.some((U) => A.includes(U)) || A.includes("") && !P.people.length, B = ((x == null ? void 0 : x.events) ?? []).filter(M), te = (P) => {
    const U = Wt(p);
    k(Tt(w === "day" ? hn(U, P) : w === "week" ? hn(U, 7 * P) : new Date(U.getFullYear(), U.getMonth() + P, 1)));
  }, ie = Array.from({ length: L.days }, (P, U) => hn(Wt(L.start), U)), le = (P) => (x == null ? void 0 : x.meals.find((U) => U.date === P && /dinner|supper/i.test(U.meal))) ?? (x == null ? void 0 : x.meals.find((U) => U.date === P)), pe = ({ e: P, compact: U }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${P.all_day ? "allday" : ""} ${U ? "compact" : ""}`,
      style: { "--c": g(P), ...P.all_day && fs(g(P)) ? { color: fs(g(P)), textShadow: "none" } : {} },
      onClick: () => ke(P),
      "aria-label": `${P.title}, ${P.all_day ? "all day" : Tn(kt(P.start))}${P.people.length ? `, ${P.people.map((he) => {
        var Ne;
        return ((Ne = C(he)) == null ? void 0 : Ne.name) ?? he;
      }).join(" and ")}` : ""}`,
      children: [
        !P.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: Tn(kt(P.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: P.title }),
        !U && P.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: P.people.slice(0, 3).map((he) => C(he) && /* @__PURE__ */ l.jsx(pt, { p: { ...C(he), color: b.get(he) }, size: 18 }, he)) })
      ]
    }
  );
  let ee;
  if (!x) ee = /* @__PURE__ */ l.jsx("div", { className: "empty", role: "status", children: D ? "" : "Loading the calendar…" });
  else if (!x.calendars.length) ee = /* @__PURE__ */ l.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ l.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (w === "month") {
    const P = Wt(p).getMonth();
    ee = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": zu(w, L.start, L.days, p), children: [
      ie.slice(0, 7).map((U) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: U.toLocaleDateString([], { weekday: "short" }) }, `h${U.getDay()}`)),
      ie.map((U) => {
        const he = Tt(U), Ne = B.filter((me) => as(me, U));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${he === f ? "today" : ""} ${U.getMonth() !== P ? "other" : ""}`,
            onClick: () => {
              k(he), m("day");
            },
            "aria-label": `${U.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${Ne.length ? `${Ne.length} event${Ne.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: U.getDate() }),
              Ne.slice(0, 3).map((me) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": g(me) }, children: [
                !me.all_day && /* @__PURE__ */ l.jsx("b", { children: Tn(kt(me.start)) }),
                " ",
                me.title
              ] }, me.id)),
              Ne.length > 3 && /* @__PURE__ */ l.jsxs("span", { className: "more", children: [
                "+",
                Ne.length - 3,
                " more"
              ] })
            ]
          },
          he
        );
      })
    ] });
  } else if (w === "day") {
    const P = ie[0], U = B.filter((me) => as(me, P)), he = [...x.people.filter((me) => U.some((ht) => ht.people.includes(me.id))).map((me) => ({ id: me.id, p: me })), ...U.some((me) => !me.people.length) ? [{ id: "", p: null }] : []], Ne = le(Tt(P));
    ee = /* @__PURE__ */ l.jsxs("div", { className: "dayview", children: [
      !U.length && /* @__PURE__ */ l.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Tt(P) === f ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ l.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "dcols", style: { "--n": Math.max(1, he.length) }, children: he.map(({ id: me, p: ht }) => /* @__PURE__ */ l.jsxs("section", { className: "dcol", "aria-label": ht ? ht.name : "Everyone", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          ht ? /* @__PURE__ */ l.jsx(pt, { p: { ...ht, color: b.get(ht.id) }, size: 30 }) : /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }),
          ht ? ht.name : "Everyone"
        ] }),
        U.filter((Dt) => me ? Dt.people.includes(me) : !Dt.people.length).map((Dt) => /* @__PURE__ */ l.jsx(pe, { e: Dt }, Dt.id))
      ] }, me || "family")) }),
      Ne && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: Ne.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: Ne.what })
      ] })
    ] });
  } else
    ee = /* @__PURE__ */ l.jsx("div", { className: "week", children: ie.map((P) => {
      const U = Tt(P), he = B.filter((me) => as(me, P)), Ne = le(U);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${U === f ? "today" : ""} ${U < f ? "past" : ""}`, "aria-label": P.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          k(U), m("day");
        }, "aria-label": `Open ${P.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: P.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: P.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          he.map((me) => /* @__PURE__ */ l.jsx(pe, { e: me }, me.id)),
          !he.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        Ne && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${Ne.meal}: ${Ne.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: Ne.what })
        ] })
      ] }, U);
    }) });
  const se = ((x == null ? void 0 : x.events) ?? []).filter(M).filter((P) => !P.all_day && kt(P.start) > v && Tt(kt(P.start)) === f)[0], Ee = le(f), tt = x != null && x.chores ? [
    ...x.people.filter((P) => x.chores.some((U) => U.people.includes(P.id)) || P.points !== void 0).map((P) => ({ p: P, list: x.chores.filter((U) => U.people.includes(P.id)) })),
    ...x.chores.some((P) => !P.people.length) ? [{ p: null, list: x.chores.filter((P) => !P.people.length) }] : []
  ] : [], Vt = se ? Math.round((kt(se.start).getTime() - v.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    Se.current = Date.now();
  }, onKeyDown: () => {
    Se.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: a.title ?? `${(x == null ? void 0 : x.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          v.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: v.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (x == null ? void 0 : x.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${x.weather.condition}, ${x.weather.temperature}${x.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: xp[x.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          x.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          vp[x.weather.condition] ?? x.weather.condition,
          x.weather.high != null && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx("br", {}),
            x.weather.high,
            "° / ",
            x.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "clock", "aria-live": "off", children: v.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${w}`, onClick: () => te(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          k(f);
        }, disabled: p === f && w !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${w}`, onClick: () => te(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: zu(w, L.start, L.days, p) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((P) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": w === P, onClick: () => m(P), children: P[0].toUpperCase() + P.slice(1) }, P)) }),
      x && x.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !A.length, onClick: () => V([]), children: "Everyone" }),
        x.people.map((P) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": A.includes(P.id), onClick: () => V((U) => U.includes(P.id) ? U.filter((he) => he !== P.id) : [...U, P.id]), children: [
          /* @__PURE__ */ l.jsx(pt, { p: { ...P, color: b.get(P.id) }, size: 26 }),
          P.name
        ] }, P.id))
      ] }),
      (x == null ? void 0 : x.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => ze(!0), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (D || !!(x != null && x.errors.length)) && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: D ? Ye(D) : `Some of the calendar didn't load: ${x.errors.join("; ")}` }),
    (x == null ? void 0 : x.hub) && /* @__PURE__ */ l.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
        x.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => sl(c).then(O), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: ee }),
      /* @__PURE__ */ l.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        Ee && /* @__PURE__ */ l.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ l.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            Ee.what
          ] })
        ] }),
        se && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Vt < 60 ? `in ${Vt} min` : `at ${Tn(kt(se.start))}`
          ] }),
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => ke(se), style: { "--c": g(se) }, children: se.title })
        ] }),
        tt.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => ae(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: tt.map(({ p: P, list: U }) => {
            const he = U.filter((me) => me.done).length, Ne = U.filter((me) => !me.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              P ? /* @__PURE__ */ l.jsx(Pu, { c: b.get(P.id), done: he, total: U.length, children: /* @__PURE__ */ l.jsx(pt, { p: { ...P, color: b.get(P.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(Pu, { c: "var(--fc-accent)", done: he, total: U.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  P ? P.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: U.length ? `${he} of ${U.length}` : "no chores" })
                ] }),
                Ne.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  Ne.slice(0, 2).map((me) => me.title).join(" · "),
                  Ne.length > 2 ? ` +${Ne.length - 2}` : ""
                ] })
              ] }),
              (P == null ? void 0 : P.points) !== void 0 && /* @__PURE__ */ l.jsxs("span", { className: "coin", "aria-label": `${P.points} points`, children: [
                P.points,
                /* @__PURE__ */ l.jsx("small", { children: "pts" })
              ] })
            ] }, (P == null ? void 0 : P.id) ?? "anyone");
          }) })
        ] }),
        (x == null ? void 0 : x.notes) && /* @__PURE__ */ l.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => ce(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !x.notes.length && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ l.jsx("ul", { className: "stickies", children: x.notes.map((P) => /* @__PURE__ */ l.jsxs("li", { style: { "--c": P.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              P.text,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                P.by
              ] })
            ] }),
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${P.text}`, onClick: () => H({ done: P.id }).then(De), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, P.id)) })
        ] }),
        !!(x != null && x.countdowns.length) && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ l.jsx("ul", { className: "counts", children: x.countdowns.slice(0, 4).map((P) => /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsxs("span", { className: "days", style: { "--c": P.people[0] ? b.get(P.people[0]) : "var(--fc-accent)" }, children: [
              P.days === 0 ? "Today" : P.days,
              P.days > 0 && /* @__PURE__ */ l.jsx("small", { children: P.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              P.title,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                Wt(P.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, P.title + P.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: de }),
    de && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => De(""), children: de }),
    ve && /* @__PURE__ */ l.jsx(jp, { onSave: (P) => H({ text: P }), onClose: () => ce(!1) }),
    Pe && x && /* @__PURE__ */ l.jsx(Sp, { data: x, color: b, onStart: (P) => {
      ae(!1), Q(P), ye("start", P);
    }, onClose: () => ae(!1) }),
    J && /* @__PURE__ */ l.jsx(
      Np,
      {
        z: J,
        c: J.person ? b.get(J.person.id) : "var(--fc-accent)",
        now: v,
        onDone: () => {
          J.over || ye("end", J), Q(null);
        },
        onStop: () => {
          ye("stop", J), Q(null);
        }
      }
    ),
    ue && x && !J && /* @__PURE__ */ l.jsx(Cp, { api: c, seconds: x.photos.seconds, now: v, next: se, onWake: () => {
      Se.current = Date.now(), G(!1);
    } }),
    q && /* @__PURE__ */ l.jsx(wp, { e: q, color: g(q), who: q.people.map((P) => C(P)).filter(Boolean).map((P) => ({ ...P, color: b.get(P.id) })), onClose: () => ke(null) }),
    ge && /* @__PURE__ */ l.jsx(kp, { api: c, onClose: () => {
      ze(!1), O();
    } })
  ] });
}
function Pu({ c, done: a, total: s, children: v }) {
  const d = s ? a / s : 0, f = 25, w = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${a} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: c }, strokeDasharray: `${w * d} ${w}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: v })
  ] });
}
function wp({ e: c, color: a, who: s, onClose: v }) {
  const d = kt(c.start), f = kt(c.end), w = c.all_day ? Tt(hn(f, -1)) === Tt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${hn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(d)} – ${Tn(f)}`;
  return z.useEffect(() => {
    const m = (p) => p.key === "Escape" && v();
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": c.title, onClick: (m) => m.target === m.currentTarget && v(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "bar" }),
    /* @__PURE__ */ l.jsx("h2", { children: c.title }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      w
    ] }),
    c.location && /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      c.location
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      c.calendar_name
    ] }),
    s.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "row", children: s.map((m) => /* @__PURE__ */ l.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ l.jsx(pt, { p: m, size: 26 }),
      m.name
    ] }, m.id)) }),
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: v, children: "Done" })
  ] }) });
}
function kp({ api: c, onClose: a }) {
  const s = al(c, !1, "Add this to the family calendar:"), [v, d] = z.useState(""), [f, w] = z.useState(!1), m = f ? [...s.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, p = f ? s.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], k = () => {
    const S = v.trim();
    !S || s.busy || (w(!0), s.send({ text: S }, S), d(""));
  };
  return z.useEffect(() => {
    const S = (N) => N.key === "Escape" && a();
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (S) => S.target === S.currentTarget && a(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ l.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ l.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (S) => {
      S.preventDefault(), k();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        w(!0), s.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: v, onChange: (S) => d(S.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !v.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      m && !s.busy && /* @__PURE__ */ l.jsx(Kr, { text: m.text })
    ] }),
    p.map((S, N) => /* @__PURE__ */ l.jsx(Yr, { l: S, answer: s.answer }, N)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Done" }) })
  ] }) });
}
function jp({ onSave: c, onClose: a }) {
  const [s, v] = z.useState(""), [d, f] = z.useState(""), [w, m] = z.useState(!1);
  z.useEffect(() => {
    const k = (S) => S.key === "Escape" && a();
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, []);
  const p = async () => {
    if (!s.trim() || w) return;
    m(!0);
    const k = await c(s.trim());
    m(!1), k ? f(k) : a();
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (k) => k.target === k.currentTarget && a(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Leave a note" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "Everyone at home sees it: ",
      /* @__PURE__ */ l.jsx("i", { children: "“Out of milk”" }),
      ", ",
      /* @__PURE__ */ l.jsx("i", { children: "“Robin: practice at 5”" }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (k) => {
      k.preventDefault(), p();
    }, children: [
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (k) => v(k.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: w || !s.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Cancel" }) })
  ] }) });
}
function Sp({ data: c, color: a, onStart: s, onClose: v }) {
  var N, L;
  const d = (c.chores ?? []).filter((x) => !x.done), [f, w] = z.useState(((N = d[0]) == null ? void 0 : N.title) ?? ""), [m, p] = z.useState(((L = d[0]) == null ? void 0 : L.people[0]) ?? ""), [k, S] = z.useState(c.zone.minutes[0]);
  return z.useEffect(() => {
    const x = (D) => D.key === "Escape" && v();
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (x) => x.target === x.currentTarget && v(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      c.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ l.jsx("input", { list: "faith-zone-chores", value: f, onChange: (x) => {
        w(x.target.value);
        const D = d.find((O) => O.title === x.target.value);
        D != null && D.people[0] && p(D.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ l.jsx("datalist", { id: "faith-zone-chores", children: d.map((x) => /* @__PURE__ */ l.jsx("option", { value: x.title }, x.title)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ l.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !m, onClick: () => p(""), children: "Everyone" }),
        c.people.map((x) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": m === x.id, onClick: () => p(x.id), children: [
          /* @__PURE__ */ l.jsx(pt, { p: { ...x, color: a.get(x.id) }, size: 26 }),
          x.name
        ] }, x.id))
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ l.jsx("div", { className: "seg", children: c.zone.minutes.map((x) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": k === x, onClick: () => S(x), children: [
        x,
        " min"
      ] }, x)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ l.jsx("button", { onClick: v, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => s({ chore: f.trim(), person: c.people.find((x) => x.id === m), minutes: k, ends: Date.now() + k * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function Np({ z: c, c: a, onDone: s, onStop: v }) {
  const [, d] = z.useState(0);
  z.useEffect(() => {
    const L = setInterval(() => d((x) => x + 1), 1e3);
    return () => clearInterval(L);
  }, []);
  const f = Math.max(0, c.ends - Date.now()), w = c.minutes * 6e4, m = 1 - f / w, p = 120, k = 2 * Math.PI * p, S = Math.floor(f / 6e4), N = Math.floor(f % 6e4 / 1e3);
  return /* @__PURE__ */ l.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${c.chore}`, style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      c.person ? ` · ${c.person.name}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("h2", { children: c.chore }),
    /* @__PURE__ */ l.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: p, className: "track" }),
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: p, style: { stroke: a }, strokeDasharray: `${k * m} ${k}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: c.over ? "Time!" : `${S}:${String(N).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: c.over ? `Time's up for ${c.chore}.` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "primary big", onClick: s, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check-bold" }),
        c.over ? "Finished" : "Done!"
      ] }),
      !c.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: v, children: "Stop the timer" })
    ] })
  ] });
}
function Cp({ api: c, seconds: a, now: s, next: v, onWake: d }) {
  const [f, w] = z.useState(null), [m, p] = z.useState(0), [k, S] = z.useState(""), [N, L] = z.useState("");
  z.useEffect(() => {
    c.call("/api/ha/wall/photos", {}).then((D) => {
      w(D.photos || []), D.error && L(D.error);
    }).catch((D) => {
      w([]), L(Ye(D.message));
    });
  }, []), z.useEffect(() => {
    if (!(f != null && f.length)) return;
    const D = setInterval(() => p((O) => (O + 1) % f.length), a * 1e3);
    return () => clearInterval(D);
  }, [f]), z.useEffect(() => {
    const D = f == null ? void 0 : f[m];
    D && c.call("/api/ha/wall/photo", { id: D.id }).then((O) => S(O.data)).catch(() => p((O) => (O + 1) % (f.length || 1)));
  }, [m, f]), z.useEffect(() => {
    f && !f.length && !N && d();
  }, [f]);
  const x = f == null ? void 0 : f[m];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    k && /* @__PURE__ */ l.jsx("img", { src: k, alt: x ? `A family photo${x.place ? ` in ${x.place}` : ""}${x.taken ? `, ${x.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      v && /* @__PURE__ */ l.jsxs("div", { className: "nextline", children: [
        "Next: ",
        v.title,
        " at ",
        Tn(kt(v.start))
      ] }),
      x && (x.place || x.taken) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [x.place, x.taken ? Wt(x.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      N && /* @__PURE__ */ l.jsx("div", { className: "meta", children: N })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "ghost wake", onClick: d, children: "Back to the calendar" })
  ] });
}
function Ep(c, a, s) {
  const v = c.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(v.width * d)), w = Math.max(1, Math.round(v.height * d));
  (c.width !== f || c.height !== w) && (c.width = f, c.height = w);
  const m = c.getContext("2d");
  m.clearRect(0, 0, f, w), m.lineCap = "round", m.lineJoin = "round";
  for (const p of s ? [...a, s] : a) {
    m.globalCompositeOperation = p.c === "erase" ? "destination-out" : "source-over", m.strokeStyle = p.c === "erase" ? "#000" : p.c, m.lineWidth = Math.max(1, p.w * f / 1e3), m.beginPath(), m.moveTo(p.p[0] * f / 1e3, p.p[1] * w / 1e3), p.p.length === 2 && m.lineTo(p.p[0] * f / 1e3 + 0.1, p.p[1] * w / 1e3);
    for (let k = 2; k < p.p.length; k += 2) m.lineTo(p.p[k] * f / 1e3, p.p[k + 1] * w / 1e3);
    m.stroke();
  }
  m.globalCompositeOperation = "source-over";
}
function _p(c, a, s) {
  const v = c.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((a - v.left) / v.width * 1e3), d((s - v.top) / v.height * 1e3)];
}
const Uu = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Mu = (c) => Uu.some(([a]) => a === c);
function bp({ api: c, config: a }) {
  const s = `faith.home.layout.${c.screen || "mine"}`, [v, d] = z.useState(() => {
    let m = null;
    try {
      m = localStorage.getItem(s);
    } catch {
    }
    return Mu(m) ? m : Mu(a.layout) ? a.layout : "dashboard";
  }), f = (m) => {
    d(m);
    try {
      localStorage.setItem(s, m);
    } catch {
    }
  }, w = a.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: Uu.map(([m, p, k]) => /* @__PURE__ */ l.jsxs("button", { className: v === m ? "on" : "", "aria-pressed": v === m, onClick: () => f(m), title: p, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: k }),
    /* @__PURE__ */ l.jsx("span", { children: p })
  ] }, m)) });
  return v === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    w && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: w }),
    /* @__PURE__ */ l.jsx(qu, { api: c, config: { ...a, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(zp, { api: c, config: a, mode: v, switcher: w });
}
function Tp() {
  const [c, a] = z.useState(/* @__PURE__ */ new Date());
  return z.useEffect(() => {
    const s = setInterval(() => a(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(s);
  }, []), c;
}
function zp({ api: c, config: a, mode: s, switcher: v }) {
  var ve, ce, Pe, ae, J, Q, ue;
  const { data: d, err: f, load: w } = rr(c, "/api/ha/view", {}, 3e4), m = al(c, s === "panel" ? a.speak !== !1 : a.speak === !0), p = Tp(), [k, S] = z.useState(null), [N, L] = z.useState(null), [x, D] = z.useState(!1), [O, A] = z.useState(!1);
  z.useEffect(() => {
    d != null && d.hub || D(!1), A(!1);
  }, [(ve = d == null ? void 0 : d.hub) == null ? void 0 : ve.person.id]), ws(c, d);
  const V = ks(c, d, w), q = !!c.screen && !!d && !d.person;
  z.useEffect(() => {
    q && (d != null && d.can_sign_in) && gs(c).then(S).catch(() => {
    });
  }, [q, d == null ? void 0 : d.can_sign_in, (ce = d == null ? void 0 : d.hub) == null ? void 0 : ce.person.id]);
  const ke = Ku(c, !!(q && (k != null && k.face_scan) && !N && !x && !O), (G) => S((de) => de && de.suggested !== G ? { ...de, suggested: G } : de)), ge = ((Pe = d == null ? void 0 : d.hub) == null ? void 0 : Pe.person) ?? (d == null ? void 0 : d.person) ?? null, ze = (G) => {
    m.busy || m.send({ text: G }, G);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: p.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: p.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Zu(p),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: ge ? ge.name : "Everyone" }),
        "."
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(d != null && d.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          d.pending_approvals,
          " waiting for approval"
        ] }),
        (d == null ? void 0 : d.hub) && V.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          d.hub.person.name,
          " in ",
          V.left,
          "s"
        ] }),
        (d == null ? void 0 : d.hub) && V.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: V.stay, children: "Stay" }),
        ((ae = d == null ? void 0 : d.hub) == null ? void 0 : ae.money) && /* @__PURE__ */ l.jsx("button", { onClick: () => A(!0), children: "Money" }),
        ((J = d == null ? void 0 : d.hub) == null ? void 0 : J.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => D(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => sl(c).then(w), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        q && k && !(d != null && d.hub) && k.people.map((G) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${k.suggested === G.id ? "on" : ""}`, "aria-label": `Sign in as ${G.name}`, "aria-current": k.suggested === G.id ? "true" : void 0, onClick: () => L(G), children: [
          /* @__PURE__ */ l.jsx(pt, { p: G, size: 40, ring: k.suggested === G.id }),
          /* @__PURE__ */ l.jsx("span", { children: k.suggested === G.id ? `${G.name}? Tap` : G.name })
        ] }, G.id)),
        v
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(f) }),
    ke && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: ke }),
    q && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(xs, { api: c }),
    s === "panel" ? /* @__PURE__ */ l.jsx(Pp, { api: c, c: m, data: d, now: p, ask: ze }) : /* @__PURE__ */ l.jsx(Mp, { api: c, c: m, data: d, reload: w }),
    O && ((Q = d == null ? void 0 : d.hub) == null ? void 0 : Q.money) && /* @__PURE__ */ l.jsx(Gu, { api: c, camera: d.hub.money.camera, name: d.hub.person.name, onClose: () => A(!1) }),
    x && ((ue = d == null ? void 0 : d.hub) == null ? void 0 : ue.teach) && /* @__PURE__ */ l.jsx(Yu, { api: c, teach: d.hub.teach, name: d.hub.person.name, onClose: () => D(!1) }),
    N && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(vs, { api: c, people: k, pick: N, onBack: () => L(null), onDone: () => {
      L(null), w();
    } }) })
  ] });
}
const ll = (c, a, s) => c == null ? void 0 : c.cards.find((v) => s ? v.id === s : v.kind === a);
function Pp({ api: c, c: a, data: s, now: v, ask: d }) {
  var D, O, A, V;
  const f = [...a.lines].reverse().find((q) => !q.me && !q.confirm && !q.waiting), w = [...a.lines].reverse().find((q) => q.me), m = a.lines.filter((q) => q.confirm && !q.confirm.done || q.waiting).slice(-2), p = s == null ? void 0 : s.cards.flatMap((q) => q.kind === "schedule" ? q.items ?? [] : []).find((q) => !q.done && Vu(q.time, v)), k = ((D = ll(s, "meals")) == null ? void 0 : D.items) ?? [], S = k.find((q) => /dinner/i.test(q.label ?? "")) ?? k[0], N = ll(s, "", "shopping") ?? ll(s, "checklist"), L = ll(s, "entities"), x = a.rec ? "Listening… tap FAITH to send" : a.busy ? "Thinking…" : a.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: a.mic, disabled: a.busy, "aria-label": a.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(nr, { size: 200, tone: c.dark ? "dark" : "light", state: a.state, level: a.level }) }),
      x && /* @__PURE__ */ l.jsx("div", { className: "hint", children: x }),
      w && !a.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        w.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: f && f.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Kr, { text: f.text }),
        !!((O = f.photos) != null && O.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: f.photos.slice(0, 6) })
      ] }) }),
      m.map((q, ke) => /* @__PURE__ */ l.jsx(Yr, { l: q, answer: a.answer }, ke))
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-panels", children: [
      /* @__PURE__ */ l.jsx(ol, { icon: "mdi:calendar-clock", title: "Next up", onAsk: () => d("What's next today?"), children: p ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("div", { className: "v", children: p.title }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          tr(p.time),
          p.meta ? ` · ${p.meta}` : ""
        ] })
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing else today." }) }),
      /* @__PURE__ */ l.jsx(ol, { icon: "mdi:silverware-fork-knife", title: "Dinner", onAsk: () => d("What's for dinner?"), children: S ? /* @__PURE__ */ l.jsx("div", { className: "v", children: S.title }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Not planned yet." }) }),
      /* @__PURE__ */ l.jsx(ol, { icon: "mdi:cart-outline", title: `Shopping${(A = N == null ? void 0 : N.items) != null && A.length ? ` (${N.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (V = N == null ? void 0 : N.items) != null && V.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        N.items.slice(0, 4).map((q) => q.title).join(", "),
        N.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      L && /* @__PURE__ */ l.jsx(ol, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (L.entities ?? []).slice(0, 3).map((q) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        q.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: q.state })
      ] }, q.entity_id)) }),
      /* @__PURE__ */ l.jsx(Wu, { api: c, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: a, placeholder: "Or type to FAITH" })
  ] });
}
function ol({ icon: c, title: a, onAsk: s, children: v }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: s, "aria-label": `${a}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: c }),
      a
    ] }),
    v
  ] });
}
function Mp({ api: c, c: a, data: s, reload: v }) {
  const [d, f] = z.useState(""), w = z.useRef(null);
  return z.useEffect(() => {
    var m;
    (m = w.current) == null || m.scrollIntoView({ block: "nearest" });
  }, [a.lines]), /* @__PURE__ */ l.jsxs("div", { className: "home-dash", children: [
    /* @__PURE__ */ l.jsxs("section", { className: "home-box home-chat", "aria-label": "Ask FAITH", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          /* @__PURE__ */ l.jsx(nr, { size: 36, tone: c.dark ? "dark" : "light", state: a.state, level: a.level }),
          "Ask FAITH"
        ] }),
        a.lines.length > 0 && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: a.fresh, children: "New" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
        !a.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list." }),
        a.lines.slice(-12).map((m, p) => {
          var k, S;
          return m.confirm || m.waiting ? /* @__PURE__ */ l.jsx(Yr, { l: m, answer: a.answer }, p) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: m.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${m.me ? "me" : "faith"}`, children: m.me ? m.text : /* @__PURE__ */ l.jsx(Kr, { text: m.text }) }),
            !!((k = m.photos) != null && k.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: m.photos }),
            !!((S = m.tools) != null && S.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(m.tools.map(Xu))].map((N) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: N }, N)) })
          ] }, p);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: w })
      ] }),
      /* @__PURE__ */ l.jsx(ul, { c: a })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((s == null ? void 0 : s.cards) ?? []).map((m) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(Qu, { c: m, api: c, can: !!(s != null && s.can_approve), reload: v, say: f }) }, m.id)),
      /* @__PURE__ */ l.jsx(Wu, { api: c }),
      s && !s.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const Lu = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function Lp(c, a) {
  const [s, v] = z.useState(null), [d, f] = z.useState(""), w = z.useRef(void 0), m = z.useRef(void 0), p = z.useCallback(async (k = !1) => {
    try {
      const S = !k && m.current === a, N = await c.call("/api/ha/whiteboard", { ...a ? { board: a } : {}, ...S && w.current !== void 0 ? { since: w.current } : {} });
      if (f(""), N.board.unchanged) return;
      w.current = N.board.version, m.current = a, v({ boards: N.boards, board: { ...N.board, strokes: N.board.strokes ?? [] } });
    } catch (S) {
      f(Ye(S.message));
    }
  }, [c, a]);
  return z.useEffect(() => {
    p(!0);
    const k = setInterval(() => {
      document.hidden || p();
    }, 4e3);
    return () => clearInterval(k);
  }, [p]), { view: s, setView: v, err: d, load: p, ver: w };
}
function Bu({ strokes: c, draw: a, label: s }) {
  const v = z.useRef(null), d = z.useRef(null), f = z.useCallback(() => {
    v.current && Ep(v.current, c, d.current);
  }, [c]);
  z.useEffect(() => {
    f();
    const p = new ResizeObserver(f);
    return v.current && p.observe(v.current), () => p.disconnect();
  }, [f]);
  const w = (p) => _p(v.current, p.clientX, p.clientY), m = a ? {
    onPointerDown: (p) => {
      p.currentTarget.setPointerCapture(p.pointerId), d.current = { c: a.pen, w: a.pen === "erase" ? a.size * 3 : a.size, p: w(p) }, f();
    },
    onPointerMove: (p) => {
      const k = d.current;
      if (!k) return;
      const [S, N] = w(p), L = k.p.length;
      Math.abs(S - k.p[L - 2]) + Math.abs(N - k.p[L - 1]) < 3 || L >= 8e3 || (k.p.push(S, N), f());
    },
    onPointerUp: () => {
      const p = d.current;
      d.current = null, p && a.onLine(p);
    },
    onPointerCancel: () => {
      d.current = null, f();
    }
  } : {};
  return /* @__PURE__ */ l.jsx("canvas", { ref: v, className: `wb-canvas ${a ? "draw" : ""}`, role: "img", "aria-label": s, ...m });
}
function Wu({ api: c, small: a }) {
  var k;
  const [s, v] = z.useState(!1), [d, f] = z.useState(), w = Lp(c, d);
  if (w.err && !w.view) return null;
  const m = (k = w.view) == null ? void 0 : k.board, p = (m == null ? void 0 : m.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${a ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          w.view && w.view.boards.length > 1 ? `Whiteboard: ${m == null ? void 0 : m.name}` : "Whiteboard"
        ] }),
        !a && /* @__PURE__ */ l.jsxs("button", { onClick: () => v(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => v(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(Bu, { strokes: p, label: p.length ? `The whiteboard, ${p.length} lines` : "The whiteboard, empty" }) })
    ] }),
    s && /* @__PURE__ */ l.jsx(Ip, { api: c, b: w, pick: d, setPick: f, onClose: () => v(!1) })
  ] });
}
function Ip({ api: c, b: a, pick: s, setPick: v, onClose: d }) {
  var O;
  const [f, w] = z.useState(Lu[0][0]), [m, p] = z.useState(4), [k, S] = z.useState(""), N = (O = a.view) == null ? void 0 : O.board, L = (N == null ? void 0 : N.strokes) ?? [], x = async (A, V) => {
    if (N)
      try {
        await c.call(`/api/ha/whiteboard/${A}`, { board: N.id }), S(V), await a.load(!0);
      } catch (q) {
        S(Ye(q.message));
      }
  }, D = async (A) => {
    if (N) {
      a.setView((V) => V && { ...V, board: { ...V.board, strokes: [...V.board.strokes ?? [], A] } });
      try {
        const V = await c.call("/api/ha/whiteboard/strokes", { board: N.id, stroke: A });
        a.ver.current = V.version;
      } catch (V) {
        S(Ye(V.message)), await a.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      a.view && a.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: s ?? (N == null ? void 0 : N.id), onChange: (A) => v(A.target.value), children: a.view.boards.map((A) => /* @__PURE__ */ l.jsx("option", { value: A.id, children: A.name }, A.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        Lu.map(([A, V]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === A, "aria-label": V, className: `pen ${f === A ? "on" : ""}`, onClick: () => w(A), children: /* @__PURE__ */ l.jsx("span", { style: { background: A } }) }, A)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => w("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([A, V]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": m === A, className: m === A ? "on" : "", onClick: () => p(A), children: V }, A)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-right", children: [
        /* @__PURE__ */ l.jsxs("button", { onClick: () => x("undo", "Took off the last line."), disabled: !L.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:undo" }),
          "Undo"
        ] }),
        N != null && N.can_restore && !L.length ? /* @__PURE__ */ l.jsxs("button", { onClick: () => x("restore", "Brought it back."), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:restore" }),
          "Bring it back"
        ] }) : /* @__PURE__ */ l.jsxs("button", { onClick: () => x("clear", "Cleared. Bring it back with the button if that was a mistake."), disabled: !L.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:delete-outline" }),
          "Clear"
        ] }),
        /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": "Close the whiteboard", onClick: d, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: k }),
    a.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: a.err }),
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: N && /* @__PURE__ */ l.jsx(Bu, { strokes: L, draw: { pen: f, size: m, onLine: D }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const Dp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, Rp = (c) => c.split(/\s+/).map((a) => a[0]).join("").slice(0, 2).toUpperCase(), pt = ({ p: c, size: a = 40, ring: s }) => {
  const v = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: a, height: a, fontSize: a * 0.36, background: c.color || "var(--fc-accent)", color: fs(c.color) }, children: Rp(c.name) });
  return s ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: v }) : v;
};
function fs(c) {
  const a = /^#?([0-9a-f]{6})$/i.exec(c || "");
  if (!a) return;
  const s = (d) => {
    const f = parseInt(a[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, v = 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4);
  return (v + 0.05) / 0.0625 > 1.05 / (v + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ye = (c) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(c) ? "FAITH isn't answering. Check that its container is running." : c;
function tr(c) {
  if (!c) return "";
  if (/^\d{2}:\d{2}$/.test(c)) {
    const [a, s] = c.split(":").map(Number);
    return new Date(2e3, 0, 1, a, s).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(c)) {
    const a = /* @__PURE__ */ new Date(`${c}T12:00:00`), s = Math.round((new Date(a.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return s === 0 ? "Today" : s === 1 ? "Tomorrow" : a.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return c;
}
function Kr({ text: c }) {
  const a = (f) => f.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((w, m) => /^(\*\*|__).+\1$/.test(w) ? /* @__PURE__ */ l.jsx("b", { children: w.slice(2, -2) }, m) : /^\*.+\*$/.test(w) ? /* @__PURE__ */ l.jsx("i", { children: w.slice(1, -1) }, m) : /^`.+`$/.test(w) ? /* @__PURE__ */ l.jsx("code", { children: w.slice(1, -1) }, m) : w), s = [];
  let v = [];
  const d = () => {
    v.length && s.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: v }, `l${s.length}`)), v = [];
  };
  return c.split(`
`).forEach((f, w) => {
    const m = f.replace(/^#{1,6}\s+/, ""), p = m.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (p) {
      v.push(/* @__PURE__ */ l.jsx("li", { children: a(p[1]) }, w));
      return;
    }
    d(), s.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      a(m),
      `
`
    ] }, w));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: s });
}
const Vu = (c, a = /* @__PURE__ */ new Date()) => {
  if (!c || !/^\d{2}:\d{2}$/.test(c)) return !0;
  const [s, v] = c.split(":").map(Number);
  return s * 60 + v >= a.getHours() * 60 + a.getMinutes();
};
function rr(c, a, s = {}, v = 6e4) {
  const [d, f] = z.useState(null), [w, m] = z.useState(""), p = z.useCallback(() => c.call(a, s).then((k) => {
    f(k), m("");
  }).catch((k) => m(k.message)), [c, a, JSON.stringify(s)]);
  return z.useEffect(() => {
    p();
    const k = setInterval(p, v), S = (N) => {
      var x;
      const L = (x = N.detail) == null ? void 0 : x.screen;
      (!L || L === c.screen) && p();
    };
    return window.addEventListener("faith-hub-changed", S), () => {
      clearInterval(k), window.removeEventListener("faith-hub-changed", S);
    };
  }, [p, v]), { data: d, err: w, load: p };
}
function Ap({ api: c, items: a, can: s, onDone: v, say: d }) {
  const f = (w, m) => c.call(`/api/ha/approvals/${w}`, { approve: m }).then((p) => {
    d(p.text), v();
  }).catch((p) => d(Ye(p.message)));
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("ul", { children: a.map((w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ l.jsx("div", { children: w.summary }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          "Asked by ",
          w.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      s && /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ l.jsx("button", { className: "primary", "aria-label": `Approve: ${w.summary}`, onClick: () => f(w.id, !0), children: "Approve" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Deny: ${w.summary}`, onClick: () => f(w.id, !1), children: "Deny" })
      ] })
    ] }, w.id)) }),
    !s && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function Qu({ c, api: a, can: s, reload: v, say: d }) {
  var k;
  const f = (S) => a.call("/api/ha/shopping/done", { args: { item: S } }).then((N) => {
    d(N.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), v();
  }).catch((N) => d(Ye(N.message))), w = c.items ?? [];
  let m;
  c.error ? m = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ye(c.error) }) : c.empty ? m = /* @__PURE__ */ l.jsx("div", { className: "empty", children: c.empty }) : c.kind === "schedule" ? m = /* @__PURE__ */ l.jsx("ul", { children: w.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsx("span", { className: "time", children: tr(S.time) }),
    /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ l.jsx("div", { children: S.title }),
      S.meta && /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.meta })
    ] })
  ] }, N)) }) : c.kind === "meals" ? m = /* @__PURE__ */ l.jsx("ul", { children: w.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsxs("span", { className: "label grow", children: [
      S.label,
      S.time && tr(S.time) !== "Today" ? ` · ${tr(S.time)}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("span", { children: S.title })
  ] }, N)) }) : c.kind === "checklist" || c.kind === "list" ? m = /* @__PURE__ */ l.jsx("ul", { children: w.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    c.kind === "checklist" && /* @__PURE__ */ l.jsx("button", { className: "tick", "aria-label": `Tick ${S.title} off the list`, onClick: () => f(S.title), children: /* @__PURE__ */ l.jsx("span", { className: `check ${S.done ? "done" : ""}` }) }),
    /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
      S.label && /* @__PURE__ */ l.jsxs("span", { className: "label", children: [
        S.label,
        " "
      ] }),
      S.title
    ] }),
    (S.meta || S.time) && /* @__PURE__ */ l.jsx("span", { className: "meta", children: S.meta || tr(S.time) })
  ] }, N)) }) : c.kind === "entities" ? m = /* @__PURE__ */ l.jsx("div", { className: "tiles", children: (c.entities ?? []).map((S) => /* @__PURE__ */ l.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.name }),
    /* @__PURE__ */ l.jsx("div", { className: "v", children: S.state })
  ] }, S.entity_id)) }) : c.kind === "approvals" ? m = /* @__PURE__ */ l.jsx(Ap, { api: a, items: c.approvals ?? [], can: s, onDone: v, say: d }) : m = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: c.text });
  const p = c.kind === "checklist" ? w.length : c.kind === "approvals" ? (k = c.approvals) == null ? void 0 : k.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: Dp[c.id] || "mdi:note-text-outline" }),
      c.title,
      p ? /* @__PURE__ */ l.jsx("span", { className: "count", children: p }) : null
    ] }),
    m
  ] });
}
function Fp({ api: c, layout: a, onDone: s }) {
  const v = a.available, [d, f] = z.useState([...a.order, ...v.map((x) => x.id).filter((x) => !a.order.includes(x))]), [w, m] = z.useState(a.hidden), [p, k] = z.useState(""), S = (x) => {
    var D;
    return ((D = v.find((O) => O.id === x)) == null ? void 0 : D.title) ?? x;
  }, N = (x, D) => f((O) => {
    const A = [...O], V = x + D;
    return V < 0 || V >= A.length ? O : ([A[x], A[V]] = [A[V], A[x]], A);
  }), L = (x) => c.call("/api/ha/prefs/cards", x).then(s).catch((D) => k(D.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((x, D) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !w.includes(x), onChange: (O) => m((A) => O.target.checked ? A.filter((V) => V !== x) : [...A, x]) }),
        "Show ",
        S(x)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(x)} up`, disabled: D === 0, onClick: () => N(D, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(x)} down`, disabled: D === d.length - 1, onClick: () => N(D, 1), children: "↓" })
    ] }, x)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => L({ order: d, hidden: w }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: s, children: "Cancel" }),
      a.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => L({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: p })
  ] });
}
function $p({ api: c, config: a }) {
  var S;
  const { data: s, err: v, load: d } = rr(c, "/api/ha/view", a.cards ? { cards: a.cards } : {}), [f, w] = z.useState(!1), [m, p] = z.useState("");
  if (v) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }) });
  if (!s) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const k = s.person ? `${s.person.name}'s` : "The family's";
  return f && s.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Fp, { api: c, layout: s.layout, onDone: () => {
    w(!1), d();
  } }) }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    a.title !== "" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((S = s.layout) == null ? void 0 : S.can_arrange) && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => w(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hello", children: a.title ?? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        k,
        " ",
        /* @__PURE__ */ l.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    a.show_apps !== !1 && s.apps.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "section", children: /* @__PURE__ */ l.jsx("div", { className: "apps", children: s.apps.map((N) => /* @__PURE__ */ l.jsxs("a", { href: N.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ l.jsx("span", { children: N.icon || "↗" }),
      N.name
    ] }, N.id)) }) }),
    s.cards.map((N) => /* @__PURE__ */ l.jsx(Qu, { c: N, api: c, can: s.can_approve, reload: d, say: p }, N.id)),
    !s.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: m })
  ] });
}
const gs = (c) => c.call("/api/ha/hub/people");
function vs({ api: c, people: a, pick: s, onBack: v, onDone: d }) {
  const [f, w] = z.useState(""), [m, p] = z.useState(""), k = async (N) => {
    p("");
    try {
      const L = await c.call("/api/ha/hub/signin", N);
      hs(c.screen, L.hub_session), d();
    } catch (L) {
      p(L.message), w("");
    }
  }, S = (N) => w((L) => (L + N).slice(0, 8));
  return z.useEffect(() => {
    const N = (L) => {
      const x = L.composedPath()[0];
      if (!(x && /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName))) {
        if (/^[0-9]$/.test(L.key)) S(L.key);
        else if (L.key === "Backspace") w((D) => D.slice(0, -1));
        else if (L.key === "Enter")
          f.length >= 4 && k({ person: s.id, pin: f });
        else if (L.key === "Escape") v();
        else return;
        L.preventDefault();
      }
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [f, s.id]), /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx(pt, { p: s, size: 44 }),
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: v, children: "Back" })
    ] }),
    (a == null ? void 0 : a.face_unlock) && a.suggested === s.id && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ l.jsx("div", { className: "dots", role: "status", "aria-label": `${f.length} digit${f.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, f.length) }, (N, L) => /* @__PURE__ */ l.jsx("span", { className: L < f.length ? "on" : "" }, L)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((N) => /* @__PURE__ */ l.jsx("button", { onClick: () => S(N), children: N }, N)),
      /* @__PURE__ */ l.jsx("button", { onClick: () => w(f.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => S("0"), children: "0" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: f.length < 4, onClick: () => k({ person: s.id, pin: f }), children: "OK" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: m })
  ] });
}
function xs({ api: c }) {
  const [a, s] = z.useState(""), [v, d] = z.useState(""), [f, w] = z.useState(!1), m = (k) => {
    k.length !== 6 || f || (w(!0), d(""), c.call("/api/ha/hub/pair", { code: k }).then((S) => cp(c.screen, S.device_token)).catch((S) => {
      d(S.message), s("");
    }).finally(() => w(!1)));
  }, p = (k) => {
    const S = k.replace(/\D/g, "").slice(0, 6);
    s(S), S.length === 6 && m(S);
  };
  return /* @__PURE__ */ l.jsxs("form", { className: "pair", onSubmit: (k) => {
    k.preventDefault(), m(a);
  }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx(nr, { size: 64, tone: c.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ l.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ l.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ l.jsx("b", { children: c.screen }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (k, S) => /* @__PURE__ */ l.jsx("span", { className: S < a.length ? "on" : S === a.length ? "next" : "", children: a[S] ?? "" }, S)),
      /* @__PURE__ */ l.jsx("input", { value: a, onChange: (k) => p(k.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: f })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "primary pair-go", type: "submit", disabled: a.length !== 6 || f, children: f ? "Pairing…" : "Pair" }),
    v ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: v }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function ys(c) {
  const a = z.useRef(null), [s, v] = z.useState("");
  return z.useEffect(() => {
    var m;
    if (!c) return;
    let f = null, w = !1;
    return (m = navigator.mediaDevices) == null || m.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((p) => {
      if (w) {
        p.getTracks().forEach((S) => S.stop());
        return;
      }
      f = p;
      const k = document.createElement("video");
      k.muted = !0, k.playsInline = !0, k.srcObject = p, k.play().catch(() => {
      }), a.current = k, v("");
    }).catch(() => v("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      w = !0, f == null || f.getTracks().forEach((p) => p.stop()), a.current = null;
    };
  }, [c]), { grab: z.useCallback(() => {
    const f = a.current;
    if (!f || !f.videoWidth) return null;
    const w = Math.min(1, 640 / f.videoWidth), m = document.createElement("canvas");
    return m.width = Math.round(f.videoWidth * w), m.height = Math.round(f.videoHeight * w), m.getContext("2d").drawImage(f, 0, 0, m.width, m.height), m.toDataURL("image/jpeg", 0.8);
  }, []), err: s };
}
function Ku(c, a, s) {
  const v = ys(a);
  return z.useEffect(() => {
    if (!a) return;
    let d = !1;
    const w = setInterval(async () => {
      if (d || document.hidden) return;
      const m = v.grab();
      if (m) {
        d = !0;
        try {
          const p = await c.call("/api/ha/hub/face", { image: m });
          s(p.suggested ?? null);
        } catch {
        }
        d = !1;
      }
    }, 4e3);
    return () => clearInterval(w);
  }, [a, v.grab]), v.err;
}
function Yu({ api: c, teach: a, name: s, onClose: v }) {
  const [d, f] = z.useState(""), [w, m] = z.useState(null), [p, k] = z.useState(!1), S = ys(a.face), N = async () => {
    f("Look at the screen…"), k(!0);
    let x = 0;
    try {
      for (let D = 0; D < 3; D++) {
        await new Promise((A) => setTimeout(A, 900));
        const O = S.grab();
        if (!O) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          x = (await c.call("/api/ha/hub/teach", { kind: "face", image: O })).samples, f(`Got it (${D + 1} of 3). Turn your head a little.`);
        } catch (A) {
          f(A.message);
          return;
        }
      }
      f(`Thanks, ${s}. FAITH has ${x} pictures of your face (only numbers, never the photo).`);
    } finally {
      k(!1);
    }
  }, L = async () => {
    if (w) {
      w.stop(), m(null);
      return;
    }
    try {
      const x = await navigator.mediaDevices.getUserMedia({ audio: !0 }), D = new MediaRecorder(x), O = [];
      D.ondataavailable = (A) => A.data.size && O.push(A.data), D.onstop = async () => {
        x.getTracks().forEach((V) => V.stop());
        const A = new Blob(O, { type: D.mimeType || "audio/webm" });
        try {
          const V = await c.call("/api/ha/hub/teach", { kind: "voice", audio: js(new Uint8Array(await A.arrayBuffer())), mime: A.type.split(";")[0] });
          f(`Saved. FAITH has ${V.samples} recording${V.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (V) {
          f(V.message);
        }
      }, D.start(), m(D), f("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      f("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Teach FAITH ",
        s
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        w == null || w.stop(), m(null), v();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    a.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: N, disabled: !!w || p, children: p ? "Taking photos…" : "Teach my face" }),
    a.face && S.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: S.err }),
    a.voice && /* @__PURE__ */ l.jsx("button", { onClick: L, disabled: p, children: w ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function Gu({ api: c, camera: a, name: s, onClose: v }) {
  const [d, f] = z.useState("Look at the camera…"), [w, m] = z.useState(!1), [p, k] = z.useState(0), S = ys(a), N = z.useRef(v);
  return N.current = v, z.useEffect(() => {
    let L = !1;
    const x = (D) => new Promise((O) => setTimeout(O, D));
    return m(!1), f("Look at the camera…"), (async () => {
      let D = "The camera isn't ready. Try again in a moment.";
      for (let O = 0; O < 4 && !L; O++) {
        await x(O || p ? 1700 : 1e3);
        const A = a ? S.grab() : void 0;
        if (!(L || A === null))
          try {
            const V = await c.call("/api/ha/money", a ? { image: A } : {});
            if (L) return;
            N.current(), window.location.assign(V.url);
            return;
          } catch (V) {
            if (D = V.message, !/can't see|wait a moment/.test(D)) break;
          }
      }
      L || (f(D), m(!0));
    })(), () => {
      L = !0;
    };
  }, [p]), /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Open your money", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Money" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: v, children: "Cancel" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: w ? "err" : "meta", role: "status", "aria-live": "polite", children: S.err || d }),
    w && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k((L) => L + 1), children: "Try again" }),
    /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
      "Only ",
      s,
      "'s face opens this, every time. It's for looking only, and it closes when you go back or walk away."
    ] })
  ] }) });
}
function ws(c, a) {
  var v;
  const s = z.useRef(0);
  z.useEffect(() => {
    if (!(a != null && a.hub)) return;
    const d = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), c.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(v = a == null ? void 0 : a.hub) == null ? void 0 : v.person.id]), z.useEffect(() => {
    a && !a.hub && a.household && c.screen && Fu(c.screen) && hs(c.screen, null);
  }, [a]);
}
function ks(c, a, s) {
  var m, p;
  const [v, d] = z.useState(0), [, f] = z.useState(0);
  z.useEffect(() => {
    d(a != null && a.hub ? Date.now() + a.hub.remaining_seconds * 1e3 : 0);
  }, [(m = a == null ? void 0 : a.hub) == null ? void 0 : m.remaining_seconds, (p = a == null ? void 0 : a.hub) == null ? void 0 : p.person.id]), z.useEffect(() => {
    if (!v) return;
    const k = setInterval(() => f((S) => S + 1), 1e3);
    return () => clearInterval(k);
  }, [v]);
  const w = v ? Math.max(0, Math.round((v - Date.now()) / 1e3)) : 1 / 0;
  return { soon: w <= 20, left: w, stay: () => c.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const sl = async (c) => {
  await c.call("/api/ha/hub/signout").catch(() => {
  }), hs(c.screen, null);
};
function Op({ api: c }) {
  const { data: a, err: s, load: v } = rr(c, "/api/ha/view", { cards: [] }, 1e4), [d, f] = z.useState(null), [w, m] = z.useState(null), [p, k] = z.useState("");
  ws(c, a);
  const S = ks(c, a, v);
  return c.screen ? s ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(s) }) }) : a ? a.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(pt, { p: a.hub.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: a.hub.person.name }),
      /* @__PURE__ */ l.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        S.soon ? ` · signing out in ${S.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
      S.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: S.stay, children: "Stay" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => sl(c), children: "Sign out" })
    ] })
  ] }) }) : a.person ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(pt, { p: a.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: a.person.name }),
      /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : a.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(xs, { api: c }) }) : w ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(vs, { api: c, people: d, pick: w, onBack: () => m(null), onDone: () => {
    m(null), f(null);
  } }) }) : d ? /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => f(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "people", children: d.people.map((N) => /* @__PURE__ */ l.jsxs("button", { className: `person ${d.suggested === N.id ? "suggested" : ""}`, onClick: () => m(N), children: [
      /* @__PURE__ */ l.jsx(pt, { p: N, size: 52 }),
      N.name
    ] }, N.id)) })
  ] }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => gs(c).then((N) => {
        f(N);
        const L = N.people.find((x) => x.id === N.suggested);
        L && m(L);
      }).catch((N) => k(N.message)), children: "Sign in" }) })
    ] }),
    p && /* @__PURE__ */ l.jsx("div", { className: "err", children: p })
  ] }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ l.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const Hp = [
  [/get_day|tasks|calendar_events/, "Checked the calendar"],
  [/calendar_add/, "Calendar"],
  [/chores/, "Looked at chores"],
  [/^meals$|meal_plan/, "Meal plan"],
  [/recipe/, "Recipes"],
  [/shopping/, "Shopping list"],
  [/home_/, "The house"],
  [/memory_|context_for|wiki|notes/, "The wiki"],
  [/points|reward/, "Points"],
  [/skill_load/, "Used a skill"],
  [/message_send/, "Sent a message"],
  [/hermes|studio/, "Hermes"],
  [/coinpile/, "Money"],
  [/^photos_/, "Photos"]
], Xu = (c) => {
  var a;
  return ((a = Hp.find(([s]) => s.test(c))) == null ? void 0 : a[1]) ?? c.replace(/_/g, " ");
};
let Up;
const bn = () => Up ?? (Up = new AudioContext()), Bp = (c) => {
  const a = new Uint8Array(c.fftSize);
  c.getByteTimeDomainData(a);
  let s = 0;
  for (const v of a) s += ((v - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / a.length) * 4);
}, js = (c) => {
  let a = "";
  for (let s = 0; s < c.length; s += 32768) a += String.fromCharCode(...c.subarray(s, s + 32768));
  return btoa(a);
};
function al(c, a, s = "") {
  const [v, d] = z.useState([]), [f, w] = z.useState(!1), [m, p] = z.useState(null), [k, S] = z.useState(!1), [N, L] = z.useState(0), x = z.useRef(null), D = z.useRef(null), O = z.useRef(null), A = z.useCallback(() => {
    x.current = null, c.call("/api/ha/chat/history").then((ae) => {
      x.current = ae.conversation_id, d(ae.messages.map((J) => ({ me: J.role === "user", text: J.content })));
    }).catch(() => d([]));
  }, [c]);
  z.useEffect(() => {
    A();
    const ae = (J) => {
      var Q;
      ((Q = J.detail) == null ? void 0 : Q.screen) === c.screen && A();
    };
    return window.addEventListener("faith-hub-changed", ae), () => window.removeEventListener("faith-hub-changed", ae);
  }, [A]);
  const [, V] = z.useState(0);
  z.useEffect(() => {
    if (!N) return;
    const ae = setTimeout(() => V((J) => J + 1), 3100);
    return () => clearTimeout(ae);
  }, [N]), z.useEffect(() => () => {
    var ae;
    (ae = O.current) == null || ae.pause();
  }, []);
  const q = async (ae) => {
    var J;
    try {
      const Q = await c.call("/api/ha/speak", { text: ae });
      (J = O.current) == null || J.pause();
      const ue = new Audio(`data:${Q.mime};base64,${Q.audio}`), G = bn().createAnalyser();
      G.fftSize = 512, bn().createMediaElementSource(ue).connect(G), G.connect(bn().destination), O.current = ue, D.current = G, S(!0);
      const de = () => {
        O.current === ue && (D.current = null, S(!1));
      };
      ue.onended = de, ue.onerror = de, await bn().resume(), await ue.play();
    } catch {
      D.current = null, S(!1);
    }
  }, ke = async (ae, J) => {
    w(!0), d((Q) => [...Q, ...J ? [{ me: !0, text: J }] : [], { text: "…" }]);
    try {
      const Q = await c.call("/api/ha/chat", { ...ae, ...s ? { lead: s } : {}, conversation_id: x.current });
      x.current = Q.conversation_id, d((ue) => {
        var G;
        return [
          ...ue.slice(0, -1),
          ...Q.heard ? [{ me: !0, text: Q.heard + (Q.speaker ? ` (${Q.speaker.name}${Q.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...Q.confirms.map((de) => ({ text: "", confirm: de })),
          ...Q.approvals.map((de) => ({ text: "", waiting: de.summary })),
          { text: Q.text, tools: Q.tools, photos: (G = Q.photos) != null && G.length ? Q.photos : void 0 }
        ];
      }), L(Date.now()), a && Q.text && q(Q.text);
    } catch (Q) {
      d((ue) => [...ue.slice(0, -1), { text: Ye(Q.message) === Q.message ? `Sorry, that didn't work: ${Q.message}` : Ye(Q.message) }]);
    } finally {
      w(!1);
    }
  }, ge = async () => {
    var ae;
    if (m) {
      m.stop(), p(null);
      return;
    }
    (ae = O.current) == null || ae.pause(), D.current = null, S(!1);
    try {
      const J = await navigator.mediaDevices.getUserMedia({ audio: !0 }), Q = new MediaRecorder(J), ue = [];
      try {
        const G = bn().createAnalyser();
        G.fftSize = 512, bn().createMediaStreamSource(J).connect(G), D.current = G, bn().resume();
      } catch {
      }
      Q.ondataavailable = (G) => G.data.size && ue.push(G.data), Q.onstop = async () => {
        J.getTracks().forEach((de) => de.stop()), D.current = null;
        const G = new Blob(ue, { type: Q.mimeType || "audio/webm" });
        ke({ audio: js(new Uint8Array(await G.arrayBuffer())), mime: G.type.split(";")[0] }, "");
      }, Q.start(), p(Q);
    } catch {
      d((J) => [...J, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, ze = (ae, J) => c.call(`/api/ha/confirm/${ae}`, { approve: J }).then((Q) => d((ue) => ue.map((G) => {
    var de;
    return ((de = G.confirm) == null ? void 0 : de.id) === ae ? { ...G, confirm: { ...G.confirm, done: Q.text } } : G;
  }))).catch((Q) => d((ue) => [...ue, { text: Q.message }])), ve = z.useCallback(() => D.current ? Bp(D.current) : void 0, []), ce = m ? "listening" : f ? "thinking" : k || !a && Date.now() - N < 3e3 ? "speaking" : "idle";
  return { lines: v, busy: f, rec: m, state: ce, level: ve, send: ke, mic: ge, answer: ze, fresh: () => {
    x.current = null, d([]);
  } };
}
function cl({ api: c, photos: a }) {
  const [s, v] = z.useState({});
  z.useEffect(() => {
    let f = !0;
    for (const w of a) c.call("/api/ha/photo", { source: w.source, id: w.id }).then((m) => f && v((p) => ({ ...p, [w.id]: m.data_url }))).catch(() => {
    });
    return () => {
      f = !1;
    };
  }, [a.map((f) => f.id).join()]);
  const d = (f) => {
    var w;
    return [f.kind === "video" ? "Video" : "Photo", f.taken && `from ${f.taken.slice(0, 10)}`, f.place && `in ${f.place}`, ((w = f.people) == null ? void 0 : w.length) && `with ${f.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ l.jsx("div", { className: "photos", children: a.map((f) => /* @__PURE__ */ l.jsxs("a", { href: f.link, target: "_blank", rel: "noreferrer", "aria-label": `${d(f)}. Opens in Immich.`, title: d(f), children: [
    s[f.id] ? /* @__PURE__ */ l.jsx("img", { src: s[f.id], alt: "" }) : /* @__PURE__ */ l.jsx("span", { className: "ph" }),
    f.kind === "video" && /* @__PURE__ */ l.jsx("span", { className: "vid", children: "Video" })
  ] }, f.id)) });
}
function Yr({ l: c, answer: a }) {
  return c.confirm ? /* @__PURE__ */ l.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ l.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ l.jsx("b", { children: c.confirm.summary })
    ] }),
    c.confirm.done ? /* @__PURE__ */ l.jsx("div", { className: "meta", children: c.confirm.done }) : /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => a(c.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => a(c.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ l.jsx("div", { className: "box wait", children: /* @__PURE__ */ l.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ l.jsx("b", { children: c.waiting })
  ] }) });
}
const Wp = 28e6;
async function Vp(c) {
  var d;
  const a = await createImageBitmap(c), s = Math.min(1, 1600 / Math.max(a.width, a.height)), v = document.createElement("canvas");
  return v.width = Math.round(a.width * s), v.height = Math.round(a.height * s), v.getContext("2d").drawImage(a, 0, 0, v.width, v.height), (d = a.close) == null || d.call(a), v.toDataURL("image/jpeg", 0.85);
}
function ul({ c, placeholder: a = "Ask FAITH" }) {
  const [s, v] = z.useState(""), [d, f] = z.useState(null), [w, m] = z.useState(""), p = z.useRef(null), k = async (N) => {
    if (m(""), !!N)
      try {
        if (N.type.startsWith("video/")) {
          if (N.size > Wp) {
            m("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: js(new Uint8Array(await N.arrayBuffer())), mime: N.type, name: N.name });
        } else f({ kind: "photo", data: await Vp(N) });
      } catch {
        m("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const N = s.trim();
    if (!N && !d || c.busy) return;
    const L = { text: N };
    (d == null ? void 0 : d.kind) === "photo" && (L.image = d.data), (d == null ? void 0 : d.kind) === "video" && (L.video = d.data, L.video_mime = d.mime), c.send(L, d ? `${d.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${N ? `: ${N}` : ""}` : N), v(""), f(null);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    (d || w) && /* @__PURE__ */ l.jsxs("div", { className: "attached", role: "status", children: [
      (d == null ? void 0 : d.kind) === "photo" && /* @__PURE__ */ l.jsx("img", { src: d.data, alt: "The photo you're sending" }),
      (d == null ? void 0 : d.kind) === "video" && /* @__PURE__ */ l.jsxs("span", { children: [
        "🎞️ ",
        d.name
      ] }),
      w && /* @__PURE__ */ l.jsx("span", { children: w }),
      d && /* @__PURE__ */ l.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => f(null), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (N) => {
      N.preventDefault(), S();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: c.rec ? "rec" : "", title: c.rec ? "Stop and send" : "Talk", "aria-label": c.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!c.rec, disabled: c.busy, onClick: c.mic, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: c.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: c.busy || !!c.rec, onClick: () => {
        var N;
        return (N = p.current) == null ? void 0 : N.click();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ l.jsx("input", { ref: p, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (N) => {
        var L;
        k((L = N.target.files) == null ? void 0 : L[0]), N.target.value = "";
      } }),
      /* @__PURE__ */ l.jsx("input", { value: s, onChange: (N) => v(N.target.value), "aria-label": "Message to FAITH", placeholder: c.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : a }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: c.busy || !s.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Qp({ api: c, config: a }) {
  const s = al(c, a.speak === !0), v = z.useRef(null);
  return z.useEffect(() => {
    var d;
    (d = v.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx(nr, { className: "emblem", size: 56, tone: c.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((d, f) => {
        var w, m;
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(Yr, { l: d, answer: s.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Kr, { text: d.text }) }),
          !!((w = d.photos) != null && w.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: d.photos }),
          !!((m = d.tools) != null && m.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(Xu))].map((p) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: p }, p)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: v })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: s })
  ] });
}
const Zu = (c) => c.getHours() < 5 ? "Good night" : c.getHours() < 12 ? "Good morning" : c.getHours() < 18 ? "Good afternoon" : "Good evening";
function qu({ api: c, config: a }) {
  var J, Q, ue, G, de, De, Se, ye, H, b;
  const { data: s, err: v, load: d } = rr(c, "/api/ha/view", { cards: a.cards ?? ["today"] }, 3e4), f = al(c, a.speak !== !1), [w, m] = z.useState(/* @__PURE__ */ new Date()), [p, k] = z.useState(null), [S, N] = z.useState(null), [L, x] = z.useState(!1), [D, O] = z.useState(!1);
  z.useEffect(() => {
    const C = setInterval(() => m(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(C);
  }, []), z.useEffect(() => {
    s != null && s.hub || x(!1), O(!1);
  }, [(J = s == null ? void 0 : s.hub) == null ? void 0 : J.person.id]), ws(c, s);
  const A = ks(c, s, d), V = !!c.screen && !!s && !s.person;
  z.useEffect(() => {
    V && (s != null && s.can_sign_in) && gs(c).then(k).catch(() => {
    });
  }, [V, s == null ? void 0 : s.can_sign_in, (Q = s == null ? void 0 : s.hub) == null ? void 0 : Q.person.id]);
  const q = Ku(c, !!(V && (p != null && p.face_scan) && !S && !L && !D), (C) => k((g) => g && g.suggested !== C ? { ...g, suggested: C } : g)), ke = ((ue = s == null ? void 0 : s.hub) == null ? void 0 : ue.person) ?? (s == null ? void 0 : s.person) ?? null, ge = [...f.lines].reverse().find((C) => !C.me && !C.confirm && !C.waiting), ze = [...f.lines].reverse().find((C) => C.me), ve = f.lines.filter((C) => C.confirm && !C.confirm.done || C.waiting).slice(-2), ce = s == null ? void 0 : s.cards.flatMap((C) => C.kind === "schedule" ? C.items ?? [] : []).find((C) => !C.done && Vu(C.time, w)), Pe = Number(a.size) || 300, ae = f.rec ? "Listening… tap FAITH to send" : f.busy ? "Thinking…" : f.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: w.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: w.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(s != null && s.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          s.pending_approvals,
          " waiting for approval"
        ] }),
        (s == null ? void 0 : s.hub) && A.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          s.hub.person.name,
          " in ",
          A.left,
          "s"
        ] }),
        (s == null ? void 0 : s.hub) && A.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: A.stay, children: "Stay" }),
        ((G = s == null ? void 0 : s.hub) == null ? void 0 : G.money) && /* @__PURE__ */ l.jsx("button", { onClick: () => O(!0), children: "Money" }),
        ((de = s == null ? void 0 : s.hub) == null ? void 0 : de.teach) && (s.hub.teach.face || s.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => x(!0), children: "Teach FAITH me" }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => sl(c).then(d), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    v && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Zu(w),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: ke ? ke.name : "Everyone" }),
        "."
      ] }),
      (ce || !!((De = s == null ? void 0 : s.home) != null && De.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [ce ? `Next: ${tr(ce.time)} ${ce.title}` : "", (Se = s == null ? void 0 : s.home) != null && Se.length ? `Home now: ${s.home.map((C) => C.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(nr, { size: Pe, tone: c.dark ? "dark" : "light", state: f.state, level: f.level }) }),
      ae && /* @__PURE__ */ l.jsx("div", { className: "hint", children: ae }),
      ze && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        ze.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: ge && ge.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Kr, { text: ge.text }),
        !!((ye = ge.photos) != null && ye.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: ge.photos.slice(0, 6) })
      ] }) }),
      ve.map((C, g) => /* @__PURE__ */ l.jsx(Yr, { l: C, answer: f.answer }, g))
    ] }),
    a.show_input !== !1 && /* @__PURE__ */ l.jsx(ul, { c: f, placeholder: "Or type to FAITH" }),
    V && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(xs, { api: c }) }),
    V && p && !(s != null && s.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      p.people.map((C) => /* @__PURE__ */ l.jsxs("button", { className: `face ${p.suggested === C.id ? "on" : ""}`, "aria-current": p.suggested === C.id ? "true" : void 0, onClick: () => N(C), children: [
        /* @__PURE__ */ l.jsx(pt, { p: C, size: 56, ring: p.suggested === C.id }),
        C.name,
        p.suggested === C.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, C.id)),
      q && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: q })
    ] }),
    D && ((H = s == null ? void 0 : s.hub) == null ? void 0 : H.money) && /* @__PURE__ */ l.jsx(Gu, { api: c, camera: s.hub.money.camera, name: s.hub.person.name, onClose: () => O(!1) }),
    L && ((b = s == null ? void 0 : s.hub) == null ? void 0 : b.teach) && /* @__PURE__ */ l.jsx(Yu, { api: c, teach: s.hub.teach, name: s.hub.person.name, onClose: () => x(!1) }),
    S && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(vs, { api: c, people: p, pick: S, onBack: () => N(null), onDone: () => {
      N(null), d();
    } }) })
  ] });
}
const Iu = (c) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: c.currency || "USD" }).format(c.amount);
  } catch {
    return `${c.amount.toFixed(2)} ${c.currency}`;
  }
};
function Kp({ api: c, config: a }) {
  const { data: s, err: v, load: d } = rr(c, "/api/ha/rewards"), [f, w] = z.useState(""), m = (k, S, N) => c.call(k, { args: S }).then((L) => {
    w(L.approval ? `${N} A grown-up will approve it.` : N), d();
  }).catch((L) => w(L.message));
  if (v) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }) });
  if (!s) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  if (s.off) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Points and rewards are switched off for now. You can take this card off the dashboard." }) });
  const p = (k) => `${k} pt${k === 1 ? "" : "s"}`;
  return /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Points & rewards" })
    ] }),
    s.me ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "section mine", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "honey", children: [
          /* @__PURE__ */ l.jsx("span", { className: "big", children: s.me.points }),
          /* @__PURE__ */ l.jsx("span", { className: "label", children: "points" })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            s.me.name,
            "'s points"
          ] }),
          /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Do jobs, ask a grown-up, and spend them on rewards." }),
          s.me.card && /* @__PURE__ */ l.jsxs("div", { className: "cardbal", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:credit-card-outline" }),
            "My card: ",
            /* @__PURE__ */ l.jsx("b", { children: Iu(s.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Jobs" }),
        !s.activities.some((k) => k.kids_can_claim) && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: s.activities.filter((k) => k.kids_can_claim).map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsx("span", { className: "grow", children: k.name }),
          /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
            "+",
            p(k.points)
          ] }),
          /* @__PURE__ */ l.jsx("button", { onClick: () => m("/api/ha/rewards/claim", { activity: k.id }, `Asked for ${p(k.points)} for "${k.name}".`), children: "I did it" })
        ] }, k.id)) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Rewards" }),
        !s.rewards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: s.rewards.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
            k.name,
            k.kind === "money" && k.amount && s.me.card && !/card/i.test(k.name) ? /* @__PURE__ */ l.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "pill", children: p(k.cost) }),
          /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: s.me.points < k.cost, onClick: () => m("/api/ha/rewards/redeem", { reward: k.id }, `Asked for "${k.name}".`), children: "Get it" })
        ] }, k.id)) })
      ] })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      !s.kids.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ l.jsx("ul", { children: s.kids.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ l.jsx(pt, { p: k, size: 34 }),
        /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
          k.name,
          k.card && /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
            " · card ",
            Iu(k.card)
          ] })
        ] }),
        /* @__PURE__ */ l.jsx("span", { className: "pill", children: p(k.points) }),
        s.can_give && /* @__PURE__ */ l.jsx("div", { className: "btns", children: s.allowed_points.map((S) => /* @__PURE__ */ l.jsxs("button", { "aria-label": `Give ${k.name} ${p(S)}`, onClick: () => m("/api/ha/rewards/award", { person: k.id, points: S, reason: "Well done (from the dashboard)" }, `Gave ${k.name} ${p(S)}.`), children: [
          "+",
          S
        ] }, S)) })
      ] }, k.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: f })
  ] });
}
const Du = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Yp({ api: c, config: a }) {
  const s = a.quote ?? Du[Math.floor(Date.now() / 864e5) % Du.length], v = z.useRef(null), d = () => {
    var f;
    return (f = v.current) == null ? void 0 : f.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: a.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: v, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: d, onKeyDown: (f) => {
    (f.key === "Enter" || f.key === " ") && d();
  }, children: [
    /* @__PURE__ */ l.jsx(nr, { size: a.size ?? 72, tone: c.dark ? "dark" : "light", state: "idle" }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: s })
  ] }) });
}
function fn(c, a, s, v, d) {
  if (customElements.get(c)) return;
  class f extends HTMLElement {
    constructor() {
      super(...arguments);
      Ke(this, "_hass");
      Ke(this, "_config");
      Ke(this, "_root");
      Ke(this, "_api");
    }
    setConfig(p) {
      this._config = { ...p }, this._api = void 0, this.render();
    }
    set hass(p) {
      const k = !this._hass;
      this._hass = p, k && this.render();
    }
    getCardSize() {
      return d;
    }
    static getStubConfig() {
      return c === "faith-who-card" || c === "faith-hub-card" || c === "faith-home-card" ? { screen: "kitchen" } : {};
    }
    connectedCallback() {
      this.render();
    }
    render() {
      if (!(!this._config || !this._hass)) {
        if (!this._root) {
          const p = this.shadowRoot ?? this.attachShadow({ mode: "open" }), k = document.createElement("style");
          k.textContent = sp, p.appendChild(k);
          const S = document.createElement("div");
          p.appendChild(S), this._root = op.createRoot(S);
        }
        this._api ?? (this._api = up(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(v, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(c, f), (window.customCards ?? (window.customCards = [])).push({ type: c, name: a, description: s, preview: !1 });
}
let Ru = !1;
function cs() {
  if (!Ru) {
    Ru = !0, fn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", $p, 6), fn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", Op, 2), fn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Qp, 6), fn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", qu, 9), fn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", yp, 12), fn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Yp, 2), fn("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", bp, 12), fn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Kp, 4);
    for (const c of [0, 500, 2e3, 6e3]) setTimeout(Gp, c);
  }
}
const Au = () => !!customElements.get("home-assistant");
if (Au()) cs();
else {
  const c = setInterval(() => {
    Au() && (clearInterval(c), cs());
  }, 50);
  setTimeout(() => {
    clearInterval(c), cs();
  }, 2e4);
}
function Gp() {
  const c = [], a = (s) => s.querySelectorAll("*").forEach((v) => {
    var d;
    if (v.tagName === "HUI-ERROR-CARD") {
      const f = v._config ?? v.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && c.push(v);
    }
    v.shadowRoot && a(v.shadowRoot);
  });
  a(document);
  for (const s of c) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return c.length;
}
export {
  ul as AskBar,
  pt as Avatar,
  Yr as Held,
  qu as HubCard,
  Kr as Md,
  Gu as Money,
  xs as PairForm,
  cl as Photos,
  vs as PinPad,
  Qu as Section,
  Yu as Teach,
  Xu as friendly,
  Zu as greeting,
  fs as inkOn,
  gs as loadPeople,
  tr as niceTime,
  Ye as plain,
  sl as signOut,
  Vu as upcoming,
  al as useChat,
  Ku as useFaceScan,
  ws as useHubKeepAlive,
  ks as useSignOutIn,
  rr as useView
};
