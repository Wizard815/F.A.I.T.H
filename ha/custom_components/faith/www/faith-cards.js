var Eh = Object.defineProperty;
var Ch = (a, o, c) => o in a ? Eh(a, o, { enumerable: !0, configurable: !0, writable: !0, value: c }) : a[o] = c;
var ke = (a, o, c) => Ch(a, typeof o != "symbol" ? o + "" : o, c);
var co = { exports: {} }, Kr = {}, uo = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zu;
function bh() {
  if (zu) return xe;
  zu = 1;
  var a = Symbol.for("react.element"), o = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), m = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), w = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), k = Symbol.iterator;
  function M(p) {
    return p === null || typeof p != "object" ? null : (p = k && p[k] || p["@@iterator"], typeof p == "function" ? p : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, D = {};
  function L(p, C, A) {
    this.props = p, this.context = C, this.refs = D, this.updater = A || y;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(p, C) {
    if (typeof p != "object" && typeof p != "function" && p != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, C, "setState");
  }, L.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function U() {
  }
  U.prototype = L.prototype;
  function q(p, C, A) {
    this.props = p, this.context = C, this.refs = D, this.updater = A || y;
  }
  var Ee = q.prototype = new U();
  Ee.constructor = q, P(Ee, L.prototype), Ee.isPureReactComponent = !0;
  var Se = Array.isArray, Ce = Object.prototype.hasOwnProperty, ye = { current: null }, ce = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ue(p, C, A) {
    var O, Y = {}, te = null, de = null;
    if (C != null) for (O in C.ref !== void 0 && (de = C.ref), C.key !== void 0 && (te = "" + C.key), C) Ce.call(C, O) && !ce.hasOwnProperty(O) && (Y[O] = C[O]);
    var ae = arguments.length - 2;
    if (ae === 1) Y.children = A;
    else if (1 < ae) {
      for (var fe = Array(ae), De = 0; De < ae; De++) fe[De] = arguments[De + 2];
      Y.children = fe;
    }
    if (p && p.defaultProps) for (O in ae = p.defaultProps, ae) Y[O] === void 0 && (Y[O] = ae[O]);
    return { $$typeof: a, type: p, key: te, ref: de, props: Y, _owner: ye.current };
  }
  function me(p, C) {
    return { $$typeof: a, type: p.type, key: C, ref: p.ref, props: p.props, _owner: p._owner };
  }
  function he(p) {
    return typeof p == "object" && p !== null && p.$$typeof === a;
  }
  function re(p) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function(A) {
      return C[A];
    });
  }
  var ne = /\/+/g;
  function K(p, C) {
    return typeof p == "object" && p !== null && p.key != null ? re("" + p.key) : C.toString(36);
  }
  function pe(p, C, A, O, Y) {
    var te = typeof p;
    (te === "undefined" || te === "boolean") && (p = null);
    var de = !1;
    if (p === null) de = !0;
    else switch (te) {
      case "string":
      case "number":
        de = !0;
        break;
      case "object":
        switch (p.$$typeof) {
          case a:
          case o:
            de = !0;
        }
    }
    if (de) return de = p, Y = Y(de), p = O === "" ? "." + K(de, 0) : O, Se(Y) ? (A = "", p != null && (A = p.replace(ne, "$&/") + "/"), pe(Y, C, A, "", function(De) {
      return De;
    })) : Y != null && (he(Y) && (Y = me(Y, A + (!Y.key || de && de.key === Y.key ? "" : ("" + Y.key).replace(ne, "$&/") + "/") + p)), C.push(Y)), 1;
    if (de = 0, O = O === "" ? "." : O + ":", Se(p)) for (var ae = 0; ae < p.length; ae++) {
      te = p[ae];
      var fe = O + K(te, ae);
      de += pe(te, C, A, fe, Y);
    }
    else if (fe = M(p), typeof fe == "function") for (p = fe.call(p), ae = 0; !(te = p.next()).done; ) te = te.value, fe = O + K(te, ae++), de += pe(te, C, A, fe, Y);
    else if (te === "object") throw C = String(p), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return de;
  }
  function oe(p, C, A) {
    if (p == null) return p;
    var O = [], Y = 0;
    return pe(p, O, "", "", function(te) {
      return C.call(A, te, Y++);
    }), O;
  }
  function Q(p) {
    if (p._status === -1) {
      var C = p._result;
      C = C(), C.then(function(A) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = A);
      }, function(A) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = A);
      }), p._status === -1 && (p._status = 0, p._result = C);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var ve = { current: null }, B = { transition: null }, Z = { ReactCurrentDispatcher: ve, ReactCurrentBatchConfig: B, ReactCurrentOwner: ye };
  function W() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return xe.Children = { map: oe, forEach: function(p, C, A) {
    oe(p, function() {
      C.apply(this, arguments);
    }, A);
  }, count: function(p) {
    var C = 0;
    return oe(p, function() {
      C++;
    }), C;
  }, toArray: function(p) {
    return oe(p, function(C) {
      return C;
    }) || [];
  }, only: function(p) {
    if (!he(p)) throw Error("React.Children.only expected to receive a single React element child.");
    return p;
  } }, xe.Component = L, xe.Fragment = c, xe.Profiler = d, xe.PureComponent = q, xe.StrictMode = h, xe.Suspense = g, xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z, xe.act = W, xe.cloneElement = function(p, C, A) {
    if (p == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + p + ".");
    var O = P({}, p.props), Y = p.key, te = p.ref, de = p._owner;
    if (C != null) {
      if (C.ref !== void 0 && (te = C.ref, de = ye.current), C.key !== void 0 && (Y = "" + C.key), p.type && p.type.defaultProps) var ae = p.type.defaultProps;
      for (fe in C) Ce.call(C, fe) && !ce.hasOwnProperty(fe) && (O[fe] = C[fe] === void 0 && ae !== void 0 ? ae[fe] : C[fe]);
    }
    var fe = arguments.length - 2;
    if (fe === 1) O.children = A;
    else if (1 < fe) {
      ae = Array(fe);
      for (var De = 0; De < fe; De++) ae[De] = arguments[De + 2];
      O.children = ae;
    }
    return { $$typeof: a, type: p.type, key: Y, ref: te, props: O, _owner: de };
  }, xe.createContext = function(p) {
    return p = { $$typeof: m, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, p.Provider = { $$typeof: f, _context: p }, p.Consumer = p;
  }, xe.createElement = ue, xe.createFactory = function(p) {
    var C = ue.bind(null, p);
    return C.type = p, C;
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(p) {
    return { $$typeof: v, render: p };
  }, xe.isValidElement = he, xe.lazy = function(p) {
    return { $$typeof: S, _payload: { _status: -1, _result: p }, _init: Q };
  }, xe.memo = function(p, C) {
    return { $$typeof: w, type: p, compare: C === void 0 ? null : C };
  }, xe.startTransition = function(p) {
    var C = B.transition;
    B.transition = {};
    try {
      p();
    } finally {
      B.transition = C;
    }
  }, xe.unstable_act = W, xe.useCallback = function(p, C) {
    return ve.current.useCallback(p, C);
  }, xe.useContext = function(p) {
    return ve.current.useContext(p);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(p) {
    return ve.current.useDeferredValue(p);
  }, xe.useEffect = function(p, C) {
    return ve.current.useEffect(p, C);
  }, xe.useId = function() {
    return ve.current.useId();
  }, xe.useImperativeHandle = function(p, C, A) {
    return ve.current.useImperativeHandle(p, C, A);
  }, xe.useInsertionEffect = function(p, C) {
    return ve.current.useInsertionEffect(p, C);
  }, xe.useLayoutEffect = function(p, C) {
    return ve.current.useLayoutEffect(p, C);
  }, xe.useMemo = function(p, C) {
    return ve.current.useMemo(p, C);
  }, xe.useReducer = function(p, C, A) {
    return ve.current.useReducer(p, C, A);
  }, xe.useRef = function(p) {
    return ve.current.useRef(p);
  }, xe.useState = function(p) {
    return ve.current.useState(p);
  }, xe.useSyncExternalStore = function(p, C, A) {
    return ve.current.useSyncExternalStore(p, C, A);
  }, xe.useTransition = function() {
    return ve.current.useTransition();
  }, xe.version = "18.3.1", xe;
}
var Mu;
function _o() {
  return Mu || (Mu = 1, uo.exports = bh()), uo.exports;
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
var Pu;
function _h() {
  if (Pu) return Kr;
  Pu = 1;
  var a = _o(), o = Symbol.for("react.element"), c = Symbol.for("react.fragment"), h = Object.prototype.hasOwnProperty, d = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(v, g, w) {
    var S, k = {}, M = null, y = null;
    w !== void 0 && (M = "" + w), g.key !== void 0 && (M = "" + g.key), g.ref !== void 0 && (y = g.ref);
    for (S in g) h.call(g, S) && !f.hasOwnProperty(S) && (k[S] = g[S]);
    if (v && v.defaultProps) for (S in g = v.defaultProps, g) k[S] === void 0 && (k[S] = g[S]);
    return { $$typeof: o, type: v, key: M, ref: y, props: k, _owner: d.current };
  }
  return Kr.Fragment = c, Kr.jsx = m, Kr.jsxs = m, Kr;
}
var Lu;
function Th() {
  return Lu || (Lu = 1, co.exports = _h()), co.exports;
}
var l = Th(), z = _o(), sl = {}, fo = { exports: {} }, ct = {}, ho = { exports: {} }, po = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Du;
function zh() {
  return Du || (Du = 1, (function(a) {
    function o(B, Z) {
      var W = B.length;
      B.push(Z);
      e: for (; 0 < W; ) {
        var p = W - 1 >>> 1, C = B[p];
        if (0 < d(C, Z)) B[p] = Z, B[W] = C, W = p;
        else break e;
      }
    }
    function c(B) {
      return B.length === 0 ? null : B[0];
    }
    function h(B) {
      if (B.length === 0) return null;
      var Z = B[0], W = B.pop();
      if (W !== Z) {
        B[0] = W;
        e: for (var p = 0, C = B.length, A = C >>> 1; p < A; ) {
          var O = 2 * (p + 1) - 1, Y = B[O], te = O + 1, de = B[te];
          if (0 > d(Y, W)) te < C && 0 > d(de, Y) ? (B[p] = de, B[te] = W, p = te) : (B[p] = Y, B[O] = W, p = O);
          else if (te < C && 0 > d(de, W)) B[p] = de, B[te] = W, p = te;
          else break e;
        }
      }
      return Z;
    }
    function d(B, Z) {
      var W = B.sortIndex - Z.sortIndex;
      return W !== 0 ? W : B.id - Z.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      a.unstable_now = function() {
        return f.now();
      };
    } else {
      var m = Date, v = m.now();
      a.unstable_now = function() {
        return m.now() - v;
      };
    }
    var g = [], w = [], S = 1, k = null, M = 3, y = !1, P = !1, D = !1, L = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ee(B) {
      for (var Z = c(w); Z !== null; ) {
        if (Z.callback === null) h(w);
        else if (Z.startTime <= B) h(w), Z.sortIndex = Z.expirationTime, o(g, Z);
        else break;
        Z = c(w);
      }
    }
    function Se(B) {
      if (D = !1, Ee(B), !P) if (c(g) !== null) P = !0, Q(Ce);
      else {
        var Z = c(w);
        Z !== null && ve(Se, Z.startTime - B);
      }
    }
    function Ce(B, Z) {
      P = !1, D && (D = !1, U(ue), ue = -1), y = !0;
      var W = M;
      try {
        for (Ee(Z), k = c(g); k !== null && (!(k.expirationTime > Z) || B && !re()); ) {
          var p = k.callback;
          if (typeof p == "function") {
            k.callback = null, M = k.priorityLevel;
            var C = p(k.expirationTime <= Z);
            Z = a.unstable_now(), typeof C == "function" ? k.callback = C : k === c(g) && h(g), Ee(Z);
          } else h(g);
          k = c(g);
        }
        if (k !== null) var A = !0;
        else {
          var O = c(w);
          O !== null && ve(Se, O.startTime - Z), A = !1;
        }
        return A;
      } finally {
        k = null, M = W, y = !1;
      }
    }
    var ye = !1, ce = null, ue = -1, me = 5, he = -1;
    function re() {
      return !(a.unstable_now() - he < me);
    }
    function ne() {
      if (ce !== null) {
        var B = a.unstable_now();
        he = B;
        var Z = !0;
        try {
          Z = ce(!0, B);
        } finally {
          Z ? K() : (ye = !1, ce = null);
        }
      } else ye = !1;
    }
    var K;
    if (typeof q == "function") K = function() {
      q(ne);
    };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), oe = pe.port2;
      pe.port1.onmessage = ne, K = function() {
        oe.postMessage(null);
      };
    } else K = function() {
      L(ne, 0);
    };
    function Q(B) {
      ce = B, ye || (ye = !0, K());
    }
    function ve(B, Z) {
      ue = L(function() {
        B(a.unstable_now());
      }, Z);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(B) {
      B.callback = null;
    }, a.unstable_continueExecution = function() {
      P || y || (P = !0, Q(Ce));
    }, a.unstable_forceFrameRate = function(B) {
      0 > B || 125 < B ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : me = 0 < B ? Math.floor(1e3 / B) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, a.unstable_getFirstCallbackNode = function() {
      return c(g);
    }, a.unstable_next = function(B) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = M;
      }
      var W = M;
      M = Z;
      try {
        return B();
      } finally {
        M = W;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(B, Z) {
      switch (B) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          B = 3;
      }
      var W = M;
      M = B;
      try {
        return Z();
      } finally {
        M = W;
      }
    }, a.unstable_scheduleCallback = function(B, Z, W) {
      var p = a.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? p + W : p) : W = p, B) {
        case 1:
          var C = -1;
          break;
        case 2:
          C = 250;
          break;
        case 5:
          C = 1073741823;
          break;
        case 4:
          C = 1e4;
          break;
        default:
          C = 5e3;
      }
      return C = W + C, B = { id: S++, callback: Z, priorityLevel: B, startTime: W, expirationTime: C, sortIndex: -1 }, W > p ? (B.sortIndex = W, o(w, B), c(g) === null && B === c(w) && (D ? (U(ue), ue = -1) : D = !0, ve(Se, W - p))) : (B.sortIndex = C, o(g, B), P || y || (P = !0, Q(Ce))), B;
    }, a.unstable_shouldYield = re, a.unstable_wrapCallback = function(B) {
      var Z = M;
      return function() {
        var W = M;
        M = Z;
        try {
          return B.apply(this, arguments);
        } finally {
          M = W;
        }
      };
    };
  })(po)), po;
}
var Iu;
function Mh() {
  return Iu || (Iu = 1, ho.exports = zh()), ho.exports;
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
var Ru;
function Ph() {
  if (Ru) return ct;
  Ru = 1;
  var a = _o(), o = Mh();
  function c(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var h = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) h.add(t[e]);
  }
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, w = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, k = {};
  function M(e) {
    return g.call(k, e) ? !0 : g.call(S, e) ? !1 : w.test(e) ? k[e] = !0 : (S[e] = !0, !1);
  }
  function y(e, t, n, r) {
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
  function P(e, t, n, r) {
    if (t === null || typeof t > "u" || y(e, t, n, r)) return !0;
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
  function D(e, t, n, r, i, s, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = u;
  }
  var L = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    L[e] = new D(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    L[t] = new D(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    L[e] = new D(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    L[e] = new D(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    L[e] = new D(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    L[e] = new D(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    L[e] = new D(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    L[e] = new D(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    L[e] = new D(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var U = /[\-:]([a-z])/g;
  function q(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      U,
      q
    );
    L[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(U, q);
    L[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(U, q);
    L[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    L[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), L.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    L[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ee(e, t, n, r) {
    var i = L.hasOwnProperty(t) ? L[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, n, i, r) && (n = null), r || i === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Se = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ce = Symbol.for("react.element"), ye = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), ue = Symbol.for("react.strict_mode"), me = Symbol.for("react.profiler"), he = Symbol.for("react.provider"), re = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), K = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), ve = Symbol.for("react.offscreen"), B = Symbol.iterator;
  function Z(e) {
    return e === null || typeof e != "object" ? null : (e = B && e[B] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var W = Object.assign, p;
  function C(e) {
    if (p === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      p = t && t[1] || "";
    }
    return `
` + p + e;
  }
  var A = !1;
  function O(e, t) {
    if (!e || A) return "";
    A = !0;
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
`), s = r.stack.split(`
`), u = i.length - 1, x = s.length - 1; 1 <= u && 0 <= x && i[u] !== s[x]; ) x--;
        for (; 1 <= u && 0 <= x; u--, x--) if (i[u] !== s[x]) {
          if (u !== 1 || x !== 1)
            do
              if (u--, x--, 0 > x || i[u] !== s[x]) {
                var j = `
` + i[u].replace(" at new ", " at ");
                return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
              }
            while (1 <= u && 0 <= x);
          break;
        }
      }
    } finally {
      A = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? C(e) : "";
  }
  function Y(e) {
    switch (e.tag) {
      case 5:
        return C(e.type);
      case 16:
        return C("Lazy");
      case 13:
        return C("Suspense");
      case 19:
        return C("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = O(e.type, !1), e;
      case 11:
        return e = O(e.type.render, !1), e;
      case 1:
        return e = O(e.type, !0), e;
      default:
        return "";
    }
  }
  function te(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case ye:
        return "Portal";
      case me:
        return "Profiler";
      case ue:
        return "StrictMode";
      case K:
        return "Suspense";
      case pe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case re:
        return (e.displayName || "Context") + ".Consumer";
      case he:
        return (e._context.displayName || "Context") + ".Provider";
      case ne:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case oe:
        return t = e.displayName || null, t !== null ? t : te(e.type) || "Memo";
      case Q:
        t = e._payload, e = e._init;
        try {
          return te(e(t));
        } catch {
        }
    }
    return null;
  }
  function de(e) {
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
        return te(t);
      case 8:
        return t === ue ? "StrictMode" : "Mode";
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
  function ae(e) {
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
  function fe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function De(e) {
    var t = fe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var i = n.get, s = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
      }, set: function(u) {
        r = "" + u, s.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Me(e) {
    e._valueTracker || (e._valueTracker = De(e));
  }
  function Xe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = fe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function _(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function H(e, t) {
    var n = t.checked;
    return W({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ge(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ae(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function _e(e, t) {
    t = t.checked, t != null && Ee(e, "checked", t, !1);
  }
  function we(e, t) {
    _e(e, t);
    var n = ae(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? At(e, t.type, n) : t.hasOwnProperty("defaultValue") && At(e, t.type, ae(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function gt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function At(e, t, n) {
    (t !== "number" || _(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ar = Array.isArray;
  function Ln(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ae(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function yl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(c(91));
    return W({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Oo(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(c(92));
        if (ar(n)) {
          if (1 < n.length) throw Error(c(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ae(n) };
  }
  function Ho(e, t) {
    var n = ae(t.value), r = ae(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Uo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Bo(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function wl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Bo(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Zr, Wo = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Zr = Zr || document.createElement("div"), Zr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Zr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function cr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var ur = {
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
  }, _d = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ur).forEach(function(e) {
    _d.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), ur[t] = ur[e];
    });
  });
  function Vo(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ur.hasOwnProperty(e) && ur[e] ? ("" + t).trim() : t + "px";
  }
  function Qo(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = Vo(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var Td = W({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function kl(e, t) {
    if (t) {
      if (Td[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(c(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(c(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(c(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(c(62));
    }
  }
  function jl(e, t) {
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
  var Sl = null;
  function Nl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var El = null, Dn = null, In = null;
  function Ko(e) {
    if (e = Pr(e)) {
      if (typeof El != "function") throw Error(c(280));
      var t = e.stateNode;
      t && (t = ki(t), El(e.stateNode, e.type, t));
    }
  }
  function Go(e) {
    Dn ? In ? In.push(e) : In = [e] : Dn = e;
  }
  function Yo() {
    if (Dn) {
      var e = Dn, t = In;
      if (In = Dn = null, Ko(e), t) for (e = 0; e < t.length; e++) Ko(t[e]);
    }
  }
  function Xo(e, t) {
    return e(t);
  }
  function qo() {
  }
  var Cl = !1;
  function Zo(e, t, n) {
    if (Cl) return e(t, n);
    Cl = !0;
    try {
      return Xo(e, t, n);
    } finally {
      Cl = !1, (Dn !== null || In !== null) && (qo(), Yo());
    }
  }
  function dr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ki(n);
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
    if (n && typeof n != "function") throw Error(c(231, t, typeof n));
    return n;
  }
  var bl = !1;
  if (v) try {
    var fr = {};
    Object.defineProperty(fr, "passive", { get: function() {
      bl = !0;
    } }), window.addEventListener("test", fr, fr), window.removeEventListener("test", fr, fr);
  } catch {
    bl = !1;
  }
  function zd(e, t, n, r, i, s, u, x, j) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (R) {
      this.onError(R);
    }
  }
  var hr = !1, Jr = null, ei = !1, _l = null, Md = { onError: function(e) {
    hr = !0, Jr = e;
  } };
  function Pd(e, t, n, r, i, s, u, x, j) {
    hr = !1, Jr = null, zd.apply(Md, arguments);
  }
  function Ld(e, t, n, r, i, s, u, x, j) {
    if (Pd.apply(this, arguments), hr) {
      if (hr) {
        var T = Jr;
        hr = !1, Jr = null;
      } else throw Error(c(198));
      ei || (ei = !0, _l = T);
    }
  }
  function gn(e) {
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
  function Jo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ea(e) {
    if (gn(e) !== e) throw Error(c(188));
  }
  function Dd(e) {
    var t = e.alternate;
    if (!t) {
      if (t = gn(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (r = i.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === n) return ea(i), e;
          if (s === r) return ea(i), t;
          s = s.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== r.return) n = i, r = s;
      else {
        for (var u = !1, x = i.child; x; ) {
          if (x === n) {
            u = !0, n = i, r = s;
            break;
          }
          if (x === r) {
            u = !0, r = i, n = s;
            break;
          }
          x = x.sibling;
        }
        if (!u) {
          for (x = s.child; x; ) {
            if (x === n) {
              u = !0, n = s, r = i;
              break;
            }
            if (x === r) {
              u = !0, r = s, n = i;
              break;
            }
            x = x.sibling;
          }
          if (!u) throw Error(c(189));
        }
      }
      if (n.alternate !== r) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function ta(e) {
    return e = Dd(e), e !== null ? na(e) : null;
  }
  function na(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = na(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ra = o.unstable_scheduleCallback, ia = o.unstable_cancelCallback, Id = o.unstable_shouldYield, Rd = o.unstable_requestPaint, $e = o.unstable_now, Ad = o.unstable_getCurrentPriorityLevel, Tl = o.unstable_ImmediatePriority, la = o.unstable_UserBlockingPriority, ti = o.unstable_NormalPriority, Fd = o.unstable_LowPriority, sa = o.unstable_IdlePriority, ni = null, Pt = null;
  function $d(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(ni, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Nt = Math.clz32 ? Math.clz32 : Ud, Od = Math.log, Hd = Math.LN2;
  function Ud(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Od(e) / Hd | 0) | 0;
  }
  var ri = 64, ii = 4194304;
  function pr(e) {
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
  function li(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, i = e.suspendedLanes, s = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var x = u & ~i;
      x !== 0 ? r = pr(x) : (s &= u, s !== 0 && (r = pr(s)));
    } else u = n & ~i, u !== 0 ? r = pr(u) : s !== 0 && (r = pr(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Nt(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function Bd(e, t) {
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
  function Wd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var u = 31 - Nt(s), x = 1 << u, j = i[u];
      j === -1 ? ((x & n) === 0 || (x & r) !== 0) && (i[u] = Bd(x, t)) : j <= t && (e.expiredLanes |= x), s &= ~x;
    }
  }
  function zl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function oa() {
    var e = ri;
    return ri <<= 1, (ri & 4194240) === 0 && (ri = 64), e;
  }
  function Ml(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function mr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Nt(t), e[t] = n;
  }
  function Vd(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - Nt(n), s = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s;
    }
  }
  function Pl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Nt(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var be = 0;
  function aa(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ca, Ll, ua, da, fa, Dl = !1, si = [], Gt = null, Yt = null, Xt = null, gr = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Map(), qt = [], Qd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ha(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Gt = null;
        break;
      case "dragenter":
      case "dragleave":
        Yt = null;
        break;
      case "mouseover":
      case "mouseout":
        Xt = null;
        break;
      case "pointerover":
      case "pointerout":
        gr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vr.delete(t.pointerId);
    }
  }
  function xr(e, t, n, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = Pr(t), t !== null && Ll(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Kd(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Gt = xr(Gt, e, t, n, r, i), !0;
      case "dragenter":
        return Yt = xr(Yt, e, t, n, r, i), !0;
      case "mouseover":
        return Xt = xr(Xt, e, t, n, r, i), !0;
      case "pointerover":
        var s = i.pointerId;
        return gr.set(s, xr(gr.get(s) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return s = i.pointerId, vr.set(s, xr(vr.get(s) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function pa(e) {
    var t = vn(e.target);
    if (t !== null) {
      var n = gn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Jo(n), t !== null) {
            e.blockedOn = t, fa(e.priority, function() {
              ua(n);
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
  function oi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Rl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Sl = r, n.target.dispatchEvent(r), Sl = null;
      } else return t = Pr(n), t !== null && Ll(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ma(e, t, n) {
    oi(e) && n.delete(t);
  }
  function Gd() {
    Dl = !1, Gt !== null && oi(Gt) && (Gt = null), Yt !== null && oi(Yt) && (Yt = null), Xt !== null && oi(Xt) && (Xt = null), gr.forEach(ma), vr.forEach(ma);
  }
  function yr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Dl || (Dl = !0, o.unstable_scheduleCallback(o.unstable_NormalPriority, Gd)));
  }
  function wr(e) {
    function t(i) {
      return yr(i, e);
    }
    if (0 < si.length) {
      yr(si[0], e);
      for (var n = 1; n < si.length; n++) {
        var r = si[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Gt !== null && yr(Gt, e), Yt !== null && yr(Yt, e), Xt !== null && yr(Xt, e), gr.forEach(t), vr.forEach(t), n = 0; n < qt.length; n++) r = qt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < qt.length && (n = qt[0], n.blockedOn === null); ) pa(n), n.blockedOn === null && qt.shift();
  }
  var Rn = Se.ReactCurrentBatchConfig, ai = !0;
  function Yd(e, t, n, r) {
    var i = be, s = Rn.transition;
    Rn.transition = null;
    try {
      be = 1, Il(e, t, n, r);
    } finally {
      be = i, Rn.transition = s;
    }
  }
  function Xd(e, t, n, r) {
    var i = be, s = Rn.transition;
    Rn.transition = null;
    try {
      be = 4, Il(e, t, n, r);
    } finally {
      be = i, Rn.transition = s;
    }
  }
  function Il(e, t, n, r) {
    if (ai) {
      var i = Rl(e, t, n, r);
      if (i === null) Jl(e, t, r, ci, n), ha(e, r);
      else if (Kd(i, e, t, n, r)) r.stopPropagation();
      else if (ha(e, r), t & 4 && -1 < Qd.indexOf(e)) {
        for (; i !== null; ) {
          var s = Pr(i);
          if (s !== null && ca(s), s = Rl(e, t, n, r), s === null && Jl(e, t, r, ci, n), s === i) break;
          i = s;
        }
        i !== null && r.stopPropagation();
      } else Jl(e, t, r, null, n);
    }
  }
  var ci = null;
  function Rl(e, t, n, r) {
    if (ci = null, e = Nl(r), e = vn(e), e !== null) if (t = gn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Jo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ci = e, null;
  }
  function ga(e) {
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
        switch (Ad()) {
          case Tl:
            return 1;
          case la:
            return 4;
          case ti:
          case Fd:
            return 16;
          case sa:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Zt = null, Al = null, ui = null;
  function va() {
    if (ui) return ui;
    var e, t = Al, n = t.length, r, i = "value" in Zt ? Zt.value : Zt.textContent, s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === i[s - r]; r++) ;
    return ui = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function di(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function fi() {
    return !0;
  }
  function xa() {
    return !1;
  }
  function ut(e) {
    function t(n, r, i, s, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = u, this.currentTarget = null;
      for (var x in e) e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(s) : s[x]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? fi : xa, this.isPropagationStopped = xa, this;
    }
    return W(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = fi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = fi);
    }, persist: function() {
    }, isPersistent: fi }), t;
  }
  var An = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Fl = ut(An), kr = W({}, An, { view: 0, detail: 0 }), qd = ut(kr), $l, Ol, jr, hi = W({}, kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ul, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== jr && (jr && e.type === "mousemove" ? ($l = e.screenX - jr.screenX, Ol = e.screenY - jr.screenY) : Ol = $l = 0, jr = e), $l);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ol;
  } }), ya = ut(hi), Zd = W({}, hi, { dataTransfer: 0 }), Jd = ut(Zd), ef = W({}, kr, { relatedTarget: 0 }), Hl = ut(ef), tf = W({}, An, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), nf = ut(tf), rf = W({}, An, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), lf = ut(rf), sf = W({}, An, { data: 0 }), wa = ut(sf), of = {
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
  }, af = {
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
  }, cf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function uf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = cf[e]) ? !!t[e] : !1;
  }
  function Ul() {
    return uf;
  }
  var df = W({}, kr, { key: function(e) {
    if (e.key) {
      var t = of[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = di(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? af[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ul, charCode: function(e) {
    return e.type === "keypress" ? di(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), ff = ut(df), hf = W({}, hi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ka = ut(hf), pf = W({}, kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ul }), mf = ut(pf), gf = W({}, An, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), vf = ut(gf), xf = W({}, hi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), yf = ut(xf), wf = [9, 13, 27, 32], Bl = v && "CompositionEvent" in window, Sr = null;
  v && "documentMode" in document && (Sr = document.documentMode);
  var kf = v && "TextEvent" in window && !Sr, ja = v && (!Bl || Sr && 8 < Sr && 11 >= Sr), Sa = " ", Na = !1;
  function Ea(e, t) {
    switch (e) {
      case "keyup":
        return wf.indexOf(t.keyCode) !== -1;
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
  function Ca(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Fn = !1;
  function jf(e, t) {
    switch (e) {
      case "compositionend":
        return Ca(t);
      case "keypress":
        return t.which !== 32 ? null : (Na = !0, Sa);
      case "textInput":
        return e = t.data, e === Sa && Na ? null : e;
      default:
        return null;
    }
  }
  function Sf(e, t) {
    if (Fn) return e === "compositionend" || !Bl && Ea(e, t) ? (e = va(), ui = Al = Zt = null, Fn = !1, e) : null;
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
        return ja && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Nf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ba(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Nf[e.type] : t === "textarea";
  }
  function _a(e, t, n, r) {
    Go(r), t = xi(t, "onChange"), 0 < t.length && (n = new Fl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Nr = null, Er = null;
  function Ef(e) {
    Qa(e, 0);
  }
  function pi(e) {
    var t = Bn(e);
    if (Xe(t)) return e;
  }
  function Cf(e, t) {
    if (e === "change") return t;
  }
  var Ta = !1;
  if (v) {
    var Wl;
    if (v) {
      var Vl = "oninput" in document;
      if (!Vl) {
        var za = document.createElement("div");
        za.setAttribute("oninput", "return;"), Vl = typeof za.oninput == "function";
      }
      Wl = Vl;
    } else Wl = !1;
    Ta = Wl && (!document.documentMode || 9 < document.documentMode);
  }
  function Ma() {
    Nr && (Nr.detachEvent("onpropertychange", Pa), Er = Nr = null);
  }
  function Pa(e) {
    if (e.propertyName === "value" && pi(Er)) {
      var t = [];
      _a(t, Er, e, Nl(e)), Zo(Ef, t);
    }
  }
  function bf(e, t, n) {
    e === "focusin" ? (Ma(), Nr = t, Er = n, Nr.attachEvent("onpropertychange", Pa)) : e === "focusout" && Ma();
  }
  function _f(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return pi(Er);
  }
  function Tf(e, t) {
    if (e === "click") return pi(t);
  }
  function zf(e, t) {
    if (e === "input" || e === "change") return pi(t);
  }
  function Mf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : Mf;
  function Cr(e, t) {
    if (Et(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!g.call(t, i) || !Et(e[i], t[i])) return !1;
    }
    return !0;
  }
  function La(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Da(e, t) {
    var n = La(e);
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
      n = La(n);
    }
  }
  function Ia(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ia(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ra() {
    for (var e = window, t = _(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = _(e.document);
    }
    return t;
  }
  function Ql(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Pf(e) {
    var t = Ra(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ia(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ql(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, s = Math.min(r.start, i);
          r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = Da(n, s);
          var u = Da(
            n,
            r
          );
          i && u && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Lf = v && "documentMode" in document && 11 >= document.documentMode, $n = null, Kl = null, br = null, Gl = !1;
  function Aa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Gl || $n == null || $n !== _(r) || (r = $n, "selectionStart" in r && Ql(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), br && Cr(br, r) || (br = r, r = xi(Kl, "onSelect"), 0 < r.length && (t = new Fl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = $n)));
  }
  function mi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var On = { animationend: mi("Animation", "AnimationEnd"), animationiteration: mi("Animation", "AnimationIteration"), animationstart: mi("Animation", "AnimationStart"), transitionend: mi("Transition", "TransitionEnd") }, Yl = {}, Fa = {};
  v && (Fa = document.createElement("div").style, "AnimationEvent" in window || (delete On.animationend.animation, delete On.animationiteration.animation, delete On.animationstart.animation), "TransitionEvent" in window || delete On.transitionend.transition);
  function gi(e) {
    if (Yl[e]) return Yl[e];
    if (!On[e]) return e;
    var t = On[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Fa) return Yl[e] = t[n];
    return e;
  }
  var $a = gi("animationend"), Oa = gi("animationiteration"), Ha = gi("animationstart"), Ua = gi("transitionend"), Ba = /* @__PURE__ */ new Map(), Wa = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jt(e, t) {
    Ba.set(e, t), f(t, [e]);
  }
  for (var Xl = 0; Xl < Wa.length; Xl++) {
    var ql = Wa[Xl], Df = ql.toLowerCase(), If = ql[0].toUpperCase() + ql.slice(1);
    Jt(Df, "on" + If);
  }
  Jt($a, "onAnimationEnd"), Jt(Oa, "onAnimationIteration"), Jt(Ha, "onAnimationStart"), Jt("dblclick", "onDoubleClick"), Jt("focusin", "onFocus"), Jt("focusout", "onBlur"), Jt(Ua, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Rf = new Set("cancel close invalid load scroll toggle".split(" ").concat(_r));
  function Va(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Ld(r, t, void 0, e), e.currentTarget = null;
  }
  function Qa(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var x = r[u], j = x.instance, T = x.currentTarget;
          if (x = x.listener, j !== s && i.isPropagationStopped()) break e;
          Va(i, x, T), s = j;
        }
        else for (u = 0; u < r.length; u++) {
          if (x = r[u], j = x.instance, T = x.currentTarget, x = x.listener, j !== s && i.isPropagationStopped()) break e;
          Va(i, x, T), s = j;
        }
      }
    }
    if (ei) throw e = _l, ei = !1, _l = null, e;
  }
  function Pe(e, t) {
    var n = t[ls];
    n === void 0 && (n = t[ls] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ka(t, e, 2, !1), n.add(r));
  }
  function Zl(e, t, n) {
    var r = 0;
    t && (r |= 4), Ka(n, e, r, t);
  }
  var vi = "_reactListening" + Math.random().toString(36).slice(2);
  function Tr(e) {
    if (!e[vi]) {
      e[vi] = !0, h.forEach(function(n) {
        n !== "selectionchange" && (Rf.has(n) || Zl(n, !1, e), Zl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vi] || (t[vi] = !0, Zl("selectionchange", !1, t));
    }
  }
  function Ka(e, t, n, r) {
    switch (ga(t)) {
      case 1:
        var i = Yd;
        break;
      case 4:
        i = Xd;
        break;
      default:
        i = Il;
    }
    n = i.bind(null, t, n, e), i = void 0, !bl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Jl(e, t, n, r, i) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var x = r.stateNode.containerInfo;
        if (x === i || x.nodeType === 8 && x.parentNode === i) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var j = u.tag;
          if ((j === 3 || j === 4) && (j = u.stateNode.containerInfo, j === i || j.nodeType === 8 && j.parentNode === i)) return;
          u = u.return;
        }
        for (; x !== null; ) {
          if (u = vn(x), u === null) return;
          if (j = u.tag, j === 5 || j === 6) {
            r = s = u;
            continue e;
          }
          x = x.parentNode;
        }
      }
      r = r.return;
    }
    Zo(function() {
      var T = s, R = Nl(n), F = [];
      e: {
        var I = Ba.get(e);
        if (I !== void 0) {
          var V = Fl, X = e;
          switch (e) {
            case "keypress":
              if (di(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = ff;
              break;
            case "focusin":
              X = "focus", V = Hl;
              break;
            case "focusout":
              X = "blur", V = Hl;
              break;
            case "beforeblur":
            case "afterblur":
              V = Hl;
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
              V = ya;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Jd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = mf;
              break;
            case $a:
            case Oa:
            case Ha:
              V = nf;
              break;
            case Ua:
              V = vf;
              break;
            case "scroll":
              V = qd;
              break;
            case "wheel":
              V = yf;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = lf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = ka;
          }
          var J = (t & 4) !== 0, Oe = !J && e === "scroll", E = J ? I !== null ? I + "Capture" : null : I;
          J = [];
          for (var N = T, b; N !== null; ) {
            b = N;
            var $ = b.stateNode;
            if (b.tag === 5 && $ !== null && (b = $, E !== null && ($ = dr(N, E), $ != null && J.push(zr(N, $, b)))), Oe) break;
            N = N.return;
          }
          0 < J.length && (I = new V(I, X, null, n, R), F.push({ event: I, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", V = e === "mouseout" || e === "pointerout", I && n !== Sl && (X = n.relatedTarget || n.fromElement) && (vn(X) || X[Ft])) break e;
          if ((V || I) && (I = R.window === R ? R : (I = R.ownerDocument) ? I.defaultView || I.parentWindow : window, V ? (X = n.relatedTarget || n.toElement, V = T, X = X ? vn(X) : null, X !== null && (Oe = gn(X), X !== Oe || X.tag !== 5 && X.tag !== 6) && (X = null)) : (V = null, X = T), V !== X)) {
            if (J = ya, $ = "onMouseLeave", E = "onMouseEnter", N = "mouse", (e === "pointerout" || e === "pointerover") && (J = ka, $ = "onPointerLeave", E = "onPointerEnter", N = "pointer"), Oe = V == null ? I : Bn(V), b = X == null ? I : Bn(X), I = new J($, N + "leave", V, n, R), I.target = Oe, I.relatedTarget = b, $ = null, vn(R) === T && (J = new J(E, N + "enter", X, n, R), J.target = b, J.relatedTarget = Oe, $ = J), Oe = $, V && X) t: {
              for (J = V, E = X, N = 0, b = J; b; b = Hn(b)) N++;
              for (b = 0, $ = E; $; $ = Hn($)) b++;
              for (; 0 < N - b; ) J = Hn(J), N--;
              for (; 0 < b - N; ) E = Hn(E), b--;
              for (; N--; ) {
                if (J === E || E !== null && J === E.alternate) break t;
                J = Hn(J), E = Hn(E);
              }
              J = null;
            }
            else J = null;
            V !== null && Ga(F, I, V, J, !1), X !== null && Oe !== null && Ga(F, Oe, X, J, !0);
          }
        }
        e: {
          if (I = T ? Bn(T) : window, V = I.nodeName && I.nodeName.toLowerCase(), V === "select" || V === "input" && I.type === "file") var ee = Cf;
          else if (ba(I)) if (Ta) ee = zf;
          else {
            ee = _f;
            var ie = bf;
          }
          else (V = I.nodeName) && V.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (ee = Tf);
          if (ee && (ee = ee(e, T))) {
            _a(F, ee, n, R);
            break e;
          }
          ie && ie(e, I, T), e === "focusout" && (ie = I._wrapperState) && ie.controlled && I.type === "number" && At(I, "number", I.value);
        }
        switch (ie = T ? Bn(T) : window, e) {
          case "focusin":
            (ba(ie) || ie.contentEditable === "true") && ($n = ie, Kl = T, br = null);
            break;
          case "focusout":
            br = Kl = $n = null;
            break;
          case "mousedown":
            Gl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gl = !1, Aa(F, n, R);
            break;
          case "selectionchange":
            if (Lf) break;
          case "keydown":
          case "keyup":
            Aa(F, n, R);
        }
        var le;
        if (Bl) e: {
          switch (e) {
            case "compositionstart":
              var se = "onCompositionStart";
              break e;
            case "compositionend":
              se = "onCompositionEnd";
              break e;
            case "compositionupdate":
              se = "onCompositionUpdate";
              break e;
          }
          se = void 0;
        }
        else Fn ? Ea(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (ja && n.locale !== "ko" && (Fn || se !== "onCompositionStart" ? se === "onCompositionEnd" && Fn && (le = va()) : (Zt = R, Al = "value" in Zt ? Zt.value : Zt.textContent, Fn = !0)), ie = xi(T, se), 0 < ie.length && (se = new wa(se, e, null, n, R), F.push({ event: se, listeners: ie }), le ? se.data = le : (le = Ca(n), le !== null && (se.data = le)))), (le = kf ? jf(e, n) : Sf(e, n)) && (T = xi(T, "onBeforeInput"), 0 < T.length && (R = new wa("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: T }), R.data = le));
      }
      Qa(F, t);
    });
  }
  function zr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function xi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, s = i.stateNode;
      i.tag === 5 && s !== null && (i = s, s = dr(e, n), s != null && r.unshift(zr(e, s, i)), s = dr(e, t), s != null && r.push(zr(e, s, i))), e = e.return;
    }
    return r;
  }
  function Hn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ga(e, t, n, r, i) {
    for (var s = t._reactName, u = []; n !== null && n !== r; ) {
      var x = n, j = x.alternate, T = x.stateNode;
      if (j !== null && j === r) break;
      x.tag === 5 && T !== null && (x = T, i ? (j = dr(n, s), j != null && u.unshift(zr(n, j, x))) : i || (j = dr(n, s), j != null && u.push(zr(n, j, x)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Af = /\r\n?/g, Ff = /\u0000|\uFFFD/g;
  function Ya(e) {
    return (typeof e == "string" ? e : "" + e).replace(Af, `
`).replace(Ff, "");
  }
  function yi(e, t, n) {
    if (t = Ya(t), Ya(e) !== t && n) throw Error(c(425));
  }
  function wi() {
  }
  var es = null, ts = null;
  function ns(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rs = typeof setTimeout == "function" ? setTimeout : void 0, $f = typeof clearTimeout == "function" ? clearTimeout : void 0, Xa = typeof Promise == "function" ? Promise : void 0, Of = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xa < "u" ? function(e) {
    return Xa.resolve(null).then(e).catch(Hf);
  } : rs;
  function Hf(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function is(e, t) {
    var n = t, r = 0;
    do {
      var i = n.nextSibling;
      if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
        if (r === 0) {
          e.removeChild(i), wr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = i;
    } while (n);
    wr(t);
  }
  function en(e) {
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
  function qa(e) {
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
  var Un = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Un, Mr = "__reactProps$" + Un, Ft = "__reactContainer$" + Un, ls = "__reactEvents$" + Un, Uf = "__reactListeners$" + Un, Bf = "__reactHandles$" + Un;
  function vn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Lt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = qa(e); e !== null; ) {
          if (n = e[Lt]) return n;
          e = qa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Pr(e) {
    return e = e[Lt] || e[Ft], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Bn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(c(33));
  }
  function ki(e) {
    return e[Mr] || null;
  }
  var ss = [], Wn = -1;
  function tn(e) {
    return { current: e };
  }
  function Le(e) {
    0 > Wn || (e.current = ss[Wn], ss[Wn] = null, Wn--);
  }
  function Te(e, t) {
    Wn++, ss[Wn] = e.current, e.current = t;
  }
  var nn = {}, qe = tn(nn), it = tn(!1), xn = nn;
  function Vn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return nn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, s;
    for (s in n) i[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function lt(e) {
    return e = e.childContextTypes, e != null;
  }
  function ji() {
    Le(it), Le(qe);
  }
  function Za(e, t, n) {
    if (qe.current !== nn) throw Error(c(168));
    Te(qe, t), Te(it, n);
  }
  function Ja(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(c(108, de(e) || "Unknown", i));
    return W({}, n, r);
  }
  function Si(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || nn, xn = qe.current, Te(qe, e), Te(it, it.current), !0;
  }
  function ec(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(c(169));
    n ? (e = Ja(e, t, xn), r.__reactInternalMemoizedMergedChildContext = e, Le(it), Le(qe), Te(qe, e)) : Le(it), Te(it, n);
  }
  var $t = null, Ni = !1, os = !1;
  function tc(e) {
    $t === null ? $t = [e] : $t.push(e);
  }
  function Wf(e) {
    Ni = !0, tc(e);
  }
  function rn() {
    if (!os && $t !== null) {
      os = !0;
      var e = 0, t = be;
      try {
        var n = $t;
        for (be = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        $t = null, Ni = !1;
      } catch (i) {
        throw $t !== null && ($t = $t.slice(e + 1)), ra(Tl, rn), i;
      } finally {
        be = t, os = !1;
      }
    }
    return null;
  }
  var Qn = [], Kn = 0, Ei = null, Ci = 0, vt = [], xt = 0, yn = null, Ot = 1, Ht = "";
  function wn(e, t) {
    Qn[Kn++] = Ci, Qn[Kn++] = Ei, Ei = e, Ci = t;
  }
  function nc(e, t, n) {
    vt[xt++] = Ot, vt[xt++] = Ht, vt[xt++] = yn, yn = e;
    var r = Ot;
    e = Ht;
    var i = 32 - Nt(r) - 1;
    r &= ~(1 << i), n += 1;
    var s = 32 - Nt(t) + i;
    if (30 < s) {
      var u = i - i % 5;
      s = (r & (1 << u) - 1).toString(32), r >>= u, i -= u, Ot = 1 << 32 - Nt(t) + i | n << i | r, Ht = s + e;
    } else Ot = 1 << s | n << i | r, Ht = e;
  }
  function as(e) {
    e.return !== null && (wn(e, 1), nc(e, 1, 0));
  }
  function cs(e) {
    for (; e === Ei; ) Ei = Qn[--Kn], Qn[Kn] = null, Ci = Qn[--Kn], Qn[Kn] = null;
    for (; e === yn; ) yn = vt[--xt], vt[xt] = null, Ht = vt[--xt], vt[xt] = null, Ot = vt[--xt], vt[xt] = null;
  }
  var dt = null, ft = null, Ie = !1, Ct = null;
  function rc(e, t) {
    var n = jt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ic(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = en(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yn !== null ? { id: Ot, overflow: Ht } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = jt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, dt = e, ft = null, !0) : !1;
      default:
        return !1;
    }
  }
  function us(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ds(e) {
    if (Ie) {
      var t = ft;
      if (t) {
        var n = t;
        if (!ic(e, t)) {
          if (us(e)) throw Error(c(418));
          t = en(n.nextSibling);
          var r = dt;
          t && ic(e, t) ? rc(r, n) : (e.flags = e.flags & -4097 | 2, Ie = !1, dt = e);
        }
      } else {
        if (us(e)) throw Error(c(418));
        e.flags = e.flags & -4097 | 2, Ie = !1, dt = e;
      }
    }
  }
  function lc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    dt = e;
  }
  function bi(e) {
    if (e !== dt) return !1;
    if (!Ie) return lc(e), Ie = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ns(e.type, e.memoizedProps)), t && (t = ft)) {
      if (us(e)) throw sc(), Error(c(418));
      for (; t; ) rc(e, t), t = en(t.nextSibling);
    }
    if (lc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ft = en(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ft = null;
      }
    } else ft = dt ? en(e.stateNode.nextSibling) : null;
    return !0;
  }
  function sc() {
    for (var e = ft; e; ) e = en(e.nextSibling);
  }
  function Gn() {
    ft = dt = null, Ie = !1;
  }
  function fs(e) {
    Ct === null ? Ct = [e] : Ct.push(e);
  }
  var Vf = Se.ReactCurrentBatchConfig;
  function Lr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(c(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(c(147, e));
        var i = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(u) {
          var x = i.refs;
          u === null ? delete x[s] : x[s] = u;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(c(284));
      if (!n._owner) throw Error(c(290, e));
    }
    return e;
  }
  function _i(e, t) {
    throw e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function oc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ac(e) {
    function t(E, N) {
      if (e) {
        var b = E.deletions;
        b === null ? (E.deletions = [N], E.flags |= 16) : b.push(N);
      }
    }
    function n(E, N) {
      if (!e) return null;
      for (; N !== null; ) t(E, N), N = N.sibling;
      return null;
    }
    function r(E, N) {
      for (E = /* @__PURE__ */ new Map(); N !== null; ) N.key !== null ? E.set(N.key, N) : E.set(N.index, N), N = N.sibling;
      return E;
    }
    function i(E, N) {
      return E = fn(E, N), E.index = 0, E.sibling = null, E;
    }
    function s(E, N, b) {
      return E.index = b, e ? (b = E.alternate, b !== null ? (b = b.index, b < N ? (E.flags |= 2, N) : b) : (E.flags |= 2, N)) : (E.flags |= 1048576, N);
    }
    function u(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function x(E, N, b, $) {
      return N === null || N.tag !== 6 ? (N = ro(b, E.mode, $), N.return = E, N) : (N = i(N, b), N.return = E, N);
    }
    function j(E, N, b, $) {
      var ee = b.type;
      return ee === ce ? R(E, N, b.props.children, $, b.key) : N !== null && (N.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === Q && oc(ee) === N.type) ? ($ = i(N, b.props), $.ref = Lr(E, N, b), $.return = E, $) : ($ = Zi(b.type, b.key, b.props, null, E.mode, $), $.ref = Lr(E, N, b), $.return = E, $);
    }
    function T(E, N, b, $) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== b.containerInfo || N.stateNode.implementation !== b.implementation ? (N = io(b, E.mode, $), N.return = E, N) : (N = i(N, b.children || []), N.return = E, N);
    }
    function R(E, N, b, $, ee) {
      return N === null || N.tag !== 7 ? (N = _n(b, E.mode, $, ee), N.return = E, N) : (N = i(N, b), N.return = E, N);
    }
    function F(E, N, b) {
      if (typeof N == "string" && N !== "" || typeof N == "number") return N = ro("" + N, E.mode, b), N.return = E, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Ce:
            return b = Zi(N.type, N.key, N.props, null, E.mode, b), b.ref = Lr(E, null, N), b.return = E, b;
          case ye:
            return N = io(N, E.mode, b), N.return = E, N;
          case Q:
            var $ = N._init;
            return F(E, $(N._payload), b);
        }
        if (ar(N) || Z(N)) return N = _n(N, E.mode, b, null), N.return = E, N;
        _i(E, N);
      }
      return null;
    }
    function I(E, N, b, $) {
      var ee = N !== null ? N.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number") return ee !== null ? null : x(E, N, "" + b, $);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ce:
            return b.key === ee ? j(E, N, b, $) : null;
          case ye:
            return b.key === ee ? T(E, N, b, $) : null;
          case Q:
            return ee = b._init, I(
              E,
              N,
              ee(b._payload),
              $
            );
        }
        if (ar(b) || Z(b)) return ee !== null ? null : R(E, N, b, $, null);
        _i(E, b);
      }
      return null;
    }
    function V(E, N, b, $, ee) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return E = E.get(b) || null, x(N, E, "" + $, ee);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Ce:
            return E = E.get($.key === null ? b : $.key) || null, j(N, E, $, ee);
          case ye:
            return E = E.get($.key === null ? b : $.key) || null, T(N, E, $, ee);
          case Q:
            var ie = $._init;
            return V(E, N, b, ie($._payload), ee);
        }
        if (ar($) || Z($)) return E = E.get(b) || null, R(N, E, $, ee, null);
        _i(N, $);
      }
      return null;
    }
    function X(E, N, b, $) {
      for (var ee = null, ie = null, le = N, se = N = 0, Qe = null; le !== null && se < b.length; se++) {
        le.index > se ? (Qe = le, le = null) : Qe = le.sibling;
        var Ne = I(E, le, b[se], $);
        if (Ne === null) {
          le === null && (le = Qe);
          break;
        }
        e && le && Ne.alternate === null && t(E, le), N = s(Ne, N, se), ie === null ? ee = Ne : ie.sibling = Ne, ie = Ne, le = Qe;
      }
      if (se === b.length) return n(E, le), Ie && wn(E, se), ee;
      if (le === null) {
        for (; se < b.length; se++) le = F(E, b[se], $), le !== null && (N = s(le, N, se), ie === null ? ee = le : ie.sibling = le, ie = le);
        return Ie && wn(E, se), ee;
      }
      for (le = r(E, le); se < b.length; se++) Qe = V(le, E, se, b[se], $), Qe !== null && (e && Qe.alternate !== null && le.delete(Qe.key === null ? se : Qe.key), N = s(Qe, N, se), ie === null ? ee = Qe : ie.sibling = Qe, ie = Qe);
      return e && le.forEach(function(hn) {
        return t(E, hn);
      }), Ie && wn(E, se), ee;
    }
    function J(E, N, b, $) {
      var ee = Z(b);
      if (typeof ee != "function") throw Error(c(150));
      if (b = ee.call(b), b == null) throw Error(c(151));
      for (var ie = ee = null, le = N, se = N = 0, Qe = null, Ne = b.next(); le !== null && !Ne.done; se++, Ne = b.next()) {
        le.index > se ? (Qe = le, le = null) : Qe = le.sibling;
        var hn = I(E, le, Ne.value, $);
        if (hn === null) {
          le === null && (le = Qe);
          break;
        }
        e && le && hn.alternate === null && t(E, le), N = s(hn, N, se), ie === null ? ee = hn : ie.sibling = hn, ie = hn, le = Qe;
      }
      if (Ne.done) return n(
        E,
        le
      ), Ie && wn(E, se), ee;
      if (le === null) {
        for (; !Ne.done; se++, Ne = b.next()) Ne = F(E, Ne.value, $), Ne !== null && (N = s(Ne, N, se), ie === null ? ee = Ne : ie.sibling = Ne, ie = Ne);
        return Ie && wn(E, se), ee;
      }
      for (le = r(E, le); !Ne.done; se++, Ne = b.next()) Ne = V(le, E, se, Ne.value, $), Ne !== null && (e && Ne.alternate !== null && le.delete(Ne.key === null ? se : Ne.key), N = s(Ne, N, se), ie === null ? ee = Ne : ie.sibling = Ne, ie = Ne);
      return e && le.forEach(function(Nh) {
        return t(E, Nh);
      }), Ie && wn(E, se), ee;
    }
    function Oe(E, N, b, $) {
      if (typeof b == "object" && b !== null && b.type === ce && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ce:
            e: {
              for (var ee = b.key, ie = N; ie !== null; ) {
                if (ie.key === ee) {
                  if (ee = b.type, ee === ce) {
                    if (ie.tag === 7) {
                      n(E, ie.sibling), N = i(ie, b.props.children), N.return = E, E = N;
                      break e;
                    }
                  } else if (ie.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === Q && oc(ee) === ie.type) {
                    n(E, ie.sibling), N = i(ie, b.props), N.ref = Lr(E, ie, b), N.return = E, E = N;
                    break e;
                  }
                  n(E, ie);
                  break;
                } else t(E, ie);
                ie = ie.sibling;
              }
              b.type === ce ? (N = _n(b.props.children, E.mode, $, b.key), N.return = E, E = N) : ($ = Zi(b.type, b.key, b.props, null, E.mode, $), $.ref = Lr(E, N, b), $.return = E, E = $);
            }
            return u(E);
          case ye:
            e: {
              for (ie = b.key; N !== null; ) {
                if (N.key === ie) if (N.tag === 4 && N.stateNode.containerInfo === b.containerInfo && N.stateNode.implementation === b.implementation) {
                  n(E, N.sibling), N = i(N, b.children || []), N.return = E, E = N;
                  break e;
                } else {
                  n(E, N);
                  break;
                }
                else t(E, N);
                N = N.sibling;
              }
              N = io(b, E.mode, $), N.return = E, E = N;
            }
            return u(E);
          case Q:
            return ie = b._init, Oe(E, N, ie(b._payload), $);
        }
        if (ar(b)) return X(E, N, b, $);
        if (Z(b)) return J(E, N, b, $);
        _i(E, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" ? (b = "" + b, N !== null && N.tag === 6 ? (n(E, N.sibling), N = i(N, b), N.return = E, E = N) : (n(E, N), N = ro(b, E.mode, $), N.return = E, E = N), u(E)) : n(E, N);
    }
    return Oe;
  }
  var Yn = ac(!0), cc = ac(!1), Ti = tn(null), zi = null, Xn = null, hs = null;
  function ps() {
    hs = Xn = zi = null;
  }
  function ms(e) {
    var t = Ti.current;
    Le(Ti), e._currentValue = t;
  }
  function gs(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function qn(e, t) {
    zi = e, hs = Xn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (hs !== e) if (e = { context: e, memoizedValue: t, next: null }, Xn === null) {
      if (zi === null) throw Error(c(308));
      Xn = e, zi.dependencies = { lanes: 0, firstContext: e };
    } else Xn = Xn.next = e;
    return t;
  }
  var kn = null;
  function vs(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  function uc(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, vs(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ut(e, r);
  }
  function Ut(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ln = !1;
  function xs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function dc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Bt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function sn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (je & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Ut(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, vs(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ut(e, n);
  }
  function Mi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Pl(e, n);
    }
  }
  function fc(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var i = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          s === null ? i = s = u : s = s.next = u, n = n.next;
        } while (n !== null);
        s === null ? i = s = t : s = s.next = t;
      } else i = s = t;
      n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Pi(e, t, n, r) {
    var i = e.updateQueue;
    ln = !1;
    var s = i.firstBaseUpdate, u = i.lastBaseUpdate, x = i.shared.pending;
    if (x !== null) {
      i.shared.pending = null;
      var j = x, T = j.next;
      j.next = null, u === null ? s = T : u.next = T, u = j;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, x = R.lastBaseUpdate, x !== u && (x === null ? R.firstBaseUpdate = T : x.next = T, R.lastBaseUpdate = j));
    }
    if (s !== null) {
      var F = i.baseState;
      u = 0, R = T = j = null, x = s;
      do {
        var I = x.lane, V = x.eventTime;
        if ((r & I) === I) {
          R !== null && (R = R.next = {
            eventTime: V,
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          });
          e: {
            var X = e, J = x;
            switch (I = t, V = n, J.tag) {
              case 1:
                if (X = J.payload, typeof X == "function") {
                  F = X.call(V, F, I);
                  break e;
                }
                F = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = J.payload, I = typeof X == "function" ? X.call(V, F, I) : X, I == null) break e;
                F = W({}, F, I);
                break e;
              case 2:
                ln = !0;
            }
          }
          x.callback !== null && x.lane !== 0 && (e.flags |= 64, I = i.effects, I === null ? i.effects = [x] : I.push(x));
        } else V = { eventTime: V, lane: I, tag: x.tag, payload: x.payload, callback: x.callback, next: null }, R === null ? (T = R = V, j = F) : R = R.next = V, u |= I;
        if (x = x.next, x === null) {
          if (x = i.shared.pending, x === null) break;
          I = x, x = I.next, I.next = null, i.lastBaseUpdate = I, i.shared.pending = null;
        }
      } while (!0);
      if (R === null && (j = F), i.baseState = j, i.firstBaseUpdate = T, i.lastBaseUpdate = R, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else s === null && (i.shared.lanes = 0);
      Nn |= u, e.lanes = u, e.memoizedState = F;
    }
  }
  function hc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(c(191, i));
        i.call(r);
      }
    }
  }
  var Dr = {}, Dt = tn(Dr), Ir = tn(Dr), Rr = tn(Dr);
  function jn(e) {
    if (e === Dr) throw Error(c(174));
    return e;
  }
  function ys(e, t) {
    switch (Te(Rr, t), Te(Ir, e), Te(Dt, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : wl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = wl(t, e);
    }
    Le(Dt), Te(Dt, t);
  }
  function Zn() {
    Le(Dt), Le(Ir), Le(Rr);
  }
  function pc(e) {
    jn(Rr.current);
    var t = jn(Dt.current), n = wl(t, e.type);
    t !== n && (Te(Ir, e), Te(Dt, n));
  }
  function ws(e) {
    Ir.current === e && (Le(Dt), Le(Ir));
  }
  var Re = tn(0);
  function Li(e) {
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
  var ks = [];
  function js() {
    for (var e = 0; e < ks.length; e++) ks[e]._workInProgressVersionPrimary = null;
    ks.length = 0;
  }
  var Di = Se.ReactCurrentDispatcher, Ss = Se.ReactCurrentBatchConfig, Sn = 0, Ae = null, Ue = null, We = null, Ii = !1, Ar = !1, Fr = 0, Qf = 0;
  function Ze() {
    throw Error(c(321));
  }
  function Ns(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Et(e[n], t[n])) return !1;
    return !0;
  }
  function Es(e, t, n, r, i, s) {
    if (Sn = s, Ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Di.current = e === null || e.memoizedState === null ? Xf : qf, e = n(r, i), Ar) {
      s = 0;
      do {
        if (Ar = !1, Fr = 0, 25 <= s) throw Error(c(301));
        s += 1, We = Ue = null, t.updateQueue = null, Di.current = Zf, e = n(r, i);
      } while (Ar);
    }
    if (Di.current = Fi, t = Ue !== null && Ue.next !== null, Sn = 0, We = Ue = Ae = null, Ii = !1, t) throw Error(c(300));
    return e;
  }
  function Cs() {
    var e = Fr !== 0;
    return Fr = 0, e;
  }
  function It() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? Ae.memoizedState = We = e : We = We.next = e, We;
  }
  function wt() {
    if (Ue === null) {
      var e = Ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = We === null ? Ae.memoizedState : We.next;
    if (t !== null) We = t, Ue = e;
    else {
      if (e === null) throw Error(c(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, We === null ? Ae.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function $r(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function bs(e) {
    var t = wt(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var r = Ue, i = r.baseQueue, s = n.pending;
    if (s !== null) {
      if (i !== null) {
        var u = i.next;
        i.next = s.next, s.next = u;
      }
      r.baseQueue = i = s, n.pending = null;
    }
    if (i !== null) {
      s = i.next, r = r.baseState;
      var x = u = null, j = null, T = s;
      do {
        var R = T.lane;
        if ((Sn & R) === R) j !== null && (j = j.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var F = {
            lane: R,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          j === null ? (x = j = F, u = r) : j = j.next = F, Ae.lanes |= R, Nn |= R;
        }
        T = T.next;
      } while (T !== null && T !== s);
      j === null ? u = r : j.next = x, Et(r, t.memoizedState) || (st = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = j, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        s = i.lane, Ae.lanes |= s, Nn |= s, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function _s(e) {
    var t = wt(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, s = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var u = i = i.next;
      do
        s = e(s, u.action), u = u.next;
      while (u !== i);
      Et(s, t.memoizedState) || (st = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function mc() {
  }
  function gc(e, t) {
    var n = Ae, r = wt(), i = t(), s = !Et(r.memoizedState, i);
    if (s && (r.memoizedState = i, st = !0), r = r.queue, Ts(yc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, Or(9, xc.bind(null, n, r, i, t), void 0, null), Ve === null) throw Error(c(349));
      (Sn & 30) !== 0 || vc(n, t, i);
    }
    return i;
  }
  function vc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function xc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, wc(t) && kc(e);
  }
  function yc(e, t, n) {
    return n(function() {
      wc(t) && kc(e);
    });
  }
  function wc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Et(e, n);
    } catch {
      return !0;
    }
  }
  function kc(e) {
    var t = Ut(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function jc(e) {
    var t = It();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $r, lastRenderedState: e }, t.queue = e, e = e.dispatch = Yf.bind(null, Ae, e), [t.memoizedState, e];
  }
  function Or(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Ae.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Sc() {
    return wt().memoizedState;
  }
  function Ri(e, t, n, r) {
    var i = It();
    Ae.flags |= e, i.memoizedState = Or(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ai(e, t, n, r) {
    var i = wt();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (Ue !== null) {
      var u = Ue.memoizedState;
      if (s = u.destroy, r !== null && Ns(r, u.deps)) {
        i.memoizedState = Or(t, n, s, r);
        return;
      }
    }
    Ae.flags |= e, i.memoizedState = Or(1 | t, n, s, r);
  }
  function Nc(e, t) {
    return Ri(8390656, 8, e, t);
  }
  function Ts(e, t) {
    return Ai(2048, 8, e, t);
  }
  function Ec(e, t) {
    return Ai(4, 2, e, t);
  }
  function Cc(e, t) {
    return Ai(4, 4, e, t);
  }
  function bc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function _c(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ai(4, 4, bc.bind(null, t, e), n);
  }
  function zs() {
  }
  function Tc(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ns(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function zc(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ns(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Mc(e, t, n) {
    return (Sn & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = n) : (Et(n, t) || (n = oa(), Ae.lanes |= n, Nn |= n, e.baseState = !0), t);
  }
  function Kf(e, t) {
    var n = be;
    be = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ss.transition;
    Ss.transition = {};
    try {
      e(!1), t();
    } finally {
      be = n, Ss.transition = r;
    }
  }
  function Pc() {
    return wt().memoizedState;
  }
  function Gf(e, t, n) {
    var r = un(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Lc(e)) Dc(t, n);
    else if (n = uc(e, t, n, r), n !== null) {
      var i = nt();
      zt(n, e, r, i), Ic(n, t, r);
    }
  }
  function Yf(e, t, n) {
    var r = un(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Lc(e)) Dc(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var u = t.lastRenderedState, x = s(u, n);
        if (i.hasEagerState = !0, i.eagerState = x, Et(x, u)) {
          var j = t.interleaved;
          j === null ? (i.next = i, vs(t)) : (i.next = j.next, j.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = uc(e, t, i, r), n !== null && (i = nt(), zt(n, e, r, i), Ic(n, t, r));
    }
  }
  function Lc(e) {
    var t = e.alternate;
    return e === Ae || t !== null && t === Ae;
  }
  function Dc(e, t) {
    Ar = Ii = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ic(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Pl(e, n);
    }
  }
  var Fi = { readContext: yt, useCallback: Ze, useContext: Ze, useEffect: Ze, useImperativeHandle: Ze, useInsertionEffect: Ze, useLayoutEffect: Ze, useMemo: Ze, useReducer: Ze, useRef: Ze, useState: Ze, useDebugValue: Ze, useDeferredValue: Ze, useTransition: Ze, useMutableSource: Ze, useSyncExternalStore: Ze, useId: Ze, unstable_isNewReconciler: !1 }, Xf = { readContext: yt, useCallback: function(e, t) {
    return It().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: Nc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ri(
      4194308,
      4,
      bc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Ri(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ri(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = It();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = It();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Gf.bind(null, Ae, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = It();
    return e = { current: e }, t.memoizedState = e;
  }, useState: jc, useDebugValue: zs, useDeferredValue: function(e) {
    return It().memoizedState = e;
  }, useTransition: function() {
    var e = jc(!1), t = e[0];
    return e = Kf.bind(null, e[1]), It().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Ae, i = It();
    if (Ie) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else {
      if (n = t(), Ve === null) throw Error(c(349));
      (Sn & 30) !== 0 || vc(r, t, n);
    }
    i.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return i.queue = s, Nc(yc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Or(9, xc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = It(), t = Ve.identifierPrefix;
    if (Ie) {
      var n = Ht, r = Ot;
      n = (r & ~(1 << 32 - Nt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Fr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Qf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, qf = {
    readContext: yt,
    useCallback: Tc,
    useContext: yt,
    useEffect: Ts,
    useImperativeHandle: _c,
    useInsertionEffect: Ec,
    useLayoutEffect: Cc,
    useMemo: zc,
    useReducer: bs,
    useRef: Sc,
    useState: function() {
      return bs($r);
    },
    useDebugValue: zs,
    useDeferredValue: function(e) {
      var t = wt();
      return Mc(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = bs($r)[0], t = wt().memoizedState;
      return [e, t];
    },
    useMutableSource: mc,
    useSyncExternalStore: gc,
    useId: Pc,
    unstable_isNewReconciler: !1
  }, Zf = { readContext: yt, useCallback: Tc, useContext: yt, useEffect: Ts, useImperativeHandle: _c, useInsertionEffect: Ec, useLayoutEffect: Cc, useMemo: zc, useReducer: _s, useRef: Sc, useState: function() {
    return _s($r);
  }, useDebugValue: zs, useDeferredValue: function(e) {
    var t = wt();
    return Ue === null ? t.memoizedState = e : Mc(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = _s($r)[0], t = wt().memoizedState;
    return [e, t];
  }, useMutableSource: mc, useSyncExternalStore: gc, useId: Pc, unstable_isNewReconciler: !1 };
  function bt(e, t) {
    if (e && e.defaultProps) {
      t = W({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ms(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : W({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var $i = { isMounted: function(e) {
    return (e = e._reactInternals) ? gn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = un(e), s = Bt(r, i);
    s.payload = t, n != null && (s.callback = n), t = sn(e, s, i), t !== null && (zt(t, e, i, r), Mi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = un(e), s = Bt(r, i);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = sn(e, s, i), t !== null && (zt(t, e, i, r), Mi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = nt(), r = un(e), i = Bt(n, r);
    i.tag = 2, t != null && (i.callback = t), t = sn(e, i, r), t !== null && (zt(t, e, r, n), Mi(t, e, r));
  } };
  function Rc(e, t, n, r, i, s, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, u) : t.prototype && t.prototype.isPureReactComponent ? !Cr(n, r) || !Cr(i, s) : !0;
  }
  function Ac(e, t, n) {
    var r = !1, i = nn, s = t.contextType;
    return typeof s == "object" && s !== null ? s = yt(s) : (i = lt(t) ? xn : qe.current, r = t.contextTypes, s = (r = r != null) ? Vn(e, i) : nn), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $i, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function Fc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $i.enqueueReplaceState(t, t.state, null);
  }
  function Ps(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, xs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = yt(s) : (s = lt(t) ? xn : qe.current, i.context = Vn(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ms(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && $i.enqueueReplaceState(i, i.state, null), Pi(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Jn(e, t) {
    try {
      var n = "", r = t;
      do
        n += Y(r), r = r.return;
      while (r);
      var i = n;
    } catch (s) {
      i = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function Ls(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ds(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Jf = typeof WeakMap == "function" ? WeakMap : Map;
  function $c(e, t, n) {
    n = Bt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Qi || (Qi = !0, Ys = r), Ds(e, t);
    }, n;
  }
  function Oc(e, t, n) {
    n = Bt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        Ds(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      Ds(e, t), typeof r != "function" && (an === null ? an = /* @__PURE__ */ new Set([this]) : an.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Hc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Jf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = hh.bind(null, e, t, n), t.then(e, e));
  }
  function Uc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Bc(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Bt(-1, 1), t.tag = 2, sn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var eh = Se.ReactCurrentOwner, st = !1;
  function tt(e, t, n, r) {
    t.child = e === null ? cc(t, null, n, r) : Yn(t, e.child, n, r);
  }
  function Wc(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return qn(t, i), r = Es(e, t, n, r, s, i), n = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (Ie && n && as(t), t.flags |= 1, tt(e, t, r, i), t.child);
  }
  function Vc(e, t, n, r, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !no(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Qc(e, t, s, r, i)) : (e = Zi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & i) === 0) {
      var u = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Cr, n(u, r) && e.ref === t.ref) return Wt(e, t, i);
    }
    return t.flags |= 1, e = fn(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qc(e, t, n, r, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Cr(s, r) && e.ref === t.ref) if (st = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Wt(e, t, i);
    }
    return Is(e, t, n, r, i);
  }
  function Kc(e, t, n) {
    var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(tr, ht), ht |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(tr, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Te(tr, ht), ht |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Te(tr, ht), ht |= r;
    return tt(e, t, i, n), t.child;
  }
  function Gc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Is(e, t, n, r, i) {
    var s = lt(n) ? xn : qe.current;
    return s = Vn(t, s), qn(t, i), n = Es(e, t, n, r, s, i), r = Cs(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (Ie && r && as(t), t.flags |= 1, tt(e, t, n, i), t.child);
  }
  function Yc(e, t, n, r, i) {
    if (lt(n)) {
      var s = !0;
      Si(t);
    } else s = !1;
    if (qn(t, i), t.stateNode === null) Hi(e, t), Ac(t, n, r), Ps(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, x = t.memoizedProps;
      u.props = x;
      var j = u.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = yt(T) : (T = lt(n) ? xn : qe.current, T = Vn(t, T));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x !== r || j !== T) && Fc(t, u, r, T), ln = !1;
      var I = t.memoizedState;
      u.state = I, Pi(t, r, u, i), j = t.memoizedState, x !== r || I !== j || it.current || ln ? (typeof R == "function" && (Ms(t, n, R, r), j = t.memoizedState), (x = ln || Rc(t, n, x, r, I, j, T)) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = j), u.props = r, u.state = j, u.context = T, r = x) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, dc(e, t), x = t.memoizedProps, T = t.type === t.elementType ? x : bt(t.type, x), u.props = T, F = t.pendingProps, I = u.context, j = n.contextType, typeof j == "object" && j !== null ? j = yt(j) : (j = lt(n) ? xn : qe.current, j = Vn(t, j));
      var V = n.getDerivedStateFromProps;
      (R = typeof V == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x !== F || I !== j) && Fc(t, u, r, j), ln = !1, I = t.memoizedState, u.state = I, Pi(t, r, u, i);
      var X = t.memoizedState;
      x !== F || I !== X || it.current || ln ? (typeof V == "function" && (Ms(t, n, V, r), X = t.memoizedState), (T = ln || Rc(t, n, T, r, I, X, j) || !1) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, X, j), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, X, j)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = X), u.props = r, u.state = X, u.context = j, r = T) : (typeof u.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Rs(e, t, n, r, s, i);
  }
  function Rs(e, t, n, r, i, s) {
    Gc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && ec(t, n, !1), Wt(e, t, s);
    r = t.stateNode, eh.current = t;
    var x = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Yn(t, e.child, null, s), t.child = Yn(t, null, x, s)) : tt(e, t, x, s), t.memoizedState = r.state, i && ec(t, n, !0), t.child;
  }
  function Xc(e) {
    var t = e.stateNode;
    t.pendingContext ? Za(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Za(e, t.context, !1), ys(e, t.containerInfo);
  }
  function qc(e, t, n, r, i) {
    return Gn(), fs(i), t.flags |= 256, tt(e, t, n, r), t.child;
  }
  var As = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Fs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Zc(e, t, n) {
    var r = t.pendingProps, i = Re.current, s = !1, u = (t.flags & 128) !== 0, x;
    if ((x = u) || (x = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), x ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Te(Re, i & 1), e === null)
      return ds(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = u) : s = Ji(u, r, 0, null), e = _n(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Fs(n), t.memoizedState = As, e) : $s(t, u));
    if (i = e.memoizedState, i !== null && (x = i.dehydrated, x !== null)) return th(e, t, u, r, x, i, n);
    if (s) {
      s = r.fallback, u = t.mode, i = e.child, x = i.sibling;
      var j = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = j, t.deletions = null) : (r = fn(i, j), r.subtreeFlags = i.subtreeFlags & 14680064), x !== null ? s = fn(x, s) : (s = _n(s, u, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, u = e.child.memoizedState, u = u === null ? Fs(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, s.memoizedState = u, s.childLanes = e.childLanes & ~n, t.memoizedState = As, r;
    }
    return s = e.child, e = s.sibling, r = fn(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function $s(e, t) {
    return t = Ji({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Oi(e, t, n, r) {
    return r !== null && fs(r), Yn(t, e.child, null, n), e = $s(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function th(e, t, n, r, i, s, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ls(Error(c(422))), Oi(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Ji({ mode: "visible", children: r.children }, i, 0, null), s = _n(s, i, u, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Yn(t, e.child, null, u), t.child.memoizedState = Fs(u), t.memoizedState = As, s);
    if ((t.mode & 1) === 0) return Oi(e, t, u, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var x = r.dgst;
      return r = x, s = Error(c(419)), r = Ls(s, r, void 0), Oi(e, t, u, r);
    }
    if (x = (u & e.childLanes) !== 0, st || x) {
      if (r = Ve, r !== null) {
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
        i = (i & (r.suspendedLanes | u)) !== 0 ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, Ut(e, i), zt(r, e, i, -1));
      }
      return to(), r = Ls(Error(c(421))), Oi(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ph.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, ft = en(i.nextSibling), dt = t, Ie = !0, Ct = null, e !== null && (vt[xt++] = Ot, vt[xt++] = Ht, vt[xt++] = yn, Ot = e.id, Ht = e.overflow, yn = t), t = $s(t, r.children), t.flags |= 4096, t);
  }
  function Jc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), gs(e.return, t, n);
  }
  function Os(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
  }
  function eu(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, s = r.tail;
    if (tt(e, t, r.children, n), r = Re.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Jc(e, n, t);
        else if (e.tag === 19) Jc(e, n, t);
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
    if (Te(Re, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && Li(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Os(t, !1, i, n, s);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Li(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Os(t, !0, n, null, s);
        break;
      case "together":
        Os(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Hi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Wt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Nn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, n = fn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = fn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function nh(e, t, n) {
    switch (t.tag) {
      case 3:
        Xc(t), Gn();
        break;
      case 5:
        pc(t);
        break;
      case 1:
        lt(t.type) && Si(t);
        break;
      case 4:
        ys(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Te(Ti, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Te(Re, Re.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Zc(e, t, n) : (Te(Re, Re.current & 1), e = Wt(e, t, n), e !== null ? e.sibling : null);
        Te(Re, Re.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return eu(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Te(Re, Re.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Kc(e, t, n);
    }
    return Wt(e, t, n);
  }
  var tu, Hs, nu, ru;
  tu = function(e, t) {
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
  }, Hs = function() {
  }, nu = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, jn(Dt.current);
      var s = null;
      switch (n) {
        case "input":
          i = H(e, i), r = H(e, r), s = [];
          break;
        case "select":
          i = W({}, i, { value: void 0 }), r = W({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          i = yl(e, i), r = yl(e, r), s = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = wi);
      }
      kl(n, r);
      var u;
      n = null;
      for (T in i) if (!r.hasOwnProperty(T) && i.hasOwnProperty(T) && i[T] != null) if (T === "style") {
        var x = i[T];
        for (u in x) x.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (d.hasOwnProperty(T) ? s || (s = []) : (s = s || []).push(T, null));
      for (T in r) {
        var j = r[T];
        if (x = i != null ? i[T] : void 0, r.hasOwnProperty(T) && j !== x && (j != null || x != null)) if (T === "style") if (x) {
          for (u in x) !x.hasOwnProperty(u) || j && j.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in j) j.hasOwnProperty(u) && x[u] !== j[u] && (n || (n = {}), n[u] = j[u]);
        } else n || (s || (s = []), s.push(
          T,
          n
        )), n = j;
        else T === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, x = x ? x.__html : void 0, j != null && x !== j && (s = s || []).push(T, j)) : T === "children" ? typeof j != "string" && typeof j != "number" || (s = s || []).push(T, "" + j) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (d.hasOwnProperty(T) ? (j != null && T === "onScroll" && Pe("scroll", e), s || x === j || (s = [])) : (s = s || []).push(T, j));
      }
      n && (s = s || []).push("style", n);
      var T = s;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, ru = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Hr(e, t) {
    if (!Ie) switch (e.tailMode) {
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
  function Je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function rh(e, t, n) {
    var r = t.pendingProps;
    switch (cs(t), t.tag) {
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
        return Je(t), null;
      case 1:
        return lt(t.type) && ji(), Je(t), null;
      case 3:
        return r = t.stateNode, Zn(), Le(it), Le(qe), js(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ct !== null && (Zs(Ct), Ct = null))), Hs(e, t), Je(t), null;
      case 5:
        ws(t);
        var i = jn(Rr.current);
        if (n = t.type, e !== null && t.stateNode != null) nu(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(c(166));
            return Je(t), null;
          }
          if (e = jn(Dt.current), bi(t)) {
            r = t.stateNode, n = t.type;
            var s = t.memoizedProps;
            switch (r[Lt] = t, r[Mr] = s, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Pe("cancel", r), Pe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Pe("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < _r.length; i++) Pe(_r[i], r);
                break;
              case "source":
                Pe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Pe(
                  "error",
                  r
                ), Pe("load", r);
                break;
              case "details":
                Pe("toggle", r);
                break;
              case "input":
                ge(r, s), Pe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, Pe("invalid", r);
                break;
              case "textarea":
                Oo(r, s), Pe("invalid", r);
            }
            kl(n, s), i = null;
            for (var u in s) if (s.hasOwnProperty(u)) {
              var x = s[u];
              u === "children" ? typeof x == "string" ? r.textContent !== x && (s.suppressHydrationWarning !== !0 && yi(r.textContent, x, e), i = ["children", x]) : typeof x == "number" && r.textContent !== "" + x && (s.suppressHydrationWarning !== !0 && yi(
                r.textContent,
                x,
                e
              ), i = ["children", "" + x]) : d.hasOwnProperty(u) && x != null && u === "onScroll" && Pe("scroll", r);
            }
            switch (n) {
              case "input":
                Me(r), gt(r, s, !0);
                break;
              case "textarea":
                Me(r), Uo(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = wi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Bo(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Lt] = t, e[Mr] = r, tu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = jl(n, r), n) {
                case "dialog":
                  Pe("cancel", e), Pe("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Pe("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < _r.length; i++) Pe(_r[i], e);
                  i = r;
                  break;
                case "source":
                  Pe("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Pe(
                    "error",
                    e
                  ), Pe("load", e), i = r;
                  break;
                case "details":
                  Pe("toggle", e), i = r;
                  break;
                case "input":
                  ge(e, r), i = H(e, r), Pe("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = W({}, r, { value: void 0 }), Pe("invalid", e);
                  break;
                case "textarea":
                  Oo(e, r), i = yl(e, r), Pe("invalid", e);
                  break;
                default:
                  i = r;
              }
              kl(n, i), x = i;
              for (s in x) if (x.hasOwnProperty(s)) {
                var j = x[s];
                s === "style" ? Qo(e, j) : s === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && Wo(e, j)) : s === "children" ? typeof j == "string" ? (n !== "textarea" || j !== "") && cr(e, j) : typeof j == "number" && cr(e, "" + j) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (d.hasOwnProperty(s) ? j != null && s === "onScroll" && Pe("scroll", e) : j != null && Ee(e, s, j, u));
              }
              switch (n) {
                case "input":
                  Me(e), gt(e, r, !1);
                  break;
                case "textarea":
                  Me(e), Uo(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ae(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? Ln(e, !!r.multiple, s, !1) : r.defaultValue != null && Ln(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = wi);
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
        return Je(t), null;
      case 6:
        if (e && t.stateNode != null) ru(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
          if (n = jn(Rr.current), jn(Dt.current), bi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Lt] = t, (s = r.nodeValue !== n) && (e = dt, e !== null)) switch (e.tag) {
              case 3:
                yi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && yi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Lt] = t, t.stateNode = r;
        }
        return Je(t), null;
      case 13:
        if (Le(Re), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ie && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) sc(), Gn(), t.flags |= 98560, s = !1;
          else if (s = bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(c(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(c(317));
              s[Lt] = t;
            } else Gn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), s = !1;
          } else Ct !== null && (Zs(Ct), Ct = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Re.current & 1) !== 0 ? Be === 0 && (Be = 3) : to())), t.updateQueue !== null && (t.flags |= 4), Je(t), null);
      case 4:
        return Zn(), Hs(e, t), e === null && Tr(t.stateNode.containerInfo), Je(t), null;
      case 10:
        return ms(t.type._context), Je(t), null;
      case 17:
        return lt(t.type) && ji(), Je(t), null;
      case 19:
        if (Le(Re), s = t.memoizedState, s === null) return Je(t), null;
        if (r = (t.flags & 128) !== 0, u = s.rendering, u === null) if (r) Hr(s, !1);
        else {
          if (Be !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = Li(e), u !== null) {
              for (t.flags |= 128, Hr(s, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, u = s.alternate, u === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = u.childLanes, s.lanes = u.lanes, s.child = u.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = u.memoizedProps, s.memoizedState = u.memoizedState, s.updateQueue = u.updateQueue, s.type = u.type, e = u.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Te(Re, Re.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && $e() > nr && (t.flags |= 128, r = !0, Hr(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Li(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hr(s, !0), s.tail === null && s.tailMode === "hidden" && !u.alternate && !Ie) return Je(t), null;
          } else 2 * $e() - s.renderingStartTime > nr && n !== 1073741824 && (t.flags |= 128, r = !0, Hr(s, !1), t.lanes = 4194304);
          s.isBackwards ? (u.sibling = t.child, t.child = u) : (n = s.last, n !== null ? n.sibling = u : t.child = u, s.last = u);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = $e(), t.sibling = null, n = Re.current, Te(Re, r ? n & 1 | 2 : n & 1), t) : (Je(t), null);
      case 22:
      case 23:
        return eo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function ih(e, t) {
    switch (cs(t), t.tag) {
      case 1:
        return lt(t.type) && ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zn(), Le(it), Le(qe), js(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ws(t), null;
      case 13:
        if (Le(Re), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(c(340));
          Gn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Le(Re), null;
      case 4:
        return Zn(), null;
      case 10:
        return ms(t.type._context), null;
      case 22:
      case 23:
        return eo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ui = !1, et = !1, lh = typeof WeakSet == "function" ? WeakSet : Set, G = null;
  function er(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Fe(e, t, r);
    }
    else n.current = null;
  }
  function Us(e, t, n) {
    try {
      n();
    } catch (r) {
      Fe(e, t, r);
    }
  }
  var iu = !1;
  function sh(e, t) {
    if (es = ai, e = Ra(), Ql(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset, s = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, s.nodeType;
          } catch {
            n = null;
            break e;
          }
          var u = 0, x = -1, j = -1, T = 0, R = 0, F = e, I = null;
          t: for (; ; ) {
            for (var V; F !== n || i !== 0 && F.nodeType !== 3 || (x = u + i), F !== s || r !== 0 && F.nodeType !== 3 || (j = u + r), F.nodeType === 3 && (u += F.nodeValue.length), (V = F.firstChild) !== null; )
              I = F, F = V;
            for (; ; ) {
              if (F === e) break t;
              if (I === n && ++T === i && (x = u), I === s && ++R === r && (j = u), (V = F.nextSibling) !== null) break;
              F = I, I = F.parentNode;
            }
            F = V;
          }
          n = x === -1 || j === -1 ? null : { start: x, end: j };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ts = { focusedElem: e, selectionRange: n }, ai = !1, G = t; G !== null; ) if (t = G, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, G = e;
    else for (; G !== null; ) {
      t = G;
      try {
        var X = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (X !== null) {
              var J = X.memoizedProps, Oe = X.memoizedState, E = t.stateNode, N = E.getSnapshotBeforeUpdate(t.elementType === t.type ? J : bt(t.type, J), Oe);
              E.__reactInternalSnapshotBeforeUpdate = N;
            }
            break;
          case 3:
            var b = t.stateNode.containerInfo;
            b.nodeType === 1 ? b.textContent = "" : b.nodeType === 9 && b.documentElement && b.removeChild(b.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(c(163));
        }
      } catch ($) {
        Fe(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, G = e;
        break;
      }
      G = t.return;
    }
    return X = iu, iu = !1, X;
  }
  function Ur(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var s = i.destroy;
          i.destroy = void 0, s !== void 0 && Us(t, n, s);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function Bi(e, t) {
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
  function Bs(e) {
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
  function lu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, lu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Mr], delete t[ls], delete t[Uf], delete t[Bf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function su(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ou(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || su(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ws(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = wi));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ws(e, t, n), e = e.sibling; e !== null; ) Ws(e, t, n), e = e.sibling;
  }
  function Vs(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Vs(e, t, n), e = e.sibling; e !== null; ) Vs(e, t, n), e = e.sibling;
  }
  var Ke = null, _t = !1;
  function on(e, t, n) {
    for (n = n.child; n !== null; ) au(e, t, n), n = n.sibling;
  }
  function au(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(ni, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        et || er(n, t);
      case 6:
        var r = Ke, i = _t;
        Ke = null, on(e, t, n), Ke = r, _t = i, Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ke.removeChild(n.stateNode));
        break;
      case 18:
        Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? is(e.parentNode, n) : e.nodeType === 1 && is(e, n), wr(e)) : is(Ke, n.stateNode));
        break;
      case 4:
        r = Ke, i = _t, Ke = n.stateNode.containerInfo, _t = !0, on(e, t, n), Ke = r, _t = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!et && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var s = i, u = s.destroy;
            s = s.tag, u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && Us(n, t, u), i = i.next;
          } while (i !== r);
        }
        on(e, t, n);
        break;
      case 1:
        if (!et && (er(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (x) {
          Fe(n, t, x);
        }
        on(e, t, n);
        break;
      case 21:
        on(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (et = (r = et) || n.memoizedState !== null, on(e, t, n), et = r) : on(e, t, n);
        break;
      default:
        on(e, t, n);
    }
  }
  function cu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new lh()), t.forEach(function(r) {
        var i = mh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function Tt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e, u = t, x = u;
        e: for (; x !== null; ) {
          switch (x.tag) {
            case 5:
              Ke = x.stateNode, _t = !1;
              break e;
            case 3:
              Ke = x.stateNode.containerInfo, _t = !0;
              break e;
            case 4:
              Ke = x.stateNode.containerInfo, _t = !0;
              break e;
          }
          x = x.return;
        }
        if (Ke === null) throw Error(c(160));
        au(s, u, i), Ke = null, _t = !1;
        var j = i.alternate;
        j !== null && (j.return = null), i.return = null;
      } catch (T) {
        Fe(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) uu(t, e), t = t.sibling;
  }
  function uu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Tt(t, e), Rt(e), r & 4) {
          try {
            Ur(3, e, e.return), Bi(3, e);
          } catch (J) {
            Fe(e, e.return, J);
          }
          try {
            Ur(5, e, e.return);
          } catch (J) {
            Fe(e, e.return, J);
          }
        }
        break;
      case 1:
        Tt(t, e), Rt(e), r & 512 && n !== null && er(n, n.return);
        break;
      case 5:
        if (Tt(t, e), Rt(e), r & 512 && n !== null && er(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            cr(i, "");
          } catch (J) {
            Fe(e, e.return, J);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var s = e.memoizedProps, u = n !== null ? n.memoizedProps : s, x = e.type, j = e.updateQueue;
          if (e.updateQueue = null, j !== null) try {
            x === "input" && s.type === "radio" && s.name != null && _e(i, s), jl(x, u);
            var T = jl(x, s);
            for (u = 0; u < j.length; u += 2) {
              var R = j[u], F = j[u + 1];
              R === "style" ? Qo(i, F) : R === "dangerouslySetInnerHTML" ? Wo(i, F) : R === "children" ? cr(i, F) : Ee(i, R, F, T);
            }
            switch (x) {
              case "input":
                we(i, s);
                break;
              case "textarea":
                Ho(i, s);
                break;
              case "select":
                var I = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var V = s.value;
                V != null ? Ln(i, !!s.multiple, V, !1) : I !== !!s.multiple && (s.defaultValue != null ? Ln(
                  i,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : Ln(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[Mr] = s;
          } catch (J) {
            Fe(e, e.return, J);
          }
        }
        break;
      case 6:
        if (Tt(t, e), Rt(e), r & 4) {
          if (e.stateNode === null) throw Error(c(162));
          i = e.stateNode, s = e.memoizedProps;
          try {
            i.nodeValue = s;
          } catch (J) {
            Fe(e, e.return, J);
          }
        }
        break;
      case 3:
        if (Tt(t, e), Rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          wr(t.containerInfo);
        } catch (J) {
          Fe(e, e.return, J);
        }
        break;
      case 4:
        Tt(t, e), Rt(e);
        break;
      case 13:
        Tt(t, e), Rt(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Gs = $e())), r & 4 && cu(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (et = (T = et) || R, Tt(t, e), et = T) : Tt(t, e), Rt(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !R && (e.mode & 1) !== 0) for (G = e, R = e.child; R !== null; ) {
            for (F = G = R; G !== null; ) {
              switch (I = G, V = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ur(4, I, I.return);
                  break;
                case 1:
                  er(I, I.return);
                  var X = I.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    r = I, n = I.return;
                    try {
                      t = r, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (J) {
                      Fe(r, n, J);
                    }
                  }
                  break;
                case 5:
                  er(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    hu(F);
                    continue;
                  }
              }
              V !== null ? (V.return = I, G = V) : hu(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  i = F.stateNode, T ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (x = F.stateNode, j = F.memoizedProps.style, u = j != null && j.hasOwnProperty("display") ? j.display : null, x.style.display = Vo("display", u));
                } catch (J) {
                  Fe(e, e.return, J);
                }
              }
            } else if (F.tag === 6) {
              if (R === null) try {
                F.stateNode.nodeValue = T ? "" : F.memoizedProps;
              } catch (J) {
                Fe(e, e.return, J);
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
        Tt(t, e), Rt(e), r & 4 && cu(e);
        break;
      case 21:
        break;
      default:
        Tt(
          t,
          e
        ), Rt(e);
    }
  }
  function Rt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (su(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(c(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (cr(i, ""), r.flags &= -33);
            var s = ou(e);
            Vs(e, s, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, x = ou(e);
            Ws(e, x, u);
            break;
          default:
            throw Error(c(161));
        }
      } catch (j) {
        Fe(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function oh(e, t, n) {
    G = e, du(e);
  }
  function du(e, t, n) {
    for (var r = (e.mode & 1) !== 0; G !== null; ) {
      var i = G, s = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || Ui;
        if (!u) {
          var x = i.alternate, j = x !== null && x.memoizedState !== null || et;
          x = Ui;
          var T = et;
          if (Ui = u, (et = j) && !T) for (G = i; G !== null; ) u = G, j = u.child, u.tag === 22 && u.memoizedState !== null ? pu(i) : j !== null ? (j.return = u, G = j) : pu(i);
          for (; s !== null; ) G = s, du(s), s = s.sibling;
          G = i, Ui = x, et = T;
        }
        fu(e);
      } else (i.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = i, G = s) : fu(e);
    }
  }
  function fu(e) {
    for (; G !== null; ) {
      var t = G;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              et || Bi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !et) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : bt(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && hc(t, s, r);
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
                hc(t, u, n);
              }
              break;
            case 5:
              var x = t.stateNode;
              if (n === null && t.flags & 4) {
                n = x;
                var j = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    j.autoFocus && n.focus();
                    break;
                  case "img":
                    j.src && (n.src = j.src);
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
                    F !== null && wr(F);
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
              throw Error(c(163));
          }
          et || t.flags & 512 && Bs(t);
        } catch (I) {
          Fe(t, t.return, I);
        }
      }
      if (t === e) {
        G = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, G = n;
        break;
      }
      G = t.return;
    }
  }
  function hu(e) {
    for (; G !== null; ) {
      var t = G;
      if (t === e) {
        G = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, G = n;
        break;
      }
      G = t.return;
    }
  }
  function pu(e) {
    for (; G !== null; ) {
      var t = G;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Bi(4, t);
            } catch (j) {
              Fe(t, n, j);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (j) {
                Fe(t, i, j);
              }
            }
            var s = t.return;
            try {
              Bs(t);
            } catch (j) {
              Fe(t, s, j);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Bs(t);
            } catch (j) {
              Fe(t, u, j);
            }
        }
      } catch (j) {
        Fe(t, t.return, j);
      }
      if (t === e) {
        G = null;
        break;
      }
      var x = t.sibling;
      if (x !== null) {
        x.return = t.return, G = x;
        break;
      }
      G = t.return;
    }
  }
  var ah = Math.ceil, Wi = Se.ReactCurrentDispatcher, Qs = Se.ReactCurrentOwner, kt = Se.ReactCurrentBatchConfig, je = 0, Ve = null, He = null, Ge = 0, ht = 0, tr = tn(0), Be = 0, Br = null, Nn = 0, Vi = 0, Ks = 0, Wr = null, ot = null, Gs = 0, nr = 1 / 0, Vt = null, Qi = !1, Ys = null, an = null, Ki = !1, cn = null, Gi = 0, Vr = 0, Xs = null, Yi = -1, Xi = 0;
  function nt() {
    return (je & 6) !== 0 ? $e() : Yi !== -1 ? Yi : Yi = $e();
  }
  function un(e) {
    return (e.mode & 1) === 0 ? 1 : (je & 2) !== 0 && Ge !== 0 ? Ge & -Ge : Vf.transition !== null ? (Xi === 0 && (Xi = oa()), Xi) : (e = be, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ga(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Vr) throw Vr = 0, Xs = null, Error(c(185));
    mr(e, n, r), ((je & 2) === 0 || e !== Ve) && (e === Ve && ((je & 2) === 0 && (Vi |= n), Be === 4 && dn(e, Ge)), at(e, r), n === 1 && je === 0 && (t.mode & 1) === 0 && (nr = $e() + 500, Ni && rn()));
  }
  function at(e, t) {
    var n = e.callbackNode;
    Wd(e, t);
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) n !== null && ia(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && ia(n), t === 1) e.tag === 0 ? Wf(gu.bind(null, e)) : tc(gu.bind(null, e)), Of(function() {
        (je & 6) === 0 && rn();
      }), n = null;
      else {
        switch (aa(r)) {
          case 1:
            n = Tl;
            break;
          case 4:
            n = la;
            break;
          case 16:
            n = ti;
            break;
          case 536870912:
            n = sa;
            break;
          default:
            n = ti;
        }
        n = Nu(n, mu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function mu(e, t) {
    if (Yi = -1, Xi = 0, (je & 6) !== 0) throw Error(c(327));
    var n = e.callbackNode;
    if (rr() && e.callbackNode !== n) return null;
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = qi(e, r);
    else {
      t = r;
      var i = je;
      je |= 2;
      var s = xu();
      (Ve !== e || Ge !== t) && (Vt = null, nr = $e() + 500, Cn(e, t));
      do
        try {
          dh();
          break;
        } catch (x) {
          vu(e, x);
        }
      while (!0);
      ps(), Wi.current = s, je = i, He !== null ? t = 0 : (Ve = null, Ge = 0, t = Be);
    }
    if (t !== 0) {
      if (t === 2 && (i = zl(e), i !== 0 && (r = i, t = qs(e, i))), t === 1) throw n = Br, Cn(e, 0), dn(e, r), at(e, $e()), n;
      if (t === 6) dn(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !ch(i) && (t = qi(e, r), t === 2 && (s = zl(e), s !== 0 && (r = s, t = qs(e, s))), t === 1)) throw n = Br, Cn(e, 0), dn(e, r), at(e, $e()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(c(345));
          case 2:
            bn(e, ot, Vt);
            break;
          case 3:
            if (dn(e, r), (r & 130023424) === r && (t = Gs + 500 - $e(), 10 < t)) {
              if (li(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                nt(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = rs(bn.bind(null, e, ot, Vt), t);
              break;
            }
            bn(e, ot, Vt);
            break;
          case 4:
            if (dn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var u = 31 - Nt(r);
              s = 1 << u, u = t[u], u > i && (i = u), r &= ~s;
            }
            if (r = i, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * ah(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = rs(bn.bind(null, e, ot, Vt), r);
              break;
            }
            bn(e, ot, Vt);
            break;
          case 5:
            bn(e, ot, Vt);
            break;
          default:
            throw Error(c(329));
        }
      }
    }
    return at(e, $e()), e.callbackNode === n ? mu.bind(null, e) : null;
  }
  function qs(e, t) {
    var n = Wr;
    return e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256), e = qi(e, t), e !== 2 && (t = ot, ot = n, t !== null && Zs(t)), e;
  }
  function Zs(e) {
    ot === null ? ot = e : ot.push.apply(ot, e);
  }
  function ch(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], s = i.getSnapshot;
          i = i.value;
          try {
            if (!Et(s(), i)) return !1;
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
  function dn(e, t) {
    for (t &= ~Ks, t &= ~Vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Nt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function gu(e) {
    if ((je & 6) !== 0) throw Error(c(327));
    rr();
    var t = li(e, 0);
    if ((t & 1) === 0) return at(e, $e()), null;
    var n = qi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = zl(e);
      r !== 0 && (t = r, n = qs(e, r));
    }
    if (n === 1) throw n = Br, Cn(e, 0), dn(e, t), at(e, $e()), n;
    if (n === 6) throw Error(c(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, bn(e, ot, Vt), at(e, $e()), null;
  }
  function Js(e, t) {
    var n = je;
    je |= 1;
    try {
      return e(t);
    } finally {
      je = n, je === 0 && (nr = $e() + 500, Ni && rn());
    }
  }
  function En(e) {
    cn !== null && cn.tag === 0 && (je & 6) === 0 && rr();
    var t = je;
    je |= 1;
    var n = kt.transition, r = be;
    try {
      if (kt.transition = null, be = 1, e) return e();
    } finally {
      be = r, kt.transition = n, je = t, (je & 6) === 0 && rn();
    }
  }
  function eo() {
    ht = tr.current, Le(tr);
  }
  function Cn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, $f(n)), He !== null) for (n = He.return; n !== null; ) {
      var r = n;
      switch (cs(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && ji();
          break;
        case 3:
          Zn(), Le(it), Le(qe), js();
          break;
        case 5:
          ws(r);
          break;
        case 4:
          Zn();
          break;
        case 13:
          Le(Re);
          break;
        case 19:
          Le(Re);
          break;
        case 10:
          ms(r.type._context);
          break;
        case 22:
        case 23:
          eo();
      }
      n = n.return;
    }
    if (Ve = e, He = e = fn(e.current, null), Ge = ht = t, Be = 0, Br = null, Ks = Vi = Nn = 0, ot = Wr = null, kn !== null) {
      for (t = 0; t < kn.length; t++) if (n = kn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, s = n.pending;
        if (s !== null) {
          var u = s.next;
          s.next = i, r.next = u;
        }
        n.pending = r;
      }
      kn = null;
    }
    return e;
  }
  function vu(e, t) {
    do {
      var n = He;
      try {
        if (ps(), Di.current = Fi, Ii) {
          for (var r = Ae.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Ii = !1;
        }
        if (Sn = 0, We = Ue = Ae = null, Ar = !1, Fr = 0, Qs.current = null, n === null || n.return === null) {
          Be = 1, Br = t, He = null;
          break;
        }
        e: {
          var s = e, u = n.return, x = n, j = t;
          if (t = Ge, x.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
            var T = j, R = x, F = R.tag;
            if ((R.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var I = R.alternate;
              I ? (R.updateQueue = I.updateQueue, R.memoizedState = I.memoizedState, R.lanes = I.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var V = Uc(u);
            if (V !== null) {
              V.flags &= -257, Bc(V, u, x, s, t), V.mode & 1 && Hc(s, T, t), t = V, j = T;
              var X = t.updateQueue;
              if (X === null) {
                var J = /* @__PURE__ */ new Set();
                J.add(j), t.updateQueue = J;
              } else X.add(j);
              break e;
            } else {
              if ((t & 1) === 0) {
                Hc(s, T, t), to();
                break e;
              }
              j = Error(c(426));
            }
          } else if (Ie && x.mode & 1) {
            var Oe = Uc(u);
            if (Oe !== null) {
              (Oe.flags & 65536) === 0 && (Oe.flags |= 256), Bc(Oe, u, x, s, t), fs(Jn(j, x));
              break e;
            }
          }
          s = j = Jn(j, x), Be !== 4 && (Be = 2), Wr === null ? Wr = [s] : Wr.push(s), s = u;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var E = $c(s, j, t);
                fc(s, E);
                break e;
              case 1:
                x = j;
                var N = s.type, b = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof N.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (an === null || !an.has(b)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var $ = Oc(s, x, t);
                  fc(s, $);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        wu(n);
      } catch (ee) {
        t = ee, He === n && n !== null && (He = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function xu() {
    var e = Wi.current;
    return Wi.current = Fi, e === null ? Fi : e;
  }
  function to() {
    (Be === 0 || Be === 3 || Be === 2) && (Be = 4), Ve === null || (Nn & 268435455) === 0 && (Vi & 268435455) === 0 || dn(Ve, Ge);
  }
  function qi(e, t) {
    var n = je;
    je |= 2;
    var r = xu();
    (Ve !== e || Ge !== t) && (Vt = null, Cn(e, t));
    do
      try {
        uh();
        break;
      } catch (i) {
        vu(e, i);
      }
    while (!0);
    if (ps(), je = n, Wi.current = r, He !== null) throw Error(c(261));
    return Ve = null, Ge = 0, Be;
  }
  function uh() {
    for (; He !== null; ) yu(He);
  }
  function dh() {
    for (; He !== null && !Id(); ) yu(He);
  }
  function yu(e) {
    var t = Su(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? wu(e) : He = t, Qs.current = null;
  }
  function wu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = rh(n, t, ht), n !== null) {
          He = n;
          return;
        }
      } else {
        if (n = ih(n, t), n !== null) {
          n.flags &= 32767, He = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Be = 6, He = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        He = t;
        return;
      }
      He = t = e;
    } while (t !== null);
    Be === 0 && (Be = 5);
  }
  function bn(e, t, n) {
    var r = be, i = kt.transition;
    try {
      kt.transition = null, be = 1, fh(e, t, n, r);
    } finally {
      kt.transition = i, be = r;
    }
    return null;
  }
  function fh(e, t, n, r) {
    do
      rr();
    while (cn !== null);
    if ((je & 6) !== 0) throw Error(c(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(c(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Vd(e, s), e === Ve && (He = Ve = null, Ge = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ki || (Ki = !0, Nu(ti, function() {
      return rr(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = kt.transition, kt.transition = null;
      var u = be;
      be = 1;
      var x = je;
      je |= 4, Qs.current = null, sh(e, n), uu(n, e), Pf(ts), ai = !!es, ts = es = null, e.current = n, oh(n), Rd(), je = x, be = u, kt.transition = s;
    } else e.current = n;
    if (Ki && (Ki = !1, cn = e, Gi = i), s = e.pendingLanes, s === 0 && (an = null), $d(n.stateNode), at(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Qi) throw Qi = !1, e = Ys, Ys = null, e;
    return (Gi & 1) !== 0 && e.tag !== 0 && rr(), s = e.pendingLanes, (s & 1) !== 0 ? e === Xs ? Vr++ : (Vr = 0, Xs = e) : Vr = 0, rn(), null;
  }
  function rr() {
    if (cn !== null) {
      var e = aa(Gi), t = kt.transition, n = be;
      try {
        if (kt.transition = null, be = 16 > e ? 16 : e, cn === null) var r = !1;
        else {
          if (e = cn, cn = null, Gi = 0, (je & 6) !== 0) throw Error(c(331));
          var i = je;
          for (je |= 4, G = e.current; G !== null; ) {
            var s = G, u = s.child;
            if ((G.flags & 16) !== 0) {
              var x = s.deletions;
              if (x !== null) {
                for (var j = 0; j < x.length; j++) {
                  var T = x[j];
                  for (G = T; G !== null; ) {
                    var R = G;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ur(8, R, s);
                    }
                    var F = R.child;
                    if (F !== null) F.return = R, G = F;
                    else for (; G !== null; ) {
                      R = G;
                      var I = R.sibling, V = R.return;
                      if (lu(R), R === T) {
                        G = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = V, G = I;
                        break;
                      }
                      G = V;
                    }
                  }
                }
                var X = s.alternate;
                if (X !== null) {
                  var J = X.child;
                  if (J !== null) {
                    X.child = null;
                    do {
                      var Oe = J.sibling;
                      J.sibling = null, J = Oe;
                    } while (J !== null);
                  }
                }
                G = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && u !== null) u.return = s, G = u;
            else e: for (; G !== null; ) {
              if (s = G, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Ur(9, s, s.return);
              }
              var E = s.sibling;
              if (E !== null) {
                E.return = s.return, G = E;
                break e;
              }
              G = s.return;
            }
          }
          var N = e.current;
          for (G = N; G !== null; ) {
            u = G;
            var b = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && b !== null) b.return = u, G = b;
            else e: for (u = N; G !== null; ) {
              if (x = G, (x.flags & 2048) !== 0) try {
                switch (x.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bi(9, x);
                }
              } catch (ee) {
                Fe(x, x.return, ee);
              }
              if (x === u) {
                G = null;
                break e;
              }
              var $ = x.sibling;
              if ($ !== null) {
                $.return = x.return, G = $;
                break e;
              }
              G = x.return;
            }
          }
          if (je = i, rn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(ni, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        be = n, kt.transition = t;
      }
    }
    return !1;
  }
  function ku(e, t, n) {
    t = Jn(n, t), t = $c(e, t, 1), e = sn(e, t, 1), t = nt(), e !== null && (mr(e, 1, t), at(e, t));
  }
  function Fe(e, t, n) {
    if (e.tag === 3) ku(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ku(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (an === null || !an.has(r))) {
          e = Jn(n, e), e = Oc(t, e, 1), t = sn(t, e, 1), e = nt(), t !== null && (mr(t, 1, e), at(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function hh(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & n, Ve === e && (Ge & n) === n && (Be === 4 || Be === 3 && (Ge & 130023424) === Ge && 500 > $e() - Gs ? Cn(e, 0) : Ks |= n), at(e, t);
  }
  function ju(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ii, ii <<= 1, (ii & 130023424) === 0 && (ii = 4194304)));
    var n = nt();
    e = Ut(e, t), e !== null && (mr(e, t, n), at(e, n));
  }
  function ph(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ju(e, n);
  }
  function mh(e, t) {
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
        throw Error(c(314));
    }
    r !== null && r.delete(t), ju(e, n);
  }
  var Su;
  Su = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || it.current) st = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return st = !1, nh(e, t, n);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, Ie && (t.flags & 1048576) !== 0 && nc(t, Ci, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Hi(e, t), e = t.pendingProps;
        var i = Vn(t, qe.current);
        qn(t, n), i = Es(null, t, r, e, i, n);
        var s = Cs();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, lt(r) ? (s = !0, Si(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, xs(t), i.updater = $i, t.stateNode = i, i._reactInternals = t, Ps(t, r, e, n), t = Rs(null, t, r, !0, s, n)) : (t.tag = 0, Ie && s && as(t), tt(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Hi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = vh(r), e = bt(r, e), i) {
            case 0:
              t = Is(null, t, r, e, n);
              break e;
            case 1:
              t = Yc(null, t, r, e, n);
              break e;
            case 11:
              t = Wc(null, t, r, e, n);
              break e;
            case 14:
              t = Vc(null, t, r, bt(r.type, e), n);
              break e;
          }
          throw Error(c(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Is(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Yc(e, t, r, i, n);
      case 3:
        e: {
          if (Xc(t), e === null) throw Error(c(387));
          r = t.pendingProps, s = t.memoizedState, i = s.element, dc(e, t), Pi(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            i = Jn(Error(c(423)), t), t = qc(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Jn(Error(c(424)), t), t = qc(e, t, r, n, i);
            break e;
          } else for (ft = en(t.stateNode.containerInfo.firstChild), dt = t, Ie = !0, Ct = null, n = cc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Gn(), r === i) {
              t = Wt(e, t, n);
              break e;
            }
            tt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return pc(t), e === null && ds(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, u = i.children, ns(r, i) ? u = null : s !== null && ns(r, s) && (t.flags |= 32), Gc(e, t), tt(e, t, u, n), t.child;
      case 6:
        return e === null && ds(t), null;
      case 13:
        return Zc(e, t, n);
      case 4:
        return ys(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Yn(t, null, r, n) : tt(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Wc(e, t, r, i, n);
      case 7:
        return tt(e, t, t.pendingProps, n), t.child;
      case 8:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, u = i.value, Te(Ti, r._currentValue), r._currentValue = u, s !== null) if (Et(s.value, u)) {
            if (s.children === i.children && !it.current) {
              t = Wt(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var x = s.dependencies;
            if (x !== null) {
              u = s.child;
              for (var j = x.firstContext; j !== null; ) {
                if (j.context === r) {
                  if (s.tag === 1) {
                    j = Bt(-1, n & -n), j.tag = 2;
                    var T = s.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var R = T.pending;
                      R === null ? j.next = j : (j.next = R.next, R.next = j), T.pending = j;
                    }
                  }
                  s.lanes |= n, j = s.alternate, j !== null && (j.lanes |= n), gs(
                    s.return,
                    n,
                    t
                  ), x.lanes |= n;
                  break;
                }
                j = j.next;
              }
            } else if (s.tag === 10) u = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (u = s.return, u === null) throw Error(c(341));
              u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), gs(u, n, t), u = s.sibling;
            } else u = s.child;
            if (u !== null) u.return = s;
            else for (u = s; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (s = u.sibling, s !== null) {
                s.return = u.return, u = s;
                break;
              }
              u = u.return;
            }
            s = u;
          }
          tt(e, t, i.children, n), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, qn(t, n), i = yt(i), r = r(i), t.flags |= 1, tt(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = bt(r, t.pendingProps), i = bt(r.type, i), Vc(e, t, r, i, n);
      case 15:
        return Qc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Hi(e, t), t.tag = 1, lt(r) ? (e = !0, Si(t)) : e = !1, qn(t, n), Ac(t, r, i), Ps(t, r, i, n), Rs(null, t, r, !0, e, n);
      case 19:
        return eu(e, t, n);
      case 22:
        return Kc(e, t, n);
    }
    throw Error(c(156, t.tag));
  };
  function Nu(e, t) {
    return ra(e, t);
  }
  function gh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, n, r) {
    return new gh(e, t, n, r);
  }
  function no(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function vh(e) {
    if (typeof e == "function") return no(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ne) return 11;
      if (e === oe) return 14;
    }
    return 2;
  }
  function fn(e, t) {
    var n = e.alternate;
    return n === null ? (n = jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Zi(e, t, n, r, i, s) {
    var u = 2;
    if (r = e, typeof e == "function") no(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ce:
        return _n(n.children, i, s, t);
      case ue:
        u = 8, i |= 8;
        break;
      case me:
        return e = jt(12, n, t, i | 2), e.elementType = me, e.lanes = s, e;
      case K:
        return e = jt(13, n, t, i), e.elementType = K, e.lanes = s, e;
      case pe:
        return e = jt(19, n, t, i), e.elementType = pe, e.lanes = s, e;
      case ve:
        return Ji(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case he:
            u = 10;
            break e;
          case re:
            u = 9;
            break e;
          case ne:
            u = 11;
            break e;
          case oe:
            u = 14;
            break e;
          case Q:
            u = 16, r = null;
            break e;
        }
        throw Error(c(130, e == null ? e : typeof e, ""));
    }
    return t = jt(u, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function _n(e, t, n, r) {
    return e = jt(7, e, r, t), e.lanes = n, e;
  }
  function Ji(e, t, n, r) {
    return e = jt(22, e, r, t), e.elementType = ve, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ro(e, t, n) {
    return e = jt(6, e, null, t), e.lanes = n, e;
  }
  function io(e, t, n) {
    return t = jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function xh(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ml(0), this.expirationTimes = Ml(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ml(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function lo(e, t, n, r, i, s, u, x, j) {
    return e = new xh(e, t, n, x, j), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = jt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xs(s), e;
  }
  function yh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ye, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Eu(e) {
    if (!e) return nn;
    e = e._reactInternals;
    e: {
      if (gn(e) !== e || e.tag !== 1) throw Error(c(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (lt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(c(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (lt(n)) return Ja(e, n, t);
    }
    return t;
  }
  function Cu(e, t, n, r, i, s, u, x, j) {
    return e = lo(n, r, !0, e, i, s, u, x, j), e.context = Eu(null), n = e.current, r = nt(), i = un(n), s = Bt(r, i), s.callback = t ?? null, sn(n, s, i), e.current.lanes = i, mr(e, i, r), at(e, r), e;
  }
  function el(e, t, n, r) {
    var i = t.current, s = nt(), u = un(i);
    return n = Eu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Bt(s, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = sn(i, t, u), e !== null && (zt(e, i, u, s), Mi(e, i, u)), u;
  }
  function tl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function bu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function so(e, t) {
    bu(e, t), (e = e.alternate) && bu(e, t);
  }
  function wh() {
    return null;
  }
  var _u = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function oo(e) {
    this._internalRoot = e;
  }
  nl.prototype.render = oo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    el(e, t, null, null);
  }, nl.prototype.unmount = oo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      En(function() {
        el(null, e, null, null);
      }), t[Ft] = null;
    }
  };
  function nl(e) {
    this._internalRoot = e;
  }
  nl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = da();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < qt.length && t !== 0 && t < qt[n].priority; n++) ;
      qt.splice(n, 0, e), n === 0 && pa(e);
    }
  };
  function ao(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function rl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Tu() {
  }
  function kh(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var T = tl(u);
          s.call(T);
        };
      }
      var u = Cu(t, r, e, 0, null, !1, !1, "", Tu);
      return e._reactRootContainer = u, e[Ft] = u.current, Tr(e.nodeType === 8 ? e.parentNode : e), En(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var x = r;
      r = function() {
        var T = tl(j);
        x.call(T);
      };
    }
    var j = lo(e, 0, !1, null, null, !1, !1, "", Tu);
    return e._reactRootContainer = j, e[Ft] = j.current, Tr(e.nodeType === 8 ? e.parentNode : e), En(function() {
      el(t, j, n, r);
    }), j;
  }
  function il(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
      var u = s;
      if (typeof i == "function") {
        var x = i;
        i = function() {
          var j = tl(u);
          x.call(j);
        };
      }
      el(t, u, e, i);
    } else u = kh(n, t, e, i, r);
    return tl(u);
  }
  ca = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = pr(t.pendingLanes);
          n !== 0 && (Pl(t, n | 1), at(t, $e()), (je & 6) === 0 && (nr = $e() + 500, rn()));
        }
        break;
      case 13:
        En(function() {
          var r = Ut(e, 1);
          if (r !== null) {
            var i = nt();
            zt(r, e, 1, i);
          }
        }), so(e, 1);
    }
  }, Ll = function(e) {
    if (e.tag === 13) {
      var t = Ut(e, 134217728);
      if (t !== null) {
        var n = nt();
        zt(t, e, 134217728, n);
      }
      so(e, 134217728);
    }
  }, ua = function(e) {
    if (e.tag === 13) {
      var t = un(e), n = Ut(e, t);
      if (n !== null) {
        var r = nt();
        zt(n, e, t, r);
      }
      so(e, t);
    }
  }, da = function() {
    return be;
  }, fa = function(e, t) {
    var n = be;
    try {
      return be = e, t();
    } finally {
      be = n;
    }
  }, El = function(e, t, n) {
    switch (t) {
      case "input":
        if (we(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = ki(r);
              if (!i) throw Error(c(90));
              Xe(r), we(r, i);
            }
          }
        }
        break;
      case "textarea":
        Ho(e, n);
        break;
      case "select":
        t = n.value, t != null && Ln(e, !!n.multiple, t, !1);
    }
  }, Xo = Js, qo = En;
  var jh = { usingClientEntryPoint: !1, Events: [Pr, Bn, ki, Go, Yo, Js] }, Qr = { findFiberByHostInstance: vn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Sh = { bundleType: Qr.bundleType, version: Qr.version, rendererPackageName: Qr.rendererPackageName, rendererConfig: Qr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Se.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ta(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Qr.findFiberByHostInstance || wh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ll = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ll.isDisabled && ll.supportsFiber) try {
      ni = ll.inject(Sh), Pt = ll;
    } catch {
    }
  }
  return ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jh, ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ao(t)) throw Error(c(200));
    return yh(e, t, null, n);
  }, ct.createRoot = function(e, t) {
    if (!ao(e)) throw Error(c(299));
    var n = !1, r = "", i = _u;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = lo(e, 1, !1, null, null, n, !1, r, i), e[Ft] = t.current, Tr(e.nodeType === 8 ? e.parentNode : e), new oo(t);
  }, ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = ta(t), e = e === null ? null : e.stateNode, e;
  }, ct.flushSync = function(e) {
    return En(e);
  }, ct.hydrate = function(e, t, n) {
    if (!rl(t)) throw Error(c(200));
    return il(null, e, t, !0, n);
  }, ct.hydrateRoot = function(e, t, n) {
    if (!ao(e)) throw Error(c(405));
    var r = n != null && n.hydratedSources || null, i = !1, s = "", u = _u;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Cu(t, null, e, 1, n ?? null, i, !1, s, u), e[Ft] = t.current, Tr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new nl(t);
  }, ct.render = function(e, t, n) {
    if (!rl(t)) throw Error(c(200));
    return il(null, e, t, !1, n);
  }, ct.unmountComponentAtNode = function(e) {
    if (!rl(e)) throw Error(c(40));
    return e._reactRootContainer ? (En(function() {
      il(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ft] = null;
      });
    }), !0) : !1;
  }, ct.unstable_batchedUpdates = Js, ct.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!rl(n)) throw Error(c(200));
    if (e == null || e._reactInternals === void 0) throw Error(c(38));
    return il(e, t, n, !1, r);
  }, ct.version = "18.3.1-next-f1338f8080-20240426", ct;
}
var Au;
function Lh() {
  if (Au) return fo.exports;
  Au = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (o) {
        console.error(o);
      }
  }
  return a(), fo.exports = Ph(), fo.exports;
}
var Fu;
function Dh() {
  if (Fu) return sl;
  Fu = 1;
  var a = Lh();
  return sl.createRoot = a.createRoot, sl.hydrateRoot = a.hydrateRoot, sl;
}
var Ih = Dh();
const Rh = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}.livebtn{border:0;background:transparent;padding:0;border-radius:50%;min-width:44px;min-height:44px;cursor:pointer}', ko = (a) => `faith.hub.${a}`, sd = (a) => {
  if (a)
    try {
      return localStorage.getItem(ko(a)) || void 0;
    } catch {
      return;
    }
};
function To(a, o) {
  try {
    o ? localStorage.setItem(ko(a), o) : localStorage.removeItem(ko(a));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const od = (a) => `faith.device.${a}`, Ah = (a) => {
  if (a)
    try {
      return localStorage.getItem(od(a)) || void 0;
    } catch {
      return;
    }
};
function Fh(a, o) {
  try {
    localStorage.setItem(od(a), o);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const jo = "faith-data-changed", $h = "sensor.house_data_changed";
let mo;
function Oh(a) {
  var h, d;
  const o = (d = (h = a.states) == null ? void 0 : h[$h]) == null ? void 0 : d.state;
  if (!o || o === "unavailable" || o === mo) return;
  const c = mo === void 0;
  mo = o, c || window.dispatchEvent(new Event(jo));
}
function Hh(a, o) {
  return {
    screen: o.screen,
    hass: a,
    get user() {
      var c;
      return (c = a()) == null ? void 0 : c.user;
    },
    get dark() {
      var c, h;
      return !!((h = (c = a()) == null ? void 0 : c.themes) != null && h.darkMode);
    },
    call: async (c, h = {}) => {
      const d = a();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = sd(o.screen), m = Ah(o.screen);
      try {
        return await d.callWS({ type: "faith/call", path: c, body: { ...h, ...o.screen ? { screen: o.screen } : {}, ...f ? { hub_session: f } : {}, ...m ? { device_token: m } : {} } });
      } catch (v) {
        throw new Error((v == null ? void 0 : v.message) || (v == null ? void 0 : v.code) || "FAITH didn't answer.");
      }
    }
  };
}
const ad = {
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
}, ze = (a, o) => `rgba(${a[0]},${a[1]},${a[2]},${Math.max(0, Math.min(1, o))})`;
function cd(a, o, c, h, d, f, m, v) {
  a.save(), a.translate(o, c), a.rotate(d), a.scale(h, h), a.globalAlpha = m;
  const g = (k) => {
    a.beginPath(), k.forEach(([M, y], P) => P ? a.lineTo(M, y) : a.moveTo(M, y)), a.closePath();
  };
  a.fillStyle = ze(v.head, 1), g([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), a.fill();
  const w = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], S = [-0.3, 0];
  for (let k = 0; k < w.length; k++)
    a.fillStyle = ze(v.bee[k % 3], 1), g([S, w[k], w[(k + 1) % w.length]]), a.fill();
  a.save(), g(w), a.clip(), a.fillStyle = ze(v.stripe, 0.92), g([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), a.fill(), g([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), a.fill(), a.restore(), a.fillStyle = ze(v.head, 1), g([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), a.fill(), a.fillStyle = ze(v.bee[1], 0.9), g([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), a.fill(), g([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), a.fill(), a.strokeStyle = ze(v.head, 1), a.lineWidth = 0.06, a.lineCap = "round", a.beginPath(), a.moveTo(0.9, -0.1), a.lineTo(1.08, -0.2), a.lineTo(1.2, -0.4), a.moveTo(0.9, 0.1), a.lineTo(1.08, 0.2), a.lineTo(1.2, 0.4), a.stroke();
  for (const k of [-1, 1]) {
    const M = k * f, y = [[0.22, 0.16 * k], [0.05, 1.08 * M], [-0.5, 0.92 * M], [-0.22, 0.24 * k]];
    a.fillStyle = ze(v.wing, 0.38), g(y), a.fill(), a.strokeStyle = ze(v.bee[1], 0.85), a.lineWidth = 0.04, a.stroke(), a.beginPath(), a.moveTo(0.05, 0.2 * k), a.lineTo(-0.22, 0.95 * M), a.stroke();
  }
  a.restore();
}
const So = 0.35, Uh = 0.3, Bh = 0.12, Wh = 0.9, $u = 2.2, ud = (a) => 0.55 * Math.hypot(a.w, a.h);
function pl(a, o, c, h, d) {
  const f = Math.cos(c), m = Math.sin(c), v = f > 1e-9 ? (h.w + d - a) / f : f < -1e-9 ? (-d - a) / f : 1 / 0, g = m > 1e-9 ? (h.h + d - o) / m : m < -1e-9 ? (-d - o) / m : 1 / 0;
  return Math.max(0, Math.min(v, g));
}
const hl = (a, o) => a <= 0 ? 0 : o * (a - So * (1 - Math.exp(-a / So)));
function ol(a, o) {
  if (a <= 0) return 0;
  let c = 0, h = a / o + So;
  for (let d = 0; d < 40; d++) {
    const f = (c + h) / 2;
    hl(f, o) < a ? c = f : h = f;
  }
  return h;
}
function Vh(a, o, c, h, d, f) {
  const m = ud(d), v = m / (Math.hypot(d.w, d.h) / 2), g = a.map((k, M) => {
    const y = k.start + ol(pl(c, h, k.ang, d, f), m), P = Math.max(o, y + Uh), D = k.ang + k.turn * v * (P - y), L = pl(c, h, D, d, f);
    return { i: M, ang: D, turnAt: P, far: L, easy: P + ol(L, m), soonest: P + ol(L, m * $u) };
  }), w = Math.max(...g.map((k) => k.soonest), Math.min(o + Wh, Math.max(...g.map((k) => k.easy)))), S = [];
  return [...g].sort((k, M) => k.easy - M.easy).forEach((k, M) => {
    const y = w + M * Bh;
    let P = m, D = m * $u;
    if (k.easy <= y) D = m;
    else for (let L = 0; L < 30; L++) {
      const U = (P + D) / 2;
      k.turnAt + ol(k.far, U) > y ? P = U : D = U;
    }
    S[k.i] = { ang: k.ang, land: y, v: D };
  }), S;
}
const Ou = Math.PI * 2, Qh = 2.39996;
let lr = [], Kh = 0, rt, sr = 0, al = [];
const zo = () => performance.now() / 1e3, dd = () => ({ w: innerWidth, h: innerHeight }), fd = (a) => Math.max(11, Math.min(24, Math.min(a.w, a.h) * 0.02)), hd = (a) => Math.min(a.w, a.h) * 0.018, No = (a) => fd(a) * 1.4 + hd(a);
function Gh(a, o = 0) {
  if (document.hidden) return;
  const c = a.leave();
  if (c === void 0) return;
  const h = Kh++;
  lr.push({ nest: a, n: c, ang: -0.9 + h * Qh, turn: h % 2 ? -1 : 1, start: zo() + o }), sr || (sr = requestAnimationFrame(Po));
}
function Yh(a) {
  const o = lr.filter((d) => d.nest === a && !d.home), c = dd(), h = o.length ? a.place(o[0].n) : void 0;
  if (!h) {
    o.forEach(Mo);
    return;
  }
  Vh(o, zo(), h.x, h.y, c, No(c)).forEach((d, f) => {
    o[f].home = d;
  }), sr || (sr = requestAnimationFrame(Po));
}
function Hu(a) {
  lr.filter((o) => o.nest === a).forEach(Mo);
}
function Mo(a) {
  lr = lr.filter((o) => o !== a), a.nest.back(a.n);
}
function Po() {
  sr = 0;
  const a = dd(), o = zo(), c = Xh(a).getContext("2d"), h = ud(a), d = fd(a), f = hd(a), m = Math.hypot(a.w, a.h) * 0.24;
  for (const [g, w, S, k] of al) c.clearRect(g, w, S, k);
  al = [];
  let v = !1;
  for (const g of [...lr]) {
    const w = g.nest.place(g.n);
    if (!w || g.home && o >= g.home.land) {
      Mo(g);
      continue;
    }
    const S = pl(w.x, w.y, g.ang, a, No(a)), k = hl(o - g.start, h) < S;
    if (!k && !g.home || (v = !0, o < g.start)) continue;
    const M = k ? g.ang : g.home.ang, y = k ? S : pl(w.x, w.y, M, a, No(a)), P = (re) => k ? hl(re - g.start, h) : hl(g.home.land - re, g.home.v), D = (re) => {
      const ne = P(re), K = f * Math.sin(Ou * ne / m) * Math.min(1, ne / (f * 4));
      return [w.x + ne * Math.cos(M) - K * Math.sin(M), w.y + ne * Math.sin(M) + K * Math.cos(M), ne];
    }, [L, U, q] = D(o);
    if (q >= y) continue;
    const [Ee, Se] = D(o + 0.02), Ce = ad[g.nest.tone], ye = w.k + (d - w.k) * Math.min(1, q / (d * 5));
    let ce = L - ye * 1.6, ue = U - ye * 1.6, me = L + ye * 1.6, he = U + ye * 1.6;
    for (let re = 1; re <= 10; re++) {
      const ne = o - re * 0.035;
      if (k && ne < g.start) break;
      const [K, pe] = D(ne), oe = Math.max(1, ye * 0.11 * (1 - re / 14));
      c.fillStyle = ze(Ce.spark, 0.7 * (1 - re / 11)), c.beginPath(), c.arc(K, pe, oe, 0, Ou), c.fill(), ce = Math.min(ce, K - 3), ue = Math.min(ue, pe - 3), me = Math.max(me, K + 3), he = Math.max(he, pe + 3);
    }
    cd(c, L, U, ye, Math.atan2(Se - U, Ee - L), 0.35 + 0.65 * Math.abs(Math.sin(o * 30 + g.n)), 1, Ce), al.push([Math.floor(ce) - 1, Math.floor(ue) - 1, Math.ceil(me - ce) + 3, Math.ceil(he - ue) + 3]);
  }
  v ? sr = requestAnimationFrame(Po) : (rt == null || rt.remove(), rt = void 0, al = []);
}
function Xh(a) {
  const o = Math.min(2, devicePixelRatio || 1), c = Math.round(a.w * o), h = Math.round(a.h * o);
  return rt || (rt = document.createElement("canvas"), rt.setAttribute("aria-hidden", "true"), rt.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000", document.body.append(rt)), (rt.width !== c || rt.height !== h) && (rt.width = c, rt.height = h, rt.getContext("2d").scale(o, o)), rt;
}
const Gr = (1 + Math.sqrt(5)) / 2, pt = Math.PI * 2, Eo = (() => {
  const a = Math.hypot(1, Gr), o = [];
  for (const c of [-1, 1]) for (const h of [-Gr, Gr]) o.push([0, c / a, h / a], [c / a, h / a, 0], [h / a, 0, c / a]);
  return o;
})(), qh = (a, o) => (a[0] - o[0]) ** 2 + (a[1] - o[1]) ** 2 + (a[2] - o[2]) ** 2, Zh = 4 / (1 + Gr * Gr), Lo = [];
for (let a = 0; a < 12; a++) for (let o = a + 1; o < 12; o++) Math.abs(qh(Eo[a], Eo[o]) - Zh) < 0.01 && Lo.push([a, o]);
const pd = [], go = (a, o) => Lo.some(([c, h]) => c === a && h === o || c === o && h === a);
for (let a = 0; a < 12; a++) for (let o = a + 1; o < 12; o++) for (let c = o + 1; c < 12; c++) go(a, o) && go(o, c) && go(a, c) && pd.push([a, o, c]);
const Mn = 7, pn = (a) => {
  const o = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return o - Math.floor(o);
}, vo = Array.from({ length: Mn }, (a, o) => ({
  a: [0, 1, 2].map((c) => 0.3 + 0.16 * pn(o * 9 + c)),
  w: [0, 1, 2].map((c) => 0.22 + 0.3 * pn(o * 9 + c + 3)),
  p: [0, 1, 2].map((c) => pt * pn(o * 9 + c + 6)),
  flap: pt * pn(o * 3 + 100)
})), Co = -1, Yr = [];
for (let a = 0; a < Mn; a++) Yr.push({ a: Co, b: a, kind: "core", seed: pn(a + 40) });
for (let a = 0; a < Mn; a++) Yr.push({ a, b: (a + 1) % Mn, kind: "bee", seed: pn(a + 60) });
for (const [a, o] of [[0, 3], [2, 5], [4, 6]]) Yr.push({ a, b: o, kind: "bee", seed: pn(a * 7 + o) });
for (const [a, o] of [[1, 0], [3, 7], [5, 10]]) Yr.push({ a, b: o, kind: "shell", seed: pn(a + o * 3) });
const xo = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.02, ticks: 0 },
  { r: 1.66, tiltX: 0.86, tiltZ: 1.02, precess: 0.27, phase: 2.2, width: 0.026, ticks: 0 }
], Uu = ([a, o, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [a, o * d - c * f, o * f + c * d];
}, Bu = ([a, o, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [a * d + c * f, o, -a * f + c * d];
}, Wu = ([a, o, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [a * d - o * f, a * f + o * d, c];
}, cl = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
}, Vu = (a) => Object.fromEntries(Object.entries(a).filter(([, o]) => o !== void 0)), ul = /* @__PURE__ */ new Set();
class Jh {
  constructor(o, c = {}) {
    ke(this, "ctx");
    ke(this, "opts");
    ke(this, "raf", 0);
    ke(this, "last", 0);
    ke(this, "t", 0);
    ke(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    ke(this, "cur", { ...cl.idle });
    ke(this, "ro");
    ke(this, "shown", [1, 0, 0]);
    // how far in each ring is, 0..1
    ke(this, "follows", !1);
    ke(this, "inside", new Array(Mn).fill(1));
    // how much of each hive bee is home, 0..1
    ke(this, "away", /* @__PURE__ */ new Set());
    // the ones out on a task
    ke(this, "at", []);
    // where each hive bee is on the canvas
    ke(this, "heading", new Array(Mn).fill(0));
    ke(this, "w", 0);
    ke(this, "h", 0);
    ke(this, "dpr", 1);
    this.canvas = o, this.ctx = o.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, rings: 1, jobs: 0, busy: !1, ...Vu(c) }, this.follows = c.jobs !== void 0, this.shown = xo.map((h, d) => d < this.opts.rings ? 1 : 0), this.cur = { ...cl[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(o)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(o) {
    const c = this.opts.still, h = this.opts.jobs, d = this.opts.busy;
    if (this.opts = { ...this.opts, ...Vu(o) }, o.jobs !== void 0 && (this.follows = !0), this.follows && !this.opts.still ? ul.add(this) : ul.delete(this), this.opts.jobs > h && this.sends()) for (let f = h; f < this.opts.jobs; f++) Gh(this, (f - h) * 0.25);
    !this.opts.busy && (d || this.opts.jobs > h) && Yh(this), this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...cl[this.opts.state] }, Hu(this), this.away.clear(), this.inside.fill(1), this.shown = xo.map((f, m) => m < this.opts.rings ? 1 : 0), this.frame(0)) : (c || !this.raf) && this.loop();
  }
  destroy() {
    var o;
    cancelAnimationFrame(this.raf), this.raf = 0, (o = this.ro) == null || o.disconnect(), ul.delete(this), Hu(this);
  }
  // ---- the nest: what the flight needs to know (flight.ts) ----
  box() {
    const o = this.canvas.getBoundingClientRect(), c = o.left + o.width / 2, h = o.top + o.height / 2;
    return o.width > 0 && c > 0 && h > 0 && c < innerWidth && h < innerHeight ? o : void 0;
  }
  sends() {
    const o = (c) => {
      var h;
      return ((h = c.box()) == null ? void 0 : h.width) ?? 0;
    };
    return o(this) > 0 && ![...ul].some((c) => c !== this && o(c) > o(this));
  }
  get tone() {
    return this.opts.tone;
  }
  /** A bee from the hive for the next task, or undefined when enough are out. */
  leave() {
    const o = this.away.size < Mn - 2 ? vo.findIndex((c, h) => !this.away.has(h)) : -1;
    if (!(o < 0))
      return this.away.add(o), o;
  }
  back(o) {
    this.away.delete(o);
  }
  /** Where that bee's place is on the screen now, and how big it is there. */
  place(o) {
    const c = this.box(), h = this.at[o];
    return c && h ? { x: c.left + h.x / this.w * c.width, y: c.top + h.y / this.h * c.height, k: h.k / this.w * c.width } : void 0;
  }
  resize() {
    this.dpr = Math.min(2, typeof devicePixelRatio == "number" && devicePixelRatio || 1);
    const o = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round((o.width || this.canvas.width) * this.dpr)), this.h = Math.max(1, Math.round((o.height || this.canvas.height) * this.dpr)), this.canvas.width !== this.w && (this.canvas.width = this.w), this.canvas.height !== this.h && (this.canvas.height = this.h);
  }
  loop() {
    this.last = performance.now();
    const o = (c) => {
      const h = Math.min(0.05, (c - this.last) / 1e3);
      this.last = c, this.frame(h), this.raf = requestAnimationFrame(o);
    };
    this.raf = requestAnimationFrame(o);
  }
  frame(o) {
    const c = cl[this.opts.state], h = Math.min(1, o * 2.5);
    for (const d of Object.keys(c)) this.cur[d] += (c[d] - this.cur[d]) * h;
    this.t += o, this.shown = this.shown.map((d, f) => {
      const m = f < this.opts.rings ? 1 : 0;
      return Math.abs(m - d) < 0.01 ? m : d + (m - d) * Math.min(1, o * 5);
    }), this.inside = this.inside.map((d, f) => {
      const m = this.away.has(f) ? 0 : 1;
      return Math.abs(m - d) < 0.02 ? m : d + (m - d) * Math.min(1, o * 12);
    }), this.acc.spin += this.cur.spin * o, this.acc.bees += this.cur.bees * o, this.acc.rings += this.cur.rings * o, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * o, this.draw();
  }
  level() {
    const o = this.opts.state;
    if (o !== "listening" && o !== "speaking") return 0;
    const c = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof c == "number") return Math.max(0, Math.min(1, c));
    const h = this.t;
    return o === "speaking" ? 0.5 + 0.5 * Math.sin(h * 9) * Math.sin(h * 2.3) : 0.3 + 0.2 * Math.sin(h * 3);
  }
  draw() {
    const { ctx: o, w: c, h } = this, d = ad[this.opts.tone], f = c / 2, m = h / 2, v = Math.min(c, h) / 2 / 1.86, g = 5, w = this.level(), S = this.acc.spin, k = 0.38 + 0.12 * Math.sin(this.t * 0.31), M = 0.08 * Math.sin(this.t * 0.23), y = (p) => Uu(Wu(Bu(p, S), M), k), P = (p) => {
      const C = g / (g - p[2]);
      return { x: f + p[0] * v * C, y: m - p[1] * v * C, z: p[2], s: C };
    }, D = (p) => (p + 1) / 2;
    o.clearRect(0, 0, c, h);
    const L = this.cur.glow + w * 0.5, U = o.createRadialGradient(f, m, 0, f, m, v * 1.6);
    U.addColorStop(0, ze(d.glow, 0.26 * L)), U.addColorStop(0.45, ze(d.glow, 0.1 * L)), U.addColorStop(1, ze(d.glow, 0)), o.fillStyle = U, o.fillRect(0, 0, c, h);
    const q = [], Ee = [], Se = [], Ce = (p) => p < 2 ? 0 : p - 1;
    xo.forEach((p, C) => {
      const A = { ...p, r: p.r - 0.16 * (1 - this.shown[C]) }, O = A.phase + this.acc.rings * A.precess, Y = (Me, Xe = A.r) => Bu(Wu(Uu([Math.cos(Me) * Xe, 0, Math.sin(Me) * Xe], A.tiltX), A.tiltZ), O), te = 96, de = [];
      let ae = P(Y(0));
      for (let Me = 1; Me <= te; Me++) {
        const Xe = Y(Me / te * pt), _ = P(Xe);
        de.push({ a: ae, b: _, z: (ae.z + _.z) / 2, wd: A.width }), ae = _;
      }
      q.push(de);
      const fe = [], De = this.acc.rings * 0.35 * (C ? -1 : 1);
      for (let Me = 0; Me < A.ticks; Me++) {
        const Xe = Me / A.ticks * pt + De, _ = Me % 3 === 0 ? 0.07 : 0.035, H = P(Y(Xe, A.r - _)), ge = P(Y(Xe, A.r + _));
        fe.push({ a: H, b: ge, z: (H.z + ge.z) / 2 });
      }
      if (Ee.push(fe), C === 0) for (const Me of [0, Math.PI]) Se.push(P(Y(De * 1.6 + Me)));
      else Se.push(P(Y((C === 1 ? -1.2 : 1.4) * De + C)));
    });
    const ye = (p) => {
      o.lineCap = "round", q.forEach((C, A) => {
        if (this.shown[A])
          for (const O of C) {
            if (O.z >= 0 !== p) continue;
            const Y = D(O.z);
            o.strokeStyle = `rgb(${d.ringLo.map((te, de) => Math.round(te + (d.ringHi[de] - te) * Y)).join(",")})`, o.globalAlpha = (p ? 1 : 0.55) * this.shown[A], o.lineWidth = Math.max(this.dpr * 1.2, v * O.wd * O.a.s), o.beginPath(), o.moveTo(O.a.x, O.a.y), o.lineTo(O.b.x, O.b.y), o.stroke();
          }
      }), o.lineWidth = v * 8e-3;
      for (const C of Ee) for (const A of C)
        A.z >= 0 === p && (o.strokeStyle = ze(d.ringHi, (p ? 0.9 : 0.35) * (0.4 + 0.6 * D(A.z))), o.beginPath(), o.moveTo(A.a.x, A.a.y), o.lineTo(A.b.x, A.b.y), o.stroke());
      for (const [C, A] of Se.entries()) {
        if (A.z >= 0 !== p || !this.shown[Ce(C)]) continue;
        o.globalAlpha = (p ? 1 : 0.5) * this.shown[Ce(C)];
        const O = v * 0.034 * A.s, Y = o.createRadialGradient(A.x - O * 0.3, A.y - O * 0.3, O * 0.1, A.x, A.y, O);
        Y.addColorStop(0, ze(d.spark, 1)), Y.addColorStop(1, ze(d.ringLo, 1)), o.fillStyle = Y, o.beginPath(), o.arc(A.x, A.y, O, 0, pt), o.fill();
      }
      o.globalAlpha = 1;
    };
    ye(!1);
    const ce = Eo.map(y), ue = ce.map(P), me = (p) => {
      for (const [C, A] of Lo) {
        const O = (ce[C][2] + ce[A][2]) / 2;
        O >= -0.05 === p && (o.strokeStyle = p ? ze(d.edge, 0.55 + 0.45 * D(O)) : ze(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), o.lineWidth = Math.max(this.dpr * (p ? 1 : 0.6), v * (p ? 0.013 : 8e-3)), o.beginPath(), o.moveTo(ue[C].x, ue[C].y), o.lineTo(ue[A].x, ue[A].y), o.stroke());
      }
    };
    me(!1);
    const he = 1 - this.cur.gather, re = vo.map((p) => {
      const C = (Y) => [p.a[0] * Math.sin(p.w[0] * Y + p.p[0]) * he, p.a[1] * Math.sin(p.w[1] * Y + p.p[1]) * he, p.a[2] * Math.cos(p.w[2] * Y + p.p[2]) * he], A = y(C(this.acc.bees)), O = P(y(C(this.acc.bees + 0.05)));
      return { v: A, p: P(A), next: O };
    }), ne = P([0, 0, 0]), K = (p, C, A) => A === "a" && p === Co ? ne : C === "shell" && A === "b" ? ue[p] : re[p].p, pe = (p) => (p.a === Co ? 1 : this.inside[p.a]) * (p.kind === "shell" ? 1 : this.inside[p.b]), oe = Yr.map((p) => ({ l: p, on: pe(p), A: K(p.a, p.kind, "a"), B: K(p.b, p.kind, "b") })), Q = (p, C) => {
      const A = Math.hypot(C.x - p.x, C.y - p.y);
      return { mx: (p.x + C.x) / 2, my: (p.y + C.y) / 2 + A * 0.12 };
    };
    o.lineCap = "round";
    for (const { l: p, on: C, A, B: O } of oe) {
      if (!C) continue;
      const { mx: Y, my: te } = Q(A, O), de = (A.z + O.z) / 2;
      o.strokeStyle = ze(d.thread, (p.kind === "core" ? 0.6 : p.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * D(de)) * C), o.lineWidth = Math.max(this.dpr * 0.6, v * (p.kind === "core" ? 9e-3 : 65e-4)), o.beginPath(), o.moveTo(A.x, A.y), o.quadraticCurveTo(Y, te, O.x, O.y), o.stroke();
    }
    for (const { l: p, on: C, A, B: O } of oe) {
      if (p.kind === "shell" || C < 1) continue;
      const Y = this.cur.sparks;
      if (p.seed > Y + 0.15) continue;
      const te = (this.acc.sparks * (0.6 + p.seed) + p.seed * 7) % 1, { mx: de, my: ae } = Q(A, O), fe = 1 - te, De = fe * fe * A.x + 2 * fe * te * de + te * te * O.x, Me = fe * fe * A.y + 2 * fe * te * ae + te * te * O.y, Xe = v * 0.018 * (0.6 + Y * 0.6), _ = Math.sin(te * Math.PI), H = o.createRadialGradient(De, Me, 0, De, Me, Xe * 2.4);
      H.addColorStop(0, ze(d.spark, 0.95 * _)), H.addColorStop(1, ze(d.spark, 0)), o.fillStyle = H, o.beginPath(), o.arc(De, Me, Xe * 2.4, 0, pt), o.fill();
    }
    const ve = v * (0.085 + 0.035 * w + 0.01 * Math.sin(this.t * 2)), B = o.createRadialGradient(ne.x, ne.y, 0, ne.x, ne.y, ve * 3.2);
    B.addColorStop(0, ze(d.core, 0.55 * L)), B.addColorStop(1, ze(d.core, 0)), o.fillStyle = B, o.beginPath(), o.arc(ne.x, ne.y, ve * 3.2, 0, pt), o.fill(), this.hex(ne.x, ne.y, ve, this.acc.spin * 0.5, d);
    const Z = re.map((p, C) => C).sort((p, C) => re[p].v[2] - re[C].v[2]);
    for (const p of Z) {
      const C = re[p];
      let O = Math.atan2(C.next.y - C.p.y, C.next.x - C.p.x) - this.heading[p];
      O = ((O + Math.PI) % pt + pt) % pt - Math.PI, this.heading[p] += this.opts.still ? O : O * 0.15;
      const Y = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + vo[p].flap));
      this.at[p] = { x: C.p.x, y: C.p.y, k: v * 0.15 * C.p.s }, this.inside[p] && cd(o, C.p.x, C.p.y, v * 0.15 * C.p.s, this.heading[p], Y, (0.55 + 0.45 * D(C.v[2])) * this.inside[p], d);
    }
    const W = [-0.4, 0.6, 0.7];
    for (const [p, C, A] of pd) {
      const O = ce[p], Y = ce[C], te = ce[A], de = [(O[0] + Y[0] + te[0]) / 3, (O[1] + Y[1] + te[1]) / 3, (O[2] + Y[2] + te[2]) / 3];
      if (de[2] <= 0) continue;
      const ae = Math.max(0, (de[0] * W[0] + de[1] * W[1] + de[2] * W[2]) / Math.hypot(...de));
      o.fillStyle = ze(d.face, 0.03 + 0.07 * ae * ae), o.beginPath(), o.moveTo(ue[p].x, ue[p].y), o.lineTo(ue[C].x, ue[C].y), o.lineTo(ue[A].x, ue[A].y), o.closePath(), o.fill();
    }
    me(!0);
    for (let p = 0; p < 12; p++)
      ce[p][2] < -0.05 || (o.fillStyle = ze(d.edge, 0.6 + 0.4 * D(ce[p][2])), o.beginPath(), o.arc(ue[p].x, ue[p].y, v * 0.02 * ue[p].s, 0, pt), o.fill());
    ye(!0);
  }
  hex(o, c, h, d, f) {
    const { ctx: m } = this, v = Array.from({ length: 6 }, (g, w) => [o + h * Math.cos(d + w * pt / 6), c + h * Math.sin(d + w * pt / 6)]);
    for (let g = 0; g < 6; g++) {
      const [w, S] = v[g], [k, M] = v[(g + 1) % 6];
      m.fillStyle = ze(f.bee[g % 3], 1), m.beginPath(), m.moveTo(o, c), m.lineTo(w, S), m.lineTo(k, M), m.closePath(), m.fill();
    }
    m.strokeStyle = ze(f.spark, 0.9), m.lineWidth = h * 0.12, m.beginPath(), v.forEach(([g, w], S) => S ? m.lineTo(g, w) : m.moveTo(g, w)), m.closePath(), m.stroke();
  }
}
const Qu = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, md = { 1: "", 2: ", small model", 3: ", big model" };
function Pn({ size: a = 160, state: o = "idle", level: c, tone: h = "dark", still: d, className: f, rings: m = 1, jobs: v, busy: g }) {
  const w = z.useRef(null), S = z.useRef();
  return z.useEffect(() => (S.current = new Jh(w.current, { state: o, level: c, tone: h, rings: m, jobs: v, busy: g, still: d ?? Qu() }), () => {
    var k;
    return (k = S.current) == null ? void 0 : k.destroy();
  }), []), z.useEffect(() => {
    var k;
    (k = S.current) == null || k.set({ state: o, level: c, tone: h, rings: m, jobs: v, busy: g, still: d ?? Qu() });
  }, [o, c, h, d, m, v, g]), /* @__PURE__ */ l.jsx("canvas", { ref: w, className: f, style: { width: a, height: a, display: "block" }, role: "img", "aria-label": `FAITH (${o}${o === "thinking" ? md[m] : ""})` });
}
const Ku = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], Gu = (a) => String(a).padStart(2, "0"), Mt = (a) => `${a.getFullYear()}-${Gu(a.getMonth() + 1)}-${Gu(a.getDate())}`, Kt = (a) => /* @__PURE__ */ new Date(`${a}T00:00:00`), mn = (a, o) => {
  const c = new Date(a);
  return c.setDate(c.getDate() + o), c;
}, St = (a) => /^\d{4}-\d{2}-\d{2}$/.test(a) ? Kt(a) : new Date(a), zn = (a) => a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (o, c) => c.toLowerCase() + "m"), Yu = (a, o) => mn(a, -((a.getDay() - (o === "monday" ? 1 : 0) + 7) % 7));
function ep(a, o, c) {
  const h = Kt(o);
  return a === "day" ? { start: o, days: 1 } : a === "week" ? { start: Mt(Yu(h, c)), days: 7 } : { start: Mt(Yu(new Date(h.getFullYear(), h.getMonth(), 1), c)), days: 42 };
}
function yo(a, o) {
  const c = St(a.start), h = St(a.end), d = mn(o, 1);
  return a.all_day ? c < d && h > o : c < d && (h > o || c >= o);
}
const Xu = (a, o, c, h) => {
  const d = Kt(o), f = mn(d, c - 1);
  if (a === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (a === "month") return Kt(h).toLocaleDateString([], { month: "long", year: "numeric" });
  const m = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], m ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, tp = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, np = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function rp({ api: a, config: o }) {
  const c = ["day", "week", "month"].includes(String(o.view)) ? o.view : "week", [h, d] = z.useState(/* @__PURE__ */ new Date()), f = Mt(h), [m, v] = z.useState(c), [g, w] = z.useState(f), [S, k] = z.useState(o.week_starts === "monday" ? "monday" : "sunday"), M = ep(m, g, S), { data: y, err: P, load: D } = or(a, "/api/ha/wall", M, 6e4), [L, U] = z.useState([]), [q, Ee] = z.useState(null), [Se, Ce] = z.useState(!1), [ye, ce] = z.useState(!1), [ue, me] = z.useState(!1), [he, re] = z.useState(null), [ne, K] = z.useState(!1), [pe, oe] = z.useState(""), Q = z.useRef(Date.now());
  z.useEffect(() => {
    const _ = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(_);
  }, []), z.useEffect(() => {
    y && y.week_starts !== S && k(y.week_starts);
  }, [y == null ? void 0 : y.week_starts]), z.useEffect(() => {
    if (Se || q || ye || ue || he) {
      Q.current = Date.now();
      return;
    }
    const _ = Date.now() - Q.current;
    _ > 12e4 && (m !== c || g !== f || L.length) && (v(c), w(f), U([])), y != null && y.photos.enabled && !ne && _ > y.photos.after_minutes * 6e4 && K(!0);
  }, [h]);
  const ve = (_, H) => a.call("/api/ha/wall/zone", { phase: _, chore: H.chore, minutes: H.minutes, ...H.person ? { person: H.person.id } : {} }).then((ge) => {
    ge != null && ge.note && oe(ge.note);
  }).catch((ge) => oe(Ye(ge.message)));
  z.useEffect(() => {
    if (!he || he.over) return;
    const _ = setInterval(() => {
      Date.now() >= he.ends && (re((H) => H && { ...H, over: !0 }), ve("end", he));
    }, 500);
    return () => clearInterval(_);
  }, [he]);
  const B = (_) => a.call("/api/ha/wall/note", _).then(() => (D(), "")).catch((H) => Ye(H.message)), Z = z.useMemo(() => {
    const _ = /* @__PURE__ */ new Map();
    return ((y == null ? void 0 : y.people) ?? []).forEach((H, ge) => _.set(H.id, H.color || Ku[ge % Ku.length])), _;
  }, [y == null ? void 0 : y.people]), W = (_) => y == null ? void 0 : y.people.find((H) => H.id === _), p = (_) => {
    var H;
    return (_.people.length ? Z.get(_.people[0]) : (H = y == null ? void 0 : y.calendars.find((ge) => ge.entity === _.calendar)) == null ? void 0 : H.color) || "var(--fc-accent)";
  }, C = (_) => !L.length || _.people.some((H) => L.includes(H)) || L.includes("") && !_.people.length, A = ((y == null ? void 0 : y.events) ?? []).filter(C), O = (_) => {
    const H = Kt(g);
    w(Mt(m === "day" ? mn(H, _) : m === "week" ? mn(H, 7 * _) : new Date(H.getFullYear(), H.getMonth() + _, 1)));
  }, Y = Array.from({ length: M.days }, (_, H) => mn(Kt(M.start), H)), te = (_) => (y == null ? void 0 : y.meals.find((H) => H.date === _ && /dinner|supper/i.test(H.meal))) ?? (y == null ? void 0 : y.meals.find((H) => H.date === _)), de = ({ e: _, compact: H }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${_.all_day ? "allday" : ""} ${H ? "compact" : ""}`,
      style: { "--c": p(_), ..._.all_day && bo(p(_)) ? { color: bo(p(_)), textShadow: "none" } : {} },
      onClick: () => Ee(_),
      "aria-label": `${_.title}, ${_.all_day ? "all day" : zn(St(_.start))}${_.people.length ? `, ${_.people.map((ge) => {
        var _e;
        return ((_e = W(ge)) == null ? void 0 : _e.name) ?? ge;
      }).join(" and ")}` : ""}`,
      children: [
        !_.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: zn(St(_.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: _.title }),
        !H && _.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: _.people.slice(0, 3).map((ge) => W(ge) && /* @__PURE__ */ l.jsx(mt, { p: { ...W(ge), color: Z.get(ge) }, size: 18 }, ge)) })
      ]
    }
  );
  let ae;
  if (!y) ae = /* @__PURE__ */ l.jsx("div", { className: "empty", role: "status", children: P ? "" : "Loading the calendar…" });
  else if (!y.calendars.length) ae = /* @__PURE__ */ l.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ l.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (m === "month") {
    const _ = Kt(g).getMonth();
    ae = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": Xu(m, M.start, M.days, g), children: [
      Y.slice(0, 7).map((H) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: H.toLocaleDateString([], { weekday: "short" }) }, `h${H.getDay()}`)),
      Y.map((H) => {
        const ge = Mt(H), _e = A.filter((we) => yo(we, H));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${ge === f ? "today" : ""} ${H.getMonth() !== _ ? "other" : ""}`,
            onClick: () => {
              w(ge), v("day");
            },
            "aria-label": `${H.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${_e.length ? `${_e.length} event${_e.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: H.getDate() }),
              _e.slice(0, 3).map((we) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": p(we) }, children: [
                !we.all_day && /* @__PURE__ */ l.jsx("b", { children: zn(St(we.start)) }),
                " ",
                we.title
              ] }, we.id)),
              _e.length > 3 && /* @__PURE__ */ l.jsxs("span", { className: "more", children: [
                "+",
                _e.length - 3,
                " more"
              ] })
            ]
          },
          ge
        );
      })
    ] });
  } else if (m === "day") {
    const _ = Y[0], H = A.filter((we) => yo(we, _)), ge = [...y.people.filter((we) => H.some((gt) => gt.people.includes(we.id))).map((we) => ({ id: we.id, p: we })), ...H.some((we) => !we.people.length) ? [{ id: "", p: null }] : []], _e = te(Mt(_));
    ae = /* @__PURE__ */ l.jsxs("div", { className: "dayview", children: [
      !H.length && /* @__PURE__ */ l.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Mt(_) === f ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ l.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "dcols", style: { "--n": Math.max(1, ge.length) }, children: ge.map(({ id: we, p: gt }) => /* @__PURE__ */ l.jsxs("section", { className: "dcol", "aria-label": gt ? gt.name : "Everyone", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          gt ? /* @__PURE__ */ l.jsx(mt, { p: { ...gt, color: Z.get(gt.id) }, size: 30 }) : /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }),
          gt ? gt.name : "Everyone"
        ] }),
        H.filter((At) => we ? At.people.includes(we) : !At.people.length).map((At) => /* @__PURE__ */ l.jsx(de, { e: At }, At.id))
      ] }, we || "family")) }),
      _e && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: _e.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: _e.what })
      ] })
    ] });
  } else
    ae = /* @__PURE__ */ l.jsx("div", { className: "week", children: Y.map((_) => {
      const H = Mt(_), ge = A.filter((we) => yo(we, _)), _e = te(H);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${H === f ? "today" : ""} ${H < f ? "past" : ""}`, "aria-label": _.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          w(H), v("day");
        }, "aria-label": `Open ${_.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: _.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: _.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          ge.map((we) => /* @__PURE__ */ l.jsx(de, { e: we }, we.id)),
          !ge.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        _e && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${_e.meal}: ${_e.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: _e.what })
        ] })
      ] }, H);
    }) });
  const fe = ((y == null ? void 0 : y.events) ?? []).filter(C).filter((_) => !_.all_day && St(_.start) > h && Mt(St(_.start)) === f)[0], De = te(f), Me = y != null && y.chores ? [
    ...y.people.filter((_) => y.chores.some((H) => H.people.includes(_.id)) || _.points !== void 0).map((_) => ({ p: _, list: y.chores.filter((H) => H.people.includes(_.id)) })),
    ...y.chores.some((_) => !_.people.length) ? [{ p: null, list: y.chores.filter((_) => !_.people.length) }] : []
  ] : [], Xe = fe ? Math.round((St(fe.start).getTime() - h.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    Q.current = Date.now();
  }, onKeyDown: () => {
    Q.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: o.title ?? `${(y == null ? void 0 : y.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          h.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: h.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (y == null ? void 0 : y.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${y.weather.condition}, ${y.weather.temperature}${y.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: np[y.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          y.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          tp[y.weather.condition] ?? y.weather.condition,
          y.weather.high != null && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx("br", {}),
            y.weather.high,
            "° / ",
            y.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "clock", "aria-live": "off", children: h.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${m}`, onClick: () => O(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          w(f);
        }, disabled: g === f && m !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${m}`, onClick: () => O(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: Xu(m, M.start, M.days, g) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((_) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": m === _, onClick: () => v(_), children: _[0].toUpperCase() + _.slice(1) }, _)) }),
      y && y.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !L.length, onClick: () => U([]), children: "Everyone" }),
        y.people.map((_) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": L.includes(_.id), onClick: () => U((H) => H.includes(_.id) ? H.filter((ge) => ge !== _.id) : [...H, _.id]), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: Z.get(_.id) }, size: 26 }),
          _.name
        ] }, _.id))
      ] }),
      (y == null ? void 0 : y.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => Ce(!0), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (P || !!(y != null && y.errors.length)) && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: P ? Ye(P) : `Some of the calendar didn't load: ${y.errors.join("; ")}` }),
    (y == null ? void 0 : y.hub) && /* @__PURE__ */ l.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
        y.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => ml(a).then(D), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: ae }),
      /* @__PURE__ */ l.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        De && /* @__PURE__ */ l.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ l.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            De.what
          ] })
        ] }),
        fe && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Xe < 60 ? `in ${Xe} min` : `at ${zn(St(fe.start))}`
          ] }),
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => Ee(fe), style: { "--c": p(fe) }, children: fe.title })
        ] }),
        Me.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => me(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: Me.map(({ p: _, list: H }) => {
            const ge = H.filter((we) => we.done).length, _e = H.filter((we) => !we.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              _ ? /* @__PURE__ */ l.jsx(qu, { c: Z.get(_.id), done: ge, total: H.length, children: /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: Z.get(_.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(qu, { c: "var(--fc-accent)", done: ge, total: H.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  _ ? _.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: H.length ? `${ge} of ${H.length}` : "no chores" })
                ] }),
                _e.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  _e.slice(0, 2).map((we) => we.title).join(" · "),
                  _e.length > 2 ? ` +${_e.length - 2}` : ""
                ] })
              ] }),
              (_ == null ? void 0 : _.points) !== void 0 && /* @__PURE__ */ l.jsxs("span", { className: "coin", "aria-label": `${_.points} points`, children: [
                _.points,
                /* @__PURE__ */ l.jsx("small", { children: "pts" })
              ] })
            ] }, (_ == null ? void 0 : _.id) ?? "anyone");
          }) })
        ] }),
        (y == null ? void 0 : y.notes) && /* @__PURE__ */ l.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => ce(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !y.notes.length && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ l.jsx("ul", { className: "stickies", children: y.notes.map((_) => /* @__PURE__ */ l.jsxs("li", { style: { "--c": _.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              _.text,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                _.by
              ] })
            ] }),
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${_.text}`, onClick: () => B({ done: _.id }).then(oe), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, _.id)) })
        ] }),
        !!(y != null && y.countdowns.length) && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ l.jsx("ul", { className: "counts", children: y.countdowns.slice(0, 4).map((_) => /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsxs("span", { className: "days", style: { "--c": _.people[0] ? Z.get(_.people[0]) : "var(--fc-accent)" }, children: [
              _.days === 0 ? "Today" : _.days,
              _.days > 0 && /* @__PURE__ */ l.jsx("small", { children: _.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              _.title,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                Kt(_.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, _.title + _.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: pe }),
    pe && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => oe(""), children: pe }),
    ye && /* @__PURE__ */ l.jsx(sp, { onSave: (_) => B({ text: _ }), onClose: () => ce(!1) }),
    ue && y && /* @__PURE__ */ l.jsx(op, { data: y, color: Z, onStart: (_) => {
      me(!1), re(_), ve("start", _);
    }, onClose: () => me(!1) }),
    he && /* @__PURE__ */ l.jsx(
      ap,
      {
        z: he,
        c: he.person ? Z.get(he.person.id) : "var(--fc-accent)",
        now: h,
        onDone: () => {
          he.over || ve("end", he), re(null);
        },
        onStop: () => {
          ve("stop", he), re(null);
        }
      }
    ),
    ne && y && !he && /* @__PURE__ */ l.jsx(cp, { api: a, seconds: y.photos.seconds, now: h, next: fe, onWake: () => {
      Q.current = Date.now(), K(!1);
    } }),
    q && /* @__PURE__ */ l.jsx(ip, { e: q, color: p(q), who: q.people.map((_) => W(_)).filter(Boolean).map((_) => ({ ..._, color: Z.get(_.id) })), onClose: () => Ee(null) }),
    Se && /* @__PURE__ */ l.jsx(lp, { api: a, onClose: () => {
      Ce(!1), D();
    } })
  ] });
}
function qu({ c: a, done: o, total: c, children: h }) {
  const d = c ? o / c : 0, f = 25, m = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": c ? `${o} of ${c} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: a }, strokeDasharray: `${m * d} ${m}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: h })
  ] });
}
function ip({ e: a, color: o, who: c, onClose: h }) {
  const d = St(a.start), f = St(a.end), m = a.all_day ? Mt(mn(f, -1)) === Mt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${mn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${zn(d)} – ${zn(f)}`;
  return z.useEffect(() => {
    const v = (g) => g.key === "Escape" && h();
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": a.title, onClick: (v) => v.target === v.currentTarget && h(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": o }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "bar" }),
    /* @__PURE__ */ l.jsx("h2", { children: a.title }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      m
    ] }),
    a.location && /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      a.location
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      a.calendar_name
    ] }),
    c.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "row", children: c.map((v) => /* @__PURE__ */ l.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ l.jsx(mt, { p: v, size: 26 }),
      v.name
    ] }, v.id)) }),
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: h, children: "Done" })
  ] }) });
}
function lp({ api: a, onClose: o }) {
  const c = gl(a, !1, "Add this to the family calendar:"), [h, d] = z.useState(""), [f, m] = z.useState(!1), v = f ? [...c.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, g = f ? c.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], w = () => {
    const S = h.trim();
    !S || c.busy || (m(!0), c.send({ text: S }, S), d(""));
  };
  return z.useEffect(() => {
    const S = (k) => k.key === "Escape" && o();
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (S) => S.target === S.currentTarget && o(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ l.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ l.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (S) => {
      S.preventDefault(), w();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: c.rec ? "rec" : "", "aria-label": c.rec ? "Stop and send" : "Say it", "aria-pressed": !!c.rec, disabled: c.busy, onClick: () => {
        m(!0), c.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: c.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: h, onChange: (S) => d(S.target.value), "aria-label": "What's happening?", placeholder: c.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: c.busy || !h.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      c.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      v && !c.busy && /* @__PURE__ */ l.jsx(Xr, { text: v.text })
    ] }),
    g.map((S, k) => /* @__PURE__ */ l.jsx(qr, { l: S, answer: c.answer }, k)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: o, children: "Done" }) })
  ] }) });
}
function sp({ onSave: a, onClose: o }) {
  const [c, h] = z.useState(""), [d, f] = z.useState(""), [m, v] = z.useState(!1);
  z.useEffect(() => {
    const w = (S) => S.key === "Escape" && o();
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, []);
  const g = async () => {
    if (!c.trim() || m) return;
    v(!0);
    const w = await a(c.trim());
    v(!1), w ? f(w) : o();
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (w) => w.target === w.currentTarget && o(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Leave a note" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "Everyone at home sees it: ",
      /* @__PURE__ */ l.jsx("i", { children: "“Out of milk”" }),
      ", ",
      /* @__PURE__ */ l.jsx("i", { children: "“Robin: practice at 5”" }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (w) => {
      w.preventDefault(), g();
    }, children: [
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: c, onChange: (w) => h(w.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: m || !c.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: o, children: "Cancel" }) })
  ] }) });
}
function op({ data: a, color: o, onStart: c, onClose: h }) {
  var k, M;
  const d = (a.chores ?? []).filter((y) => !y.done), [f, m] = z.useState(((k = d[0]) == null ? void 0 : k.title) ?? ""), [v, g] = z.useState(((M = d[0]) == null ? void 0 : M.people[0]) ?? ""), [w, S] = z.useState(a.zone.minutes[0]);
  return z.useEffect(() => {
    const y = (P) => P.key === "Escape" && h();
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (y) => y.target === y.currentTarget && h(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      a.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ l.jsx("input", { list: "faith-zone-chores", value: f, onChange: (y) => {
        m(y.target.value);
        const P = d.find((D) => D.title === y.target.value);
        P != null && P.people[0] && g(P.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ l.jsx("datalist", { id: "faith-zone-chores", children: d.map((y) => /* @__PURE__ */ l.jsx("option", { value: y.title }, y.title)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ l.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !v, onClick: () => g(""), children: "Everyone" }),
        a.people.map((y) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": v === y.id, onClick: () => g(y.id), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ...y, color: o.get(y.id) }, size: 26 }),
          y.name
        ] }, y.id))
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ l.jsx("div", { className: "seg", children: a.zone.minutes.map((y) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": w === y, onClick: () => S(y), children: [
        y,
        " min"
      ] }, y)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ l.jsx("button", { onClick: h, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => c({ chore: f.trim(), person: a.people.find((y) => y.id === v), minutes: w, ends: Date.now() + w * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function ap({ z: a, c: o, onDone: c, onStop: h }) {
  const [, d] = z.useState(0);
  z.useEffect(() => {
    const M = setInterval(() => d((y) => y + 1), 1e3);
    return () => clearInterval(M);
  }, []);
  const f = Math.max(0, a.ends - Date.now()), m = a.minutes * 6e4, v = 1 - f / m, g = 120, w = 2 * Math.PI * g, S = Math.floor(f / 6e4), k = Math.floor(f % 6e4 / 1e3);
  return /* @__PURE__ */ l.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${a.chore}`, style: { "--c": o }, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      a.person ? ` · ${a.person.name}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("h2", { children: a.chore }),
    /* @__PURE__ */ l.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: g, className: "track" }),
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: g, style: { stroke: o }, strokeDasharray: `${w * v} ${w}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: a.over ? "Time!" : `${S}:${String(k).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: a.over ? `Time's up for ${a.chore}.` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "primary big", onClick: c, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check-bold" }),
        a.over ? "Finished" : "Done!"
      ] }),
      !a.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: h, children: "Stop the timer" })
    ] })
  ] });
}
function cp({ api: a, seconds: o, now: c, next: h, onWake: d }) {
  const [f, m] = z.useState(null), [v, g] = z.useState(0), [w, S] = z.useState(""), [k, M] = z.useState("");
  z.useEffect(() => {
    a.call("/api/ha/wall/photos", {}).then((P) => {
      m(P.photos || []), P.error && M(P.error);
    }).catch((P) => {
      m([]), M(Ye(P.message));
    });
  }, []), z.useEffect(() => {
    if (!(f != null && f.length)) return;
    const P = setInterval(() => g((D) => (D + 1) % f.length), o * 1e3);
    return () => clearInterval(P);
  }, [f]), z.useEffect(() => {
    const P = f == null ? void 0 : f[v];
    P && a.call("/api/ha/wall/photo", { id: P.id }).then((D) => S(D.data)).catch(() => g((D) => (D + 1) % (f.length || 1)));
  }, [v, f]), z.useEffect(() => {
    f && !f.length && !k && d();
  }, [f]);
  const y = f == null ? void 0 : f[v];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    w && /* @__PURE__ */ l.jsx("img", { src: w, alt: y ? `A family photo${y.place ? ` in ${y.place}` : ""}${y.taken ? `, ${y.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: c.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: c.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      h && /* @__PURE__ */ l.jsxs("div", { className: "nextline", children: [
        "Next: ",
        h.title,
        " at ",
        zn(St(h.start))
      ] }),
      y && (y.place || y.taken) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [y.place, y.taken ? Kt(y.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      k && /* @__PURE__ */ l.jsx("div", { className: "meta", children: k })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "ghost wake", onClick: d, children: "Back to the calendar" })
  ] });
}
function up(a, o, c) {
  const h = a.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(h.width * d)), m = Math.max(1, Math.round(h.height * d));
  (a.width !== f || a.height !== m) && (a.width = f, a.height = m);
  const v = a.getContext("2d");
  v.clearRect(0, 0, f, m), v.lineCap = "round", v.lineJoin = "round";
  for (const g of c ? [...o, c] : o) {
    v.globalCompositeOperation = g.c === "erase" ? "destination-out" : "source-over", v.strokeStyle = g.c === "erase" ? "#000" : g.c, v.lineWidth = Math.max(1, g.w * f / 1e3), v.beginPath(), v.moveTo(g.p[0] * f / 1e3, g.p[1] * m / 1e3), g.p.length === 2 && v.lineTo(g.p[0] * f / 1e3 + 0.1, g.p[1] * m / 1e3);
    for (let w = 2; w < g.p.length; w += 2) v.lineTo(g.p[w] * f / 1e3, g.p[w + 1] * m / 1e3);
    v.stroke();
  }
  v.globalCompositeOperation = "source-over";
}
function dp(a, o, c) {
  const h = a.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((o - h.left) / h.width * 1e3), d((c - h.top) / h.height * 1e3)];
}
const gd = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Zu = (a) => gd.some(([o]) => o === a);
function fp({ api: a, config: o }) {
  const c = `faith.home.layout.${a.screen || "mine"}`, [h, d] = z.useState(() => {
    let v = null;
    try {
      v = localStorage.getItem(c);
    } catch {
    }
    return Zu(v) ? v : Zu(o.layout) ? o.layout : "dashboard";
  }), f = (v) => {
    d(v);
    try {
      localStorage.setItem(c, v);
    } catch {
    }
  }, m = o.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: gd.map(([v, g, w]) => /* @__PURE__ */ l.jsxs("button", { className: h === v ? "on" : "", "aria-pressed": h === v, onClick: () => f(v), title: g, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: w }),
    /* @__PURE__ */ l.jsx("span", { children: g })
  ] }, v)) });
  return h === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    m && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: m }),
    /* @__PURE__ */ l.jsx(bd, { api: a, config: { ...o, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(pp, { api: a, config: o, mode: h, switcher: m });
}
function hp() {
  const [a, o] = z.useState(/* @__PURE__ */ new Date());
  return z.useEffect(() => {
    const c = setInterval(() => o(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(c);
  }, []), a;
}
function pp({ api: a, config: o, mode: c, switcher: h }) {
  var Se, Ce, ye, ce, ue;
  const { data: d, err: f, load: m } = or(a, "/api/ha/view", {}, 3e4), v = gl(a, c === "panel" ? o.speak !== !1 : o.speak === !0), g = hp(), [w, S] = z.useState(null), [k, M] = z.useState(null), [y, P] = z.useState(!1);
  z.useEffect(() => {
    d != null && d.hub || P(!1);
  }, [(Se = d == null ? void 0 : d.hub) == null ? void 0 : Se.person.id]), Ao(a, d);
  const D = Fo(a, d, m), L = !!a.screen && !!d && !d.person;
  z.useEffect(() => {
    L && (d != null && d.can_sign_in) && Do(a).then(S).catch(() => {
    });
  }, [L, d == null ? void 0 : d.can_sign_in, (Ce = d == null ? void 0 : d.hub) == null ? void 0 : Ce.person.id]);
  const U = jd(a, !!(L && (w != null && w.face_scan) && !k && !y), (me) => S((he) => he && he.suggested !== me ? { ...he, suggested: me } : he)), q = ((ye = d == null ? void 0 : d.hub) == null ? void 0 : ye.person) ?? (d == null ? void 0 : d.person) ?? null, Ee = (me) => {
    v.busy || v.send({ text: me }, me);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: g.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: g.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Cd(g),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: q ? q.name : "Everyone" }),
        "."
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(d != null && d.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          d.pending_approvals,
          " waiting for approval"
        ] }),
        (d == null ? void 0 : d.hub) && D.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          d.hub.person.name,
          " in ",
          D.left,
          "s"
        ] }),
        (d == null ? void 0 : d.hub) && D.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: D.stay, children: "Stay" }),
        ((ce = d == null ? void 0 : d.hub) == null ? void 0 : ce.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => P(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ml(a).then(m), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        L && w && !(d != null && d.hub) && w.people.map((me) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${w.suggested === me.id ? "on" : ""}`, "aria-label": `Sign in as ${me.name}`, "aria-current": w.suggested === me.id ? "true" : void 0, onClick: () => M(me), children: [
          /* @__PURE__ */ l.jsx(mt, { p: me, size: 40, ring: w.suggested === me.id }),
          /* @__PURE__ */ l.jsx("span", { children: w.suggested === me.id ? `${me.name}? Tap` : me.name })
        ] }, me.id)),
        h
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(f) }),
    U && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: U }),
    L && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(Ro, { api: a }),
    c === "panel" ? /* @__PURE__ */ l.jsx(mp, { api: a, c: v, data: d, now: g, ask: Ee }) : /* @__PURE__ */ l.jsx(gp, { api: a, c: v, data: d, reload: m }),
    y && ((ue = d == null ? void 0 : d.hub) == null ? void 0 : ue.teach) && /* @__PURE__ */ l.jsx(Sd, { api: a, teach: d.hub.teach, name: d.hub.person.name, onClose: () => P(!1) }),
    k && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Io, { api: a, people: w, pick: k, onBack: () => M(null), onDone: () => {
      M(null), m();
    } }) })
  ] });
}
const dl = (a, o, c) => a == null ? void 0 : a.cards.find((h) => c ? h.id === c : h.kind === o);
function mp({ api: a, c: o, data: c, now: h, ask: d }) {
  var P, D, L, U;
  const f = [...o.lines].reverse().find((q) => !q.me && !q.confirm && !q.waiting), m = [...o.lines].reverse().find((q) => q.me), v = o.lines.filter((q) => q.confirm && !q.confirm.done || q.waiting).slice(-2), g = c == null ? void 0 : c.cards.flatMap((q) => q.kind === "schedule" ? q.items ?? [] : []).find((q) => !q.done && yd(q.time, h)), w = ((P = dl(c, "meals")) == null ? void 0 : P.items) ?? [], S = w.find((q) => /dinner/i.test(q.label ?? "")) ?? w[0], k = dl(c, "", "shopping") ?? dl(c, "checklist"), M = dl(c, "entities"), y = o.rec ? "Listening… tap FAITH to send" : o.state === "thinking" ? o.thinking : o.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: o.mic, disabled: o.busy, "aria-label": o.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(Pn, { size: 200, tone: a.dark ? "dark" : "light", state: o.state, rings: o.rings, jobs: o.jobs, busy: o.out, level: o.level }) }),
      y && /* @__PURE__ */ l.jsx("div", { className: "hint", children: y }),
      m && !o.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        m.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: f && f.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: f.text }),
        !!((D = f.photos) != null && D.length) && /* @__PURE__ */ l.jsx(vl, { api: a, photos: f.photos.slice(0, 6) })
      ] }) }),
      v.map((q, Ee) => /* @__PURE__ */ l.jsx(qr, { l: q, answer: o.answer }, Ee))
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-panels", children: [
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:calendar-clock", title: "Next up", onAsk: () => d("What's next today?"), children: g ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("div", { className: "v", children: g.title }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          ir(g.time),
          g.meta ? ` · ${g.meta}` : ""
        ] })
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing else today." }) }),
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:silverware-fork-knife", title: "Dinner", onAsk: () => d("What's for dinner?"), children: S ? /* @__PURE__ */ l.jsx("div", { className: "v", children: S.title }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Not planned yet." }) }),
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:cart-outline", title: `Shopping${(L = k == null ? void 0 : k.items) != null && L.length ? ` (${k.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (U = k == null ? void 0 : k.items) != null && U.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        k.items.slice(0, 4).map((q) => q.title).join(", "),
        k.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      M && /* @__PURE__ */ l.jsx(fl, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (M.entities ?? []).slice(0, 3).map((q) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        q.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: q.state })
      ] }, q.entity_id)) }),
      /* @__PURE__ */ l.jsx(xd, { api: a, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(xl, { c: o, placeholder: "Or type to FAITH" })
  ] });
}
function fl({ icon: a, title: o, onAsk: c, children: h }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: c, "aria-label": `${o}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: a }),
      o
    ] }),
    h
  ] });
}
function gp({ api: a, c: o, data: c, reload: h }) {
  const [d, f] = z.useState(""), m = z.useRef(null);
  return z.useEffect(() => {
    var v;
    (v = m.current) == null || v.scrollIntoView({ block: "nearest" });
  }, [o.lines]), /* @__PURE__ */ l.jsxs("div", { className: "home-dash", children: [
    /* @__PURE__ */ l.jsxs("section", { className: "home-box home-chat", "aria-label": "Ask FAITH", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          /* @__PURE__ */ l.jsx(Pn, { size: 36, tone: a.dark ? "dark" : "light", state: o.state, rings: o.rings, jobs: o.jobs, busy: o.out, level: o.level }),
          "Ask FAITH"
        ] }),
        o.lines.length > 0 && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: o.fresh, children: "New" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
        !o.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list." }),
        o.lines.slice(-12).map((v, g) => {
          var w, S;
          return v.confirm || v.waiting ? /* @__PURE__ */ l.jsx(qr, { l: v, answer: o.answer }, g) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: v.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${v.me ? "me" : "faith"}`, children: v.me ? v.text : /* @__PURE__ */ l.jsx(Xr, { text: v.text }) }),
            !!((w = v.photos) != null && w.length) && /* @__PURE__ */ l.jsx(vl, { api: a, photos: v.photos }),
            !!((S = v.tools) != null && S.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(v.tools.map(Nd))].map((k) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: k }, k)) })
          ] }, g);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: m })
      ] }),
      /* @__PURE__ */ l.jsx(xl, { c: o })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((c == null ? void 0 : c.cards) ?? []).map((v) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(wd, { c: v, api: a, can: !!(c != null && c.can_approve), reload: h, say: f }) }, v.id)),
      /* @__PURE__ */ l.jsx(xd, { api: a }),
      c && !c.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const Ju = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function vp(a, o) {
  const [c, h] = z.useState(null), [d, f] = z.useState(""), m = z.useRef(void 0), v = z.useRef(void 0), g = z.useCallback(async (w = !1) => {
    try {
      const S = !w && v.current === o, k = await a.call("/api/ha/whiteboard", { ...o ? { board: o } : {}, ...S && m.current !== void 0 ? { since: m.current } : {} });
      if (f(""), k.board.unchanged) return;
      m.current = k.board.version, v.current = o, h({ boards: k.boards, board: { ...k.board, strokes: k.board.strokes ?? [] } });
    } catch (S) {
      f(Ye(S.message));
    }
  }, [a, o]);
  return z.useEffect(() => {
    g(!0);
    const w = setInterval(() => {
      document.hidden || g();
    }, 4e3);
    return () => clearInterval(w);
  }, [g]), { view: c, setView: h, err: d, load: g, ver: m };
}
function vd({ strokes: a, draw: o, label: c }) {
  const h = z.useRef(null), d = z.useRef(null), f = z.useCallback(() => {
    h.current && up(h.current, a, d.current);
  }, [a]);
  z.useEffect(() => {
    f();
    const g = new ResizeObserver(f);
    return h.current && g.observe(h.current), () => g.disconnect();
  }, [f]);
  const m = (g) => dp(h.current, g.clientX, g.clientY), v = o ? {
    onPointerDown: (g) => {
      g.currentTarget.setPointerCapture(g.pointerId), d.current = { c: o.pen, w: o.pen === "erase" ? o.size * 3 : o.size, p: m(g) }, f();
    },
    onPointerMove: (g) => {
      const w = d.current;
      if (!w) return;
      const [S, k] = m(g), M = w.p.length;
      Math.abs(S - w.p[M - 2]) + Math.abs(k - w.p[M - 1]) < 3 || M >= 8e3 || (w.p.push(S, k), f());
    },
    onPointerUp: () => {
      const g = d.current;
      d.current = null, g && o.onLine(g);
    },
    onPointerCancel: () => {
      d.current = null, f();
    }
  } : {};
  return /* @__PURE__ */ l.jsx("canvas", { ref: h, className: `wb-canvas ${o ? "draw" : ""}`, role: "img", "aria-label": c, ...v });
}
function xd({ api: a, small: o }) {
  var w;
  const [c, h] = z.useState(!1), [d, f] = z.useState(), m = vp(a, d);
  if (m.err && !m.view) return null;
  const v = (w = m.view) == null ? void 0 : w.board, g = (v == null ? void 0 : v.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${o ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          m.view && m.view.boards.length > 1 ? `Whiteboard: ${v == null ? void 0 : v.name}` : "Whiteboard"
        ] }),
        !o && /* @__PURE__ */ l.jsxs("button", { onClick: () => h(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => h(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(vd, { strokes: g, label: g.length ? `The whiteboard, ${g.length} lines` : "The whiteboard, empty" }) })
    ] }),
    c && /* @__PURE__ */ l.jsx(xp, { api: a, b: m, pick: d, setPick: f, onClose: () => h(!1) })
  ] });
}
function xp({ api: a, b: o, pick: c, setPick: h, onClose: d }) {
  var D;
  const [f, m] = z.useState(Ju[0][0]), [v, g] = z.useState(4), [w, S] = z.useState(""), k = (D = o.view) == null ? void 0 : D.board, M = (k == null ? void 0 : k.strokes) ?? [], y = async (L, U) => {
    if (k)
      try {
        await a.call(`/api/ha/whiteboard/${L}`, { board: k.id }), S(U), await o.load(!0);
      } catch (q) {
        S(Ye(q.message));
      }
  }, P = async (L) => {
    if (k) {
      o.setView((U) => U && { ...U, board: { ...U.board, strokes: [...U.board.strokes ?? [], L] } });
      try {
        const U = await a.call("/api/ha/whiteboard/strokes", { board: k.id, stroke: L });
        o.ver.current = U.version;
      } catch (U) {
        S(Ye(U.message)), await o.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      o.view && o.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: c ?? (k == null ? void 0 : k.id), onChange: (L) => h(L.target.value), children: o.view.boards.map((L) => /* @__PURE__ */ l.jsx("option", { value: L.id, children: L.name }, L.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        Ju.map(([L, U]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === L, "aria-label": U, className: `pen ${f === L ? "on" : ""}`, onClick: () => m(L), children: /* @__PURE__ */ l.jsx("span", { style: { background: L } }) }, L)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => m("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([L, U]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": v === L, className: v === L ? "on" : "", onClick: () => g(L), children: U }, L)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-right", children: [
        /* @__PURE__ */ l.jsxs("button", { onClick: () => y("undo", "Took off the last line."), disabled: !M.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:undo" }),
          "Undo"
        ] }),
        k != null && k.can_restore && !M.length ? /* @__PURE__ */ l.jsxs("button", { onClick: () => y("restore", "Brought it back."), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:restore" }),
          "Bring it back"
        ] }) : /* @__PURE__ */ l.jsxs("button", { onClick: () => y("clear", "Cleared. Bring it back with the button if that was a mistake."), disabled: !M.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:delete-outline" }),
          "Clear"
        ] }),
        /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": "Close the whiteboard", onClick: d, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: w }),
    o.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: o.err }),
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: k && /* @__PURE__ */ l.jsx(vd, { strokes: M, draw: { pen: f, size: v, onLine: P }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const ed = 0.15, yp = { bye: "Bye for now.", quiet: "I'll be here. Tap to talk again.", long: "That was a long one. Tap to talk again." };
class wp {
  constructor(o, c, h = (d) => new Audio(d)) {
    ke(this, "queue", []);
    ke(this, "now");
    ke(this, "volume", 1);
    ke(this, "held", !1);
    this.report = o, this.showing = c, this.make = h;
  }
  add(o) {
    this.queue.push(o), this.next();
  }
  duck() {
    this.volume = ed, this.now && (this.now.audio.volume = ed);
  }
  unduck() {
    this.volume = 1, this.now && (this.now.audio.volume = 1);
  }
  pause() {
    var o;
    this.held = !0, (o = this.now) == null || o.audio.pause();
  }
  resume() {
    this.held = !1, this.unduck(), this.now ? this.now.audio.play().catch(() => this.finished()) : this.next();
  }
  hush() {
    this.queue = [], this.held = !1, this.volume = 1, this.now && (this.now.audio.onended = this.now.audio.onerror = null, this.now.audio.pause(), this.now = void 0), this.showing("");
  }
  dropAfter(o, c) {
    this.queue = this.queue.filter((h) => h.reply !== o || h.seq <= c);
  }
  next() {
    if (this.now || this.held) return;
    const o = this.queue.shift();
    if (!o) return;
    const c = this.make(`data:${o.mime};base64,${o.audio}`);
    c.volume = this.volume, this.now = { say: o, audio: c }, c.onended = c.onerror = () => this.finished(), this.showing(o.text), this.report("playing", o), c.play().catch(() => this.finished());
  }
  finished() {
    const o = this.now;
    o && (o.audio.onended = o.audio.onerror = null, this.now = void 0, this.report("played", o.say), this.next());
  }
}
class kp {
  constructor(o, c, h) {
    ke(this, "view", { state: "starting", heard: "", saying: "", note: "" });
    ke(this, "stream");
    ke(this, "ctx");
    ke(this, "unsubscribe");
    ke(this, "handler");
    ke(this, "over", !1);
    ke(this, "speaker", new wp(
      (o, c) => this.control({ type: o, reply: c.reply, seq: c.seq }),
      (o) => this.set({ saying: o })
    ));
    this.hass = o, this.changed = c, this.conversationId = h;
  }
  async start() {
    var d;
    const o = this.hass.connection;
    if (!o) throw new Error("Home Assistant isn't ready yet.");
    if (!((d = navigator.mediaDevices) != null && d.getUserMedia)) throw new Error("This screen can't use a microphone here. Open Home Assistant over https.");
    if (this.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0, autoGainControl: !0 } }), this.over) return this.closeMic();
    this.ctx = new AudioContext({ sampleRate: 16e3 });
    const c = this.ctx.createMediaStreamSource(this.stream), h = this.ctx.createScriptProcessor(1024, 1, 1);
    h.onaudioprocess = (f) => {
      if (this.over || this.handler === void 0) return;
      const m = f.inputBuffer.getChannelData(0), v = new DataView(new ArrayBuffer(m.length * 2));
      for (let g = 0; g < m.length; g++) {
        const w = Math.max(-1, Math.min(1, m[g]));
        v.setInt16(g * 2, w < 0 ? w * 32768 : w * 32767, !0);
      }
      this.send(0, new Uint8Array(v.buffer));
    }, c.connect(h), h.connect(this.ctx.destination), this.unsubscribe = await o.subscribeMessage((f) => this.on(f), { type: "faith/live", ...this.conversationId ? { conversation_id: this.conversationId } : {} }, { resubscribe: !1 }), this.over && this.release();
  }
  /** Tapping while she talks: stop her and keep listening. */
  hush() {
    this.speaker.hush(), this.control({ type: "stop" });
  }
  stop(o = "") {
    this.over || (this.over = !0, this.speaker.hush(), this.closeMic(), this.release(), this.set({ state: "ended", note: o }));
  }
  on(o) {
    if (!this.over)
      switch (o.type) {
        case "ready":
          this.handler = o.handler_id;
          break;
        case "state":
          this.set({ state: o.state, note: "" });
          break;
        case "heard":
          o.meant !== "echo" && o.meant !== "backchannel" && this.set({ heard: o.text });
          break;
        case "say":
          this.speaker.add(o);
          break;
        case "duck":
          this.speaker.duck();
          break;
        case "unduck":
          this.speaker.unduck();
          break;
        case "pause":
          this.speaker.pause();
          break;
        case "resume":
          this.speaker.resume();
          break;
        case "hush":
          this.speaker.hush();
          break;
        case "drop_after":
          this.speaker.dropAfter(o.reply, o.seq);
          break;
        case "error":
          this.set({ note: o.message });
          break;
        case "end":
          this.stop(yp[o.reason] ?? "");
          break;
        case "closed":
          this.stop("The conversation dropped. Tap to start again.");
          break;
      }
  }
  control(o) {
    this.send(1, new TextEncoder().encode(JSON.stringify(o)));
  }
  /** HA's binary messages: the handler's number, then our own "sound or control" byte. */
  send(o, c) {
    var f;
    const h = (f = this.hass.connection) == null ? void 0 : f.socket;
    if (this.handler === void 0 || !h || h.readyState !== 1) return;
    const d = new Uint8Array(2 + c.length);
    d[0] = this.handler, d[1] = o, d.set(c, 2), h.send(d);
  }
  set(o) {
    this.view = { ...this.view, ...o }, this.changed(this.view);
  }
  closeMic() {
    var o, c;
    (o = this.stream) == null || o.getTracks().forEach((h) => h.stop()), (c = this.ctx) == null || c.close().catch(() => {
    }), this.stream = this.ctx = void 0;
  }
  release() {
    const o = this.unsubscribe;
    this.unsubscribe = void 0, this.handler = void 0, o && Promise.resolve(o()).catch(() => {
    });
  }
}
const jp = { starting: "Getting the microphone…", listening: "I'm listening", thinking: "Thinking…", speaking: "Talk over me any time", ended: "Tap to talk" }, Sp = { starting: "thinking", listening: "listening", thinking: "thinking", speaking: "speaking", ended: "idle" }, td = { state: "ended", heard: "", saying: "", note: "" };
function Np({ api: a, config: o }) {
  var k, M;
  const [c, h] = z.useState(td), d = z.useRef(), f = () => {
    var y;
    (y = d.current) == null || y.stop(), d.current = void 0;
  };
  z.useEffect(() => f, []);
  const m = (M = (k = a.hass()) == null ? void 0 : k.states) == null ? void 0 : M["sensor.faith_voice_state"], v = z.useRef(m == null ? void 0 : m.last_updated);
  z.useEffect(() => {
    var y, P;
    !m || m.last_updated === v.current || (v.current = m.last_updated, m.state === "listening" && (!((y = m.attributes) != null && y.user_id) || m.attributes.user_id === ((P = a.user) == null ? void 0 : P.id)) && f());
  }, [m == null ? void 0 : m.last_updated]);
  const g = () => {
    var D, L;
    const y = a.hass();
    if (!y) return;
    (L = (D = y.auth) == null ? void 0 : D.external) == null || L.fireMessage({ type: "faith/stop_assist" });
    const P = new kp(y, (U) => {
      d.current === P && h(U);
    });
    d.current = P, h({ ...td, state: "starting" }), P.start().catch((U) => {
      const q = (U == null ? void 0 : U.name) === "NotAllowedError" ? "Allow the microphone for Home Assistant on this screen." : (U == null ? void 0 : U.message) || "I couldn't start listening.";
      P.stop(q);
    });
  }, w = c.state !== "ended", S = () => {
    var y;
    return w ? c.state === "speaking" ? (y = d.current) == null ? void 0 : y.hush() : f() : g();
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "talk", children: [
    /* @__PURE__ */ l.jsx("button", { type: "button", className: "livebtn", onClick: S, "aria-label": w ? c.state === "speaking" ? "Stop her talking" : "End the conversation" : "Start talking with FAITH", children: /* @__PURE__ */ l.jsx(Pn, { size: o.size ?? 160, tone: a.dark ? "dark" : "light", state: Sp[c.state] }) }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: jp[c.state] }),
    c.heard && w && /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
      "“",
      c.heard,
      "”"
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", "aria-live": "polite", children: c.saying || c.note }),
    w && /* @__PURE__ */ l.jsx("button", { type: "button", onClick: f, children: "End" })
  ] }) });
}
const Ep = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, Cp = (a) => a.split(/\s+/).map((o) => o[0]).join("").slice(0, 2).toUpperCase(), mt = ({ p: a, size: o = 40, ring: c }) => {
  const h = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: o, height: o, fontSize: o * 0.36, background: a.color || "var(--fc-accent)", color: bo(a.color) }, children: Cp(a.name) });
  return c ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: h }) : h;
};
function bo(a) {
  const o = /^#?([0-9a-f]{6})$/i.exec(a || "");
  if (!o) return;
  const c = (d) => {
    const f = parseInt(o[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, h = 0.2126 * c(0) + 0.7152 * c(2) + 0.0722 * c(4);
  return (h + 0.05) / 0.0625 > 1.05 / (h + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ye = (a) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(a) ? "FAITH isn't answering. Check that its container is running." : a;
function ir(a) {
  if (!a) return "";
  if (/^\d{2}:\d{2}$/.test(a)) {
    const [o, c] = a.split(":").map(Number);
    return new Date(2e3, 0, 1, o, c).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(a)) {
    const o = /* @__PURE__ */ new Date(`${a}T12:00:00`), c = Math.round((new Date(o.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return c === 0 ? "Today" : c === 1 ? "Tomorrow" : o.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return a;
}
function Xr({ text: a }) {
  const o = (f) => f.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((m, v) => /^(\*\*|__).+\1$/.test(m) ? /* @__PURE__ */ l.jsx("b", { children: m.slice(2, -2) }, v) : /^\*.+\*$/.test(m) ? /* @__PURE__ */ l.jsx("i", { children: m.slice(1, -1) }, v) : /^`.+`$/.test(m) ? /* @__PURE__ */ l.jsx("code", { children: m.slice(1, -1) }, v) : m), c = [];
  let h = [];
  const d = () => {
    h.length && c.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: h }, `l${c.length}`)), h = [];
  };
  return a.split(`
`).forEach((f, m) => {
    const v = f.replace(/^#{1,6}\s+/, ""), g = v.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (g) {
      h.push(/* @__PURE__ */ l.jsx("li", { children: o(g[1]) }, m));
      return;
    }
    d(), c.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      o(v),
      `
`
    ] }, m));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: c });
}
const yd = (a, o = /* @__PURE__ */ new Date()) => {
  if (!a || !/^\d{2}:\d{2}$/.test(a)) return !0;
  const [c, h] = a.split(":").map(Number);
  return c * 60 + h >= o.getHours() * 60 + o.getMinutes();
};
function or(a, o, c = {}, h = 6e4) {
  const [d, f] = z.useState(null), [m, v] = z.useState(""), g = z.useCallback(() => a.call(o, c).then((w) => {
    f(w), v("");
  }).catch((w) => v(w.message)), [a, o, JSON.stringify(c)]);
  return z.useEffect(() => {
    g();
    const w = setInterval(g, h), S = (k) => {
      var y;
      const M = (y = k.detail) == null ? void 0 : y.screen;
      (!M || M === a.screen) && g();
    };
    return window.addEventListener("faith-hub-changed", S), window.addEventListener(jo, g), () => {
      clearInterval(w), window.removeEventListener("faith-hub-changed", S), window.removeEventListener(jo, g);
    };
  }, [g, h]), { data: d, err: m, load: g };
}
function bp({ api: a, items: o, can: c, onDone: h, say: d }) {
  const f = (m, v) => a.call(`/api/ha/approvals/${m}`, { approve: v }).then((g) => {
    d(g.text), h();
  }).catch((g) => d(Ye(g.message)));
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("ul", { children: o.map((m) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ l.jsx("div", { children: m.summary }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          "Asked by ",
          m.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      c && /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ l.jsx("button", { className: "primary", "aria-label": `Approve: ${m.summary}`, onClick: () => f(m.id, !0), children: "Approve" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Deny: ${m.summary}`, onClick: () => f(m.id, !1), children: "Deny" })
      ] })
    ] }, m.id)) }),
    !c && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function wd({ c: a, api: o, can: c, reload: h, say: d }) {
  var w;
  const f = (S) => o.call("/api/ha/shopping/done", { args: { item: S } }).then((k) => {
    d(k.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), h();
  }).catch((k) => d(Ye(k.message))), m = a.items ?? [];
  let v;
  a.error ? v = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ye(a.error) }) : a.empty ? v = /* @__PURE__ */ l.jsx("div", { className: "empty", children: a.empty }) : a.kind === "schedule" ? v = /* @__PURE__ */ l.jsx("ul", { children: m.map((S, k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsx("span", { className: "time", children: ir(S.time) }),
    /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ l.jsx("div", { children: S.title }),
      S.meta && /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.meta })
    ] })
  ] }, k)) }) : a.kind === "meals" ? v = /* @__PURE__ */ l.jsx("ul", { children: m.map((S, k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsxs("span", { className: "label grow", children: [
      S.label,
      S.time && ir(S.time) !== "Today" ? ` · ${ir(S.time)}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("span", { children: S.title })
  ] }, k)) }) : a.kind === "checklist" || a.kind === "list" ? v = /* @__PURE__ */ l.jsx("ul", { children: m.map((S, k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    a.kind === "checklist" && /* @__PURE__ */ l.jsx("button", { className: "tick", "aria-label": `Tick ${S.title} off the list`, onClick: () => f(S.title), children: /* @__PURE__ */ l.jsx("span", { className: `check ${S.done ? "done" : ""}` }) }),
    /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
      S.label && /* @__PURE__ */ l.jsxs("span", { className: "label", children: [
        S.label,
        " "
      ] }),
      S.title
    ] }),
    (S.meta || S.time) && /* @__PURE__ */ l.jsx("span", { className: "meta", children: S.meta || ir(S.time) })
  ] }, k)) }) : a.kind === "entities" ? v = /* @__PURE__ */ l.jsx("div", { className: "tiles", children: (a.entities ?? []).map((S) => /* @__PURE__ */ l.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.name }),
    /* @__PURE__ */ l.jsx("div", { className: "v", children: S.state })
  ] }, S.entity_id)) }) : a.kind === "approvals" ? v = /* @__PURE__ */ l.jsx(bp, { api: o, items: a.approvals ?? [], can: c, onDone: h, say: d }) : v = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: a.text });
  const g = a.kind === "checklist" ? m.length : a.kind === "approvals" ? (w = a.approvals) == null ? void 0 : w.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: Ep[a.id] || "mdi:note-text-outline" }),
      a.title,
      g ? /* @__PURE__ */ l.jsx("span", { className: "count", children: g }) : null
    ] }),
    v
  ] });
}
function _p({ api: a, layout: o, onDone: c }) {
  const h = o.available, [d, f] = z.useState([...o.order, ...h.map((y) => y.id).filter((y) => !o.order.includes(y))]), [m, v] = z.useState(o.hidden), [g, w] = z.useState(""), S = (y) => {
    var P;
    return ((P = h.find((D) => D.id === y)) == null ? void 0 : P.title) ?? y;
  }, k = (y, P) => f((D) => {
    const L = [...D], U = y + P;
    return U < 0 || U >= L.length ? D : ([L[y], L[U]] = [L[U], L[y]], L);
  }), M = (y) => a.call("/api/ha/prefs/cards", y).then(c).catch((P) => w(P.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((y, P) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !m.includes(y), onChange: (D) => v((L) => D.target.checked ? L.filter((U) => U !== y) : [...L, y]) }),
        "Show ",
        S(y)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} up`, disabled: P === 0, onClick: () => k(P, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} down`, disabled: P === d.length - 1, onClick: () => k(P, 1), children: "↓" })
    ] }, y)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => M({ order: d, hidden: m }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: c, children: "Cancel" }),
      o.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => M({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: g })
  ] });
}
function Tp({ api: a, config: o }) {
  var S;
  const { data: c, err: h, load: d } = or(a, "/api/ha/view", o.cards ? { cards: o.cards } : {}), [f, m] = z.useState(!1), [v, g] = z.useState("");
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!c) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const w = c.person ? `${c.person.name}'s` : "The family's";
  return f && c.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(_p, { api: a, layout: c.layout, onDone: () => {
    m(!1), d();
  } }) }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    o.title !== "" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((S = c.layout) == null ? void 0 : S.can_arrange) && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => m(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hello", children: o.title ?? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        w,
        " ",
        /* @__PURE__ */ l.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    o.show_apps !== !1 && c.apps.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "section", children: /* @__PURE__ */ l.jsx("div", { className: "apps", children: c.apps.map((k) => /* @__PURE__ */ l.jsxs("a", { href: k.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ l.jsx("span", { children: k.icon || "↗" }),
      k.name
    ] }, k.id)) }) }),
    c.cards.map((k) => /* @__PURE__ */ l.jsx(wd, { c: k, api: a, can: c.can_approve, reload: d, say: g }, k.id)),
    !c.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: v })
  ] });
}
const Do = (a) => a.call("/api/ha/hub/people");
function Io({ api: a, people: o, pick: c, onBack: h, onDone: d }) {
  const [f, m] = z.useState(""), [v, g] = z.useState(""), w = async (k) => {
    g("");
    try {
      const M = await a.call("/api/ha/hub/signin", k);
      To(a.screen, M.hub_session), d();
    } catch (M) {
      g(M.message), m("");
    }
  }, S = (k) => m((M) => (M + k).slice(0, 8));
  return z.useEffect(() => {
    const k = (M) => {
      const y = M.composedPath()[0];
      if (!(y && /^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName))) {
        if (/^[0-9]$/.test(M.key)) S(M.key);
        else if (M.key === "Backspace") m((P) => P.slice(0, -1));
        else if (M.key === "Enter")
          f.length >= 4 && w({ person: c.id, pin: f });
        else if (M.key === "Escape") h();
        else return;
        M.preventDefault();
      }
    };
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, [f, c.id]), /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${c.name}`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx(mt, { p: c, size: 44 }),
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Hi, ",
        c.name
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: h, children: "Back" })
    ] }),
    (o == null ? void 0 : o.face_unlock) && o.suggested === c.id && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => w({ person: c.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ l.jsx("div", { className: "dots", role: "status", "aria-label": `${f.length} digit${f.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, f.length) }, (k, M) => /* @__PURE__ */ l.jsx("span", { className: M < f.length ? "on" : "" }, M)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((k) => /* @__PURE__ */ l.jsx("button", { onClick: () => S(k), children: k }, k)),
      /* @__PURE__ */ l.jsx("button", { onClick: () => m(f.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => S("0"), children: "0" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: f.length < 4, onClick: () => w({ person: c.id, pin: f }), children: "OK" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function Ro({ api: a }) {
  const [o, c] = z.useState(""), [h, d] = z.useState(""), [f, m] = z.useState(!1), v = (w) => {
    w.length !== 6 || f || (m(!0), d(""), a.call("/api/ha/hub/pair", { code: w }).then((S) => Fh(a.screen, S.device_token)).catch((S) => {
      d(S.message), c("");
    }).finally(() => m(!1)));
  }, g = (w) => {
    const S = w.replace(/\D/g, "").slice(0, 6);
    c(S), S.length === 6 && v(S);
  };
  return /* @__PURE__ */ l.jsxs("form", { className: "pair", onSubmit: (w) => {
    w.preventDefault(), v(o);
  }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx(Pn, { size: 64, tone: a.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ l.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ l.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ l.jsx("b", { children: a.screen }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (w, S) => /* @__PURE__ */ l.jsx("span", { className: S < o.length ? "on" : S === o.length ? "next" : "", children: o[S] ?? "" }, S)),
      /* @__PURE__ */ l.jsx("input", { value: o, onChange: (w) => g(w.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: f })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "primary pair-go", type: "submit", disabled: o.length !== 6 || f, children: f ? "Pairing…" : "Pair" }),
    h ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: h }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function kd(a) {
  const o = z.useRef(null), [c, h] = z.useState("");
  return z.useEffect(() => {
    var v;
    if (!a) return;
    let f = null, m = !1;
    return (v = navigator.mediaDevices) == null || v.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((g) => {
      if (m) {
        g.getTracks().forEach((S) => S.stop());
        return;
      }
      f = g;
      const w = document.createElement("video");
      w.muted = !0, w.playsInline = !0, w.srcObject = g, w.play().catch(() => {
      }), o.current = w, h("");
    }).catch(() => h("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      m = !0, f == null || f.getTracks().forEach((g) => g.stop()), o.current = null;
    };
  }, [a]), { grab: z.useCallback(() => {
    const f = o.current;
    if (!f || !f.videoWidth) return null;
    const m = Math.min(1, 640 / f.videoWidth), v = document.createElement("canvas");
    return v.width = Math.round(f.videoWidth * m), v.height = Math.round(f.videoHeight * m), v.getContext("2d").drawImage(f, 0, 0, v.width, v.height), v.toDataURL("image/jpeg", 0.8);
  }, []), err: c };
}
function jd(a, o, c) {
  const h = kd(o);
  return z.useEffect(() => {
    if (!o) return;
    let d = !1;
    const m = setInterval(async () => {
      if (d || document.hidden) return;
      const v = h.grab();
      if (v) {
        d = !0;
        try {
          const g = await a.call("/api/ha/hub/face", { image: v });
          c(g.suggested ?? null);
        } catch {
        }
        d = !1;
      }
    }, 4e3);
    return () => clearInterval(m);
  }, [o, h.grab]), h.err;
}
function Sd({ api: a, teach: o, name: c, onClose: h }) {
  const [d, f] = z.useState(""), [m, v] = z.useState(null), [g, w] = z.useState(!1), S = kd(o.face), k = async () => {
    f("Look at the screen…"), w(!0);
    let y = 0;
    try {
      for (let P = 0; P < 3; P++) {
        await new Promise((L) => setTimeout(L, 900));
        const D = S.grab();
        if (!D) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          y = (await a.call("/api/ha/hub/teach", { kind: "face", image: D })).samples, f(`Got it (${P + 1} of 3). Turn your head a little.`);
        } catch (L) {
          f(L.message);
          return;
        }
      }
      f(`Thanks, ${c}. FAITH has ${y} pictures of your face (only numbers, never the photo).`);
    } finally {
      w(!1);
    }
  }, M = async () => {
    if (m) {
      m.stop(), v(null);
      return;
    }
    try {
      const y = await navigator.mediaDevices.getUserMedia({ audio: !0 }), P = new MediaRecorder(y), D = [];
      P.ondataavailable = (L) => L.data.size && D.push(L.data), P.onstop = async () => {
        y.getTracks().forEach((U) => U.stop());
        const L = new Blob(D, { type: P.mimeType || "audio/webm" });
        try {
          const U = await a.call("/api/ha/hub/teach", { kind: "voice", audio: $o(new Uint8Array(await L.arrayBuffer())), mime: L.type.split(";")[0] });
          f(`Saved. FAITH has ${U.samples} recording${U.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (U) {
          f(U.message);
        }
      }, P.start(), v(P), f("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      f("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Teach FAITH ",
        c
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        m == null || m.stop(), v(null), h();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    o.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: k, disabled: !!m || g, children: g ? "Taking photos…" : "Teach my face" }),
    o.face && S.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: S.err }),
    o.voice && /* @__PURE__ */ l.jsx("button", { onClick: M, disabled: g, children: m ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function Ao(a, o) {
  var h;
  const c = z.useRef(0);
  z.useEffect(() => {
    if (!(o != null && o.hub)) return;
    const d = () => {
      Date.now() - c.current > 15e3 && (c.current = Date.now(), a.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(h = o == null ? void 0 : o.hub) == null ? void 0 : h.person.id]), z.useEffect(() => {
    o && !o.hub && o.household && a.screen && sd(a.screen) && To(a.screen, null);
  }, [o]);
}
function Fo(a, o, c) {
  var v, g;
  const [h, d] = z.useState(0), [, f] = z.useState(0);
  z.useEffect(() => {
    d(o != null && o.hub ? Date.now() + o.hub.remaining_seconds * 1e3 : 0);
  }, [(v = o == null ? void 0 : o.hub) == null ? void 0 : v.remaining_seconds, (g = o == null ? void 0 : o.hub) == null ? void 0 : g.person.id]), z.useEffect(() => {
    if (!h) return;
    const w = setInterval(() => f((S) => S + 1), 1e3);
    return () => clearInterval(w);
  }, [h]);
  const m = h ? Math.max(0, Math.round((h - Date.now()) / 1e3)) : 1 / 0;
  return { soon: m <= 20, left: m, stay: () => a.call("/api/ha/hub/activity").then(c).catch(() => {
  }) };
}
const ml = async (a) => {
  await a.call("/api/ha/hub/signout").catch(() => {
  }), To(a.screen, null);
};
function zp({ api: a }) {
  const { data: o, err: c, load: h } = or(a, "/api/ha/view", { cards: [] }, 1e4), [d, f] = z.useState(null), [m, v] = z.useState(null), [g, w] = z.useState("");
  Ao(a, o);
  const S = Fo(a, o, h);
  return a.screen ? c ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(c) }) }) : o ? o.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: o.hub.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: o.hub.person.name }),
      /* @__PURE__ */ l.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        S.soon ? ` · signing out in ${S.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
      S.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: S.stay, children: "Stay" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => ml(a), children: "Sign out" })
    ] })
  ] }) }) : o.person ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: o.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: o.person.name }),
      /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : o.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Ro, { api: a }) }) : m ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Io, { api: a, people: d, pick: m, onBack: () => v(null), onDone: () => {
    v(null), f(null);
  } }) }) : d ? /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => f(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "people", children: d.people.map((k) => /* @__PURE__ */ l.jsxs("button", { className: `person ${d.suggested === k.id ? "suggested" : ""}`, onClick: () => v(k), children: [
      /* @__PURE__ */ l.jsx(mt, { p: k, size: 52 }),
      k.name
    ] }, k.id)) })
  ] }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => Do(a).then((k) => {
        f(k);
        const M = k.people.find((y) => y.id === k.suggested);
        M && v(M);
      }).catch((k) => w(k.message)), children: "Sign in" }) })
    ] }),
    g && /* @__PURE__ */ l.jsx("div", { className: "err", children: g })
  ] }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ l.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const Mp = [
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
], Nd = (a) => {
  var o;
  return ((o = Mp.find(([c]) => c.test(a))) == null ? void 0 : o[1]) ?? a.replace(/_/g, " ");
};
function Ed(a) {
  const [o, c] = z.useState(!1), [h, d] = z.useState(1), [f, m] = z.useState(0);
  return z.useEffect(() => {
    let v = !0, g = 0, w, S, k, M;
    const y = (D) => new Promise((L) => {
      const U = setTimeout(L, D);
      M = () => {
        clearTimeout(U), L();
      };
    }), P = () => {
      document.hidden || M == null || M();
    };
    return document.addEventListener("visibilitychange", P), (async () => {
      for (; v; ) {
        if (document.hidden) {
          w = S = void 0, await y(6e4);
          continue;
        }
        try {
          const D = await a.call("/api/ha/activity", S === void 0 ? {} : { since: S });
          if (!v) return;
          if (g = 0, !D.version) {
            await y(6e4);
            continue;
          }
          (w === void 0 || D.jobs < w) && (w = D.jobs), S = D.version, c(D.busy), m(D.jobs - w), clearTimeout(k), D.busy ? d(D.level) : k = setTimeout(() => d(1), 4e3);
        } catch (D) {
          if (!v || /can't call|not found/i.test((D == null ? void 0 : D.message) ?? "")) return;
          c(!1), d(1), w = S = void 0, await y(Math.min(15e3, 1e3 * 2 ** g++));
        }
      }
    })(), () => {
      v = !1, clearTimeout(k), M == null || M(), document.removeEventListener("visibilitychange", P);
    };
  }, [a]), { busy: o, rings: h, jobs: f };
}
let Pp;
const Tn = () => Pp ?? (Pp = new AudioContext()), Lp = (a) => {
  const o = new Uint8Array(a.fftSize);
  a.getByteTimeDomainData(o);
  let c = 0;
  for (const h of o) c += ((h - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(c / o.length) * 4);
}, $o = (a) => {
  let o = "";
  for (let c = 0; c < a.length; c += 32768) o += String.fromCharCode(...a.subarray(c, c + 32768));
  return btoa(o);
};
function gl(a, o, c = "") {
  const [h, d] = z.useState([]), [f, m] = z.useState(!1), [v, g] = z.useState(null), [w, S] = z.useState(!1), [k, M] = z.useState(0), y = z.useRef(null), P = z.useRef(null), D = z.useRef(null), L = z.useCallback(() => {
    y.current = null, a.call("/api/ha/chat/history").then((re) => {
      y.current = re.conversation_id, d(re.messages.map((ne) => ({ me: ne.role === "user", text: ne.content })));
    }).catch(() => d([]));
  }, [a]);
  z.useEffect(() => {
    L();
    const re = (ne) => {
      var K;
      ((K = ne.detail) == null ? void 0 : K.screen) === a.screen && L();
    };
    return window.addEventListener("faith-hub-changed", re), () => window.removeEventListener("faith-hub-changed", re);
  }, [L]);
  const [, U] = z.useState(0);
  z.useEffect(() => {
    if (!k) return;
    const re = setTimeout(() => U((ne) => ne + 1), 3100);
    return () => clearTimeout(re);
  }, [k]), z.useEffect(() => () => {
    var re;
    (re = D.current) == null || re.pause();
  }, []);
  const q = async (re) => {
    var ne;
    try {
      const K = await a.call("/api/ha/speak", { text: re });
      (ne = D.current) == null || ne.pause();
      const pe = new Audio(`data:${K.mime};base64,${K.audio}`), oe = Tn().createAnalyser();
      oe.fftSize = 512, Tn().createMediaElementSource(pe).connect(oe), oe.connect(Tn().destination), D.current = pe, P.current = oe, S(!0);
      const Q = () => {
        D.current === pe && (P.current = null, S(!1));
      };
      pe.onended = Q, pe.onerror = Q, await Tn().resume(), await pe.play();
    } catch {
      P.current = null, S(!1);
    }
  }, Ee = async (re, ne) => {
    m(!0), d((K) => [...K, ...ne ? [{ me: !0, text: ne }] : [], { text: "…" }]);
    try {
      const K = await a.call("/api/ha/chat", { ...re, ...c ? { lead: c } : {}, conversation_id: y.current });
      y.current = K.conversation_id, d((pe) => {
        var oe;
        return [
          ...pe.slice(0, -1),
          ...K.heard ? [{ me: !0, text: K.heard + (K.speaker ? ` (${K.speaker.name}${K.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...K.confirms.map((Q) => ({ text: "", confirm: Q })),
          ...K.approvals.map((Q) => ({ text: "", waiting: Q.summary })),
          { text: K.text, tools: K.tools, photos: (oe = K.photos) != null && oe.length ? K.photos : void 0 }
        ];
      }), M(Date.now()), o && K.text && q(K.text);
    } catch (K) {
      d((pe) => [...pe.slice(0, -1), { text: Ye(K.message) === K.message ? `Sorry, that didn't work: ${K.message}` : Ye(K.message) }]);
    } finally {
      m(!1);
    }
  }, Se = async () => {
    var re;
    if (v) {
      v.stop(), g(null);
      return;
    }
    (re = D.current) == null || re.pause(), P.current = null, S(!1);
    try {
      const ne = await navigator.mediaDevices.getUserMedia({ audio: !0 }), K = new MediaRecorder(ne), pe = [];
      try {
        const oe = Tn().createAnalyser();
        oe.fftSize = 512, Tn().createMediaStreamSource(ne).connect(oe), P.current = oe, Tn().resume();
      } catch {
      }
      K.ondataavailable = (oe) => oe.data.size && pe.push(oe.data), K.onstop = async () => {
        ne.getTracks().forEach((Q) => Q.stop()), P.current = null;
        const oe = new Blob(pe, { type: K.mimeType || "audio/webm" });
        Ee({ audio: $o(new Uint8Array(await oe.arrayBuffer())), mime: oe.type.split(";")[0] }, "");
      }, K.start(), g(K);
    } catch {
      d((ne) => [...ne, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, Ce = (re, ne) => a.call(`/api/ha/confirm/${re}`, { approve: ne }).then((K) => d((pe) => pe.map((oe) => {
    var Q;
    return ((Q = oe.confirm) == null ? void 0 : Q.id) === re ? { ...oe, confirm: { ...oe.confirm, done: K.text } } : oe;
  }))).catch((K) => d((pe) => [...pe, { text: K.message }])), ye = z.useCallback(() => P.current ? Lp(P.current) : void 0, []), ce = Ed(a), ue = v ? "listening" : f || ce.busy ? "thinking" : w || !o && Date.now() - k < 3e3 ? "speaking" : "idle", me = `Thinking…${ue === "thinking" && ce.busy ? md[ce.rings].replace(", ", " ") : ""}`, he = () => {
    y.current = null, d([]);
  };
  return { lines: h, busy: f, rec: v, state: ue, rings: ce.rings, jobs: ce.jobs, out: ce.busy, thinking: me, level: ye, send: Ee, mic: Se, answer: Ce, fresh: he };
}
function vl({ api: a, photos: o }) {
  const [c, h] = z.useState({});
  z.useEffect(() => {
    let f = !0;
    for (const m of o) a.call("/api/ha/photo", { source: m.source, id: m.id }).then((v) => f && h((g) => ({ ...g, [m.id]: v.data_url }))).catch(() => {
    });
    return () => {
      f = !1;
    };
  }, [o.map((f) => f.id).join()]);
  const d = (f) => {
    var m;
    return [f.kind === "video" ? "Video" : "Photo", f.taken && `from ${f.taken.slice(0, 10)}`, f.place && `in ${f.place}`, ((m = f.people) == null ? void 0 : m.length) && `with ${f.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ l.jsx("div", { className: "photos", children: o.map((f) => /* @__PURE__ */ l.jsxs("a", { href: f.link, target: "_blank", rel: "noreferrer", "aria-label": `${d(f)}. Opens in Immich.`, title: d(f), children: [
    c[f.id] ? /* @__PURE__ */ l.jsx("img", { src: c[f.id], alt: "" }) : /* @__PURE__ */ l.jsx("span", { className: "ph" }),
    f.kind === "video" && /* @__PURE__ */ l.jsx("span", { className: "vid", children: "Video" })
  ] }, f.id)) });
}
function qr({ l: a, answer: o }) {
  return a.confirm ? /* @__PURE__ */ l.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ l.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ l.jsx("b", { children: a.confirm.summary })
    ] }),
    a.confirm.done ? /* @__PURE__ */ l.jsx("div", { className: "meta", children: a.confirm.done }) : /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => o(a.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => o(a.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ l.jsx("div", { className: "box wait", children: /* @__PURE__ */ l.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ l.jsx("b", { children: a.waiting })
  ] }) });
}
const Dp = 28e6;
async function Ip(a) {
  var d;
  const o = await createImageBitmap(a), c = Math.min(1, 1600 / Math.max(o.width, o.height)), h = document.createElement("canvas");
  return h.width = Math.round(o.width * c), h.height = Math.round(o.height * c), h.getContext("2d").drawImage(o, 0, 0, h.width, h.height), (d = o.close) == null || d.call(o), h.toDataURL("image/jpeg", 0.85);
}
function xl({ c: a, placeholder: o = "Ask FAITH" }) {
  const [c, h] = z.useState(""), [d, f] = z.useState(null), [m, v] = z.useState(""), g = z.useRef(null), w = async (k) => {
    if (v(""), !!k)
      try {
        if (k.type.startsWith("video/")) {
          if (k.size > Dp) {
            v("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: $o(new Uint8Array(await k.arrayBuffer())), mime: k.type, name: k.name });
        } else f({ kind: "photo", data: await Ip(k) });
      } catch {
        v("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const k = c.trim();
    if (!k && !d || a.busy) return;
    const M = { text: k };
    (d == null ? void 0 : d.kind) === "photo" && (M.image = d.data), (d == null ? void 0 : d.kind) === "video" && (M.video = d.data, M.video_mime = d.mime), a.send(M, d ? `${d.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${k ? `: ${k}` : ""}` : k), h(""), f(null);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    (d || m) && /* @__PURE__ */ l.jsxs("div", { className: "attached", role: "status", children: [
      (d == null ? void 0 : d.kind) === "photo" && /* @__PURE__ */ l.jsx("img", { src: d.data, alt: "The photo you're sending" }),
      (d == null ? void 0 : d.kind) === "video" && /* @__PURE__ */ l.jsxs("span", { children: [
        "🎞️ ",
        d.name
      ] }),
      m && /* @__PURE__ */ l.jsx("span", { children: m }),
      d && /* @__PURE__ */ l.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => f(null), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (k) => {
      k.preventDefault(), S();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: a.rec ? "rec" : "", title: a.rec ? "Stop and send" : "Talk", "aria-label": a.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!a.rec, disabled: a.busy, onClick: a.mic, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: a.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: a.busy || !!a.rec, onClick: () => {
        var k;
        return (k = g.current) == null ? void 0 : k.click();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ l.jsx("input", { ref: g, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (k) => {
        var M;
        w((M = k.target.files) == null ? void 0 : M[0]), k.target.value = "";
      } }),
      /* @__PURE__ */ l.jsx("input", { value: c, onChange: (k) => h(k.target.value), "aria-label": "Message to FAITH", placeholder: a.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : o }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: a.busy || !c.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Rp({ api: a, config: o }) {
  const c = gl(a, o.speak === !0), h = z.useRef(null);
  return z.useEffect(() => {
    var d;
    (d = h.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [c.lines]), /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx(Pn, { className: "emblem", size: 56, tone: a.dark ? "dark" : "light", state: c.state, rings: c.rings, jobs: c.jobs, busy: c.out, level: c.level }),
      /* @__PURE__ */ l.jsx("h2", { children: o.title ?? "Ask FAITH" }),
      c.lines.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: c.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !c.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      c.lines.map((d, f) => {
        var m, v;
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(qr, { l: d, answer: c.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Xr, { text: d.text }) }),
          !!((m = d.photos) != null && m.length) && /* @__PURE__ */ l.jsx(vl, { api: a, photos: d.photos }),
          !!((v = d.tools) != null && v.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(Nd))].map((g) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: g }, g)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: h })
    ] }),
    /* @__PURE__ */ l.jsx(xl, { c })
  ] });
}
const Cd = (a) => a.getHours() < 5 ? "Good night" : a.getHours() < 12 ? "Good morning" : a.getHours() < 18 ? "Good afternoon" : "Good evening";
function bd({ api: a, config: o }) {
  var ue, me, he, re, ne, K, pe, oe;
  const { data: c, err: h, load: d } = or(a, "/api/ha/view", { cards: o.cards ?? ["today"] }, 3e4), f = gl(a, o.speak !== !1), [m, v] = z.useState(/* @__PURE__ */ new Date()), [g, w] = z.useState(null), [S, k] = z.useState(null), [M, y] = z.useState(!1);
  z.useEffect(() => {
    const Q = setInterval(() => v(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(Q);
  }, []), z.useEffect(() => {
    c != null && c.hub || y(!1);
  }, [(ue = c == null ? void 0 : c.hub) == null ? void 0 : ue.person.id]), Ao(a, c);
  const P = Fo(a, c, d), D = !!a.screen && !!c && !c.person;
  z.useEffect(() => {
    D && (c != null && c.can_sign_in) && Do(a).then(w).catch(() => {
    });
  }, [D, c == null ? void 0 : c.can_sign_in, (me = c == null ? void 0 : c.hub) == null ? void 0 : me.person.id]);
  const L = jd(a, !!(D && (g != null && g.face_scan) && !S && !M), (Q) => w((ve) => ve && ve.suggested !== Q ? { ...ve, suggested: Q } : ve)), U = ((he = c == null ? void 0 : c.hub) == null ? void 0 : he.person) ?? (c == null ? void 0 : c.person) ?? null, q = [...f.lines].reverse().find((Q) => !Q.me && !Q.confirm && !Q.waiting), Ee = [...f.lines].reverse().find((Q) => Q.me), Se = f.lines.filter((Q) => Q.confirm && !Q.confirm.done || Q.waiting).slice(-2), Ce = c == null ? void 0 : c.cards.flatMap((Q) => Q.kind === "schedule" ? Q.items ?? [] : []).find((Q) => !Q.done && yd(Q.time, m)), ye = Number(o.size) || 300, ce = f.rec ? "Listening… tap FAITH to send" : f.state === "thinking" ? f.thinking : f.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: m.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: m.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(c != null && c.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          c.pending_approvals,
          " waiting for approval"
        ] }),
        (c == null ? void 0 : c.hub) && P.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          c.hub.person.name,
          " in ",
          P.left,
          "s"
        ] }),
        (c == null ? void 0 : c.hub) && P.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: P.stay, children: "Stay" }),
        ((re = c == null ? void 0 : c.hub) == null ? void 0 : re.teach) && (c.hub.teach.face || c.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => y(!0), children: "Teach FAITH me" }),
        (c == null ? void 0 : c.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ml(a).then(d), children: [
          "Sign out ",
          c.hub.person.name
        ] })
      ] })
    ] }),
    h && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Cd(m),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: U ? U.name : "Everyone" }),
        "."
      ] }),
      (Ce || !!((ne = c == null ? void 0 : c.home) != null && ne.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [Ce ? `Next: ${ir(Ce.time)} ${Ce.title}` : "", (K = c == null ? void 0 : c.home) != null && K.length ? `Home now: ${c.home.map((Q) => Q.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(Pn, { size: ye, tone: a.dark ? "dark" : "light", state: f.state, rings: f.rings, jobs: f.jobs, busy: f.out, level: f.level }) }),
      ce && /* @__PURE__ */ l.jsx("div", { className: "hint", children: ce }),
      Ee && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        Ee.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: q && q.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: q.text }),
        !!((pe = q.photos) != null && pe.length) && /* @__PURE__ */ l.jsx(vl, { api: a, photos: q.photos.slice(0, 6) })
      ] }) }),
      Se.map((Q, ve) => /* @__PURE__ */ l.jsx(qr, { l: Q, answer: f.answer }, ve))
    ] }),
    o.show_input !== !1 && /* @__PURE__ */ l.jsx(xl, { c: f, placeholder: "Or type to FAITH" }),
    D && (c == null ? void 0 : c.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(Ro, { api: a }) }),
    D && g && !(c != null && c.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      g.people.map((Q) => /* @__PURE__ */ l.jsxs("button", { className: `face ${g.suggested === Q.id ? "on" : ""}`, "aria-current": g.suggested === Q.id ? "true" : void 0, onClick: () => k(Q), children: [
        /* @__PURE__ */ l.jsx(mt, { p: Q, size: 56, ring: g.suggested === Q.id }),
        Q.name,
        g.suggested === Q.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, Q.id)),
      L && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: L })
    ] }),
    M && ((oe = c == null ? void 0 : c.hub) == null ? void 0 : oe.teach) && /* @__PURE__ */ l.jsx(Sd, { api: a, teach: c.hub.teach, name: c.hub.person.name, onClose: () => y(!1) }),
    S && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Io, { api: a, people: g, pick: S, onBack: () => k(null), onDone: () => {
      k(null), d();
    } }) })
  ] });
}
const nd = (a) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: a.currency || "USD" }).format(a.amount);
  } catch {
    return `${a.amount.toFixed(2)} ${a.currency}`;
  }
};
function Ap({ api: a, config: o }) {
  const { data: c, err: h, load: d } = or(a, "/api/ha/rewards"), [f, m] = z.useState(""), v = (w, S, k) => a.call(w, { args: S }).then((M) => {
    m(M.approval ? `${k} A grown-up will approve it.` : k), d();
  }).catch((M) => m(M.message));
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!c) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const g = (w) => `${w} pt${w === 1 ? "" : "s"}`;
  return /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ l.jsx("h2", { children: o.title ?? "Points & rewards" })
    ] }),
    c.me ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "section mine", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "honey", children: [
          /* @__PURE__ */ l.jsx("span", { className: "big", children: c.me.points }),
          /* @__PURE__ */ l.jsx("span", { className: "label", children: "points" })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            c.me.name,
            "'s points"
          ] }),
          /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Do jobs, ask a grown-up, and spend them on rewards." }),
          c.me.card && /* @__PURE__ */ l.jsxs("div", { className: "cardbal", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:credit-card-outline" }),
            "My card: ",
            /* @__PURE__ */ l.jsx("b", { children: nd(c.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Jobs" }),
        !c.activities.some((w) => w.kids_can_claim) && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: c.activities.filter((w) => w.kids_can_claim).map((w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsx("span", { className: "grow", children: w.name }),
          /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
            "+",
            g(w.points)
          ] }),
          /* @__PURE__ */ l.jsx("button", { onClick: () => v("/api/ha/rewards/claim", { activity: w.id }, `Asked for ${g(w.points)} for "${w.name}".`), children: "I did it" })
        ] }, w.id)) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Rewards" }),
        !c.rewards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: c.rewards.map((w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
            w.name,
            w.kind === "money" && w.amount && c.me.card && !/card/i.test(w.name) ? /* @__PURE__ */ l.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "pill", children: g(w.cost) }),
          /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: c.me.points < w.cost, onClick: () => v("/api/ha/rewards/redeem", { reward: w.id }, `Asked for "${w.name}".`), children: "Get it" })
        ] }, w.id)) })
      ] })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      !c.kids.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ l.jsx("ul", { children: c.kids.map((w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ l.jsx(mt, { p: w, size: 34 }),
        /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
          w.name,
          w.card && /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
            " · card ",
            nd(w.card)
          ] })
        ] }),
        /* @__PURE__ */ l.jsx("span", { className: "pill", children: g(w.points) }),
        c.can_give && /* @__PURE__ */ l.jsx("div", { className: "btns", children: c.allowed_points.map((S) => /* @__PURE__ */ l.jsxs("button", { "aria-label": `Give ${w.name} ${g(S)}`, onClick: () => v("/api/ha/rewards/award", { person: w.id, points: S, reason: "Well done (from the dashboard)" }, `Gave ${w.name} ${g(S)}.`), children: [
          "+",
          S
        ] }, S)) })
      ] }, w.id)) }),
      !c.can_give && c.kids.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: f })
  ] });
}
const rd = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Fp({ api: a, config: o }) {
  const c = o.quote ?? rd[Math.floor(Date.now() / 864e5) % rd.length], h = z.useRef(null), d = Ed(a), f = () => {
    var m;
    return (m = h.current) == null ? void 0 : m.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: o.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: h, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: f, onKeyDown: (m) => {
    (m.key === "Enter" || m.key === " ") && f();
  }, children: [
    /* @__PURE__ */ l.jsx(Pn, { size: o.size ?? 96, tone: a.dark ? "dark" : "light", state: d.busy ? "thinking" : "idle", rings: d.rings, jobs: d.jobs, busy: d.busy }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: c })
  ] }) });
}
function Qt(a, o, c, h, d) {
  if (customElements.get(a)) return;
  class f extends HTMLElement {
    constructor() {
      super(...arguments);
      ke(this, "_hass");
      ke(this, "_woke");
      ke(this, "_config");
      ke(this, "_root");
      ke(this, "_api");
    }
    setConfig(g) {
      this._config = { ...g }, this._api = void 0, this.render();
    }
    set hass(g) {
      var k, M;
      const w = !this._hass;
      this._hass = g, Oh(g);
      const S = a === "faith-live-card" && ((k = g.states) == null ? void 0 : k["sensor.faith_voice_state"]) !== this._woke;
      S && (this._woke = (M = g.states) == null ? void 0 : M["sensor.faith_voice_state"]), (w || S) && this.render();
    }
    getCardSize() {
      return d;
    }
    static getStubConfig() {
      return a === "faith-who-card" || a === "faith-hub-card" || a === "faith-home-card" ? { screen: "kitchen" } : {};
    }
    connectedCallback() {
      this.render();
    }
    render() {
      if (!(!this._config || !this._hass)) {
        if (!this._root) {
          const g = this.shadowRoot ?? this.attachShadow({ mode: "open" }), w = document.createElement("style");
          w.textContent = Rh, g.appendChild(w);
          const S = document.createElement("div");
          g.appendChild(S), this._root = Ih.createRoot(S);
        }
        this._api ?? (this._api = Hh(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(h, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(a, f), (window.customCards ?? (window.customCards = [])).push({ type: a, name: o, description: c, preview: !1 });
}
let id = !1;
function wo() {
  if (!id) {
    id = !0, Qt("faith-live-card", "FAITH live talk", "Tap once, then talk. Talk over FAITH any time.", Np, 4), Qt("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", Tp, 6), Qt("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", zp, 2), Qt("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Rp, 6), Qt("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", bd, 9), Qt("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", rp, 12), Qt("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Fp, 2), Qt("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", fp, 12), Qt("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Ap, 4);
    for (const a of [0, 500, 2e3, 6e3]) setTimeout($p, a);
  }
}
const ld = () => !!customElements.get("home-assistant");
if (ld()) wo();
else {
  const a = setInterval(() => {
    ld() && (clearInterval(a), wo());
  }, 50);
  setTimeout(() => {
    clearInterval(a), wo();
  }, 2e4);
}
function $p() {
  const a = [], o = (c) => c.querySelectorAll("*").forEach((h) => {
    var d;
    if (h.tagName === "HUI-ERROR-CARD") {
      const f = h._config ?? h.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && a.push(h);
    }
    h.shadowRoot && o(h.shadowRoot);
  });
  o(document);
  for (const c of a) c.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return a.length;
}
export {
  xl as AskBar,
  mt as Avatar,
  qr as Held,
  bd as HubCard,
  Xr as Md,
  Ro as PairForm,
  vl as Photos,
  Io as PinPad,
  wd as Section,
  Sd as Teach,
  Nd as friendly,
  Cd as greeting,
  bo as inkOn,
  Do as loadPeople,
  ir as niceTime,
  Ye as plain,
  ml as signOut,
  yd as upcoming,
  gl as useChat,
  Ed as useDoing,
  jd as useFaceScan,
  Ao as useHubKeepAlive,
  Fo as useSignOutIn,
  or as useView
};
