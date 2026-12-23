var th = Object.defineProperty;
var nh = (c, a, o) => a in c ? th(c, a, { enumerable: !0, configurable: !0, writable: !0, value: o }) : c[a] = o;
var Oe = (c, a, o) => nh(c, typeof a != "symbol" ? a + "" : a, o);
var to = { exports: {} }, Br = {}, no = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mu;
function rh() {
  if (mu) return ve;
  mu = 1;
  var c = Symbol.for("react.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), x = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), N = Symbol.iterator;
  function M(g) {
    return g === null || typeof g != "object" ? null : (g = N && g[N] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, L = Object.assign, $ = {};
  function R(g, C, O) {
    this.props = g, this.context = C, this.refs = $, this.updater = O || y;
  }
  R.prototype.isReactComponent = {}, R.prototype.setState = function(g, C) {
    if (typeof g != "object" && typeof g != "function" && g != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, g, C, "setState");
  }, R.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function q() {
  }
  q.prototype = R.prototype;
  function J(g, C, O) {
    this.props = g, this.context = C, this.refs = $, this.updater = O || y;
  }
  var Ce = J.prototype = new q();
  Ce.constructor = J, L(Ce, R.prototype), Ce.isPureReactComponent = !0;
  var Se = Array.isArray, _e = Object.prototype.hasOwnProperty, Ee = { current: null }, he = { key: !0, ref: !0, __self: !0, __source: !0 };
  function de(g, C, O) {
    var U, ee = {}, ie = null, se = null;
    if (C != null) for (U in C.ref !== void 0 && (se = C.ref), C.key !== void 0 && (ie = "" + C.key), C) _e.call(C, U) && !he.hasOwnProperty(U) && (ee[U] = C[U]);
    var te = arguments.length - 2;
    if (te === 1) ee.children = O;
    else if (1 < te) {
      for (var oe = Array(te), ge = 0; ge < te; ge++) oe[ge] = arguments[ge + 2];
      ee.children = oe;
    }
    if (g && g.defaultProps) for (U in te = g.defaultProps, te) ee[U] === void 0 && (ee[U] = te[U]);
    return { $$typeof: c, type: g, key: ie, ref: se, props: ee, _owner: Ee.current };
  }
  function xe(g, C) {
    return { $$typeof: c, type: g.type, key: C, ref: g.ref, props: g.props, _owner: g._owner };
  }
  function pe(g) {
    return typeof g == "object" && g !== null && g.$$typeof === c;
  }
  function ue(g) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(O) {
      return C[O];
    });
  }
  var le = /\/+/g;
  function X(g, C) {
    return typeof g == "object" && g !== null && g.key != null ? ue("" + g.key) : C.toString(36);
  }
  function fe(g, C, O, U, ee) {
    var ie = typeof g;
    (ie === "undefined" || ie === "boolean") && (g = null);
    var se = !1;
    if (g === null) se = !0;
    else switch (ie) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (g.$$typeof) {
          case c:
          case a:
            se = !0;
        }
    }
    if (se) return se = g, ee = ee(se), g = U === "" ? "." + X(se, 0) : U, Se(ee) ? (O = "", g != null && (O = g.replace(le, "$&/") + "/"), fe(ee, C, O, "", function(ge) {
      return ge;
    })) : ee != null && (pe(ee) && (ee = xe(ee, O + (!ee.key || se && se.key === ee.key ? "" : ("" + ee.key).replace(le, "$&/") + "/") + g)), C.push(ee)), 1;
    if (se = 0, U = U === "" ? "." : U + ":", Se(g)) for (var te = 0; te < g.length; te++) {
      ie = g[te];
      var oe = U + X(ie, te);
      se += fe(ie, C, O, oe, ee);
    }
    else if (oe = M(g), typeof oe == "function") for (g = oe.call(g), te = 0; !(ie = g.next()).done; ) ie = ie.value, oe = U + X(ie, te++), se += fe(ie, C, O, oe, ee);
    else if (ie === "object") throw C = String(g), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function ce(g, C, O) {
    if (g == null) return g;
    var U = [], ee = 0;
    return fe(g, U, "", "", function(ie) {
      return C.call(O, ie, ee++);
    }), U;
  }
  function W(g) {
    if (g._status === -1) {
      var C = g._result;
      C = C(), C.then(function(O) {
        (g._status === 0 || g._status === -1) && (g._status = 1, g._result = O);
      }, function(O) {
        (g._status === 0 || g._status === -1) && (g._status = 2, g._result = O);
      }), g._status === -1 && (g._status = 0, g._result = C);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var me = { current: null }, H = { transition: null }, K = { ReactCurrentDispatcher: me, ReactCurrentBatchConfig: H, ReactCurrentOwner: Ee };
  function _() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ve.Children = { map: ce, forEach: function(g, C, O) {
    ce(g, function() {
      C.apply(this, arguments);
    }, O);
  }, count: function(g) {
    var C = 0;
    return ce(g, function() {
      C++;
    }), C;
  }, toArray: function(g) {
    return ce(g, function(C) {
      return C;
    }) || [];
  }, only: function(g) {
    if (!pe(g)) throw Error("React.Children.only expected to receive a single React element child.");
    return g;
  } }, ve.Component = R, ve.Fragment = o, ve.Profiler = d, ve.PureComponent = J, ve.StrictMode = v, ve.Suspense = h, ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = K, ve.act = _, ve.cloneElement = function(g, C, O) {
    if (g == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + g + ".");
    var U = L({}, g.props), ee = g.key, ie = g.ref, se = g._owner;
    if (C != null) {
      if (C.ref !== void 0 && (ie = C.ref, se = Ee.current), C.key !== void 0 && (ee = "" + C.key), g.type && g.type.defaultProps) var te = g.type.defaultProps;
      for (oe in C) _e.call(C, oe) && !he.hasOwnProperty(oe) && (U[oe] = C[oe] === void 0 && te !== void 0 ? te[oe] : C[oe]);
    }
    var oe = arguments.length - 2;
    if (oe === 1) U.children = O;
    else if (1 < oe) {
      te = Array(oe);
      for (var ge = 0; ge < oe; ge++) te[ge] = arguments[ge + 2];
      U.children = te;
    }
    return { $$typeof: c, type: g.type, key: ee, ref: ie, props: U, _owner: se };
  }, ve.createContext = function(g) {
    return g = { $$typeof: x, _currentValue: g, _currentValue2: g, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, g.Provider = { $$typeof: f, _context: g }, g.Consumer = g;
  }, ve.createElement = de, ve.createFactory = function(g) {
    var C = de.bind(null, g);
    return C.type = g, C;
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(g) {
    return { $$typeof: m, render: g };
  }, ve.isValidElement = pe, ve.lazy = function(g) {
    return { $$typeof: S, _payload: { _status: -1, _result: g }, _init: W };
  }, ve.memo = function(g, C) {
    return { $$typeof: k, type: g, compare: C === void 0 ? null : C };
  }, ve.startTransition = function(g) {
    var C = H.transition;
    H.transition = {};
    try {
      g();
    } finally {
      H.transition = C;
    }
  }, ve.unstable_act = _, ve.useCallback = function(g, C) {
    return me.current.useCallback(g, C);
  }, ve.useContext = function(g) {
    return me.current.useContext(g);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(g) {
    return me.current.useDeferredValue(g);
  }, ve.useEffect = function(g, C) {
    return me.current.useEffect(g, C);
  }, ve.useId = function() {
    return me.current.useId();
  }, ve.useImperativeHandle = function(g, C, O) {
    return me.current.useImperativeHandle(g, C, O);
  }, ve.useInsertionEffect = function(g, C) {
    return me.current.useInsertionEffect(g, C);
  }, ve.useLayoutEffect = function(g, C) {
    return me.current.useLayoutEffect(g, C);
  }, ve.useMemo = function(g, C) {
    return me.current.useMemo(g, C);
  }, ve.useReducer = function(g, C, O) {
    return me.current.useReducer(g, C, O);
  }, ve.useRef = function(g) {
    return me.current.useRef(g);
  }, ve.useState = function(g) {
    return me.current.useState(g);
  }, ve.useSyncExternalStore = function(g, C, O) {
    return me.current.useSyncExternalStore(g, C, O);
  }, ve.useTransition = function() {
    return me.current.useTransition();
  }, ve.version = "18.3.1", ve;
}
var gu;
function go() {
  return gu || (gu = 1, no.exports = rh()), no.exports;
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
var vu;
function ih() {
  if (vu) return Br;
  vu = 1;
  var c = go(), a = Symbol.for("react.element"), o = Symbol.for("react.fragment"), v = Object.prototype.hasOwnProperty, d = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function x(m, h, k) {
    var S, N = {}, M = null, y = null;
    k !== void 0 && (M = "" + k), h.key !== void 0 && (M = "" + h.key), h.ref !== void 0 && (y = h.ref);
    for (S in h) v.call(h, S) && !f.hasOwnProperty(S) && (N[S] = h[S]);
    if (m && m.defaultProps) for (S in h = m.defaultProps, h) N[S] === void 0 && (N[S] = h[S]);
    return { $$typeof: a, type: m, key: M, ref: y, props: N, _owner: d.current };
  }
  return Br.Fragment = o, Br.jsx = x, Br.jsxs = x, Br;
}
var xu;
function lh() {
  return xu || (xu = 1, to.exports = ih()), to.exports;
}
var l = lh(), P = go(), rl = {}, ro = { exports: {} }, at = {}, io = { exports: {} }, lo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yu;
function sh() {
  return yu || (yu = 1, (function(c) {
    function a(H, K) {
      var _ = H.length;
      H.push(K);
      e: for (; 0 < _; ) {
        var g = _ - 1 >>> 1, C = H[g];
        if (0 < d(C, K)) H[g] = K, H[_] = C, _ = g;
        else break e;
      }
    }
    function o(H) {
      return H.length === 0 ? null : H[0];
    }
    function v(H) {
      if (H.length === 0) return null;
      var K = H[0], _ = H.pop();
      if (_ !== K) {
        H[0] = _;
        e: for (var g = 0, C = H.length, O = C >>> 1; g < O; ) {
          var U = 2 * (g + 1) - 1, ee = H[U], ie = U + 1, se = H[ie];
          if (0 > d(ee, _)) ie < C && 0 > d(se, ee) ? (H[g] = se, H[ie] = _, g = ie) : (H[g] = ee, H[U] = _, g = U);
          else if (ie < C && 0 > d(se, _)) H[g] = se, H[ie] = _, g = ie;
          else break e;
        }
      }
      return K;
    }
    function d(H, K) {
      var _ = H.sortIndex - K.sortIndex;
      return _ !== 0 ? _ : H.id - K.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var x = Date, m = x.now();
      c.unstable_now = function() {
        return x.now() - m;
      };
    }
    var h = [], k = [], S = 1, N = null, M = 3, y = !1, L = !1, $ = !1, R = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ce(H) {
      for (var K = o(k); K !== null; ) {
        if (K.callback === null) v(k);
        else if (K.startTime <= H) v(k), K.sortIndex = K.expirationTime, a(h, K);
        else break;
        K = o(k);
      }
    }
    function Se(H) {
      if ($ = !1, Ce(H), !L) if (o(h) !== null) L = !0, W(_e);
      else {
        var K = o(k);
        K !== null && me(Se, K.startTime - H);
      }
    }
    function _e(H, K) {
      L = !1, $ && ($ = !1, q(de), de = -1), y = !0;
      var _ = M;
      try {
        for (Ce(K), N = o(h); N !== null && (!(N.expirationTime > K) || H && !ue()); ) {
          var g = N.callback;
          if (typeof g == "function") {
            N.callback = null, M = N.priorityLevel;
            var C = g(N.expirationTime <= K);
            K = c.unstable_now(), typeof C == "function" ? N.callback = C : N === o(h) && v(h), Ce(K);
          } else v(h);
          N = o(h);
        }
        if (N !== null) var O = !0;
        else {
          var U = o(k);
          U !== null && me(Se, U.startTime - K), O = !1;
        }
        return O;
      } finally {
        N = null, M = _, y = !1;
      }
    }
    var Ee = !1, he = null, de = -1, xe = 5, pe = -1;
    function ue() {
      return !(c.unstable_now() - pe < xe);
    }
    function le() {
      if (he !== null) {
        var H = c.unstable_now();
        pe = H;
        var K = !0;
        try {
          K = he(!0, H);
        } finally {
          K ? X() : (Ee = !1, he = null);
        }
      } else Ee = !1;
    }
    var X;
    if (typeof J == "function") X = function() {
      J(le);
    };
    else if (typeof MessageChannel < "u") {
      var fe = new MessageChannel(), ce = fe.port2;
      fe.port1.onmessage = le, X = function() {
        ce.postMessage(null);
      };
    } else X = function() {
      R(le, 0);
    };
    function W(H) {
      he = H, Ee || (Ee = !0, X());
    }
    function me(H, K) {
      de = R(function() {
        H(c.unstable_now());
      }, K);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, c.unstable_continueExecution = function() {
      L || y || (L = !0, W(_e));
    }, c.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : xe = 0 < H ? Math.floor(1e3 / H) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, c.unstable_getFirstCallbackNode = function() {
      return o(h);
    }, c.unstable_next = function(H) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var K = 3;
          break;
        default:
          K = M;
      }
      var _ = M;
      M = K;
      try {
        return H();
      } finally {
        M = _;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(H, K) {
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
      var _ = M;
      M = H;
      try {
        return K();
      } finally {
        M = _;
      }
    }, c.unstable_scheduleCallback = function(H, K, _) {
      var g = c.unstable_now();
      switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? g + _ : g) : _ = g, H) {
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
      return C = _ + C, H = { id: S++, callback: K, priorityLevel: H, startTime: _, expirationTime: C, sortIndex: -1 }, _ > g ? (H.sortIndex = _, a(k, H), o(h) === null && H === o(k) && ($ ? (q(de), de = -1) : $ = !0, me(Se, _ - g))) : (H.sortIndex = C, a(h, H), L || y || (L = !0, W(_e))), H;
    }, c.unstable_shouldYield = ue, c.unstable_wrapCallback = function(H) {
      var K = M;
      return function() {
        var _ = M;
        M = K;
        try {
          return H.apply(this, arguments);
        } finally {
          M = _;
        }
      };
    };
  })(lo)), lo;
}
var wu;
function oh() {
  return wu || (wu = 1, io.exports = sh()), io.exports;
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
var ku;
function ah() {
  if (ku) return at;
  ku = 1;
  var c = go(), a = oh();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var v = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    x(e, t), x(e + "Capture", t);
  }
  function x(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) v.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), h = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, N = {};
  function M(e) {
    return h.call(N, e) ? !0 : h.call(S, e) ? !1 : k.test(e) ? N[e] = !0 : (S[e] = !0, !1);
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
  function L(e, t, n, r) {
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
  function $(e, t, n, r, i, s, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = u;
  }
  var R = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    R[e] = new $(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    R[t] = new $(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    R[e] = new $(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    R[e] = new $(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    R[e] = new $(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    R[e] = new $(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    R[e] = new $(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    R[e] = new $(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    R[e] = new $(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var q = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      q,
      J
    );
    R[t] = new $(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(q, J);
    R[t] = new $(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(q, J);
    R[t] = new $(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    R[e] = new $(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), R.xlinkHref = new $("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    R[e] = new $(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ce(e, t, n, r) {
    var i = R.hasOwnProperty(t) ? R[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (L(t, n, i, r) && (n = null), r || i === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Se = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, _e = Symbol.for("react.element"), Ee = Symbol.for("react.portal"), he = Symbol.for("react.fragment"), de = Symbol.for("react.strict_mode"), xe = Symbol.for("react.profiler"), pe = Symbol.for("react.provider"), ue = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), fe = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), me = Symbol.for("react.offscreen"), H = Symbol.iterator;
  function K(e) {
    return e === null || typeof e != "object" ? null : (e = H && e[H] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var _ = Object.assign, g;
  function C(e) {
    if (g === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      g = t && t[1] || "";
    }
    return `
` + g + e;
  }
  var O = !1;
  function U(e, t) {
    if (!e || O) return "";
    O = !0;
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
`), u = i.length - 1, p = s.length - 1; 1 <= u && 0 <= p && i[u] !== s[p]; ) p--;
        for (; 1 <= u && 0 <= p; u--, p--) if (i[u] !== s[p]) {
          if (u !== 1 || p !== 1)
            do
              if (u--, p--, 0 > p || i[u] !== s[p]) {
                var w = `
` + i[u].replace(" at new ", " at ");
                return e.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", e.displayName)), w;
              }
            while (1 <= u && 0 <= p);
          break;
        }
      }
    } finally {
      O = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? C(e) : "";
  }
  function ee(e) {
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
        return e = U(e.type, !1), e;
      case 11:
        return e = U(e.type.render, !1), e;
      case 1:
        return e = U(e.type, !0), e;
      default:
        return "";
    }
  }
  function ie(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case he:
        return "Fragment";
      case Ee:
        return "Portal";
      case xe:
        return "Profiler";
      case de:
        return "StrictMode";
      case X:
        return "Suspense";
      case fe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ue:
        return (e.displayName || "Context") + ".Consumer";
      case pe:
        return (e._context.displayName || "Context") + ".Provider";
      case le:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ce:
        return t = e.displayName || null, t !== null ? t : ie(e.type) || "Memo";
      case W:
        t = e._payload, e = e._init;
        try {
          return ie(e(t));
        } catch {
        }
    }
    return null;
  }
  function se(e) {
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
        return ie(t);
      case 8:
        return t === de ? "StrictMode" : "Mode";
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
  function te(e) {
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
  function oe(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ge(e) {
    var t = oe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  function He(e) {
    e._valueTracker || (e._valueTracker = ge(e));
  }
  function Xe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = oe(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function z(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function B(e, t) {
    var n = t.checked;
    return _({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ye(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = te(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function be(e, t) {
    t = t.checked, t != null && Ce(e, "checked", t, !1);
  }
  function we(e, t) {
    be(e, t);
    var n = te(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Rt(e, t.type, n) : t.hasOwnProperty("defaultValue") && Rt(e, t.type, te(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function mt(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Rt(e, t, n) {
    (t !== "number" || z(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var ir = Array.isArray;
  function zn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + te(n), t = null, i = 0; i < e.length; i++) {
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
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return _({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Co(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (ir(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: te(n) };
  }
  function Eo(e, t) {
    var n = te(t.value), r = te(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function _o(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function bo(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? bo(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Yr, To = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Yr = Yr || document.createElement("div"), Yr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Yr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  var sr = {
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
  }, id = ["Webkit", "ms", "Moz", "O"];
  Object.keys(sr).forEach(function(e) {
    id.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), sr[t] = sr[e];
    });
  });
  function zo(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || sr.hasOwnProperty(e) && sr[e] ? ("" + t).trim() : t + "px";
  }
  function Po(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = zo(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var ld = _({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function hl(e, t) {
    if (t) {
      if (ld[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function pl(e, t) {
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
  function Mo(e) {
    if (e = br(e)) {
      if (typeof vl != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = xi(t), vl(e.stateNode, e.type, t));
    }
  }
  function Lo(e) {
    Pn ? Mn ? Mn.push(e) : Mn = [e] : Pn = e;
  }
  function Io() {
    if (Pn) {
      var e = Pn, t = Mn;
      if (Mn = Pn = null, Mo(e), t) for (e = 0; e < t.length; e++) Mo(t[e]);
    }
  }
  function Do(e, t) {
    return e(t);
  }
  function Ro() {
  }
  var xl = !1;
  function Ao(e, t, n) {
    if (xl) return e(t, n);
    xl = !0;
    try {
      return Do(e, t, n);
    } finally {
      xl = !1, (Pn !== null || Mn !== null) && (Ro(), Io());
    }
  }
  function or(e, t) {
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
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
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
  function sd(e, t, n, r, i, s, u, p, w) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (D) {
      this.onError(D);
    }
  }
  var cr = !1, Xr = null, Zr = !1, wl = null, od = { onError: function(e) {
    cr = !0, Xr = e;
  } };
  function ad(e, t, n, r, i, s, u, p, w) {
    cr = !1, Xr = null, sd.apply(od, arguments);
  }
  function cd(e, t, n, r, i, s, u, p, w) {
    if (ad.apply(this, arguments), cr) {
      if (cr) {
        var T = Xr;
        cr = !1, Xr = null;
      } else throw Error(o(198));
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
  function Fo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function $o(e) {
    if (mn(e) !== e) throw Error(o(188));
  }
  function ud(e) {
    var t = e.alternate;
    if (!t) {
      if (t = mn(e), t === null) throw Error(o(188));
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
          if (s === n) return $o(i), e;
          if (s === r) return $o(i), t;
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== r.return) n = i, r = s;
      else {
        for (var u = !1, p = i.child; p; ) {
          if (p === n) {
            u = !0, n = i, r = s;
            break;
          }
          if (p === r) {
            u = !0, r = i, n = s;
            break;
          }
          p = p.sibling;
        }
        if (!u) {
          for (p = s.child; p; ) {
            if (p === n) {
              u = !0, n = s, r = i;
              break;
            }
            if (p === r) {
              u = !0, r = s, n = i;
              break;
            }
            p = p.sibling;
          }
          if (!u) throw Error(o(189));
        }
      }
      if (n.alternate !== r) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Oo(e) {
    return e = ud(e), e !== null ? Ho(e) : null;
  }
  function Ho(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ho(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Uo = a.unstable_scheduleCallback, Bo = a.unstable_cancelCallback, dd = a.unstable_shouldYield, fd = a.unstable_requestPaint, Ae = a.unstable_now, hd = a.unstable_getCurrentPriorityLevel, kl = a.unstable_ImmediatePriority, Wo = a.unstable_UserBlockingPriority, qr = a.unstable_NormalPriority, pd = a.unstable_LowPriority, Vo = a.unstable_IdlePriority, Jr = null, Pt = null;
  function md(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Jr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : xd, gd = Math.log, vd = Math.LN2;
  function xd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gd(e) / vd | 0) | 0;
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
    var r = 0, i = e.suspendedLanes, s = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var p = u & ~i;
      p !== 0 ? r = ur(p) : (s &= u, s !== 0 && (r = ur(s)));
    } else u = n & ~i, u !== 0 ? r = ur(u) : s !== 0 && (r = ur(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - St(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function yd(e, t) {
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
  function wd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var u = 31 - St(s), p = 1 << u, w = i[u];
      w === -1 ? ((p & n) === 0 || (p & r) !== 0) && (i[u] = yd(p, t)) : w <= t && (e.expiredLanes |= p), s &= ~p;
    }
  }
  function jl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Qo() {
    var e = ei;
    return ei <<= 1, (ei & 4194240) === 0 && (ei = 64), e;
  }
  function Sl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function dr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - St(t), e[t] = n;
  }
  function kd(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - St(n), s = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s;
    }
  }
  function Nl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - St(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var Ne = 0;
  function Ko(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Go, Cl, Yo, Xo, Zo, El = !1, ri = [], Qt = null, Kt = null, Gt = null, fr = /* @__PURE__ */ new Map(), hr = /* @__PURE__ */ new Map(), Yt = [], jd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function qo(e, t) {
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
        Gt = null;
        break;
      case "pointerover":
      case "pointerout":
        fr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        hr.delete(t.pointerId);
    }
  }
  function pr(e, t, n, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = br(t), t !== null && Cl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Sd(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Qt = pr(Qt, e, t, n, r, i), !0;
      case "dragenter":
        return Kt = pr(Kt, e, t, n, r, i), !0;
      case "mouseover":
        return Gt = pr(Gt, e, t, n, r, i), !0;
      case "pointerover":
        var s = i.pointerId;
        return fr.set(s, pr(fr.get(s) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return s = i.pointerId, hr.set(s, pr(hr.get(s) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function Jo(e) {
    var t = gn(e.target);
    if (t !== null) {
      var n = mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Fo(n), t !== null) {
            e.blockedOn = t, Zo(e.priority, function() {
              Yo(n);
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
  function ea(e, t, n) {
    ii(e) && n.delete(t);
  }
  function Nd() {
    El = !1, Qt !== null && ii(Qt) && (Qt = null), Kt !== null && ii(Kt) && (Kt = null), Gt !== null && ii(Gt) && (Gt = null), fr.forEach(ea), hr.forEach(ea);
  }
  function mr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, El || (El = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, Nd)));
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
    for (Qt !== null && mr(Qt, e), Kt !== null && mr(Kt, e), Gt !== null && mr(Gt, e), fr.forEach(t), hr.forEach(t), n = 0; n < Yt.length; n++) r = Yt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) Jo(n), n.blockedOn === null && Yt.shift();
  }
  var Ln = Se.ReactCurrentBatchConfig, li = !0;
  function Cd(e, t, n, r) {
    var i = Ne, s = Ln.transition;
    Ln.transition = null;
    try {
      Ne = 1, _l(e, t, n, r);
    } finally {
      Ne = i, Ln.transition = s;
    }
  }
  function Ed(e, t, n, r) {
    var i = Ne, s = Ln.transition;
    Ln.transition = null;
    try {
      Ne = 4, _l(e, t, n, r);
    } finally {
      Ne = i, Ln.transition = s;
    }
  }
  function _l(e, t, n, r) {
    if (li) {
      var i = bl(e, t, n, r);
      if (i === null) Vl(e, t, r, si, n), qo(e, r);
      else if (Sd(i, e, t, n, r)) r.stopPropagation();
      else if (qo(e, r), t & 4 && -1 < jd.indexOf(e)) {
        for (; i !== null; ) {
          var s = br(i);
          if (s !== null && Go(s), s = bl(e, t, n, r), s === null && Vl(e, t, r, si, n), s === i) break;
          i = s;
        }
        i !== null && r.stopPropagation();
      } else Vl(e, t, r, null, n);
    }
  }
  var si = null;
  function bl(e, t, n, r) {
    if (si = null, e = gl(r), e = gn(e), e !== null) if (t = mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Fo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return si = e, null;
  }
  function ta(e) {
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
        switch (hd()) {
          case kl:
            return 1;
          case Wo:
            return 4;
          case qr:
          case pd:
            return 16;
          case Vo:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, Tl = null, oi = null;
  function na() {
    if (oi) return oi;
    var e, t = Tl, n = t.length, r, i = "value" in Xt ? Xt.value : Xt.textContent, s = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === i[s - r]; r++) ;
    return oi = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function ai(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ci() {
    return !0;
  }
  function ra() {
    return !1;
  }
  function ut(e) {
    function t(n, r, i, s, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = u, this.currentTarget = null;
      for (var p in e) e.hasOwnProperty(p) && (n = e[p], this[p] = n ? n(s) : s[p]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? ci : ra, this.isPropagationStopped = ra, this;
    }
    return _(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, zl = ut(In), vr = _({}, In, { view: 0, detail: 0 }), _d = ut(vr), Pl, Ml, xr, ui = _({}, vr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Il, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== xr && (xr && e.type === "mousemove" ? (Pl = e.screenX - xr.screenX, Ml = e.screenY - xr.screenY) : Ml = Pl = 0, xr = e), Pl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ml;
  } }), ia = ut(ui), bd = _({}, ui, { dataTransfer: 0 }), Td = ut(bd), zd = _({}, vr, { relatedTarget: 0 }), Ll = ut(zd), Pd = _({}, In, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Md = ut(Pd), Ld = _({}, In, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Id = ut(Ld), Dd = _({}, In, { data: 0 }), la = ut(Dd), Rd = {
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
  }, Ad = {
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
  }, Fd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function $d(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fd[e]) ? !!t[e] : !1;
  }
  function Il() {
    return $d;
  }
  var Od = _({}, vr, { key: function(e) {
    if (e.key) {
      var t = Rd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ad[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Il, charCode: function(e) {
    return e.type === "keypress" ? ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Hd = ut(Od), Ud = _({}, ui, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), sa = ut(Ud), Bd = _({}, vr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Il }), Wd = ut(Bd), Vd = _({}, In, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Qd = ut(Vd), Kd = _({}, ui, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Gd = ut(Kd), Yd = [9, 13, 27, 32], Dl = m && "CompositionEvent" in window, yr = null;
  m && "documentMode" in document && (yr = document.documentMode);
  var Xd = m && "TextEvent" in window && !yr, oa = m && (!Dl || yr && 8 < yr && 11 >= yr), aa = " ", ca = !1;
  function ua(e, t) {
    switch (e) {
      case "keyup":
        return Yd.indexOf(t.keyCode) !== -1;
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
  function da(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Dn = !1;
  function Zd(e, t) {
    switch (e) {
      case "compositionend":
        return da(t);
      case "keypress":
        return t.which !== 32 ? null : (ca = !0, aa);
      case "textInput":
        return e = t.data, e === aa && ca ? null : e;
      default:
        return null;
    }
  }
  function qd(e, t) {
    if (Dn) return e === "compositionend" || !Dl && ua(e, t) ? (e = na(), oi = Tl = Xt = null, Dn = !1, e) : null;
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
        return oa && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Jd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function fa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Jd[e.type] : t === "textarea";
  }
  function ha(e, t, n, r) {
    Lo(r), t = mi(t, "onChange"), 0 < t.length && (n = new zl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var wr = null, kr = null;
  function ef(e) {
    Pa(e, 0);
  }
  function di(e) {
    var t = On(e);
    if (Xe(t)) return e;
  }
  function tf(e, t) {
    if (e === "change") return t;
  }
  var pa = !1;
  if (m) {
    var Rl;
    if (m) {
      var Al = "oninput" in document;
      if (!Al) {
        var ma = document.createElement("div");
        ma.setAttribute("oninput", "return;"), Al = typeof ma.oninput == "function";
      }
      Rl = Al;
    } else Rl = !1;
    pa = Rl && (!document.documentMode || 9 < document.documentMode);
  }
  function ga() {
    wr && (wr.detachEvent("onpropertychange", va), kr = wr = null);
  }
  function va(e) {
    if (e.propertyName === "value" && di(kr)) {
      var t = [];
      ha(t, kr, e, gl(e)), Ao(ef, t);
    }
  }
  function nf(e, t, n) {
    e === "focusin" ? (ga(), wr = t, kr = n, wr.attachEvent("onpropertychange", va)) : e === "focusout" && ga();
  }
  function rf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return di(kr);
  }
  function lf(e, t) {
    if (e === "click") return di(t);
  }
  function sf(e, t) {
    if (e === "input" || e === "change") return di(t);
  }
  function of(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Nt = typeof Object.is == "function" ? Object.is : of;
  function jr(e, t) {
    if (Nt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!h.call(t, i) || !Nt(e[i], t[i])) return !1;
    }
    return !0;
  }
  function xa(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ya(e, t) {
    var n = xa(e);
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
      n = xa(n);
    }
  }
  function wa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ka() {
    for (var e = window, t = z(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = z(e.document);
    }
    return t;
  }
  function Fl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function af(e) {
    var t = ka(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && wa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Fl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, s = Math.min(r.start, i);
          r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = ya(n, s);
          var u = ya(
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
  var cf = m && "documentMode" in document && 11 >= document.documentMode, Rn = null, $l = null, Sr = null, Ol = !1;
  function ja(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ol || Rn == null || Rn !== z(r) || (r = Rn, "selectionStart" in r && Fl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Sr && jr(Sr, r) || (Sr = r, r = mi($l, "onSelect"), 0 < r.length && (t = new zl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Rn)));
  }
  function fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var An = { animationend: fi("Animation", "AnimationEnd"), animationiteration: fi("Animation", "AnimationIteration"), animationstart: fi("Animation", "AnimationStart"), transitionend: fi("Transition", "TransitionEnd") }, Hl = {}, Sa = {};
  m && (Sa = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function hi(e) {
    if (Hl[e]) return Hl[e];
    if (!An[e]) return e;
    var t = An[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Sa) return Hl[e] = t[n];
    return e;
  }
  var Na = hi("animationend"), Ca = hi("animationiteration"), Ea = hi("animationstart"), _a = hi("transitionend"), ba = /* @__PURE__ */ new Map(), Ta = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ba.set(e, t), f(t, [e]);
  }
  for (var Ul = 0; Ul < Ta.length; Ul++) {
    var Bl = Ta[Ul], uf = Bl.toLowerCase(), df = Bl[0].toUpperCase() + Bl.slice(1);
    Zt(uf, "on" + df);
  }
  Zt(Na, "onAnimationEnd"), Zt(Ca, "onAnimationIteration"), Zt(Ea, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(_a, "onTransitionEnd"), x("onMouseEnter", ["mouseout", "mouseover"]), x("onMouseLeave", ["mouseout", "mouseover"]), x("onPointerEnter", ["pointerout", "pointerover"]), x("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Nr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ff = new Set("cancel close invalid load scroll toggle".split(" ").concat(Nr));
  function za(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, cd(r, t, void 0, e), e.currentTarget = null;
  }
  function Pa(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var p = r[u], w = p.instance, T = p.currentTarget;
          if (p = p.listener, w !== s && i.isPropagationStopped()) break e;
          za(i, p, T), s = w;
        }
        else for (u = 0; u < r.length; u++) {
          if (p = r[u], w = p.instance, T = p.currentTarget, p = p.listener, w !== s && i.isPropagationStopped()) break e;
          za(i, p, T), s = w;
        }
      }
    }
    if (Zr) throw e = wl, Zr = !1, wl = null, e;
  }
  function Pe(e, t) {
    var n = t[Zl];
    n === void 0 && (n = t[Zl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ma(t, e, 2, !1), n.add(r));
  }
  function Wl(e, t, n) {
    var r = 0;
    t && (r |= 4), Ma(n, e, r, t);
  }
  var pi = "_reactListening" + Math.random().toString(36).slice(2);
  function Cr(e) {
    if (!e[pi]) {
      e[pi] = !0, v.forEach(function(n) {
        n !== "selectionchange" && (ff.has(n) || Wl(n, !1, e), Wl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[pi] || (t[pi] = !0, Wl("selectionchange", !1, t));
    }
  }
  function Ma(e, t, n, r) {
    switch (ta(t)) {
      case 1:
        var i = Cd;
        break;
      case 4:
        i = Ed;
        break;
      default:
        i = _l;
    }
    n = i.bind(null, t, n, e), i = void 0, !yl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Vl(e, t, n, r, i) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var p = r.stateNode.containerInfo;
        if (p === i || p.nodeType === 8 && p.parentNode === i) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var w = u.tag;
          if ((w === 3 || w === 4) && (w = u.stateNode.containerInfo, w === i || w.nodeType === 8 && w.parentNode === i)) return;
          u = u.return;
        }
        for (; p !== null; ) {
          if (u = gn(p), u === null) return;
          if (w = u.tag, w === 5 || w === 6) {
            r = s = u;
            continue e;
          }
          p = p.parentNode;
        }
      }
      r = r.return;
    }
    Ao(function() {
      var T = s, D = gl(n), A = [];
      e: {
        var I = ba.get(e);
        if (I !== void 0) {
          var V = zl, G = e;
          switch (e) {
            case "keypress":
              if (ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              V = Hd;
              break;
            case "focusin":
              G = "focus", V = Ll;
              break;
            case "focusout":
              G = "blur", V = Ll;
              break;
            case "beforeblur":
            case "afterblur":
              V = Ll;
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
              V = ia;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = Td;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = Wd;
              break;
            case Na:
            case Ca:
            case Ea:
              V = Md;
              break;
            case _a:
              V = Qd;
              break;
            case "scroll":
              V = _d;
              break;
            case "wheel":
              V = Gd;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = Id;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = sa;
          }
          var Y = (t & 4) !== 0, Fe = !Y && e === "scroll", E = Y ? I !== null ? I + "Capture" : null : I;
          Y = [];
          for (var j = T, b; j !== null; ) {
            b = j;
            var F = b.stateNode;
            if (b.tag === 5 && F !== null && (b = F, E !== null && (F = or(j, E), F != null && Y.push(Er(j, F, b)))), Fe) break;
            j = j.return;
          }
          0 < Y.length && (I = new V(I, G, null, n, D), A.push({ event: I, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", V = e === "mouseout" || e === "pointerout", I && n !== ml && (G = n.relatedTarget || n.fromElement) && (gn(G) || G[At])) break e;
          if ((V || I) && (I = D.window === D ? D : (I = D.ownerDocument) ? I.defaultView || I.parentWindow : window, V ? (G = n.relatedTarget || n.toElement, V = T, G = G ? gn(G) : null, G !== null && (Fe = mn(G), G !== Fe || G.tag !== 5 && G.tag !== 6) && (G = null)) : (V = null, G = T), V !== G)) {
            if (Y = ia, F = "onMouseLeave", E = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (Y = sa, F = "onPointerLeave", E = "onPointerEnter", j = "pointer"), Fe = V == null ? I : On(V), b = G == null ? I : On(G), I = new Y(F, j + "leave", V, n, D), I.target = Fe, I.relatedTarget = b, F = null, gn(D) === T && (Y = new Y(E, j + "enter", G, n, D), Y.target = b, Y.relatedTarget = Fe, F = Y), Fe = F, V && G) t: {
              for (Y = V, E = G, j = 0, b = Y; b; b = Fn(b)) j++;
              for (b = 0, F = E; F; F = Fn(F)) b++;
              for (; 0 < j - b; ) Y = Fn(Y), j--;
              for (; 0 < b - j; ) E = Fn(E), b--;
              for (; j--; ) {
                if (Y === E || E !== null && Y === E.alternate) break t;
                Y = Fn(Y), E = Fn(E);
              }
              Y = null;
            }
            else Y = null;
            V !== null && La(A, I, V, Y, !1), G !== null && Fe !== null && La(A, Fe, G, Y, !0);
          }
        }
        e: {
          if (I = T ? On(T) : window, V = I.nodeName && I.nodeName.toLowerCase(), V === "select" || V === "input" && I.type === "file") var Z = tf;
          else if (fa(I)) if (pa) Z = sf;
          else {
            Z = rf;
            var ne = nf;
          }
          else (V = I.nodeName) && V.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (Z = lf);
          if (Z && (Z = Z(e, T))) {
            ha(A, Z, n, D);
            break e;
          }
          ne && ne(e, I, T), e === "focusout" && (ne = I._wrapperState) && ne.controlled && I.type === "number" && Rt(I, "number", I.value);
        }
        switch (ne = T ? On(T) : window, e) {
          case "focusin":
            (fa(ne) || ne.contentEditable === "true") && (Rn = ne, $l = T, Sr = null);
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
            Ol = !1, ja(A, n, D);
            break;
          case "selectionchange":
            if (cf) break;
          case "keydown":
          case "keyup":
            ja(A, n, D);
        }
        var re;
        if (Dl) e: {
          switch (e) {
            case "compositionstart":
              var ae = "onCompositionStart";
              break e;
            case "compositionend":
              ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ae = "onCompositionUpdate";
              break e;
          }
          ae = void 0;
        }
        else Dn ? ua(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (oa && n.locale !== "ko" && (Dn || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && Dn && (re = na()) : (Xt = D, Tl = "value" in Xt ? Xt.value : Xt.textContent, Dn = !0)), ne = mi(T, ae), 0 < ne.length && (ae = new la(ae, e, null, n, D), A.push({ event: ae, listeners: ne }), re ? ae.data = re : (re = da(n), re !== null && (ae.data = re)))), (re = Xd ? Zd(e, n) : qd(e, n)) && (T = mi(T, "onBeforeInput"), 0 < T.length && (D = new la("onBeforeInput", "beforeinput", null, n, D), A.push({ event: D, listeners: T }), D.data = re));
      }
      Pa(A, t);
    });
  }
  function Er(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function mi(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e, s = i.stateNode;
      i.tag === 5 && s !== null && (i = s, s = or(e, n), s != null && r.unshift(Er(e, s, i)), s = or(e, t), s != null && r.push(Er(e, s, i))), e = e.return;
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
  function La(e, t, n, r, i) {
    for (var s = t._reactName, u = []; n !== null && n !== r; ) {
      var p = n, w = p.alternate, T = p.stateNode;
      if (w !== null && w === r) break;
      p.tag === 5 && T !== null && (p = T, i ? (w = or(n, s), w != null && u.unshift(Er(n, w, p))) : i || (w = or(n, s), w != null && u.push(Er(n, w, p)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var hf = /\r\n?/g, pf = /\u0000|\uFFFD/g;
  function Ia(e) {
    return (typeof e == "string" ? e : "" + e).replace(hf, `
`).replace(pf, "");
  }
  function gi(e, t, n) {
    if (t = Ia(t), Ia(e) !== t && n) throw Error(o(425));
  }
  function vi() {
  }
  var Ql = null, Kl = null;
  function Gl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Yl = typeof setTimeout == "function" ? setTimeout : void 0, mf = typeof clearTimeout == "function" ? clearTimeout : void 0, Da = typeof Promise == "function" ? Promise : void 0, gf = typeof queueMicrotask == "function" ? queueMicrotask : typeof Da < "u" ? function(e) {
    return Da.resolve(null).then(e).catch(vf);
  } : Yl;
  function vf(e) {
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
  function Ra(e) {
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
  var $n = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + $n, _r = "__reactProps$" + $n, At = "__reactContainer$" + $n, Zl = "__reactEvents$" + $n, xf = "__reactListeners$" + $n, yf = "__reactHandles$" + $n;
  function gn(e) {
    var t = e[Mt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[At] || n[Mt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ra(e); e !== null; ) {
          if (n = e[Mt]) return n;
          e = Ra(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function br(e) {
    return e = e[Mt] || e[At], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function On(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function xi(e) {
    return e[_r] || null;
  }
  var ql = [], Hn = -1;
  function Jt(e) {
    return { current: e };
  }
  function Me(e) {
    0 > Hn || (e.current = ql[Hn], ql[Hn] = null, Hn--);
  }
  function Te(e, t) {
    Hn++, ql[Hn] = e.current, e.current = t;
  }
  var en = {}, Ze = Jt(en), rt = Jt(!1), vn = en;
  function Un(e, t) {
    var n = e.type.contextTypes;
    if (!n) return en;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, s;
    for (s in n) i[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function it(e) {
    return e = e.childContextTypes, e != null;
  }
  function yi() {
    Me(rt), Me(Ze);
  }
  function Aa(e, t, n) {
    if (Ze.current !== en) throw Error(o(168));
    Te(Ze, t), Te(rt, n);
  }
  function Fa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(o(108, se(e) || "Unknown", i));
    return _({}, n, r);
  }
  function wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, vn = Ze.current, Te(Ze, e), Te(rt, rt.current), !0;
  }
  function $a(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(o(169));
    n ? (e = Fa(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, Me(rt), Me(Ze), Te(Ze, e)) : Me(rt), Te(rt, n);
  }
  var Ft = null, ki = !1, Jl = !1;
  function Oa(e) {
    Ft === null ? Ft = [e] : Ft.push(e);
  }
  function wf(e) {
    ki = !0, Oa(e);
  }
  function tn() {
    if (!Jl && Ft !== null) {
      Jl = !0;
      var e = 0, t = Ne;
      try {
        var n = Ft;
        for (Ne = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Ft = null, ki = !1;
      } catch (i) {
        throw Ft !== null && (Ft = Ft.slice(e + 1)), Uo(kl, tn), i;
      } finally {
        Ne = t, Jl = !1;
      }
    }
    return null;
  }
  var Bn = [], Wn = 0, ji = null, Si = 0, gt = [], vt = 0, xn = null, $t = 1, Ot = "";
  function yn(e, t) {
    Bn[Wn++] = Si, Bn[Wn++] = ji, ji = e, Si = t;
  }
  function Ha(e, t, n) {
    gt[vt++] = $t, gt[vt++] = Ot, gt[vt++] = xn, xn = e;
    var r = $t;
    e = Ot;
    var i = 32 - St(r) - 1;
    r &= ~(1 << i), n += 1;
    var s = 32 - St(t) + i;
    if (30 < s) {
      var u = i - i % 5;
      s = (r & (1 << u) - 1).toString(32), r >>= u, i -= u, $t = 1 << 32 - St(t) + i | n << i | r, Ot = s + e;
    } else $t = 1 << s | n << i | r, Ot = e;
  }
  function es(e) {
    e.return !== null && (yn(e, 1), Ha(e, 1, 0));
  }
  function ts(e) {
    for (; e === ji; ) ji = Bn[--Wn], Bn[Wn] = null, Si = Bn[--Wn], Bn[Wn] = null;
    for (; e === xn; ) xn = gt[--vt], gt[vt] = null, Ot = gt[--vt], gt[vt] = null, $t = gt[--vt], gt[vt] = null;
  }
  var dt = null, ft = null, Le = !1, Ct = null;
  function Ua(e, t) {
    var n = kt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ba(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = xn !== null ? { id: $t, overflow: Ot } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = kt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, dt = e, ft = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ns(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function rs(e) {
    if (Le) {
      var t = ft;
      if (t) {
        var n = t;
        if (!Ba(e, t)) {
          if (ns(e)) throw Error(o(418));
          t = qt(n.nextSibling);
          var r = dt;
          t && Ba(e, t) ? Ua(r, n) : (e.flags = e.flags & -4097 | 2, Le = !1, dt = e);
        }
      } else {
        if (ns(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, Le = !1, dt = e;
      }
    }
  }
  function Wa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    dt = e;
  }
  function Ni(e) {
    if (e !== dt) return !1;
    if (!Le) return Wa(e), Le = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Gl(e.type, e.memoizedProps)), t && (t = ft)) {
      if (ns(e)) throw Va(), Error(o(418));
      for (; t; ) Ua(e, t), t = qt(t.nextSibling);
    }
    if (Wa(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ft = qt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ft = null;
      }
    } else ft = dt ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Va() {
    for (var e = ft; e; ) e = qt(e.nextSibling);
  }
  function Vn() {
    ft = dt = null, Le = !1;
  }
  function is(e) {
    Ct === null ? Ct = [e] : Ct.push(e);
  }
  var kf = Se.ReactCurrentBatchConfig;
  function Tr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(o(147, e));
        var i = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(u) {
          var p = i.refs;
          u === null ? delete p[s] : p[s] = u;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Ci(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Qa(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ka(e) {
    function t(E, j) {
      if (e) {
        var b = E.deletions;
        b === null ? (E.deletions = [j], E.flags |= 16) : b.push(j);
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
    function s(E, j, b) {
      return E.index = b, e ? (b = E.alternate, b !== null ? (b = b.index, b < j ? (E.flags |= 2, j) : b) : (E.flags |= 2, j)) : (E.flags |= 1048576, j);
    }
    function u(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function p(E, j, b, F) {
      return j === null || j.tag !== 6 ? (j = Ys(b, E.mode, F), j.return = E, j) : (j = i(j, b), j.return = E, j);
    }
    function w(E, j, b, F) {
      var Z = b.type;
      return Z === he ? D(E, j, b.props.children, F, b.key) : j !== null && (j.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === W && Qa(Z) === j.type) ? (F = i(j, b.props), F.ref = Tr(E, j, b), F.return = E, F) : (F = Yi(b.type, b.key, b.props, null, E.mode, F), F.ref = Tr(E, j, b), F.return = E, F);
    }
    function T(E, j, b, F) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== b.containerInfo || j.stateNode.implementation !== b.implementation ? (j = Xs(b, E.mode, F), j.return = E, j) : (j = i(j, b.children || []), j.return = E, j);
    }
    function D(E, j, b, F, Z) {
      return j === null || j.tag !== 7 ? (j = _n(b, E.mode, F, Z), j.return = E, j) : (j = i(j, b), j.return = E, j);
    }
    function A(E, j, b) {
      if (typeof j == "string" && j !== "" || typeof j == "number") return j = Ys("" + j, E.mode, b), j.return = E, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case _e:
            return b = Yi(j.type, j.key, j.props, null, E.mode, b), b.ref = Tr(E, null, j), b.return = E, b;
          case Ee:
            return j = Xs(j, E.mode, b), j.return = E, j;
          case W:
            var F = j._init;
            return A(E, F(j._payload), b);
        }
        if (ir(j) || K(j)) return j = _n(j, E.mode, b, null), j.return = E, j;
        Ci(E, j);
      }
      return null;
    }
    function I(E, j, b, F) {
      var Z = j !== null ? j.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number") return Z !== null ? null : p(E, j, "" + b, F);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case _e:
            return b.key === Z ? w(E, j, b, F) : null;
          case Ee:
            return b.key === Z ? T(E, j, b, F) : null;
          case W:
            return Z = b._init, I(
              E,
              j,
              Z(b._payload),
              F
            );
        }
        if (ir(b) || K(b)) return Z !== null ? null : D(E, j, b, F, null);
        Ci(E, b);
      }
      return null;
    }
    function V(E, j, b, F, Z) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return E = E.get(b) || null, p(j, E, "" + F, Z);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case _e:
            return E = E.get(F.key === null ? b : F.key) || null, w(j, E, F, Z);
          case Ee:
            return E = E.get(F.key === null ? b : F.key) || null, T(j, E, F, Z);
          case W:
            var ne = F._init;
            return V(E, j, b, ne(F._payload), Z);
        }
        if (ir(F) || K(F)) return E = E.get(b) || null, D(j, E, F, Z, null);
        Ci(j, F);
      }
      return null;
    }
    function G(E, j, b, F) {
      for (var Z = null, ne = null, re = j, ae = j = 0, Qe = null; re !== null && ae < b.length; ae++) {
        re.index > ae ? (Qe = re, re = null) : Qe = re.sibling;
        var je = I(E, re, b[ae], F);
        if (je === null) {
          re === null && (re = Qe);
          break;
        }
        e && re && je.alternate === null && t(E, re), j = s(je, j, ae), ne === null ? Z = je : ne.sibling = je, ne = je, re = Qe;
      }
      if (ae === b.length) return n(E, re), Le && yn(E, ae), Z;
      if (re === null) {
        for (; ae < b.length; ae++) re = A(E, b[ae], F), re !== null && (j = s(re, j, ae), ne === null ? Z = re : ne.sibling = re, ne = re);
        return Le && yn(E, ae), Z;
      }
      for (re = r(E, re); ae < b.length; ae++) Qe = V(re, E, ae, b[ae], F), Qe !== null && (e && Qe.alternate !== null && re.delete(Qe.key === null ? ae : Qe.key), j = s(Qe, j, ae), ne === null ? Z = Qe : ne.sibling = Qe, ne = Qe);
      return e && re.forEach(function(dn) {
        return t(E, dn);
      }), Le && yn(E, ae), Z;
    }
    function Y(E, j, b, F) {
      var Z = K(b);
      if (typeof Z != "function") throw Error(o(150));
      if (b = Z.call(b), b == null) throw Error(o(151));
      for (var ne = Z = null, re = j, ae = j = 0, Qe = null, je = b.next(); re !== null && !je.done; ae++, je = b.next()) {
        re.index > ae ? (Qe = re, re = null) : Qe = re.sibling;
        var dn = I(E, re, je.value, F);
        if (dn === null) {
          re === null && (re = Qe);
          break;
        }
        e && re && dn.alternate === null && t(E, re), j = s(dn, j, ae), ne === null ? Z = dn : ne.sibling = dn, ne = dn, re = Qe;
      }
      if (je.done) return n(
        E,
        re
      ), Le && yn(E, ae), Z;
      if (re === null) {
        for (; !je.done; ae++, je = b.next()) je = A(E, je.value, F), je !== null && (j = s(je, j, ae), ne === null ? Z = je : ne.sibling = je, ne = je);
        return Le && yn(E, ae), Z;
      }
      for (re = r(E, re); !je.done; ae++, je = b.next()) je = V(re, E, ae, je.value, F), je !== null && (e && je.alternate !== null && re.delete(je.key === null ? ae : je.key), j = s(je, j, ae), ne === null ? Z = je : ne.sibling = je, ne = je);
      return e && re.forEach(function(eh) {
        return t(E, eh);
      }), Le && yn(E, ae), Z;
    }
    function Fe(E, j, b, F) {
      if (typeof b == "object" && b !== null && b.type === he && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case _e:
            e: {
              for (var Z = b.key, ne = j; ne !== null; ) {
                if (ne.key === Z) {
                  if (Z = b.type, Z === he) {
                    if (ne.tag === 7) {
                      n(E, ne.sibling), j = i(ne, b.props.children), j.return = E, E = j;
                      break e;
                    }
                  } else if (ne.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === W && Qa(Z) === ne.type) {
                    n(E, ne.sibling), j = i(ne, b.props), j.ref = Tr(E, ne, b), j.return = E, E = j;
                    break e;
                  }
                  n(E, ne);
                  break;
                } else t(E, ne);
                ne = ne.sibling;
              }
              b.type === he ? (j = _n(b.props.children, E.mode, F, b.key), j.return = E, E = j) : (F = Yi(b.type, b.key, b.props, null, E.mode, F), F.ref = Tr(E, j, b), F.return = E, E = F);
            }
            return u(E);
          case Ee:
            e: {
              for (ne = b.key; j !== null; ) {
                if (j.key === ne) if (j.tag === 4 && j.stateNode.containerInfo === b.containerInfo && j.stateNode.implementation === b.implementation) {
                  n(E, j.sibling), j = i(j, b.children || []), j.return = E, E = j;
                  break e;
                } else {
                  n(E, j);
                  break;
                }
                else t(E, j);
                j = j.sibling;
              }
              j = Xs(b, E.mode, F), j.return = E, E = j;
            }
            return u(E);
          case W:
            return ne = b._init, Fe(E, j, ne(b._payload), F);
        }
        if (ir(b)) return G(E, j, b, F);
        if (K(b)) return Y(E, j, b, F);
        Ci(E, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" ? (b = "" + b, j !== null && j.tag === 6 ? (n(E, j.sibling), j = i(j, b), j.return = E, E = j) : (n(E, j), j = Ys(b, E.mode, F), j.return = E, E = j), u(E)) : n(E, j);
    }
    return Fe;
  }
  var Qn = Ka(!0), Ga = Ka(!1), Ei = Jt(null), _i = null, Kn = null, ls = null;
  function ss() {
    ls = Kn = _i = null;
  }
  function os(e) {
    var t = Ei.current;
    Me(Ei), e._currentValue = t;
  }
  function as(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Gn(e, t) {
    _i = e, ls = Kn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (lt = !0), e.firstContext = null);
  }
  function xt(e) {
    var t = e._currentValue;
    if (ls !== e) if (e = { context: e, memoizedValue: t, next: null }, Kn === null) {
      if (_i === null) throw Error(o(308));
      Kn = e, _i.dependencies = { lanes: 0, firstContext: e };
    } else Kn = Kn.next = e;
    return t;
  }
  var wn = null;
  function cs(e) {
    wn === null ? wn = [e] : wn.push(e);
  }
  function Ya(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, cs(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ht(e, r);
  }
  function Ht(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nn = !1;
  function us(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Xa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ut(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function rn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ke & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Ht(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, cs(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ht(e, n);
  }
  function bi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Nl(e, n);
    }
  }
  function Za(e, t) {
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
  function Ti(e, t, n, r) {
    var i = e.updateQueue;
    nn = !1;
    var s = i.firstBaseUpdate, u = i.lastBaseUpdate, p = i.shared.pending;
    if (p !== null) {
      i.shared.pending = null;
      var w = p, T = w.next;
      w.next = null, u === null ? s = T : u.next = T, u = w;
      var D = e.alternate;
      D !== null && (D = D.updateQueue, p = D.lastBaseUpdate, p !== u && (p === null ? D.firstBaseUpdate = T : p.next = T, D.lastBaseUpdate = w));
    }
    if (s !== null) {
      var A = i.baseState;
      u = 0, D = T = w = null, p = s;
      do {
        var I = p.lane, V = p.eventTime;
        if ((r & I) === I) {
          D !== null && (D = D.next = {
            eventTime: V,
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          });
          e: {
            var G = e, Y = p;
            switch (I = t, V = n, Y.tag) {
              case 1:
                if (G = Y.payload, typeof G == "function") {
                  A = G.call(V, A, I);
                  break e;
                }
                A = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = Y.payload, I = typeof G == "function" ? G.call(V, A, I) : G, I == null) break e;
                A = _({}, A, I);
                break e;
              case 2:
                nn = !0;
            }
          }
          p.callback !== null && p.lane !== 0 && (e.flags |= 64, I = i.effects, I === null ? i.effects = [p] : I.push(p));
        } else V = { eventTime: V, lane: I, tag: p.tag, payload: p.payload, callback: p.callback, next: null }, D === null ? (T = D = V, w = A) : D = D.next = V, u |= I;
        if (p = p.next, p === null) {
          if (p = i.shared.pending, p === null) break;
          I = p, p = I.next, I.next = null, i.lastBaseUpdate = I, i.shared.pending = null;
        }
      } while (!0);
      if (D === null && (w = A), i.baseState = w, i.firstBaseUpdate = T, i.lastBaseUpdate = D, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else s === null && (i.shared.lanes = 0);
      Sn |= u, e.lanes = u, e.memoizedState = A;
    }
  }
  function qa(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(o(191, i));
        i.call(r);
      }
    }
  }
  var zr = {}, Lt = Jt(zr), Pr = Jt(zr), Mr = Jt(zr);
  function kn(e) {
    if (e === zr) throw Error(o(174));
    return e;
  }
  function ds(e, t) {
    switch (Te(Mr, t), Te(Pr, e), Te(Lt, zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : fl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fl(t, e);
    }
    Me(Lt), Te(Lt, t);
  }
  function Yn() {
    Me(Lt), Me(Pr), Me(Mr);
  }
  function Ja(e) {
    kn(Mr.current);
    var t = kn(Lt.current), n = fl(t, e.type);
    t !== n && (Te(Pr, e), Te(Lt, n));
  }
  function fs(e) {
    Pr.current === e && (Me(Lt), Me(Pr));
  }
  var Ie = Jt(0);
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
  var hs = [];
  function ps() {
    for (var e = 0; e < hs.length; e++) hs[e]._workInProgressVersionPrimary = null;
    hs.length = 0;
  }
  var Pi = Se.ReactCurrentDispatcher, ms = Se.ReactCurrentBatchConfig, jn = 0, De = null, Ue = null, We = null, Mi = !1, Lr = !1, Ir = 0, jf = 0;
  function qe() {
    throw Error(o(321));
  }
  function gs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Nt(e[n], t[n])) return !1;
    return !0;
  }
  function vs(e, t, n, r, i, s) {
    if (jn = s, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Pi.current = e === null || e.memoizedState === null ? Ef : _f, e = n(r, i), Lr) {
      s = 0;
      do {
        if (Lr = !1, Ir = 0, 25 <= s) throw Error(o(301));
        s += 1, We = Ue = null, t.updateQueue = null, Pi.current = bf, e = n(r, i);
      } while (Lr);
    }
    if (Pi.current = Di, t = Ue !== null && Ue.next !== null, jn = 0, We = Ue = De = null, Mi = !1, t) throw Error(o(300));
    return e;
  }
  function xs() {
    var e = Ir !== 0;
    return Ir = 0, e;
  }
  function It() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? De.memoizedState = We = e : We = We.next = e, We;
  }
  function yt() {
    if (Ue === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = We === null ? De.memoizedState : We.next;
    if (t !== null) We = t, Ue = e;
    else {
      if (e === null) throw Error(o(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, We === null ? De.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function Dr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ys(e) {
    var t = yt(), n = t.queue;
    if (n === null) throw Error(o(311));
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
      var p = u = null, w = null, T = s;
      do {
        var D = T.lane;
        if ((jn & D) === D) w !== null && (w = w.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var A = {
            lane: D,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          w === null ? (p = w = A, u = r) : w = w.next = A, De.lanes |= D, Sn |= D;
        }
        T = T.next;
      } while (T !== null && T !== s);
      w === null ? u = r : w.next = p, Nt(r, t.memoizedState) || (lt = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = w, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        s = i.lane, De.lanes |= s, Sn |= s, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ws(e) {
    var t = yt(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, s = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var u = i = i.next;
      do
        s = e(s, u.action), u = u.next;
      while (u !== i);
      Nt(s, t.memoizedState) || (lt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function ec() {
  }
  function tc(e, t) {
    var n = De, r = yt(), i = t(), s = !Nt(r.memoizedState, i);
    if (s && (r.memoizedState = i, lt = !0), r = r.queue, ks(ic.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, Rr(9, rc.bind(null, n, r, i, t), void 0, null), Ve === null) throw Error(o(349));
      (jn & 30) !== 0 || nc(n, t, i);
    }
    return i;
  }
  function nc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function rc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, lc(t) && sc(e);
  }
  function ic(e, t, n) {
    return n(function() {
      lc(t) && sc(e);
    });
  }
  function lc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Nt(e, n);
    } catch {
      return !0;
    }
  }
  function sc(e) {
    var t = Ht(e, 1);
    t !== null && Tt(t, e, 1, -1);
  }
  function oc(e) {
    var t = It();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Dr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Cf.bind(null, De, e), [t.memoizedState, e];
  }
  function Rr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ac() {
    return yt().memoizedState;
  }
  function Li(e, t, n, r) {
    var i = It();
    De.flags |= e, i.memoizedState = Rr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ii(e, t, n, r) {
    var i = yt();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (Ue !== null) {
      var u = Ue.memoizedState;
      if (s = u.destroy, r !== null && gs(r, u.deps)) {
        i.memoizedState = Rr(t, n, s, r);
        return;
      }
    }
    De.flags |= e, i.memoizedState = Rr(1 | t, n, s, r);
  }
  function cc(e, t) {
    return Li(8390656, 8, e, t);
  }
  function ks(e, t) {
    return Ii(2048, 8, e, t);
  }
  function uc(e, t) {
    return Ii(4, 2, e, t);
  }
  function dc(e, t) {
    return Ii(4, 4, e, t);
  }
  function fc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function hc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ii(4, 4, fc.bind(null, t, e), n);
  }
  function js() {
  }
  function pc(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && gs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function mc(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && gs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function gc(e, t, n) {
    return (jn & 21) === 0 ? (e.baseState && (e.baseState = !1, lt = !0), e.memoizedState = n) : (Nt(n, t) || (n = Qo(), De.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function Sf(e, t) {
    var n = Ne;
    Ne = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = ms.transition;
    ms.transition = {};
    try {
      e(!1), t();
    } finally {
      Ne = n, ms.transition = r;
    }
  }
  function vc() {
    return yt().memoizedState;
  }
  function Nf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, xc(e)) yc(t, n);
    else if (n = Ya(e, t, n, r), n !== null) {
      var i = nt();
      Tt(n, e, r, i), wc(n, t, r);
    }
  }
  function Cf(e, t, n) {
    var r = an(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (xc(e)) yc(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var u = t.lastRenderedState, p = s(u, n);
        if (i.hasEagerState = !0, i.eagerState = p, Nt(p, u)) {
          var w = t.interleaved;
          w === null ? (i.next = i, cs(t)) : (i.next = w.next, w.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = Ya(e, t, i, r), n !== null && (i = nt(), Tt(n, e, r, i), wc(n, t, r));
    }
  }
  function xc(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function yc(e, t) {
    Lr = Mi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function wc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Nl(e, n);
    }
  }
  var Di = { readContext: xt, useCallback: qe, useContext: qe, useEffect: qe, useImperativeHandle: qe, useInsertionEffect: qe, useLayoutEffect: qe, useMemo: qe, useReducer: qe, useRef: qe, useState: qe, useDebugValue: qe, useDeferredValue: qe, useTransition: qe, useMutableSource: qe, useSyncExternalStore: qe, useId: qe, unstable_isNewReconciler: !1 }, Ef = { readContext: xt, useCallback: function(e, t) {
    return It().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: xt, useEffect: cc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Li(
      4194308,
      4,
      fc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Li(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Li(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = It();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = It();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Nf.bind(null, De, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = It();
    return e = { current: e }, t.memoizedState = e;
  }, useState: oc, useDebugValue: js, useDeferredValue: function(e) {
    return It().memoizedState = e;
  }, useTransition: function() {
    var e = oc(!1), t = e[0];
    return e = Sf.bind(null, e[1]), It().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = De, i = It();
    if (Le) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Ve === null) throw Error(o(349));
      (jn & 30) !== 0 || nc(r, t, n);
    }
    i.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return i.queue = s, cc(ic.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Rr(9, rc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = It(), t = Ve.identifierPrefix;
    if (Le) {
      var n = Ot, r = $t;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Ir++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = jf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, _f = {
    readContext: xt,
    useCallback: pc,
    useContext: xt,
    useEffect: ks,
    useImperativeHandle: hc,
    useInsertionEffect: uc,
    useLayoutEffect: dc,
    useMemo: mc,
    useReducer: ys,
    useRef: ac,
    useState: function() {
      return ys(Dr);
    },
    useDebugValue: js,
    useDeferredValue: function(e) {
      var t = yt();
      return gc(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = ys(Dr)[0], t = yt().memoizedState;
      return [e, t];
    },
    useMutableSource: ec,
    useSyncExternalStore: tc,
    useId: vc,
    unstable_isNewReconciler: !1
  }, bf = { readContext: xt, useCallback: pc, useContext: xt, useEffect: ks, useImperativeHandle: hc, useInsertionEffect: uc, useLayoutEffect: dc, useMemo: mc, useReducer: ws, useRef: ac, useState: function() {
    return ws(Dr);
  }, useDebugValue: js, useDeferredValue: function(e) {
    var t = yt();
    return Ue === null ? t.memoizedState = e : gc(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = ws(Dr)[0], t = yt().memoizedState;
    return [e, t];
  }, useMutableSource: ec, useSyncExternalStore: tc, useId: vc, unstable_isNewReconciler: !1 };
  function Et(e, t) {
    if (e && e.defaultProps) {
      t = _({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ss(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : _({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Ri = { isMounted: function(e) {
    return (e = e._reactInternals) ? mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = an(e), s = Ut(r, i);
    s.payload = t, n != null && (s.callback = n), t = rn(e, s, i), t !== null && (Tt(t, e, i, r), bi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = an(e), s = Ut(r, i);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = rn(e, s, i), t !== null && (Tt(t, e, i, r), bi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = nt(), r = an(e), i = Ut(n, r);
    i.tag = 2, t != null && (i.callback = t), t = rn(e, i, r), t !== null && (Tt(t, e, r, n), bi(t, e, r));
  } };
  function kc(e, t, n, r, i, s, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, u) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, s) : !0;
  }
  function jc(e, t, n) {
    var r = !1, i = en, s = t.contextType;
    return typeof s == "object" && s !== null ? s = xt(s) : (i = it(t) ? vn : Ze.current, r = t.contextTypes, s = (r = r != null) ? Un(e, i) : en), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ri, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function Sc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ri.enqueueReplaceState(t, t.state, null);
  }
  function Ns(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, us(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = xt(s) : (s = it(t) ? vn : Ze.current, i.context = Un(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ss(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ri.enqueueReplaceState(i, i.state, null), Ti(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xn(e, t) {
    try {
      var n = "", r = t;
      do
        n += ee(r), r = r.return;
      while (r);
      var i = n;
    } catch (s) {
      i = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function Cs(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Es(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Tf = typeof WeakMap == "function" ? WeakMap : Map;
  function Nc(e, t, n) {
    n = Ut(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Bi || (Bi = !0, Hs = r), Es(e, t);
    }, n;
  }
  function Cc(e, t, n) {
    n = Ut(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        Es(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      Es(e, t), typeof r != "function" && (sn === null ? sn = /* @__PURE__ */ new Set([this]) : sn.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Ec(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Tf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = Bf.bind(null, e, t, n), t.then(e, e));
  }
  function _c(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function bc(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ut(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var zf = Se.ReactCurrentOwner, lt = !1;
  function tt(e, t, n, r) {
    t.child = e === null ? Ga(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function Tc(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return Gn(t, i), r = vs(e, t, n, r, s, i), n = xs(), e !== null && !lt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Bt(e, t, i)) : (Le && n && es(t), t.flags |= 1, tt(e, t, r, i), t.child);
  }
  function zc(e, t, n, r, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Gs(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Pc(e, t, s, r, i)) : (e = Yi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & i) === 0) {
      var u = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : jr, n(u, r) && e.ref === t.ref) return Bt(e, t, i);
    }
    return t.flags |= 1, e = un(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Pc(e, t, n, r, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (jr(s, r) && e.ref === t.ref) if (lt = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (lt = !0);
      else return t.lanes = e.lanes, Bt(e, t, i);
    }
    return _s(e, t, n, r, i);
  }
  function Mc(e, t, n) {
    var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Te(qn, ht), ht |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Te(qn, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, Te(qn, ht), ht |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, Te(qn, ht), ht |= r;
    return tt(e, t, i, n), t.child;
  }
  function Lc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function _s(e, t, n, r, i) {
    var s = it(n) ? vn : Ze.current;
    return s = Un(t, s), Gn(t, i), n = vs(e, t, n, r, s, i), r = xs(), e !== null && !lt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Bt(e, t, i)) : (Le && r && es(t), t.flags |= 1, tt(e, t, n, i), t.child);
  }
  function Ic(e, t, n, r, i) {
    if (it(n)) {
      var s = !0;
      wi(t);
    } else s = !1;
    if (Gn(t, i), t.stateNode === null) Fi(e, t), jc(t, n, r), Ns(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, p = t.memoizedProps;
      u.props = p;
      var w = u.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = xt(T) : (T = it(n) ? vn : Ze.current, T = Un(t, T));
      var D = n.getDerivedStateFromProps, A = typeof D == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      A || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== r || w !== T) && Sc(t, u, r, T), nn = !1;
      var I = t.memoizedState;
      u.state = I, Ti(t, r, u, i), w = t.memoizedState, p !== r || I !== w || rt.current || nn ? (typeof D == "function" && (Ss(t, n, D, r), w = t.memoizedState), (p = nn || kc(t, n, p, r, I, w, T)) ? (A || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = w), u.props = r, u.state = w, u.context = T, r = p) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, Xa(e, t), p = t.memoizedProps, T = t.type === t.elementType ? p : Et(t.type, p), u.props = T, A = t.pendingProps, I = u.context, w = n.contextType, typeof w == "object" && w !== null ? w = xt(w) : (w = it(n) ? vn : Ze.current, w = Un(t, w));
      var V = n.getDerivedStateFromProps;
      (D = typeof V == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== A || I !== w) && Sc(t, u, r, w), nn = !1, I = t.memoizedState, u.state = I, Ti(t, r, u, i);
      var G = t.memoizedState;
      p !== A || I !== G || rt.current || nn ? (typeof V == "function" && (Ss(t, n, V, r), G = t.memoizedState), (T = nn || kc(t, n, T, r, I, G, w) || !1) ? (D || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, G, w), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, G, w)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = G), u.props = r, u.state = G, u.context = w, r = T) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return bs(e, t, n, r, s, i);
  }
  function bs(e, t, n, r, i, s) {
    Lc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && $a(t, n, !1), Bt(e, t, s);
    r = t.stateNode, zf.current = t;
    var p = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Qn(t, e.child, null, s), t.child = Qn(t, null, p, s)) : tt(e, t, p, s), t.memoizedState = r.state, i && $a(t, n, !0), t.child;
  }
  function Dc(e) {
    var t = e.stateNode;
    t.pendingContext ? Aa(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Aa(e, t.context, !1), ds(e, t.containerInfo);
  }
  function Rc(e, t, n, r, i) {
    return Vn(), is(i), t.flags |= 256, tt(e, t, n, r), t.child;
  }
  var Ts = { dehydrated: null, treeContext: null, retryLane: 0 };
  function zs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ac(e, t, n) {
    var r = t.pendingProps, i = Ie.current, s = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), p ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Te(Ie, i & 1), e === null)
      return rs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = u) : s = Xi(u, r, 0, null), e = _n(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = zs(n), t.memoizedState = Ts, e) : Ps(t, u));
    if (i = e.memoizedState, i !== null && (p = i.dehydrated, p !== null)) return Pf(e, t, u, r, p, i, n);
    if (s) {
      s = r.fallback, u = t.mode, i = e.child, p = i.sibling;
      var w = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = w, t.deletions = null) : (r = un(i, w), r.subtreeFlags = i.subtreeFlags & 14680064), p !== null ? s = un(p, s) : (s = _n(s, u, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, u = e.child.memoizedState, u = u === null ? zs(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, s.memoizedState = u, s.childLanes = e.childLanes & ~n, t.memoizedState = Ts, r;
    }
    return s = e.child, e = s.sibling, r = un(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Ps(e, t) {
    return t = Xi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Ai(e, t, n, r) {
    return r !== null && is(r), Qn(t, e.child, null, n), e = Ps(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pf(e, t, n, r, i, s, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Cs(Error(o(422))), Ai(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Xi({ mode: "visible", children: r.children }, i, 0, null), s = _n(s, i, u, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Qn(t, e.child, null, u), t.child.memoizedState = zs(u), t.memoizedState = Ts, s);
    if ((t.mode & 1) === 0) return Ai(e, t, u, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var p = r.dgst;
      return r = p, s = Error(o(419)), r = Cs(s, r, void 0), Ai(e, t, u, r);
    }
    if (p = (u & e.childLanes) !== 0, lt || p) {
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
        i = (i & (r.suspendedLanes | u)) !== 0 ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, Ht(e, i), Tt(r, e, i, -1));
      }
      return Ks(), r = Cs(Error(o(421))), Ai(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Wf.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, ft = qt(i.nextSibling), dt = t, Le = !0, Ct = null, e !== null && (gt[vt++] = $t, gt[vt++] = Ot, gt[vt++] = xn, $t = e.id, Ot = e.overflow, xn = t), t = Ps(t, r.children), t.flags |= 4096, t);
  }
  function Fc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), as(e.return, t, n);
  }
  function Ms(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
  }
  function $c(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, s = r.tail;
    if (tt(e, t, r.children, n), r = Ie.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Fc(e, n, t);
        else if (e.tag === 19) Fc(e, n, t);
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
    if (Te(Ie, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && zi(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Ms(t, !1, i, n, s);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && zi(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Ms(t, !0, n, null, s);
        break;
      case "together":
        Ms(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Fi(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Bt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = un(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = un(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Mf(e, t, n) {
    switch (t.tag) {
      case 3:
        Dc(t), Vn();
        break;
      case 5:
        Ja(t);
        break;
      case 1:
        it(t.type) && wi(t);
        break;
      case 4:
        ds(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Te(Ei, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Te(Ie, Ie.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ac(e, t, n) : (Te(Ie, Ie.current & 1), e = Bt(e, t, n), e !== null ? e.sibling : null);
        Te(Ie, Ie.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return $c(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Te(Ie, Ie.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Mc(e, t, n);
    }
    return Bt(e, t, n);
  }
  var Oc, Ls, Hc, Uc;
  Oc = function(e, t) {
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
  }, Ls = function() {
  }, Hc = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, kn(Lt.current);
      var s = null;
      switch (n) {
        case "input":
          i = B(e, i), r = B(e, r), s = [];
          break;
        case "select":
          i = _({}, i, { value: void 0 }), r = _({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          i = dl(e, i), r = dl(e, r), s = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = vi);
      }
      hl(n, r);
      var u;
      n = null;
      for (T in i) if (!r.hasOwnProperty(T) && i.hasOwnProperty(T) && i[T] != null) if (T === "style") {
        var p = i[T];
        for (u in p) p.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (d.hasOwnProperty(T) ? s || (s = []) : (s = s || []).push(T, null));
      for (T in r) {
        var w = r[T];
        if (p = i != null ? i[T] : void 0, r.hasOwnProperty(T) && w !== p && (w != null || p != null)) if (T === "style") if (p) {
          for (u in p) !p.hasOwnProperty(u) || w && w.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in w) w.hasOwnProperty(u) && p[u] !== w[u] && (n || (n = {}), n[u] = w[u]);
        } else n || (s || (s = []), s.push(
          T,
          n
        )), n = w;
        else T === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, p = p ? p.__html : void 0, w != null && p !== w && (s = s || []).push(T, w)) : T === "children" ? typeof w != "string" && typeof w != "number" || (s = s || []).push(T, "" + w) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (d.hasOwnProperty(T) ? (w != null && T === "onScroll" && Pe("scroll", e), s || p === w || (s = [])) : (s = s || []).push(T, w));
      }
      n && (s = s || []).push("style", n);
      var T = s;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, Uc = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Ar(e, t) {
    if (!Le) switch (e.tailMode) {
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
  function Lf(e, t, n) {
    var r = t.pendingProps;
    switch (ts(t), t.tag) {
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
        return it(t.type) && yi(), Je(t), null;
      case 3:
        return r = t.stateNode, Yn(), Me(rt), Me(Ze), ps(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ni(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ct !== null && (Ws(Ct), Ct = null))), Ls(e, t), Je(t), null;
      case 5:
        fs(t);
        var i = kn(Mr.current);
        if (n = t.type, e !== null && t.stateNode != null) Hc(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(o(166));
            return Je(t), null;
          }
          if (e = kn(Lt.current), Ni(t)) {
            r = t.stateNode, n = t.type;
            var s = t.memoizedProps;
            switch (r[Mt] = t, r[_r] = s, e = (t.mode & 1) !== 0, n) {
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
                for (i = 0; i < Nr.length; i++) Pe(Nr[i], r);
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
                ye(r, s), Pe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, Pe("invalid", r);
                break;
              case "textarea":
                Co(r, s), Pe("invalid", r);
            }
            hl(n, s), i = null;
            for (var u in s) if (s.hasOwnProperty(u)) {
              var p = s[u];
              u === "children" ? typeof p == "string" ? r.textContent !== p && (s.suppressHydrationWarning !== !0 && gi(r.textContent, p, e), i = ["children", p]) : typeof p == "number" && r.textContent !== "" + p && (s.suppressHydrationWarning !== !0 && gi(
                r.textContent,
                p,
                e
              ), i = ["children", "" + p]) : d.hasOwnProperty(u) && p != null && u === "onScroll" && Pe("scroll", r);
            }
            switch (n) {
              case "input":
                He(r), mt(r, s, !0);
                break;
              case "textarea":
                He(r), _o(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = vi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = bo(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Mt] = t, e[_r] = r, Oc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = pl(n, r), n) {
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
                  for (i = 0; i < Nr.length; i++) Pe(Nr[i], e);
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
                  ye(e, r), i = B(e, r), Pe("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = _({}, r, { value: void 0 }), Pe("invalid", e);
                  break;
                case "textarea":
                  Co(e, r), i = dl(e, r), Pe("invalid", e);
                  break;
                default:
                  i = r;
              }
              hl(n, i), p = i;
              for (s in p) if (p.hasOwnProperty(s)) {
                var w = p[s];
                s === "style" ? Po(e, w) : s === "dangerouslySetInnerHTML" ? (w = w ? w.__html : void 0, w != null && To(e, w)) : s === "children" ? typeof w == "string" ? (n !== "textarea" || w !== "") && lr(e, w) : typeof w == "number" && lr(e, "" + w) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (d.hasOwnProperty(s) ? w != null && s === "onScroll" && Pe("scroll", e) : w != null && Ce(e, s, w, u));
              }
              switch (n) {
                case "input":
                  He(e), mt(e, r, !1);
                  break;
                case "textarea":
                  He(e), _o(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + te(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? zn(e, !!r.multiple, s, !1) : r.defaultValue != null && zn(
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
        return Je(t), null;
      case 6:
        if (e && t.stateNode != null) Uc(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
          if (n = kn(Mr.current), kn(Lt.current), Ni(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Mt] = t, (s = r.nodeValue !== n) && (e = dt, e !== null)) switch (e.tag) {
              case 3:
                gi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && gi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Mt] = t, t.stateNode = r;
        }
        return Je(t), null;
      case 13:
        if (Me(Ie), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Le && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Va(), Vn(), t.flags |= 98560, s = !1;
          else if (s = Ni(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(o(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(o(317));
              s[Mt] = t;
            } else Vn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), s = !1;
          } else Ct !== null && (Ws(Ct), Ct = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ie.current & 1) !== 0 ? Be === 0 && (Be = 3) : Ks())), t.updateQueue !== null && (t.flags |= 4), Je(t), null);
      case 4:
        return Yn(), Ls(e, t), e === null && Cr(t.stateNode.containerInfo), Je(t), null;
      case 10:
        return os(t.type._context), Je(t), null;
      case 17:
        return it(t.type) && yi(), Je(t), null;
      case 19:
        if (Me(Ie), s = t.memoizedState, s === null) return Je(t), null;
        if (r = (t.flags & 128) !== 0, u = s.rendering, u === null) if (r) Ar(s, !1);
        else {
          if (Be !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = zi(e), u !== null) {
              for (t.flags |= 128, Ar(s, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, u = s.alternate, u === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = u.childLanes, s.lanes = u.lanes, s.child = u.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = u.memoizedProps, s.memoizedState = u.memoizedState, s.updateQueue = u.updateQueue, s.type = u.type, e = u.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Te(Ie, Ie.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && Ae() > Jn && (t.flags |= 128, r = !0, Ar(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = zi(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ar(s, !0), s.tail === null && s.tailMode === "hidden" && !u.alternate && !Le) return Je(t), null;
          } else 2 * Ae() - s.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, Ar(s, !1), t.lanes = 4194304);
          s.isBackwards ? (u.sibling = t.child, t.child = u) : (n = s.last, n !== null ? n.sibling = u : t.child = u, s.last = u);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = Ae(), t.sibling = null, n = Ie.current, Te(Ie, r ? n & 1 | 2 : n & 1), t) : (Je(t), null);
      case 22:
      case 23:
        return Qs(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function If(e, t) {
    switch (ts(t), t.tag) {
      case 1:
        return it(t.type) && yi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(), Me(rt), Me(Ze), ps(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return fs(t), null;
      case 13:
        if (Me(Ie), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Me(Ie), null;
      case 4:
        return Yn(), null;
      case 10:
        return os(t.type._context), null;
      case 22:
      case 23:
        return Qs(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var $i = !1, et = !1, Df = typeof WeakSet == "function" ? WeakSet : Set, Q = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Re(e, t, r);
    }
    else n.current = null;
  }
  function Is(e, t, n) {
    try {
      n();
    } catch (r) {
      Re(e, t, r);
    }
  }
  var Bc = !1;
  function Rf(e, t) {
    if (Ql = li, e = ka(), Fl(e)) {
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
          var u = 0, p = -1, w = -1, T = 0, D = 0, A = e, I = null;
          t: for (; ; ) {
            for (var V; A !== n || i !== 0 && A.nodeType !== 3 || (p = u + i), A !== s || r !== 0 && A.nodeType !== 3 || (w = u + r), A.nodeType === 3 && (u += A.nodeValue.length), (V = A.firstChild) !== null; )
              I = A, A = V;
            for (; ; ) {
              if (A === e) break t;
              if (I === n && ++T === i && (p = u), I === s && ++D === r && (w = u), (V = A.nextSibling) !== null) break;
              A = I, I = A.parentNode;
            }
            A = V;
          }
          n = p === -1 || w === -1 ? null : { start: p, end: w };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Kl = { focusedElem: e, selectionRange: n }, li = !1, Q = t; Q !== null; ) if (t = Q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Q = e;
    else for (; Q !== null; ) {
      t = Q;
      try {
        var G = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (G !== null) {
              var Y = G.memoizedProps, Fe = G.memoizedState, E = t.stateNode, j = E.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Et(t.type, Y), Fe);
              E.__reactInternalSnapshotBeforeUpdate = j;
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
            throw Error(o(163));
        }
      } catch (F) {
        Re(t, t.return, F);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Q = e;
        break;
      }
      Q = t.return;
    }
    return G = Bc, Bc = !1, G;
  }
  function Fr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var s = i.destroy;
          i.destroy = void 0, s !== void 0 && Is(t, n, s);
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
  function Ds(e) {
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
  function Wc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Wc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[_r], delete t[Zl], delete t[xf], delete t[yf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Vc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Qc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Vc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Rs(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vi));
    else if (r !== 4 && (e = e.child, e !== null)) for (Rs(e, t, n), e = e.sibling; e !== null; ) Rs(e, t, n), e = e.sibling;
  }
  function As(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (As(e, t, n), e = e.sibling; e !== null; ) As(e, t, n), e = e.sibling;
  }
  var Ke = null, _t = !1;
  function ln(e, t, n) {
    for (n = n.child; n !== null; ) Kc(e, t, n), n = n.sibling;
  }
  function Kc(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(Jr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        et || Zn(n, t);
      case 6:
        var r = Ke, i = _t;
        Ke = null, ln(e, t, n), Ke = r, _t = i, Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ke.removeChild(n.stateNode));
        break;
      case 18:
        Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? Xl(e.parentNode, n) : e.nodeType === 1 && Xl(e, n), gr(e)) : Xl(Ke, n.stateNode));
        break;
      case 4:
        r = Ke, i = _t, Ke = n.stateNode.containerInfo, _t = !0, ln(e, t, n), Ke = r, _t = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!et && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var s = i, u = s.destroy;
            s = s.tag, u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && Is(n, t, u), i = i.next;
          } while (i !== r);
        }
        ln(e, t, n);
        break;
      case 1:
        if (!et && (Zn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (p) {
          Re(n, t, p);
        }
        ln(e, t, n);
        break;
      case 21:
        ln(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (et = (r = et) || n.memoizedState !== null, ln(e, t, n), et = r) : ln(e, t, n);
        break;
      default:
        ln(e, t, n);
    }
  }
  function Gc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Df()), t.forEach(function(r) {
        var i = Vf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e, u = t, p = u;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 5:
              Ke = p.stateNode, _t = !1;
              break e;
            case 3:
              Ke = p.stateNode.containerInfo, _t = !0;
              break e;
            case 4:
              Ke = p.stateNode.containerInfo, _t = !0;
              break e;
          }
          p = p.return;
        }
        if (Ke === null) throw Error(o(160));
        Kc(s, u, i), Ke = null, _t = !1;
        var w = i.alternate;
        w !== null && (w.return = null), i.return = null;
      } catch (T) {
        Re(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Yc(t, e), t = t.sibling;
  }
  function Yc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (bt(t, e), Dt(e), r & 4) {
          try {
            Fr(3, e, e.return), Oi(3, e);
          } catch (Y) {
            Re(e, e.return, Y);
          }
          try {
            Fr(5, e, e.return);
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 1:
        bt(t, e), Dt(e), r & 512 && n !== null && Zn(n, n.return);
        break;
      case 5:
        if (bt(t, e), Dt(e), r & 512 && n !== null && Zn(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            lr(i, "");
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var s = e.memoizedProps, u = n !== null ? n.memoizedProps : s, p = e.type, w = e.updateQueue;
          if (e.updateQueue = null, w !== null) try {
            p === "input" && s.type === "radio" && s.name != null && be(i, s), pl(p, u);
            var T = pl(p, s);
            for (u = 0; u < w.length; u += 2) {
              var D = w[u], A = w[u + 1];
              D === "style" ? Po(i, A) : D === "dangerouslySetInnerHTML" ? To(i, A) : D === "children" ? lr(i, A) : Ce(i, D, A, T);
            }
            switch (p) {
              case "input":
                we(i, s);
                break;
              case "textarea":
                Eo(i, s);
                break;
              case "select":
                var I = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var V = s.value;
                V != null ? zn(i, !!s.multiple, V, !1) : I !== !!s.multiple && (s.defaultValue != null ? zn(
                  i,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : zn(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[_r] = s;
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 6:
        if (bt(t, e), Dt(e), r & 4) {
          if (e.stateNode === null) throw Error(o(162));
          i = e.stateNode, s = e.memoizedProps;
          try {
            i.nodeValue = s;
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (bt(t, e), Dt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          gr(t.containerInfo);
        } catch (Y) {
          Re(e, e.return, Y);
        }
        break;
      case 4:
        bt(t, e), Dt(e);
        break;
      case 13:
        bt(t, e), Dt(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Os = Ae())), r & 4 && Gc(e);
        break;
      case 22:
        if (D = n !== null && n.memoizedState !== null, e.mode & 1 ? (et = (T = et) || D, bt(t, e), et = T) : bt(t, e), Dt(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !D && (e.mode & 1) !== 0) for (Q = e, D = e.child; D !== null; ) {
            for (A = Q = D; Q !== null; ) {
              switch (I = Q, V = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fr(4, I, I.return);
                  break;
                case 1:
                  Zn(I, I.return);
                  var G = I.stateNode;
                  if (typeof G.componentWillUnmount == "function") {
                    r = I, n = I.return;
                    try {
                      t = r, G.props = t.memoizedProps, G.state = t.memoizedState, G.componentWillUnmount();
                    } catch (Y) {
                      Re(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  Zn(I, I.return);
                  break;
                case 22:
                  if (I.memoizedState !== null) {
                    qc(A);
                    continue;
                  }
              }
              V !== null ? (V.return = I, Q = V) : qc(A);
            }
            D = D.sibling;
          }
          e: for (D = null, A = e; ; ) {
            if (A.tag === 5) {
              if (D === null) {
                D = A;
                try {
                  i = A.stateNode, T ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (p = A.stateNode, w = A.memoizedProps.style, u = w != null && w.hasOwnProperty("display") ? w.display : null, p.style.display = zo("display", u));
                } catch (Y) {
                  Re(e, e.return, Y);
                }
              }
            } else if (A.tag === 6) {
              if (D === null) try {
                A.stateNode.nodeValue = T ? "" : A.memoizedProps;
              } catch (Y) {
                Re(e, e.return, Y);
              }
            } else if ((A.tag !== 22 && A.tag !== 23 || A.memoizedState === null || A === e) && A.child !== null) {
              A.child.return = A, A = A.child;
              continue;
            }
            if (A === e) break e;
            for (; A.sibling === null; ) {
              if (A.return === null || A.return === e) break e;
              D === A && (D = null), A = A.return;
            }
            D === A && (D = null), A.sibling.return = A.return, A = A.sibling;
          }
        }
        break;
      case 19:
        bt(t, e), Dt(e), r & 4 && Gc(e);
        break;
      case 21:
        break;
      default:
        bt(
          t,
          e
        ), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Vc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (lr(i, ""), r.flags &= -33);
            var s = Qc(e);
            As(e, s, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, p = Qc(e);
            Rs(e, p, u);
            break;
          default:
            throw Error(o(161));
        }
      } catch (w) {
        Re(e, e.return, w);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Af(e, t, n) {
    Q = e, Xc(e);
  }
  function Xc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; Q !== null; ) {
      var i = Q, s = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || $i;
        if (!u) {
          var p = i.alternate, w = p !== null && p.memoizedState !== null || et;
          p = $i;
          var T = et;
          if ($i = u, (et = w) && !T) for (Q = i; Q !== null; ) u = Q, w = u.child, u.tag === 22 && u.memoizedState !== null ? Jc(i) : w !== null ? (w.return = u, Q = w) : Jc(i);
          for (; s !== null; ) Q = s, Xc(s), s = s.sibling;
          Q = i, $i = p, et = T;
        }
        Zc(e);
      } else (i.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = i, Q = s) : Zc(e);
    }
  }
  function Zc(e) {
    for (; Q !== null; ) {
      var t = Q;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              et || Oi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !et) if (n === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? n.memoizedProps : Et(t.type, n.memoizedProps);
                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && qa(t, s, r);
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
                qa(t, u, n);
              }
              break;
            case 5:
              var p = t.stateNode;
              if (n === null && t.flags & 4) {
                n = p;
                var w = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    w.autoFocus && n.focus();
                    break;
                  case "img":
                    w.src && (n.src = w.src);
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
                  var D = T.memoizedState;
                  if (D !== null) {
                    var A = D.dehydrated;
                    A !== null && gr(A);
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
              throw Error(o(163));
          }
          et || t.flags & 512 && Ds(t);
        } catch (I) {
          Re(t, t.return, I);
        }
      }
      if (t === e) {
        Q = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, Q = n;
        break;
      }
      Q = t.return;
    }
  }
  function qc(e) {
    for (; Q !== null; ) {
      var t = Q;
      if (t === e) {
        Q = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, Q = n;
        break;
      }
      Q = t.return;
    }
  }
  function Jc(e) {
    for (; Q !== null; ) {
      var t = Q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Oi(4, t);
            } catch (w) {
              Re(t, n, w);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (w) {
                Re(t, i, w);
              }
            }
            var s = t.return;
            try {
              Ds(t);
            } catch (w) {
              Re(t, s, w);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Ds(t);
            } catch (w) {
              Re(t, u, w);
            }
        }
      } catch (w) {
        Re(t, t.return, w);
      }
      if (t === e) {
        Q = null;
        break;
      }
      var p = t.sibling;
      if (p !== null) {
        p.return = t.return, Q = p;
        break;
      }
      Q = t.return;
    }
  }
  var Ff = Math.ceil, Hi = Se.ReactCurrentDispatcher, Fs = Se.ReactCurrentOwner, wt = Se.ReactCurrentBatchConfig, ke = 0, Ve = null, $e = null, Ge = 0, ht = 0, qn = Jt(0), Be = 0, $r = null, Sn = 0, Ui = 0, $s = 0, Or = null, st = null, Os = 0, Jn = 1 / 0, Wt = null, Bi = !1, Hs = null, sn = null, Wi = !1, on = null, Vi = 0, Hr = 0, Us = null, Qi = -1, Ki = 0;
  function nt() {
    return (ke & 6) !== 0 ? Ae() : Qi !== -1 ? Qi : Qi = Ae();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (ke & 2) !== 0 && Ge !== 0 ? Ge & -Ge : kf.transition !== null ? (Ki === 0 && (Ki = Qo()), Ki) : (e = Ne, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ta(e.type)), e);
  }
  function Tt(e, t, n, r) {
    if (50 < Hr) throw Hr = 0, Us = null, Error(o(185));
    dr(e, n, r), ((ke & 2) === 0 || e !== Ve) && (e === Ve && ((ke & 2) === 0 && (Ui |= n), Be === 4 && cn(e, Ge)), ot(e, r), n === 1 && ke === 0 && (t.mode & 1) === 0 && (Jn = Ae() + 500, ki && tn()));
  }
  function ot(e, t) {
    var n = e.callbackNode;
    wd(e, t);
    var r = ni(e, e === Ve ? Ge : 0);
    if (r === 0) n !== null && Bo(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Bo(n), t === 1) e.tag === 0 ? wf(tu.bind(null, e)) : Oa(tu.bind(null, e)), gf(function() {
        (ke & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Ko(r)) {
          case 1:
            n = kl;
            break;
          case 4:
            n = Wo;
            break;
          case 16:
            n = qr;
            break;
          case 536870912:
            n = Vo;
            break;
          default:
            n = qr;
        }
        n = cu(n, eu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function eu(e, t) {
    if (Qi = -1, Ki = 0, (ke & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = ni(e, e === Ve ? Ge : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Gi(e, r);
    else {
      t = r;
      var i = ke;
      ke |= 2;
      var s = ru();
      (Ve !== e || Ge !== t) && (Wt = null, Jn = Ae() + 500, Cn(e, t));
      do
        try {
          Hf();
          break;
        } catch (p) {
          nu(e, p);
        }
      while (!0);
      ss(), Hi.current = s, ke = i, $e !== null ? t = 0 : (Ve = null, Ge = 0, t = Be);
    }
    if (t !== 0) {
      if (t === 2 && (i = jl(e), i !== 0 && (r = i, t = Bs(e, i))), t === 1) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
      if (t === 6) cn(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !$f(i) && (t = Gi(e, r), t === 2 && (s = jl(e), s !== 0 && (r = s, t = Bs(e, s))), t === 1)) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            En(e, st, Wt);
            break;
          case 3:
            if (cn(e, r), (r & 130023424) === r && (t = Os + 500 - Ae(), 10 < t)) {
              if (ni(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                nt(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = Yl(En.bind(null, e, st, Wt), t);
              break;
            }
            En(e, st, Wt);
            break;
          case 4:
            if (cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var u = 31 - St(r);
              s = 1 << u, u = t[u], u > i && (i = u), r &= ~s;
            }
            if (r = i, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ff(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Yl(En.bind(null, e, st, Wt), r);
              break;
            }
            En(e, st, Wt);
            break;
          case 5:
            En(e, st, Wt);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return ot(e, Ae()), e.callbackNode === n ? eu.bind(null, e) : null;
  }
  function Bs(e, t) {
    var n = Or;
    return e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256), e = Gi(e, t), e !== 2 && (t = st, st = n, t !== null && Ws(t)), e;
  }
  function Ws(e) {
    st === null ? st = e : st.push.apply(st, e);
  }
  function $f(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], s = i.getSnapshot;
          i = i.value;
          try {
            if (!Nt(s(), i)) return !1;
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
    for (t &= ~$s, t &= ~Ui, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - St(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function tu(e) {
    if ((ke & 6) !== 0) throw Error(o(327));
    er();
    var t = ni(e, 0);
    if ((t & 1) === 0) return ot(e, Ae()), null;
    var n = Gi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = jl(e);
      r !== 0 && (t = r, n = Bs(e, r));
    }
    if (n === 1) throw n = $r, Cn(e, 0), cn(e, t), ot(e, Ae()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, st, Wt), ot(e, Ae()), null;
  }
  function Vs(e, t) {
    var n = ke;
    ke |= 1;
    try {
      return e(t);
    } finally {
      ke = n, ke === 0 && (Jn = Ae() + 500, ki && tn());
    }
  }
  function Nn(e) {
    on !== null && on.tag === 0 && (ke & 6) === 0 && er();
    var t = ke;
    ke |= 1;
    var n = wt.transition, r = Ne;
    try {
      if (wt.transition = null, Ne = 1, e) return e();
    } finally {
      Ne = r, wt.transition = n, ke = t, (ke & 6) === 0 && tn();
    }
  }
  function Qs() {
    ht = qn.current, Me(qn);
  }
  function Cn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, mf(n)), $e !== null) for (n = $e.return; n !== null; ) {
      var r = n;
      switch (ts(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && yi();
          break;
        case 3:
          Yn(), Me(rt), Me(Ze), ps();
          break;
        case 5:
          fs(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          Me(Ie);
          break;
        case 19:
          Me(Ie);
          break;
        case 10:
          os(r.type._context);
          break;
        case 22:
        case 23:
          Qs();
      }
      n = n.return;
    }
    if (Ve = e, $e = e = un(e.current, null), Ge = ht = t, Be = 0, $r = null, $s = Ui = Sn = 0, st = Or = null, wn !== null) {
      for (t = 0; t < wn.length; t++) if (n = wn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var i = r.next, s = n.pending;
        if (s !== null) {
          var u = s.next;
          s.next = i, r.next = u;
        }
        n.pending = r;
      }
      wn = null;
    }
    return e;
  }
  function nu(e, t) {
    do {
      var n = $e;
      try {
        if (ss(), Pi.current = Di, Mi) {
          for (var r = De.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Mi = !1;
        }
        if (jn = 0, We = Ue = De = null, Lr = !1, Ir = 0, Fs.current = null, n === null || n.return === null) {
          Be = 1, $r = t, $e = null;
          break;
        }
        e: {
          var s = e, u = n.return, p = n, w = t;
          if (t = Ge, p.flags |= 32768, w !== null && typeof w == "object" && typeof w.then == "function") {
            var T = w, D = p, A = D.tag;
            if ((D.mode & 1) === 0 && (A === 0 || A === 11 || A === 15)) {
              var I = D.alternate;
              I ? (D.updateQueue = I.updateQueue, D.memoizedState = I.memoizedState, D.lanes = I.lanes) : (D.updateQueue = null, D.memoizedState = null);
            }
            var V = _c(u);
            if (V !== null) {
              V.flags &= -257, bc(V, u, p, s, t), V.mode & 1 && Ec(s, T, t), t = V, w = T;
              var G = t.updateQueue;
              if (G === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(w), t.updateQueue = Y;
              } else G.add(w);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ec(s, T, t), Ks();
                break e;
              }
              w = Error(o(426));
            }
          } else if (Le && p.mode & 1) {
            var Fe = _c(u);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), bc(Fe, u, p, s, t), is(Xn(w, p));
              break e;
            }
          }
          s = w = Xn(w, p), Be !== 4 && (Be = 2), Or === null ? Or = [s] : Or.push(s), s = u;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var E = Nc(s, w, t);
                Za(s, E);
                break e;
              case 1:
                p = w;
                var j = s.type, b = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof j.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (sn === null || !sn.has(b)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var F = Cc(s, p, t);
                  Za(s, F);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        lu(n);
      } catch (Z) {
        t = Z, $e === n && n !== null && ($e = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ru() {
    var e = Hi.current;
    return Hi.current = Di, e === null ? Di : e;
  }
  function Ks() {
    (Be === 0 || Be === 3 || Be === 2) && (Be = 4), Ve === null || (Sn & 268435455) === 0 && (Ui & 268435455) === 0 || cn(Ve, Ge);
  }
  function Gi(e, t) {
    var n = ke;
    ke |= 2;
    var r = ru();
    (Ve !== e || Ge !== t) && (Wt = null, Cn(e, t));
    do
      try {
        Of();
        break;
      } catch (i) {
        nu(e, i);
      }
    while (!0);
    if (ss(), ke = n, Hi.current = r, $e !== null) throw Error(o(261));
    return Ve = null, Ge = 0, Be;
  }
  function Of() {
    for (; $e !== null; ) iu($e);
  }
  function Hf() {
    for (; $e !== null && !dd(); ) iu($e);
  }
  function iu(e) {
    var t = au(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? lu(e) : $e = t, Fs.current = null;
  }
  function lu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Lf(n, t, ht), n !== null) {
          $e = n;
          return;
        }
      } else {
        if (n = If(n, t), n !== null) {
          n.flags &= 32767, $e = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Be = 6, $e = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        $e = t;
        return;
      }
      $e = t = e;
    } while (t !== null);
    Be === 0 && (Be = 5);
  }
  function En(e, t, n) {
    var r = Ne, i = wt.transition;
    try {
      wt.transition = null, Ne = 1, Uf(e, t, n, r);
    } finally {
      wt.transition = i, Ne = r;
    }
    return null;
  }
  function Uf(e, t, n, r) {
    do
      er();
    while (on !== null);
    if ((ke & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (kd(e, s), e === Ve && ($e = Ve = null, Ge = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Wi || (Wi = !0, cu(qr, function() {
      return er(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = wt.transition, wt.transition = null;
      var u = Ne;
      Ne = 1;
      var p = ke;
      ke |= 4, Fs.current = null, Rf(e, n), Yc(n, e), af(Kl), li = !!Ql, Kl = Ql = null, e.current = n, Af(n), fd(), ke = p, Ne = u, wt.transition = s;
    } else e.current = n;
    if (Wi && (Wi = !1, on = e, Vi = i), s = e.pendingLanes, s === 0 && (sn = null), md(n.stateNode), ot(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Bi) throw Bi = !1, e = Hs, Hs = null, e;
    return (Vi & 1) !== 0 && e.tag !== 0 && er(), s = e.pendingLanes, (s & 1) !== 0 ? e === Us ? Hr++ : (Hr = 0, Us = e) : Hr = 0, tn(), null;
  }
  function er() {
    if (on !== null) {
      var e = Ko(Vi), t = wt.transition, n = Ne;
      try {
        if (wt.transition = null, Ne = 16 > e ? 16 : e, on === null) var r = !1;
        else {
          if (e = on, on = null, Vi = 0, (ke & 6) !== 0) throw Error(o(331));
          var i = ke;
          for (ke |= 4, Q = e.current; Q !== null; ) {
            var s = Q, u = s.child;
            if ((Q.flags & 16) !== 0) {
              var p = s.deletions;
              if (p !== null) {
                for (var w = 0; w < p.length; w++) {
                  var T = p[w];
                  for (Q = T; Q !== null; ) {
                    var D = Q;
                    switch (D.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fr(8, D, s);
                    }
                    var A = D.child;
                    if (A !== null) A.return = D, Q = A;
                    else for (; Q !== null; ) {
                      D = Q;
                      var I = D.sibling, V = D.return;
                      if (Wc(D), D === T) {
                        Q = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = V, Q = I;
                        break;
                      }
                      Q = V;
                    }
                  }
                }
                var G = s.alternate;
                if (G !== null) {
                  var Y = G.child;
                  if (Y !== null) {
                    G.child = null;
                    do {
                      var Fe = Y.sibling;
                      Y.sibling = null, Y = Fe;
                    } while (Y !== null);
                  }
                }
                Q = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && u !== null) u.return = s, Q = u;
            else e: for (; Q !== null; ) {
              if (s = Q, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Fr(9, s, s.return);
              }
              var E = s.sibling;
              if (E !== null) {
                E.return = s.return, Q = E;
                break e;
              }
              Q = s.return;
            }
          }
          var j = e.current;
          for (Q = j; Q !== null; ) {
            u = Q;
            var b = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && b !== null) b.return = u, Q = b;
            else e: for (u = j; Q !== null; ) {
              if (p = Q, (p.flags & 2048) !== 0) try {
                switch (p.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Oi(9, p);
                }
              } catch (Z) {
                Re(p, p.return, Z);
              }
              if (p === u) {
                Q = null;
                break e;
              }
              var F = p.sibling;
              if (F !== null) {
                F.return = p.return, Q = F;
                break e;
              }
              Q = p.return;
            }
          }
          if (ke = i, tn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(Jr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ne = n, wt.transition = t;
      }
    }
    return !1;
  }
  function su(e, t, n) {
    t = Xn(n, t), t = Nc(e, t, 1), e = rn(e, t, 1), t = nt(), e !== null && (dr(e, 1, t), ot(e, t));
  }
  function Re(e, t, n) {
    if (e.tag === 3) su(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        su(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (sn === null || !sn.has(r))) {
          e = Xn(n, e), e = Cc(t, e, 1), t = rn(t, e, 1), e = nt(), t !== null && (dr(t, 1, e), ot(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Bf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & n, Ve === e && (Ge & n) === n && (Be === 4 || Be === 3 && (Ge & 130023424) === Ge && 500 > Ae() - Os ? Cn(e, 0) : $s |= n), ot(e, t);
  }
  function ou(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ti, ti <<= 1, (ti & 130023424) === 0 && (ti = 4194304)));
    var n = nt();
    e = Ht(e, t), e !== null && (dr(e, t, n), ot(e, n));
  }
  function Wf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ou(e, n);
  }
  function Vf(e, t) {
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
        throw Error(o(314));
    }
    r !== null && r.delete(t), ou(e, n);
  }
  var au;
  au = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || rt.current) lt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return lt = !1, Mf(e, t, n);
      lt = (e.flags & 131072) !== 0;
    }
    else lt = !1, Le && (t.flags & 1048576) !== 0 && Ha(t, Si, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Fi(e, t), e = t.pendingProps;
        var i = Un(t, Ze.current);
        Gn(t, n), i = vs(null, t, r, e, i, n);
        var s = xs();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, it(r) ? (s = !0, wi(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, us(t), i.updater = Ri, t.stateNode = i, i._reactInternals = t, Ns(t, r, e, n), t = bs(null, t, r, !0, s, n)) : (t.tag = 0, Le && s && es(t), tt(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Fi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Kf(r), e = Et(r, e), i) {
            case 0:
              t = _s(null, t, r, e, n);
              break e;
            case 1:
              t = Ic(null, t, r, e, n);
              break e;
            case 11:
              t = Tc(null, t, r, e, n);
              break e;
            case 14:
              t = zc(null, t, r, Et(r.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Et(r, i), _s(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Et(r, i), Ic(e, t, r, i, n);
      case 3:
        e: {
          if (Dc(t), e === null) throw Error(o(387));
          r = t.pendingProps, s = t.memoizedState, i = s.element, Xa(e, t), Ti(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            i = Xn(Error(o(423)), t), t = Rc(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Xn(Error(o(424)), t), t = Rc(e, t, r, n, i);
            break e;
          } else for (ft = qt(t.stateNode.containerInfo.firstChild), dt = t, Le = !0, Ct = null, n = Ga(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Vn(), r === i) {
              t = Bt(e, t, n);
              break e;
            }
            tt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ja(t), e === null && rs(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, u = i.children, Gl(r, i) ? u = null : s !== null && Gl(r, s) && (t.flags |= 32), Lc(e, t), tt(e, t, u, n), t.child;
      case 6:
        return e === null && rs(t), null;
      case 13:
        return Ac(e, t, n);
      case 4:
        return ds(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : tt(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Et(r, i), Tc(e, t, r, i, n);
      case 7:
        return tt(e, t, t.pendingProps, n), t.child;
      case 8:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, u = i.value, Te(Ei, r._currentValue), r._currentValue = u, s !== null) if (Nt(s.value, u)) {
            if (s.children === i.children && !rt.current) {
              t = Bt(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var p = s.dependencies;
            if (p !== null) {
              u = s.child;
              for (var w = p.firstContext; w !== null; ) {
                if (w.context === r) {
                  if (s.tag === 1) {
                    w = Ut(-1, n & -n), w.tag = 2;
                    var T = s.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var D = T.pending;
                      D === null ? w.next = w : (w.next = D.next, D.next = w), T.pending = w;
                    }
                  }
                  s.lanes |= n, w = s.alternate, w !== null && (w.lanes |= n), as(
                    s.return,
                    n,
                    t
                  ), p.lanes |= n;
                  break;
                }
                w = w.next;
              }
            } else if (s.tag === 10) u = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (u = s.return, u === null) throw Error(o(341));
              u.lanes |= n, p = u.alternate, p !== null && (p.lanes |= n), as(u, n, t), u = s.sibling;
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
        return i = t.type, r = t.pendingProps.children, Gn(t, n), i = xt(i), r = r(i), t.flags |= 1, tt(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = Et(r, t.pendingProps), i = Et(r.type, i), zc(e, t, r, i, n);
      case 15:
        return Pc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Et(r, i), Fi(e, t), t.tag = 1, it(r) ? (e = !0, wi(t)) : e = !1, Gn(t, n), jc(t, r, i), Ns(t, r, i, n), bs(null, t, r, !0, e, n);
      case 19:
        return $c(e, t, n);
      case 22:
        return Mc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function cu(e, t) {
    return Uo(e, t);
  }
  function Qf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function kt(e, t, n, r) {
    return new Qf(e, t, n, r);
  }
  function Gs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Kf(e) {
    if (typeof e == "function") return Gs(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === le) return 11;
      if (e === ce) return 14;
    }
    return 2;
  }
  function un(e, t) {
    var n = e.alternate;
    return n === null ? (n = kt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Yi(e, t, n, r, i, s) {
    var u = 2;
    if (r = e, typeof e == "function") Gs(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case he:
        return _n(n.children, i, s, t);
      case de:
        u = 8, i |= 8;
        break;
      case xe:
        return e = kt(12, n, t, i | 2), e.elementType = xe, e.lanes = s, e;
      case X:
        return e = kt(13, n, t, i), e.elementType = X, e.lanes = s, e;
      case fe:
        return e = kt(19, n, t, i), e.elementType = fe, e.lanes = s, e;
      case me:
        return Xi(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case pe:
            u = 10;
            break e;
          case ue:
            u = 9;
            break e;
          case le:
            u = 11;
            break e;
          case ce:
            u = 14;
            break e;
          case W:
            u = 16, r = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = kt(u, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function _n(e, t, n, r) {
    return e = kt(7, e, r, t), e.lanes = n, e;
  }
  function Xi(e, t, n, r) {
    return e = kt(22, e, r, t), e.elementType = me, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ys(e, t, n) {
    return e = kt(6, e, null, t), e.lanes = n, e;
  }
  function Xs(e, t, n) {
    return t = kt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Gf(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Sl(0), this.expirationTimes = Sl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Sl(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function Zs(e, t, n, r, i, s, u, p, w) {
    return e = new Gf(e, t, n, p, w), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = kt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, us(s), e;
  }
  function Yf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function uu(e) {
    if (!e) return en;
    e = e._reactInternals;
    e: {
      if (mn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (it(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (it(n)) return Fa(e, n, t);
    }
    return t;
  }
  function du(e, t, n, r, i, s, u, p, w) {
    return e = Zs(n, r, !0, e, i, s, u, p, w), e.context = uu(null), n = e.current, r = nt(), i = an(n), s = Ut(r, i), s.callback = t ?? null, rn(n, s, i), e.current.lanes = i, dr(e, i, r), ot(e, r), e;
  }
  function Zi(e, t, n, r) {
    var i = t.current, s = nt(), u = an(i);
    return n = uu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ut(s, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(i, t, u), e !== null && (Tt(e, i, u, s), bi(e, i, u)), u;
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
  function fu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function qs(e, t) {
    fu(e, t), (e = e.alternate) && fu(e, t);
  }
  function Xf() {
    return null;
  }
  var hu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Js(e) {
    this._internalRoot = e;
  }
  Ji.prototype.render = Js.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    Zi(e, t, null, null);
  }, Ji.prototype.unmount = Js.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Nn(function() {
        Zi(null, e, null, null);
      }), t[At] = null;
    }
  };
  function Ji(e) {
    this._internalRoot = e;
  }
  Ji.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Xo();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
      Yt.splice(n, 0, e), n === 0 && Jo(e);
    }
  };
  function eo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function el(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function pu() {
  }
  function Zf(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var T = qi(u);
          s.call(T);
        };
      }
      var u = du(t, r, e, 0, null, !1, !1, "", pu);
      return e._reactRootContainer = u, e[At] = u.current, Cr(e.nodeType === 8 ? e.parentNode : e), Nn(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var p = r;
      r = function() {
        var T = qi(w);
        p.call(T);
      };
    }
    var w = Zs(e, 0, !1, null, null, !1, !1, "", pu);
    return e._reactRootContainer = w, e[At] = w.current, Cr(e.nodeType === 8 ? e.parentNode : e), Nn(function() {
      Zi(t, w, n, r);
    }), w;
  }
  function tl(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
      var u = s;
      if (typeof i == "function") {
        var p = i;
        i = function() {
          var w = qi(u);
          p.call(w);
        };
      }
      Zi(t, u, e, i);
    } else u = Zf(n, t, e, i, r);
    return qi(u);
  }
  Go = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ur(t.pendingLanes);
          n !== 0 && (Nl(t, n | 1), ot(t, Ae()), (ke & 6) === 0 && (Jn = Ae() + 500, tn()));
        }
        break;
      case 13:
        Nn(function() {
          var r = Ht(e, 1);
          if (r !== null) {
            var i = nt();
            Tt(r, e, 1, i);
          }
        }), qs(e, 1);
    }
  }, Cl = function(e) {
    if (e.tag === 13) {
      var t = Ht(e, 134217728);
      if (t !== null) {
        var n = nt();
        Tt(t, e, 134217728, n);
      }
      qs(e, 134217728);
    }
  }, Yo = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = Ht(e, t);
      if (n !== null) {
        var r = nt();
        Tt(n, e, t, r);
      }
      qs(e, t);
    }
  }, Xo = function() {
    return Ne;
  }, Zo = function(e, t) {
    var n = Ne;
    try {
      return Ne = e, t();
    } finally {
      Ne = n;
    }
  }, vl = function(e, t, n) {
    switch (t) {
      case "input":
        if (we(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = xi(r);
              if (!i) throw Error(o(90));
              Xe(r), we(r, i);
            }
          }
        }
        break;
      case "textarea":
        Eo(e, n);
        break;
      case "select":
        t = n.value, t != null && zn(e, !!n.multiple, t, !1);
    }
  }, Do = Vs, Ro = Nn;
  var qf = { usingClientEntryPoint: !1, Events: [br, On, xi, Lo, Io, Vs] }, Ur = { findFiberByHostInstance: gn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Jf = { bundleType: Ur.bundleType, version: Ur.version, rendererPackageName: Ur.rendererPackageName, rendererConfig: Ur.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Se.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Oo(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ur.findFiberByHostInstance || Xf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var nl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!nl.isDisabled && nl.supportsFiber) try {
      Jr = nl.inject(Jf), Pt = nl;
    } catch {
    }
  }
  return at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = qf, at.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!eo(t)) throw Error(o(200));
    return Yf(e, t, null, n);
  }, at.createRoot = function(e, t) {
    if (!eo(e)) throw Error(o(299));
    var n = !1, r = "", i = hu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Zs(e, 1, !1, null, null, n, !1, r, i), e[At] = t.current, Cr(e.nodeType === 8 ? e.parentNode : e), new Js(t);
  }, at.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Oo(t), e = e === null ? null : e.stateNode, e;
  }, at.flushSync = function(e) {
    return Nn(e);
  }, at.hydrate = function(e, t, n) {
    if (!el(t)) throw Error(o(200));
    return tl(null, e, t, !0, n);
  }, at.hydrateRoot = function(e, t, n) {
    if (!eo(e)) throw Error(o(405));
    var r = n != null && n.hydratedSources || null, i = !1, s = "", u = hu;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = du(t, null, e, 1, n ?? null, i, !1, s, u), e[At] = t.current, Cr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new Ji(t);
  }, at.render = function(e, t, n) {
    if (!el(t)) throw Error(o(200));
    return tl(null, e, t, !1, n);
  }, at.unmountComponentAtNode = function(e) {
    if (!el(e)) throw Error(o(40));
    return e._reactRootContainer ? (Nn(function() {
      tl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[At] = null;
      });
    }), !0) : !1;
  }, at.unstable_batchedUpdates = Vs, at.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!el(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return tl(e, t, n, !1, r);
  }, at.version = "18.3.1-next-f1338f8080-20240426", at;
}
var ju;
function ch() {
  if (ju) return ro.exports;
  ju = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (a) {
        console.error(a);
      }
  }
  return c(), ro.exports = ah(), ro.exports;
}
var Su;
function uh() {
  if (Su) return rl;
  Su = 1;
  var c = ch();
  return rl.createRoot = c.createRoot, rl.hydrateRoot = c.hydrateRoot, rl;
}
var dh = uh();
const fh = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}', fo = (c) => `faith.hub.${c}`, Hu = (c) => {
  if (c)
    try {
      return localStorage.getItem(fo(c)) || void 0;
    } catch {
      return;
    }
};
function vo(c, a) {
  try {
    a ? localStorage.setItem(fo(c), a) : localStorage.removeItem(fo(c));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
const Uu = (c) => `faith.device.${c}`, hh = (c) => {
  if (c)
    try {
      return localStorage.getItem(Uu(c)) || void 0;
    } catch {
      return;
    }
};
function ph(c, a) {
  try {
    localStorage.setItem(Uu(c), a);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
const ho = "faith-data-changed", mh = "sensor.house_data_changed";
let so;
function gh(c) {
  var v, d;
  const a = (d = (v = c.states) == null ? void 0 : v[mh]) == null ? void 0 : d.state;
  if (!a || a === "unavailable" || a === so) return;
  const o = so === void 0;
  so = a, o || window.dispatchEvent(new Event(ho));
}
function vh(c, a) {
  return {
    screen: a.screen,
    get user() {
      var o;
      return (o = c()) == null ? void 0 : o.user;
    },
    get dark() {
      var o, v;
      return !!((v = (o = c()) == null ? void 0 : o.themes) != null && v.darkMode);
    },
    call: async (o, v = {}) => {
      const d = c();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = Hu(a.screen), x = hh(a.screen);
      try {
        return await d.callWS({ type: "faith/call", path: o, body: { ...v, ...a.screen ? { screen: a.screen } : {}, ...f ? { hub_session: f } : {}, ...x ? { device_token: x } : {} } });
      } catch (m) {
        throw new Error((m == null ? void 0 : m.message) || (m == null ? void 0 : m.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Wr = (1 + Math.sqrt(5)) / 2, ct = Math.PI * 2, po = (() => {
  const c = Math.hypot(1, Wr), a = [];
  for (const o of [-1, 1]) for (const v of [-Wr, Wr]) a.push([0, o / c, v / c], [o / c, v / c, 0], [v / c, 0, o / c]);
  return a;
})(), xh = (c, a) => (c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2 + (c[2] - a[2]) ** 2, yh = 4 / (1 + Wr * Wr), xo = [];
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) Math.abs(xh(po[c], po[a]) - yh) < 0.01 && xo.push([c, a]);
const Bu = [], oo = (c, a) => xo.some(([o, v]) => o === c && v === a || o === a && v === c);
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) for (let o = a + 1; o < 12; o++) oo(c, a) && oo(a, o) && oo(c, o) && Bu.push([c, a, o]);
const Vr = 7, hn = (c) => {
  const a = Math.sin(c * 127.1 + 311.7) * 43758.5453;
  return a - Math.floor(a);
}, Nu = Array.from({ length: Vr }, (c, a) => ({
  a: [0, 1, 2].map((o) => 0.3 + 0.16 * hn(a * 9 + o)),
  w: [0, 1, 2].map((o) => 0.22 + 0.3 * hn(a * 9 + o + 3)),
  p: [0, 1, 2].map((o) => ct * hn(a * 9 + o + 6)),
  flap: ct * hn(a * 3 + 100)
})), Wu = -1, Qr = [];
for (let c = 0; c < Vr; c++) Qr.push({ a: Wu, b: c, kind: "core", seed: hn(c + 40) });
for (let c = 0; c < Vr; c++) Qr.push({ a: c, b: (c + 1) % Vr, kind: "bee", seed: hn(c + 60) });
for (const [c, a] of [[0, 3], [2, 5], [4, 6]]) Qr.push({ a: c, b: a, kind: "bee", seed: hn(c * 7 + a) });
for (const [c, a] of [[1, 0], [3, 7], [5, 10]]) Qr.push({ a: c, b: a, kind: "shell", seed: hn(c + a * 3) });
const ao = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.02, ticks: 0 },
  { r: 1.66, tiltX: 0.86, tiltZ: 1.02, precess: 0.27, phase: 2.2, width: 0.026, ticks: 0 }
], Cu = ([c, a, o], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c, a * d - o * f, a * f + o * d];
}, Eu = ([c, a, o], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c * d + o * f, a, -c * f + o * d];
}, _u = ([c, a, o], v) => {
  const d = Math.cos(v), f = Math.sin(v);
  return [c * d - a * f, c * f + a * d, o];
}, wh = {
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
}, ze = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`, bu = 2.6, kh = 4, il = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class jh {
  constructor(a, o = {}) {
    Oe(this, "ctx");
    Oe(this, "opts");
    Oe(this, "raf", 0);
    Oe(this, "last", 0);
    Oe(this, "t", 0);
    Oe(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Oe(this, "cur", { ...il.idle });
    Oe(this, "ro");
    Oe(this, "shown", [1, 0, 0]);
    // how far in each ring is, 0..1
    Oe(this, "out", []);
    Oe(this, "sent", 0);
    Oe(this, "heading", new Array(Vr).fill(0));
    Oe(this, "w", 0);
    Oe(this, "h", 0);
    Oe(this, "dpr", 1);
    this.canvas = a, this.ctx = a.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, rings: 1, jobs: 0, ...o }, this.shown = ao.map((v, d) => d < this.opts.rings ? 1 : 0), this.cur = { ...il[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(a)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(a) {
    const o = this.opts.still, v = this.opts.jobs;
    this.opts = { ...this.opts, ...a };
    for (let d = v; d < this.opts.jobs && this.out.length < kh && !this.opts.still; d++) {
      const f = this.sent++;
      this.out.push({ t: -0.25 * (d - v), ang: -0.9 + f * 2.4, turn: f % 2 ? -1 : 1 });
    }
    this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...il[this.opts.state] }, this.out = [], this.shown = ao.map((d, f) => f < this.opts.rings ? 1 : 0), this.frame(0)) : (o || !this.raf) && this.loop();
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
    const a = (o) => {
      const v = Math.min(0.05, (o - this.last) / 1e3);
      this.last = o, this.frame(v), this.raf = requestAnimationFrame(a);
    };
    this.raf = requestAnimationFrame(a);
  }
  frame(a) {
    const o = il[this.opts.state], v = Math.min(1, a * 2.5);
    for (const d of Object.keys(o)) this.cur[d] += (o[d] - this.cur[d]) * v;
    this.t += a, this.shown = this.shown.map((d, f) => {
      const x = f < this.opts.rings ? 1 : 0;
      return Math.abs(x - d) < 0.01 ? x : d + (x - d) * Math.min(1, a * 5);
    });
    for (const d of this.out) d.t += a;
    this.out = this.out.filter((d) => d.t < bu), this.acc.spin += this.cur.spin * a, this.acc.bees += this.cur.bees * a, this.acc.rings += this.cur.rings * a, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * a, this.draw();
  }
  level() {
    const a = this.opts.state;
    if (a !== "listening" && a !== "speaking") return 0;
    const o = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof o == "number") return Math.max(0, Math.min(1, o));
    const v = this.t;
    return a === "speaking" ? 0.5 + 0.5 * Math.sin(v * 9) * Math.sin(v * 2.3) : 0.3 + 0.2 * Math.sin(v * 3);
  }
  draw() {
    const { ctx: a, w: o, h: v } = this, d = wh[this.opts.tone], f = o / 2, x = v / 2, m = Math.min(o, v) / 2 / 1.86, h = 5, k = this.level(), S = this.acc.spin, N = 0.38 + 0.12 * Math.sin(this.t * 0.31), M = 0.08 * Math.sin(this.t * 0.23), y = (_) => Cu(_u(Eu(_, S), M), N), L = (_) => {
      const g = h / (h - _[2]);
      return { x: f + _[0] * m * g, y: x - _[1] * m * g, z: _[2], s: g };
    }, $ = (_) => (_ + 1) / 2;
    a.clearRect(0, 0, o, v);
    const R = this.cur.glow + k * 0.5, q = a.createRadialGradient(f, x, 0, f, x, m * 1.6);
    q.addColorStop(0, ze(d.glow, 0.26 * R)), q.addColorStop(0.45, ze(d.glow, 0.1 * R)), q.addColorStop(1, ze(d.glow, 0)), a.fillStyle = q, a.fillRect(0, 0, o, v);
    const J = [], Ce = [], Se = [], _e = (_) => _ < 2 ? 0 : _ - 1;
    ao.forEach((_, g) => {
      const C = { ..._, r: _.r - 0.16 * (1 - this.shown[g]) }, O = C.phase + this.acc.rings * C.precess, U = (ge, He = C.r) => Eu(_u(Cu([Math.cos(ge) * He, 0, Math.sin(ge) * He], C.tiltX), C.tiltZ), O), ee = 96, ie = [];
      let se = L(U(0));
      for (let ge = 1; ge <= ee; ge++) {
        const He = U(ge / ee * ct), Xe = L(He);
        ie.push({ a: se, b: Xe, z: (se.z + Xe.z) / 2, wd: C.width }), se = Xe;
      }
      J.push(ie);
      const te = [], oe = this.acc.rings * 0.35 * (g ? -1 : 1);
      for (let ge = 0; ge < C.ticks; ge++) {
        const He = ge / C.ticks * ct + oe, Xe = ge % 3 === 0 ? 0.07 : 0.035, z = L(U(He, C.r - Xe)), B = L(U(He, C.r + Xe));
        te.push({ a: z, b: B, z: (z.z + B.z) / 2 });
      }
      if (Ce.push(te), g === 0) for (const ge of [0, Math.PI]) Se.push(L(U(oe * 1.6 + ge)));
      else Se.push(L(U((g === 1 ? -1.2 : 1.4) * oe + g)));
    });
    const Ee = (_) => {
      a.lineCap = "round", J.forEach((g, C) => {
        if (this.shown[C])
          for (const O of g) {
            if (O.z >= 0 !== _) continue;
            const U = $(O.z);
            a.strokeStyle = `rgb(${d.ringLo.map((ee, ie) => Math.round(ee + (d.ringHi[ie] - ee) * U)).join(",")})`, a.globalAlpha = (_ ? 1 : 0.55) * this.shown[C], a.lineWidth = Math.max(this.dpr * 1.2, m * O.wd * O.a.s), a.beginPath(), a.moveTo(O.a.x, O.a.y), a.lineTo(O.b.x, O.b.y), a.stroke();
          }
      }), a.lineWidth = m * 8e-3;
      for (const g of Ce) for (const C of g)
        C.z >= 0 === _ && (a.strokeStyle = ze(d.ringHi, (_ ? 0.9 : 0.35) * (0.4 + 0.6 * $(C.z))), a.beginPath(), a.moveTo(C.a.x, C.a.y), a.lineTo(C.b.x, C.b.y), a.stroke());
      for (const [g, C] of Se.entries()) {
        if (C.z >= 0 !== _ || !this.shown[_e(g)]) continue;
        a.globalAlpha = (_ ? 1 : 0.5) * this.shown[_e(g)];
        const O = m * 0.034 * C.s, U = a.createRadialGradient(C.x - O * 0.3, C.y - O * 0.3, O * 0.1, C.x, C.y, O);
        U.addColorStop(0, ze(d.spark, 1)), U.addColorStop(1, ze(d.ringLo, 1)), a.fillStyle = U, a.beginPath(), a.arc(C.x, C.y, O, 0, ct), a.fill();
      }
      a.globalAlpha = 1;
    };
    Ee(!1);
    const he = po.map(y), de = he.map(L), xe = (_) => {
      for (const [g, C] of xo) {
        const O = (he[g][2] + he[C][2]) / 2;
        O >= -0.05 === _ && (a.strokeStyle = _ ? ze(d.edge, 0.55 + 0.45 * $(O)) : ze(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), a.lineWidth = Math.max(this.dpr * (_ ? 1 : 0.6), m * (_ ? 0.013 : 8e-3)), a.beginPath(), a.moveTo(de[g].x, de[g].y), a.lineTo(de[C].x, de[C].y), a.stroke());
      }
    };
    xe(!1);
    const pe = 1 - this.cur.gather, ue = Nu.map((_) => {
      const g = (U) => [_.a[0] * Math.sin(_.w[0] * U + _.p[0]) * pe, _.a[1] * Math.sin(_.w[1] * U + _.p[1]) * pe, _.a[2] * Math.cos(_.w[2] * U + _.p[2]) * pe], C = y(g(this.acc.bees)), O = L(y(g(this.acc.bees + 0.05)));
      return { v: C, p: L(C), next: O };
    }), le = L([0, 0, 0]), X = (_, g, C) => C === "a" && _ === Wu ? le : g === "shell" && C === "b" ? de[_] : ue[_].p, fe = Qr.map((_) => ({ l: _, A: X(_.a, _.kind, "a"), B: X(_.b, _.kind, "b") })), ce = (_, g) => {
      const C = Math.hypot(g.x - _.x, g.y - _.y);
      return { mx: (_.x + g.x) / 2, my: (_.y + g.y) / 2 + C * 0.12 };
    };
    a.lineCap = "round";
    for (const { l: _, A: g, B: C } of fe) {
      const { mx: O, my: U } = ce(g, C), ee = (g.z + C.z) / 2;
      a.strokeStyle = ze(d.thread, (_.kind === "core" ? 0.6 : _.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * $(ee))), a.lineWidth = Math.max(this.dpr * 0.6, m * (_.kind === "core" ? 9e-3 : 65e-4)), a.beginPath(), a.moveTo(g.x, g.y), a.quadraticCurveTo(O, U, C.x, C.y), a.stroke();
    }
    for (const { l: _, A: g, B: C } of fe) {
      if (_.kind === "shell") continue;
      const O = this.cur.sparks;
      if (_.seed > O + 0.15) continue;
      const U = (this.acc.sparks * (0.6 + _.seed) + _.seed * 7) % 1, { mx: ee, my: ie } = ce(g, C), se = 1 - U, te = se * se * g.x + 2 * se * U * ee + U * U * C.x, oe = se * se * g.y + 2 * se * U * ie + U * U * C.y, ge = m * 0.018 * (0.6 + O * 0.6), He = Math.sin(U * Math.PI), Xe = a.createRadialGradient(te, oe, 0, te, oe, ge * 2.4);
      Xe.addColorStop(0, ze(d.spark, 0.95 * He)), Xe.addColorStop(1, ze(d.spark, 0)), a.fillStyle = Xe, a.beginPath(), a.arc(te, oe, ge * 2.4, 0, ct), a.fill();
    }
    const W = m * (0.085 + 0.035 * k + 0.01 * Math.sin(this.t * 2)), me = a.createRadialGradient(le.x, le.y, 0, le.x, le.y, W * 3.2);
    me.addColorStop(0, ze(d.core, 0.55 * R)), me.addColorStop(1, ze(d.core, 0)), a.fillStyle = me, a.beginPath(), a.arc(le.x, le.y, W * 3.2, 0, ct), a.fill(), this.hex(le.x, le.y, W, this.acc.spin * 0.5, d);
    const H = ue.map((_, g) => g).sort((_, g) => ue[_].v[2] - ue[g].v[2]);
    for (const _ of H) {
      const g = ue[_];
      let O = Math.atan2(g.next.y - g.p.y, g.next.x - g.p.x) - this.heading[_];
      O = ((O + Math.PI) % ct + ct) % ct - Math.PI, this.heading[_] += this.opts.still ? O : O * 0.15;
      const U = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + Nu[_].flap));
      this.bee(g.p.x, g.p.y, m * 0.15 * g.p.s, this.heading[_], U, 0.55 + 0.45 * $(g.v[2]), d);
    }
    const K = [-0.4, 0.6, 0.7];
    for (const [_, g, C] of Bu) {
      const O = he[_], U = he[g], ee = he[C], ie = [(O[0] + U[0] + ee[0]) / 3, (O[1] + U[1] + ee[1]) / 3, (O[2] + U[2] + ee[2]) / 3];
      if (ie[2] <= 0) continue;
      const se = Math.max(0, (ie[0] * K[0] + ie[1] * K[1] + ie[2] * K[2]) / Math.hypot(...ie));
      a.fillStyle = ze(d.face, 0.03 + 0.07 * se * se), a.beginPath(), a.moveTo(de[_].x, de[_].y), a.lineTo(de[g].x, de[g].y), a.lineTo(de[C].x, de[C].y), a.closePath(), a.fill();
    }
    xe(!0);
    for (let _ = 0; _ < 12; _++)
      he[_][2] < -0.05 || (a.fillStyle = ze(d.edge, 0.6 + 0.4 * $(he[_][2])), a.beginPath(), a.arc(de[_].x, de[_].y, m * 0.02 * de[_].s, 0, ct), a.fill());
    Ee(!0);
    for (const _ of this.out) {
      if (_.t < 0) continue;
      const g = (te) => {
        const oe = m * 1.54 * Math.sin(Math.PI * Math.min(1, Math.max(0, te))) ** 0.8, ge = _.ang + _.turn * 1.9 * te;
        return [le.x + oe * Math.cos(ge), le.y + oe * Math.sin(ge) * 0.92];
      }, C = _.t / bu, [O, U] = g(C), [ee, ie] = g(C + 0.01), se = Math.sin(Math.PI * C);
      for (let te = 1; te <= 9; te++) {
        const oe = C - te * 0.022;
        if (oe <= 0) break;
        const [ge, He] = g(oe);
        a.fillStyle = ze(d.spark, 0.75 * (1 - te / 10) * se), a.beginPath(), a.arc(ge, He, Math.max(this.dpr, m * 0.02 * (1 - te / 14)), 0, ct), a.fill();
      }
      this.bee(O, U, m * (0.13 + 0.09 * se), Math.atan2(ie - U, ee - O), 0.35 + 0.65 * Math.abs(Math.sin(this.t * 30)), Math.min(1, se * 4), d);
    }
  }
  hex(a, o, v, d, f) {
    const { ctx: x } = this, m = Array.from({ length: 6 }, (h, k) => [a + v * Math.cos(d + k * ct / 6), o + v * Math.sin(d + k * ct / 6)]);
    for (let h = 0; h < 6; h++) {
      const [k, S] = m[h], [N, M] = m[(h + 1) % 6];
      x.fillStyle = ze(f.bee[h % 3], 1), x.beginPath(), x.moveTo(a, o), x.lineTo(k, S), x.lineTo(N, M), x.closePath(), x.fill();
    }
    x.strokeStyle = ze(f.spark, 0.9), x.lineWidth = v * 0.12, x.beginPath(), m.forEach(([h, k], S) => S ? x.lineTo(h, k) : x.moveTo(h, k)), x.closePath(), x.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(a, o, v, d, f, x, m) {
    const { ctx: h } = this;
    h.save(), h.translate(a, o), h.rotate(d), h.scale(v, v), h.globalAlpha = x;
    const k = (M) => {
      h.beginPath(), M.forEach(([y, L], $) => $ ? h.lineTo(y, L) : h.moveTo(y, L)), h.closePath();
    };
    h.fillStyle = ze(m.head, 1), k([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), h.fill();
    const S = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], N = [-0.3, 0];
    for (let M = 0; M < S.length; M++)
      h.fillStyle = ze(m.bee[M % 3], 1), k([N, S[M], S[(M + 1) % S.length]]), h.fill();
    h.save(), k(S), h.clip(), h.fillStyle = ze(m.stripe, 0.92), k([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), h.fill(), k([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), h.fill(), h.restore(), h.fillStyle = ze(m.head, 1), k([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), h.fill(), h.fillStyle = ze(m.bee[1], 0.9), k([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), h.fill(), k([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), h.fill(), h.strokeStyle = ze(m.head, 1), h.lineWidth = 0.06, h.lineCap = "round", h.beginPath(), h.moveTo(0.9, -0.1), h.lineTo(1.08, -0.2), h.lineTo(1.2, -0.4), h.moveTo(0.9, 0.1), h.lineTo(1.08, 0.2), h.lineTo(1.2, 0.4), h.stroke();
    for (const M of [-1, 1]) {
      const y = M * f, L = [[0.22, 0.16 * M], [0.05, 1.08 * y], [-0.5, 0.92 * y], [-0.22, 0.24 * M]];
      h.fillStyle = ze(m.wing, 0.38), k(L), h.fill(), h.strokeStyle = ze(m.bee[1], 0.85), h.lineWidth = 0.04, h.stroke(), h.beginPath(), h.moveTo(0.05, 0.2 * M), h.lineTo(-0.22, 0.95 * y), h.stroke();
    }
    h.restore();
  }
}
const Tu = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, Vu = { 1: "", 2: ", small model", 3: ", big model" };
function nr({ size: c = 160, state: a = "idle", level: o, tone: v = "dark", still: d, className: f, rings: x = 1, jobs: m = 0 }) {
  const h = P.useRef(null), k = P.useRef();
  return P.useEffect(() => (k.current = new jh(h.current, { state: a, level: o, tone: v, rings: x, jobs: m, still: d ?? Tu() }), () => {
    var S;
    return (S = k.current) == null ? void 0 : S.destroy();
  }), []), P.useEffect(() => {
    var S;
    (S = k.current) == null || S.set({ state: a, level: o, tone: v, rings: x, jobs: m, still: d ?? Tu() });
  }, [a, o, v, d, x, m]), /* @__PURE__ */ l.jsx("canvas", { ref: h, className: f, style: { width: c, height: c, display: "block" }, role: "img", "aria-label": `FAITH (${a}${a === "thinking" ? Vu[x] : ""})` });
}
const zu = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], Pu = (c) => String(c).padStart(2, "0"), zt = (c) => `${c.getFullYear()}-${Pu(c.getMonth() + 1)}-${Pu(c.getDate())}`, Vt = (c) => /* @__PURE__ */ new Date(`${c}T00:00:00`), pn = (c, a) => {
  const o = new Date(c);
  return o.setDate(o.getDate() + a), o;
}, jt = (c) => /^\d{4}-\d{2}-\d{2}$/.test(c) ? Vt(c) : new Date(c), Tn = (c) => c.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (a, o) => o.toLowerCase() + "m"), Mu = (c, a) => pn(c, -((c.getDay() - (a === "monday" ? 1 : 0) + 7) % 7));
function Sh(c, a, o) {
  const v = Vt(a);
  return c === "day" ? { start: a, days: 1 } : c === "week" ? { start: zt(Mu(v, o)), days: 7 } : { start: zt(Mu(new Date(v.getFullYear(), v.getMonth(), 1), o)), days: 42 };
}
function co(c, a) {
  const o = jt(c.start), v = jt(c.end), d = pn(a, 1);
  return c.all_day ? o < d && v > a : o < d && (v > a || o >= a);
}
const Lu = (c, a, o, v) => {
  const d = Vt(a), f = pn(d, o - 1);
  if (c === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (c === "month") return Vt(v).toLocaleDateString([], { month: "long", year: "numeric" });
  const x = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], x ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, Nh = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, Ch = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function Eh({ api: c, config: a }) {
  const o = ["day", "week", "month"].includes(String(a.view)) ? a.view : "week", [v, d] = P.useState(/* @__PURE__ */ new Date()), f = zt(v), [x, m] = P.useState(o), [h, k] = P.useState(f), [S, N] = P.useState(a.week_starts === "monday" ? "monday" : "sunday"), M = Sh(x, h, S), { data: y, err: L, load: $ } = rr(c, "/api/ha/wall", M, 6e4), [R, q] = P.useState([]), [J, Ce] = P.useState(null), [Se, _e] = P.useState(!1), [Ee, he] = P.useState(!1), [de, xe] = P.useState(!1), [pe, ue] = P.useState(null), [le, X] = P.useState(!1), [fe, ce] = P.useState(""), W = P.useRef(Date.now());
  P.useEffect(() => {
    const z = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(z);
  }, []), P.useEffect(() => {
    y && y.week_starts !== S && N(y.week_starts);
  }, [y == null ? void 0 : y.week_starts]), P.useEffect(() => {
    if (Se || J || Ee || de || pe) {
      W.current = Date.now();
      return;
    }
    const z = Date.now() - W.current;
    z > 12e4 && (x !== o || h !== f || R.length) && (m(o), k(f), q([])), y != null && y.photos.enabled && !le && z > y.photos.after_minutes * 6e4 && X(!0);
  }, [v]);
  const me = (z, B) => c.call("/api/ha/wall/zone", { phase: z, chore: B.chore, minutes: B.minutes, ...B.person ? { person: B.person.id } : {} }).then((ye) => {
    ye != null && ye.note && ce(ye.note);
  }).catch((ye) => ce(Ye(ye.message)));
  P.useEffect(() => {
    if (!pe || pe.over) return;
    const z = setInterval(() => {
      Date.now() >= pe.ends && (ue((B) => B && { ...B, over: !0 }), me("end", pe));
    }, 500);
    return () => clearInterval(z);
  }, [pe]);
  const H = (z) => c.call("/api/ha/wall/note", z).then(() => ($(), "")).catch((B) => Ye(B.message)), K = P.useMemo(() => {
    const z = /* @__PURE__ */ new Map();
    return ((y == null ? void 0 : y.people) ?? []).forEach((B, ye) => z.set(B.id, B.color || zu[ye % zu.length])), z;
  }, [y == null ? void 0 : y.people]), _ = (z) => y == null ? void 0 : y.people.find((B) => B.id === z), g = (z) => {
    var B;
    return (z.people.length ? K.get(z.people[0]) : (B = y == null ? void 0 : y.calendars.find((ye) => ye.entity === z.calendar)) == null ? void 0 : B.color) || "var(--fc-accent)";
  }, C = (z) => !R.length || z.people.some((B) => R.includes(B)) || R.includes("") && !z.people.length, O = ((y == null ? void 0 : y.events) ?? []).filter(C), U = (z) => {
    const B = Vt(h);
    k(zt(x === "day" ? pn(B, z) : x === "week" ? pn(B, 7 * z) : new Date(B.getFullYear(), B.getMonth() + z, 1)));
  }, ee = Array.from({ length: M.days }, (z, B) => pn(Vt(M.start), B)), ie = (z) => (y == null ? void 0 : y.meals.find((B) => B.date === z && /dinner|supper/i.test(B.meal))) ?? (y == null ? void 0 : y.meals.find((B) => B.date === z)), se = ({ e: z, compact: B }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${z.all_day ? "allday" : ""} ${B ? "compact" : ""}`,
      style: { "--c": g(z), ...z.all_day && mo(g(z)) ? { color: mo(g(z)), textShadow: "none" } : {} },
      onClick: () => Ce(z),
      "aria-label": `${z.title}, ${z.all_day ? "all day" : Tn(jt(z.start))}${z.people.length ? `, ${z.people.map((ye) => {
        var be;
        return ((be = _(ye)) == null ? void 0 : be.name) ?? ye;
      }).join(" and ")}` : ""}`,
      children: [
        !z.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: Tn(jt(z.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: z.title }),
        !B && z.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: z.people.slice(0, 3).map((ye) => _(ye) && /* @__PURE__ */ l.jsx(pt, { p: { ..._(ye), color: K.get(ye) }, size: 18 }, ye)) })
      ]
    }
  );
  let te;
  if (!y) te = /* @__PURE__ */ l.jsx("div", { className: "empty", role: "status", children: L ? "" : "Loading the calendar…" });
  else if (!y.calendars.length) te = /* @__PURE__ */ l.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ l.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (x === "month") {
    const z = Vt(h).getMonth();
    te = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": Lu(x, M.start, M.days, h), children: [
      ee.slice(0, 7).map((B) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: B.toLocaleDateString([], { weekday: "short" }) }, `h${B.getDay()}`)),
      ee.map((B) => {
        const ye = zt(B), be = O.filter((we) => co(we, B));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${ye === f ? "today" : ""} ${B.getMonth() !== z ? "other" : ""}`,
            onClick: () => {
              k(ye), m("day");
            },
            "aria-label": `${B.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${be.length ? `${be.length} event${be.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: B.getDate() }),
              be.slice(0, 3).map((we) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": g(we) }, children: [
                !we.all_day && /* @__PURE__ */ l.jsx("b", { children: Tn(jt(we.start)) }),
                " ",
                we.title
              ] }, we.id)),
              be.length > 3 && /* @__PURE__ */ l.jsxs("span", { className: "more", children: [
                "+",
                be.length - 3,
                " more"
              ] })
            ]
          },
          ye
        );
      })
    ] });
  } else if (x === "day") {
    const z = ee[0], B = O.filter((we) => co(we, z)), ye = [...y.people.filter((we) => B.some((mt) => mt.people.includes(we.id))).map((we) => ({ id: we.id, p: we })), ...B.some((we) => !we.people.length) ? [{ id: "", p: null }] : []], be = ie(zt(z));
    te = /* @__PURE__ */ l.jsxs("div", { className: "dayview", children: [
      !B.length && /* @__PURE__ */ l.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        zt(z) === f ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ l.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "dcols", style: { "--n": Math.max(1, ye.length) }, children: ye.map(({ id: we, p: mt }) => /* @__PURE__ */ l.jsxs("section", { className: "dcol", "aria-label": mt ? mt.name : "Everyone", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          mt ? /* @__PURE__ */ l.jsx(pt, { p: { ...mt, color: K.get(mt.id) }, size: 30 }) : /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }),
          mt ? mt.name : "Everyone"
        ] }),
        B.filter((Rt) => we ? Rt.people.includes(we) : !Rt.people.length).map((Rt) => /* @__PURE__ */ l.jsx(se, { e: Rt }, Rt.id))
      ] }, we || "family")) }),
      be && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: be.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: be.what })
      ] })
    ] });
  } else
    te = /* @__PURE__ */ l.jsx("div", { className: "week", children: ee.map((z) => {
      const B = zt(z), ye = O.filter((we) => co(we, z)), be = ie(B);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${B === f ? "today" : ""} ${B < f ? "past" : ""}`, "aria-label": z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          k(B), m("day");
        }, "aria-label": `Open ${z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: z.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: z.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          ye.map((we) => /* @__PURE__ */ l.jsx(se, { e: we }, we.id)),
          !ye.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        be && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${be.meal}: ${be.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: be.what })
        ] })
      ] }, B);
    }) });
  const oe = ((y == null ? void 0 : y.events) ?? []).filter(C).filter((z) => !z.all_day && jt(z.start) > v && zt(jt(z.start)) === f)[0], ge = ie(f), He = y != null && y.chores ? [
    ...y.people.filter((z) => y.chores.some((B) => B.people.includes(z.id)) || z.points !== void 0).map((z) => ({ p: z, list: y.chores.filter((B) => B.people.includes(z.id)) })),
    ...y.chores.some((z) => !z.people.length) ? [{ p: null, list: y.chores.filter((z) => !z.people.length) }] : []
  ] : [], Xe = oe ? Math.round((jt(oe.start).getTime() - v.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    W.current = Date.now();
  }, onKeyDown: () => {
    W.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: a.title ?? `${(y == null ? void 0 : y.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          v.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: v.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (y == null ? void 0 : y.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${y.weather.condition}, ${y.weather.temperature}${y.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: Ch[y.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          y.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          Nh[y.weather.condition] ?? y.weather.condition,
          y.weather.high != null && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx("br", {}),
            y.weather.high,
            "° / ",
            y.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "clock", "aria-live": "off", children: v.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${x}`, onClick: () => U(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          k(f);
        }, disabled: h === f && x !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${x}`, onClick: () => U(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: Lu(x, M.start, M.days, h) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((z) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": x === z, onClick: () => m(z), children: z[0].toUpperCase() + z.slice(1) }, z)) }),
      y && y.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !R.length, onClick: () => q([]), children: "Everyone" }),
        y.people.map((z) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": R.includes(z.id), onClick: () => q((B) => B.includes(z.id) ? B.filter((ye) => ye !== z.id) : [...B, z.id]), children: [
          /* @__PURE__ */ l.jsx(pt, { p: { ...z, color: K.get(z.id) }, size: 26 }),
          z.name
        ] }, z.id))
      ] }),
      (y == null ? void 0 : y.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => _e(!0), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (L || !!(y != null && y.errors.length)) && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: L ? Ye(L) : `Some of the calendar didn't load: ${y.errors.join("; ")}` }),
    (y == null ? void 0 : y.hub) && /* @__PURE__ */ l.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
        y.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => ol(c).then($), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: te }),
      /* @__PURE__ */ l.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        ge && /* @__PURE__ */ l.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ l.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            ge.what
          ] })
        ] }),
        oe && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Xe < 60 ? `in ${Xe} min` : `at ${Tn(jt(oe.start))}`
          ] }),
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => Ce(oe), style: { "--c": g(oe) }, children: oe.title })
        ] }),
        He.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => xe(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: He.map(({ p: z, list: B }) => {
            const ye = B.filter((we) => we.done).length, be = B.filter((we) => !we.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              z ? /* @__PURE__ */ l.jsx(Iu, { c: K.get(z.id), done: ye, total: B.length, children: /* @__PURE__ */ l.jsx(pt, { p: { ...z, color: K.get(z.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(Iu, { c: "var(--fc-accent)", done: ye, total: B.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  z ? z.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: B.length ? `${ye} of ${B.length}` : "no chores" })
                ] }),
                be.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  be.slice(0, 2).map((we) => we.title).join(" · "),
                  be.length > 2 ? ` +${be.length - 2}` : ""
                ] })
              ] }),
              (z == null ? void 0 : z.points) !== void 0 && /* @__PURE__ */ l.jsxs("span", { className: "coin", "aria-label": `${z.points} points`, children: [
                z.points,
                /* @__PURE__ */ l.jsx("small", { children: "pts" })
              ] })
            ] }, (z == null ? void 0 : z.id) ?? "anyone");
          }) })
        ] }),
        (y == null ? void 0 : y.notes) && /* @__PURE__ */ l.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => he(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !y.notes.length && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ l.jsx("ul", { className: "stickies", children: y.notes.map((z) => /* @__PURE__ */ l.jsxs("li", { style: { "--c": z.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              z.text,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                z.by
              ] })
            ] }),
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${z.text}`, onClick: () => H({ done: z.id }).then(ce), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, z.id)) })
        ] }),
        !!(y != null && y.countdowns.length) && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ l.jsx("ul", { className: "counts", children: y.countdowns.slice(0, 4).map((z) => /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsxs("span", { className: "days", style: { "--c": z.people[0] ? K.get(z.people[0]) : "var(--fc-accent)" }, children: [
              z.days === 0 ? "Today" : z.days,
              z.days > 0 && /* @__PURE__ */ l.jsx("small", { children: z.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              z.title,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                Vt(z.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, z.title + z.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: fe }),
    fe && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => ce(""), children: fe }),
    Ee && /* @__PURE__ */ l.jsx(Th, { onSave: (z) => H({ text: z }), onClose: () => he(!1) }),
    de && y && /* @__PURE__ */ l.jsx(zh, { data: y, color: K, onStart: (z) => {
      xe(!1), ue(z), me("start", z);
    }, onClose: () => xe(!1) }),
    pe && /* @__PURE__ */ l.jsx(
      Ph,
      {
        z: pe,
        c: pe.person ? K.get(pe.person.id) : "var(--fc-accent)",
        now: v,
        onDone: () => {
          pe.over || me("end", pe), ue(null);
        },
        onStop: () => {
          me("stop", pe), ue(null);
        }
      }
    ),
    le && y && !pe && /* @__PURE__ */ l.jsx(Mh, { api: c, seconds: y.photos.seconds, now: v, next: oe, onWake: () => {
      W.current = Date.now(), X(!1);
    } }),
    J && /* @__PURE__ */ l.jsx(_h, { e: J, color: g(J), who: J.people.map((z) => _(z)).filter(Boolean).map((z) => ({ ...z, color: K.get(z.id) })), onClose: () => Ce(null) }),
    Se && /* @__PURE__ */ l.jsx(bh, { api: c, onClose: () => {
      _e(!1), $();
    } })
  ] });
}
function Iu({ c, done: a, total: o, children: v }) {
  const d = o ? a / o : 0, f = 25, x = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": o ? `${a} of ${o} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: c }, strokeDasharray: `${x * d} ${x}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: v })
  ] });
}
function _h({ e: c, color: a, who: o, onClose: v }) {
  const d = jt(c.start), f = jt(c.end), x = c.all_day ? zt(pn(f, -1)) === zt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(d)} – ${Tn(f)}`;
  return P.useEffect(() => {
    const m = (h) => h.key === "Escape" && v();
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": c.title, onClick: (m) => m.target === m.currentTarget && v(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "bar" }),
    /* @__PURE__ */ l.jsx("h2", { children: c.title }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      x
    ] }),
    c.location && /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      c.location
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      c.calendar_name
    ] }),
    o.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "row", children: o.map((m) => /* @__PURE__ */ l.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ l.jsx(pt, { p: m, size: 26 }),
      m.name
    ] }, m.id)) }),
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: v, children: "Done" })
  ] }) });
}
function bh({ api: c, onClose: a }) {
  const o = al(c, !1, "Add this to the family calendar:"), [v, d] = P.useState(""), [f, x] = P.useState(!1), m = f ? [...o.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, h = f ? o.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], k = () => {
    const S = v.trim();
    !S || o.busy || (x(!0), o.send({ text: S }, S), d(""));
  };
  return P.useEffect(() => {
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
      /* @__PURE__ */ l.jsx("button", { type: "button", className: o.rec ? "rec" : "", "aria-label": o.rec ? "Stop and send" : "Say it", "aria-pressed": !!o.rec, disabled: o.busy, onClick: () => {
        x(!0), o.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: o.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: v, onChange: (S) => d(S.target.value), "aria-label": "What's happening?", placeholder: o.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: o.busy || !v.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      o.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      m && !o.busy && /* @__PURE__ */ l.jsx(Kr, { text: m.text })
    ] }),
    h.map((S, N) => /* @__PURE__ */ l.jsx(Gr, { l: S, answer: o.answer }, N)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Done" }) })
  ] }) });
}
function Th({ onSave: c, onClose: a }) {
  const [o, v] = P.useState(""), [d, f] = P.useState(""), [x, m] = P.useState(!1);
  P.useEffect(() => {
    const k = (S) => S.key === "Escape" && a();
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, []);
  const h = async () => {
    if (!o.trim() || x) return;
    m(!0);
    const k = await c(o.trim());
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
      k.preventDefault(), h();
    }, children: [
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: o, onChange: (k) => v(k.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: x || !o.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Cancel" }) })
  ] }) });
}
function zh({ data: c, color: a, onStart: o, onClose: v }) {
  var N, M;
  const d = (c.chores ?? []).filter((y) => !y.done), [f, x] = P.useState(((N = d[0]) == null ? void 0 : N.title) ?? ""), [m, h] = P.useState(((M = d[0]) == null ? void 0 : M.people[0]) ?? ""), [k, S] = P.useState(c.zone.minutes[0]);
  return P.useEffect(() => {
    const y = (L) => L.key === "Escape" && v();
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (y) => y.target === y.currentTarget && v(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      c.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ l.jsx("input", { list: "faith-zone-chores", value: f, onChange: (y) => {
        x(y.target.value);
        const L = d.find(($) => $.title === y.target.value);
        L != null && L.people[0] && h(L.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ l.jsx("datalist", { id: "faith-zone-chores", children: d.map((y) => /* @__PURE__ */ l.jsx("option", { value: y.title }, y.title)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ l.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !m, onClick: () => h(""), children: "Everyone" }),
        c.people.map((y) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": m === y.id, onClick: () => h(y.id), children: [
          /* @__PURE__ */ l.jsx(pt, { p: { ...y, color: a.get(y.id) }, size: 26 }),
          y.name
        ] }, y.id))
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ l.jsx("div", { className: "seg", children: c.zone.minutes.map((y) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": k === y, onClick: () => S(y), children: [
        y,
        " min"
      ] }, y)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ l.jsx("button", { onClick: v, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => o({ chore: f.trim(), person: c.people.find((y) => y.id === m), minutes: k, ends: Date.now() + k * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function Ph({ z: c, c: a, onDone: o, onStop: v }) {
  const [, d] = P.useState(0);
  P.useEffect(() => {
    const M = setInterval(() => d((y) => y + 1), 1e3);
    return () => clearInterval(M);
  }, []);
  const f = Math.max(0, c.ends - Date.now()), x = c.minutes * 6e4, m = 1 - f / x, h = 120, k = 2 * Math.PI * h, S = Math.floor(f / 6e4), N = Math.floor(f % 6e4 / 1e3);
  return /* @__PURE__ */ l.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${c.chore}`, style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      c.person ? ` · ${c.person.name}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("h2", { children: c.chore }),
    /* @__PURE__ */ l.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: h, className: "track" }),
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: h, style: { stroke: a }, strokeDasharray: `${k * m} ${k}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: c.over ? "Time!" : `${S}:${String(N).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: c.over ? `Time's up for ${c.chore}.` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "primary big", onClick: o, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check-bold" }),
        c.over ? "Finished" : "Done!"
      ] }),
      !c.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: v, children: "Stop the timer" })
    ] })
  ] });
}
function Mh({ api: c, seconds: a, now: o, next: v, onWake: d }) {
  const [f, x] = P.useState(null), [m, h] = P.useState(0), [k, S] = P.useState(""), [N, M] = P.useState("");
  P.useEffect(() => {
    c.call("/api/ha/wall/photos", {}).then((L) => {
      x(L.photos || []), L.error && M(L.error);
    }).catch((L) => {
      x([]), M(Ye(L.message));
    });
  }, []), P.useEffect(() => {
    if (!(f != null && f.length)) return;
    const L = setInterval(() => h(($) => ($ + 1) % f.length), a * 1e3);
    return () => clearInterval(L);
  }, [f]), P.useEffect(() => {
    const L = f == null ? void 0 : f[m];
    L && c.call("/api/ha/wall/photo", { id: L.id }).then(($) => S($.data)).catch(() => h(($) => ($ + 1) % (f.length || 1)));
  }, [m, f]), P.useEffect(() => {
    f && !f.length && !N && d();
  }, [f]);
  const y = f == null ? void 0 : f[m];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    k && /* @__PURE__ */ l.jsx("img", { src: k, alt: y ? `A family photo${y.place ? ` in ${y.place}` : ""}${y.taken ? `, ${y.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: o.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: o.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      v && /* @__PURE__ */ l.jsxs("div", { className: "nextline", children: [
        "Next: ",
        v.title,
        " at ",
        Tn(jt(v.start))
      ] }),
      y && (y.place || y.taken) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [y.place, y.taken ? Vt(y.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      N && /* @__PURE__ */ l.jsx("div", { className: "meta", children: N })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "ghost wake", onClick: d, children: "Back to the calendar" })
  ] });
}
function Lh(c, a, o) {
  const v = c.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(v.width * d)), x = Math.max(1, Math.round(v.height * d));
  (c.width !== f || c.height !== x) && (c.width = f, c.height = x);
  const m = c.getContext("2d");
  m.clearRect(0, 0, f, x), m.lineCap = "round", m.lineJoin = "round";
  for (const h of o ? [...a, o] : a) {
    m.globalCompositeOperation = h.c === "erase" ? "destination-out" : "source-over", m.strokeStyle = h.c === "erase" ? "#000" : h.c, m.lineWidth = Math.max(1, h.w * f / 1e3), m.beginPath(), m.moveTo(h.p[0] * f / 1e3, h.p[1] * x / 1e3), h.p.length === 2 && m.lineTo(h.p[0] * f / 1e3 + 0.1, h.p[1] * x / 1e3);
    for (let k = 2; k < h.p.length; k += 2) m.lineTo(h.p[k] * f / 1e3, h.p[k + 1] * x / 1e3);
    m.stroke();
  }
  m.globalCompositeOperation = "source-over";
}
function Ih(c, a, o) {
  const v = c.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((a - v.left) / v.width * 1e3), d((o - v.top) / v.height * 1e3)];
}
const Qu = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Du = (c) => Qu.some(([a]) => a === c);
function Dh({ api: c, config: a }) {
  const o = `faith.home.layout.${c.screen || "mine"}`, [v, d] = P.useState(() => {
    let m = null;
    try {
      m = localStorage.getItem(o);
    } catch {
    }
    return Du(m) ? m : Du(a.layout) ? a.layout : "dashboard";
  }), f = (m) => {
    d(m);
    try {
      localStorage.setItem(o, m);
    } catch {
    }
  }, x = a.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: Qu.map(([m, h, k]) => /* @__PURE__ */ l.jsxs("button", { className: v === m ? "on" : "", "aria-pressed": v === m, onClick: () => f(m), title: h, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: k }),
    /* @__PURE__ */ l.jsx("span", { children: h })
  ] }, m)) });
  return v === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    x && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: x }),
    /* @__PURE__ */ l.jsx(rd, { api: c, config: { ...a, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(Ah, { api: c, config: a, mode: v, switcher: x });
}
function Rh() {
  const [c, a] = P.useState(/* @__PURE__ */ new Date());
  return P.useEffect(() => {
    const o = setInterval(() => a(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(o);
  }, []), c;
}
function Ah({ api: c, config: a, mode: o, switcher: v }) {
  var Se, _e, Ee, he, de;
  const { data: d, err: f, load: x } = rr(c, "/api/ha/view", {}, 3e4), m = al(c, o === "panel" ? a.speak !== !1 : a.speak === !0), h = Rh(), [k, S] = P.useState(null), [N, M] = P.useState(null), [y, L] = P.useState(!1);
  P.useEffect(() => {
    d != null && d.hub || L(!1);
  }, [(Se = d == null ? void 0 : d.hub) == null ? void 0 : Se.person.id]), jo(c, d);
  const $ = So(c, d, x), R = !!c.screen && !!d && !d.person;
  P.useEffect(() => {
    R && (d != null && d.can_sign_in) && yo(c).then(S).catch(() => {
    });
  }, [R, d == null ? void 0 : d.can_sign_in, (_e = d == null ? void 0 : d.hub) == null ? void 0 : _e.person.id]);
  const q = qu(c, !!(R && (k != null && k.face_scan) && !N && !y), (xe) => S((pe) => pe && pe.suggested !== xe ? { ...pe, suggested: xe } : pe)), J = ((Ee = d == null ? void 0 : d.hub) == null ? void 0 : Ee.person) ?? (d == null ? void 0 : d.person) ?? null, Ce = (xe) => {
    m.busy || m.send({ text: xe }, xe);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: h.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        nd(h),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: J ? J.name : "Everyone" }),
        "."
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(d != null && d.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          d.pending_approvals,
          " waiting for approval"
        ] }),
        (d == null ? void 0 : d.hub) && $.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          d.hub.person.name,
          " in ",
          $.left,
          "s"
        ] }),
        (d == null ? void 0 : d.hub) && $.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: $.stay, children: "Stay" }),
        ((he = d == null ? void 0 : d.hub) == null ? void 0 : he.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => L(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ol(c).then(x), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        R && k && !(d != null && d.hub) && k.people.map((xe) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${k.suggested === xe.id ? "on" : ""}`, "aria-label": `Sign in as ${xe.name}`, "aria-current": k.suggested === xe.id ? "true" : void 0, onClick: () => M(xe), children: [
          /* @__PURE__ */ l.jsx(pt, { p: xe, size: 40, ring: k.suggested === xe.id }),
          /* @__PURE__ */ l.jsx("span", { children: k.suggested === xe.id ? `${xe.name}? Tap` : xe.name })
        ] }, xe.id)),
        v
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(f) }),
    q && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: q }),
    R && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(ko, { api: c }),
    o === "panel" ? /* @__PURE__ */ l.jsx(Fh, { api: c, c: m, data: d, now: h, ask: Ce }) : /* @__PURE__ */ l.jsx($h, { api: c, c: m, data: d, reload: x }),
    y && ((de = d == null ? void 0 : d.hub) == null ? void 0 : de.teach) && /* @__PURE__ */ l.jsx(Ju, { api: c, teach: d.hub.teach, name: d.hub.person.name, onClose: () => L(!1) }),
    N && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(wo, { api: c, people: k, pick: N, onBack: () => M(null), onDone: () => {
      M(null), x();
    } }) })
  ] });
}
const ll = (c, a, o) => c == null ? void 0 : c.cards.find((v) => o ? v.id === o : v.kind === a);
function Fh({ api: c, c: a, data: o, now: v, ask: d }) {
  var L, $, R, q;
  const f = [...a.lines].reverse().find((J) => !J.me && !J.confirm && !J.waiting), x = [...a.lines].reverse().find((J) => J.me), m = a.lines.filter((J) => J.confirm && !J.confirm.done || J.waiting).slice(-2), h = o == null ? void 0 : o.cards.flatMap((J) => J.kind === "schedule" ? J.items ?? [] : []).find((J) => !J.done && Yu(J.time, v)), k = ((L = ll(o, "meals")) == null ? void 0 : L.items) ?? [], S = k.find((J) => /dinner/i.test(J.label ?? "")) ?? k[0], N = ll(o, "", "shopping") ?? ll(o, "checklist"), M = ll(o, "entities"), y = a.rec ? "Listening… tap FAITH to send" : a.state === "thinking" ? a.thinking : a.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: a.mic, disabled: a.busy, "aria-label": a.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(nr, { size: 200, tone: c.dark ? "dark" : "light", state: a.state, rings: a.rings, jobs: a.jobs, level: a.level }) }),
      y && /* @__PURE__ */ l.jsx("div", { className: "hint", children: y }),
      x && !a.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        x.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: f && f.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Kr, { text: f.text }),
        !!(($ = f.photos) != null && $.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: f.photos.slice(0, 6) })
      ] }) }),
      m.map((J, Ce) => /* @__PURE__ */ l.jsx(Gr, { l: J, answer: a.answer }, Ce))
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-panels", children: [
      /* @__PURE__ */ l.jsx(sl, { icon: "mdi:calendar-clock", title: "Next up", onAsk: () => d("What's next today?"), children: h ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("div", { className: "v", children: h.title }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          tr(h.time),
          h.meta ? ` · ${h.meta}` : ""
        ] })
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing else today." }) }),
      /* @__PURE__ */ l.jsx(sl, { icon: "mdi:silverware-fork-knife", title: "Dinner", onAsk: () => d("What's for dinner?"), children: S ? /* @__PURE__ */ l.jsx("div", { className: "v", children: S.title }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Not planned yet." }) }),
      /* @__PURE__ */ l.jsx(sl, { icon: "mdi:cart-outline", title: `Shopping${(R = N == null ? void 0 : N.items) != null && R.length ? ` (${N.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (q = N == null ? void 0 : N.items) != null && q.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        N.items.slice(0, 4).map((J) => J.title).join(", "),
        N.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      M && /* @__PURE__ */ l.jsx(sl, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (M.entities ?? []).slice(0, 3).map((J) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        J.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: J.state })
      ] }, J.entity_id)) }),
      /* @__PURE__ */ l.jsx(Gu, { api: c, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: a, placeholder: "Or type to FAITH" })
  ] });
}
function sl({ icon: c, title: a, onAsk: o, children: v }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: o, "aria-label": `${a}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: c }),
      a
    ] }),
    v
  ] });
}
function $h({ api: c, c: a, data: o, reload: v }) {
  const [d, f] = P.useState(""), x = P.useRef(null);
  return P.useEffect(() => {
    var m;
    (m = x.current) == null || m.scrollIntoView({ block: "nearest" });
  }, [a.lines]), /* @__PURE__ */ l.jsxs("div", { className: "home-dash", children: [
    /* @__PURE__ */ l.jsxs("section", { className: "home-box home-chat", "aria-label": "Ask FAITH", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          /* @__PURE__ */ l.jsx(nr, { size: 36, tone: c.dark ? "dark" : "light", state: a.state, rings: a.rings, jobs: a.jobs, level: a.level }),
          "Ask FAITH"
        ] }),
        a.lines.length > 0 && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: a.fresh, children: "New" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
        !a.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list." }),
        a.lines.slice(-12).map((m, h) => {
          var k, S;
          return m.confirm || m.waiting ? /* @__PURE__ */ l.jsx(Gr, { l: m, answer: a.answer }, h) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: m.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${m.me ? "me" : "faith"}`, children: m.me ? m.text : /* @__PURE__ */ l.jsx(Kr, { text: m.text }) }),
            !!((k = m.photos) != null && k.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: m.photos }),
            !!((S = m.tools) != null && S.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(m.tools.map(ed))].map((N) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: N }, N)) })
          ] }, h);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: x })
      ] }),
      /* @__PURE__ */ l.jsx(ul, { c: a })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((o == null ? void 0 : o.cards) ?? []).map((m) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(Xu, { c: m, api: c, can: !!(o != null && o.can_approve), reload: v, say: f }) }, m.id)),
      /* @__PURE__ */ l.jsx(Gu, { api: c }),
      o && !o.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const Ru = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function Oh(c, a) {
  const [o, v] = P.useState(null), [d, f] = P.useState(""), x = P.useRef(void 0), m = P.useRef(void 0), h = P.useCallback(async (k = !1) => {
    try {
      const S = !k && m.current === a, N = await c.call("/api/ha/whiteboard", { ...a ? { board: a } : {}, ...S && x.current !== void 0 ? { since: x.current } : {} });
      if (f(""), N.board.unchanged) return;
      x.current = N.board.version, m.current = a, v({ boards: N.boards, board: { ...N.board, strokes: N.board.strokes ?? [] } });
    } catch (S) {
      f(Ye(S.message));
    }
  }, [c, a]);
  return P.useEffect(() => {
    h(!0);
    const k = setInterval(() => {
      document.hidden || h();
    }, 4e3);
    return () => clearInterval(k);
  }, [h]), { view: o, setView: v, err: d, load: h, ver: x };
}
function Ku({ strokes: c, draw: a, label: o }) {
  const v = P.useRef(null), d = P.useRef(null), f = P.useCallback(() => {
    v.current && Lh(v.current, c, d.current);
  }, [c]);
  P.useEffect(() => {
    f();
    const h = new ResizeObserver(f);
    return v.current && h.observe(v.current), () => h.disconnect();
  }, [f]);
  const x = (h) => Ih(v.current, h.clientX, h.clientY), m = a ? {
    onPointerDown: (h) => {
      h.currentTarget.setPointerCapture(h.pointerId), d.current = { c: a.pen, w: a.pen === "erase" ? a.size * 3 : a.size, p: x(h) }, f();
    },
    onPointerMove: (h) => {
      const k = d.current;
      if (!k) return;
      const [S, N] = x(h), M = k.p.length;
      Math.abs(S - k.p[M - 2]) + Math.abs(N - k.p[M - 1]) < 3 || M >= 8e3 || (k.p.push(S, N), f());
    },
    onPointerUp: () => {
      const h = d.current;
      d.current = null, h && a.onLine(h);
    },
    onPointerCancel: () => {
      d.current = null, f();
    }
  } : {};
  return /* @__PURE__ */ l.jsx("canvas", { ref: v, className: `wb-canvas ${a ? "draw" : ""}`, role: "img", "aria-label": o, ...m });
}
function Gu({ api: c, small: a }) {
  var k;
  const [o, v] = P.useState(!1), [d, f] = P.useState(), x = Oh(c, d);
  if (x.err && !x.view) return null;
  const m = (k = x.view) == null ? void 0 : k.board, h = (m == null ? void 0 : m.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${a ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          x.view && x.view.boards.length > 1 ? `Whiteboard: ${m == null ? void 0 : m.name}` : "Whiteboard"
        ] }),
        !a && /* @__PURE__ */ l.jsxs("button", { onClick: () => v(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => v(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(Ku, { strokes: h, label: h.length ? `The whiteboard, ${h.length} lines` : "The whiteboard, empty" }) })
    ] }),
    o && /* @__PURE__ */ l.jsx(Hh, { api: c, b: x, pick: d, setPick: f, onClose: () => v(!1) })
  ] });
}
function Hh({ api: c, b: a, pick: o, setPick: v, onClose: d }) {
  var $;
  const [f, x] = P.useState(Ru[0][0]), [m, h] = P.useState(4), [k, S] = P.useState(""), N = ($ = a.view) == null ? void 0 : $.board, M = (N == null ? void 0 : N.strokes) ?? [], y = async (R, q) => {
    if (N)
      try {
        await c.call(`/api/ha/whiteboard/${R}`, { board: N.id }), S(q), await a.load(!0);
      } catch (J) {
        S(Ye(J.message));
      }
  }, L = async (R) => {
    if (N) {
      a.setView((q) => q && { ...q, board: { ...q.board, strokes: [...q.board.strokes ?? [], R] } });
      try {
        const q = await c.call("/api/ha/whiteboard/strokes", { board: N.id, stroke: R });
        a.ver.current = q.version;
      } catch (q) {
        S(Ye(q.message)), await a.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      a.view && a.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: o ?? (N == null ? void 0 : N.id), onChange: (R) => v(R.target.value), children: a.view.boards.map((R) => /* @__PURE__ */ l.jsx("option", { value: R.id, children: R.name }, R.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        Ru.map(([R, q]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === R, "aria-label": q, className: `pen ${f === R ? "on" : ""}`, onClick: () => x(R), children: /* @__PURE__ */ l.jsx("span", { style: { background: R } }) }, R)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => x("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([R, q]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": m === R, className: m === R ? "on" : "", onClick: () => h(R), children: q }, R)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-right", children: [
        /* @__PURE__ */ l.jsxs("button", { onClick: () => y("undo", "Took off the last line."), disabled: !M.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:undo" }),
          "Undo"
        ] }),
        N != null && N.can_restore && !M.length ? /* @__PURE__ */ l.jsxs("button", { onClick: () => y("restore", "Brought it back."), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:restore" }),
          "Bring it back"
        ] }) : /* @__PURE__ */ l.jsxs("button", { onClick: () => y("clear", "Cleared. Bring it back with the button if that was a mistake."), disabled: !M.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:delete-outline" }),
          "Clear"
        ] }),
        /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": "Close the whiteboard", onClick: d, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: k }),
    a.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: a.err }),
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: N && /* @__PURE__ */ l.jsx(Ku, { strokes: M, draw: { pen: f, size: m, onLine: L }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const Uh = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, Bh = (c) => c.split(/\s+/).map((a) => a[0]).join("").slice(0, 2).toUpperCase(), pt = ({ p: c, size: a = 40, ring: o }) => {
  const v = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: a, height: a, fontSize: a * 0.36, background: c.color || "var(--fc-accent)", color: mo(c.color) }, children: Bh(c.name) });
  return o ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: v }) : v;
};
function mo(c) {
  const a = /^#?([0-9a-f]{6})$/i.exec(c || "");
  if (!a) return;
  const o = (d) => {
    const f = parseInt(a[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, v = 0.2126 * o(0) + 0.7152 * o(2) + 0.0722 * o(4);
  return (v + 0.05) / 0.0625 > 1.05 / (v + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ye = (c) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(c) ? "FAITH isn't answering. Check that its container is running." : c;
function tr(c) {
  if (!c) return "";
  if (/^\d{2}:\d{2}$/.test(c)) {
    const [a, o] = c.split(":").map(Number);
    return new Date(2e3, 0, 1, a, o).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(c)) {
    const a = /* @__PURE__ */ new Date(`${c}T12:00:00`), o = Math.round((new Date(a.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return o === 0 ? "Today" : o === 1 ? "Tomorrow" : a.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return c;
}
function Kr({ text: c }) {
  const a = (f) => f.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((x, m) => /^(\*\*|__).+\1$/.test(x) ? /* @__PURE__ */ l.jsx("b", { children: x.slice(2, -2) }, m) : /^\*.+\*$/.test(x) ? /* @__PURE__ */ l.jsx("i", { children: x.slice(1, -1) }, m) : /^`.+`$/.test(x) ? /* @__PURE__ */ l.jsx("code", { children: x.slice(1, -1) }, m) : x), o = [];
  let v = [];
  const d = () => {
    v.length && o.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: v }, `l${o.length}`)), v = [];
  };
  return c.split(`
`).forEach((f, x) => {
    const m = f.replace(/^#{1,6}\s+/, ""), h = m.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (h) {
      v.push(/* @__PURE__ */ l.jsx("li", { children: a(h[1]) }, x));
      return;
    }
    d(), o.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      a(m),
      `
`
    ] }, x));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: o });
}
const Yu = (c, a = /* @__PURE__ */ new Date()) => {
  if (!c || !/^\d{2}:\d{2}$/.test(c)) return !0;
  const [o, v] = c.split(":").map(Number);
  return o * 60 + v >= a.getHours() * 60 + a.getMinutes();
};
function rr(c, a, o = {}, v = 6e4) {
  const [d, f] = P.useState(null), [x, m] = P.useState(""), h = P.useCallback(() => c.call(a, o).then((k) => {
    f(k), m("");
  }).catch((k) => m(k.message)), [c, a, JSON.stringify(o)]);
  return P.useEffect(() => {
    h();
    const k = setInterval(h, v), S = (N) => {
      var y;
      const M = (y = N.detail) == null ? void 0 : y.screen;
      (!M || M === c.screen) && h();
    };
    return window.addEventListener("faith-hub-changed", S), window.addEventListener(ho, h), () => {
      clearInterval(k), window.removeEventListener("faith-hub-changed", S), window.removeEventListener(ho, h);
    };
  }, [h, v]), { data: d, err: x, load: h };
}
function Wh({ api: c, items: a, can: o, onDone: v, say: d }) {
  const f = (x, m) => c.call(`/api/ha/approvals/${x}`, { approve: m }).then((h) => {
    d(h.text), v();
  }).catch((h) => d(Ye(h.message)));
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("ul", { children: a.map((x) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ l.jsx("div", { children: x.summary }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          "Asked by ",
          x.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      o && /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ l.jsx("button", { className: "primary", "aria-label": `Approve: ${x.summary}`, onClick: () => f(x.id, !0), children: "Approve" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Deny: ${x.summary}`, onClick: () => f(x.id, !1), children: "Deny" })
      ] })
    ] }, x.id)) }),
    !o && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function Xu({ c, api: a, can: o, reload: v, say: d }) {
  var k;
  const f = (S) => a.call("/api/ha/shopping/done", { args: { item: S } }).then((N) => {
    d(N.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), v();
  }).catch((N) => d(Ye(N.message))), x = c.items ?? [];
  let m;
  c.error ? m = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ye(c.error) }) : c.empty ? m = /* @__PURE__ */ l.jsx("div", { className: "empty", children: c.empty }) : c.kind === "schedule" ? m = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsx("span", { className: "time", children: tr(S.time) }),
    /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ l.jsx("div", { children: S.title }),
      S.meta && /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.meta })
    ] })
  ] }, N)) }) : c.kind === "meals" ? m = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsxs("span", { className: "label grow", children: [
      S.label,
      S.time && tr(S.time) !== "Today" ? ` · ${tr(S.time)}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("span", { children: S.title })
  ] }, N)) }) : c.kind === "checklist" || c.kind === "list" ? m = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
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
  ] }, S.entity_id)) }) : c.kind === "approvals" ? m = /* @__PURE__ */ l.jsx(Wh, { api: a, items: c.approvals ?? [], can: o, onDone: v, say: d }) : m = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: c.text });
  const h = c.kind === "checklist" ? x.length : c.kind === "approvals" ? (k = c.approvals) == null ? void 0 : k.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: Uh[c.id] || "mdi:note-text-outline" }),
      c.title,
      h ? /* @__PURE__ */ l.jsx("span", { className: "count", children: h }) : null
    ] }),
    m
  ] });
}
function Vh({ api: c, layout: a, onDone: o }) {
  const v = a.available, [d, f] = P.useState([...a.order, ...v.map((y) => y.id).filter((y) => !a.order.includes(y))]), [x, m] = P.useState(a.hidden), [h, k] = P.useState(""), S = (y) => {
    var L;
    return ((L = v.find(($) => $.id === y)) == null ? void 0 : L.title) ?? y;
  }, N = (y, L) => f(($) => {
    const R = [...$], q = y + L;
    return q < 0 || q >= R.length ? $ : ([R[y], R[q]] = [R[q], R[y]], R);
  }), M = (y) => c.call("/api/ha/prefs/cards", y).then(o).catch((L) => k(L.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((y, L) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !x.includes(y), onChange: ($) => m((R) => $.target.checked ? R.filter((q) => q !== y) : [...R, y]) }),
        "Show ",
        S(y)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} up`, disabled: L === 0, onClick: () => N(L, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} down`, disabled: L === d.length - 1, onClick: () => N(L, 1), children: "↓" })
    ] }, y)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => M({ order: d, hidden: x }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: o, children: "Cancel" }),
      a.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => M({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: h })
  ] });
}
function Qh({ api: c, config: a }) {
  var S;
  const { data: o, err: v, load: d } = rr(c, "/api/ha/view", a.cards ? { cards: a.cards } : {}), [f, x] = P.useState(!1), [m, h] = P.useState("");
  if (v) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }) });
  if (!o) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const k = o.person ? `${o.person.name}'s` : "The family's";
  return f && o.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Vh, { api: c, layout: o.layout, onDone: () => {
    x(!1), d();
  } }) }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    a.title !== "" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((S = o.layout) == null ? void 0 : S.can_arrange) && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => x(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hello", children: a.title ?? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        k,
        " ",
        /* @__PURE__ */ l.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    a.show_apps !== !1 && o.apps.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "section", children: /* @__PURE__ */ l.jsx("div", { className: "apps", children: o.apps.map((N) => /* @__PURE__ */ l.jsxs("a", { href: N.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ l.jsx("span", { children: N.icon || "↗" }),
      N.name
    ] }, N.id)) }) }),
    o.cards.map((N) => /* @__PURE__ */ l.jsx(Xu, { c: N, api: c, can: o.can_approve, reload: d, say: h }, N.id)),
    !o.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: m })
  ] });
}
const yo = (c) => c.call("/api/ha/hub/people");
function wo({ api: c, people: a, pick: o, onBack: v, onDone: d }) {
  const [f, x] = P.useState(""), [m, h] = P.useState(""), k = async (N) => {
    h("");
    try {
      const M = await c.call("/api/ha/hub/signin", N);
      vo(c.screen, M.hub_session), d();
    } catch (M) {
      h(M.message), x("");
    }
  }, S = (N) => x((M) => (M + N).slice(0, 8));
  return P.useEffect(() => {
    const N = (M) => {
      const y = M.composedPath()[0];
      if (!(y && /^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName))) {
        if (/^[0-9]$/.test(M.key)) S(M.key);
        else if (M.key === "Backspace") x((L) => L.slice(0, -1));
        else if (M.key === "Enter")
          f.length >= 4 && k({ person: o.id, pin: f });
        else if (M.key === "Escape") v();
        else return;
        M.preventDefault();
      }
    };
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, [f, o.id]), /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${o.name}`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx(pt, { p: o, size: 44 }),
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Hi, ",
        o.name
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: v, children: "Back" })
    ] }),
    (a == null ? void 0 : a.face_unlock) && a.suggested === o.id && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k({ person: o.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ l.jsx("div", { className: "dots", role: "status", "aria-label": `${f.length} digit${f.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, f.length) }, (N, M) => /* @__PURE__ */ l.jsx("span", { className: M < f.length ? "on" : "" }, M)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((N) => /* @__PURE__ */ l.jsx("button", { onClick: () => S(N), children: N }, N)),
      /* @__PURE__ */ l.jsx("button", { onClick: () => x(f.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => S("0"), children: "0" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: f.length < 4, onClick: () => k({ person: o.id, pin: f }), children: "OK" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: m })
  ] });
}
function ko({ api: c }) {
  const [a, o] = P.useState(""), [v, d] = P.useState(""), [f, x] = P.useState(!1), m = (k) => {
    k.length !== 6 || f || (x(!0), d(""), c.call("/api/ha/hub/pair", { code: k }).then((S) => ph(c.screen, S.device_token)).catch((S) => {
      d(S.message), o("");
    }).finally(() => x(!1)));
  }, h = (k) => {
    const S = k.replace(/\D/g, "").slice(0, 6);
    o(S), S.length === 6 && m(S);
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
      /* @__PURE__ */ l.jsx("input", { value: a, onChange: (k) => h(k.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: f })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "primary pair-go", type: "submit", disabled: a.length !== 6 || f, children: f ? "Pairing…" : "Pair" }),
    v ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: v }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Zu(c) {
  const a = P.useRef(null), [o, v] = P.useState("");
  return P.useEffect(() => {
    var m;
    if (!c) return;
    let f = null, x = !1;
    return (m = navigator.mediaDevices) == null || m.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((h) => {
      if (x) {
        h.getTracks().forEach((S) => S.stop());
        return;
      }
      f = h;
      const k = document.createElement("video");
      k.muted = !0, k.playsInline = !0, k.srcObject = h, k.play().catch(() => {
      }), a.current = k, v("");
    }).catch(() => v("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      x = !0, f == null || f.getTracks().forEach((h) => h.stop()), a.current = null;
    };
  }, [c]), { grab: P.useCallback(() => {
    const f = a.current;
    if (!f || !f.videoWidth) return null;
    const x = Math.min(1, 640 / f.videoWidth), m = document.createElement("canvas");
    return m.width = Math.round(f.videoWidth * x), m.height = Math.round(f.videoHeight * x), m.getContext("2d").drawImage(f, 0, 0, m.width, m.height), m.toDataURL("image/jpeg", 0.8);
  }, []), err: o };
}
function qu(c, a, o) {
  const v = Zu(a);
  return P.useEffect(() => {
    if (!a) return;
    let d = !1;
    const x = setInterval(async () => {
      if (d || document.hidden) return;
      const m = v.grab();
      if (m) {
        d = !0;
        try {
          const h = await c.call("/api/ha/hub/face", { image: m });
          o(h.suggested ?? null);
        } catch {
        }
        d = !1;
      }
    }, 4e3);
    return () => clearInterval(x);
  }, [a, v.grab]), v.err;
}
function Ju({ api: c, teach: a, name: o, onClose: v }) {
  const [d, f] = P.useState(""), [x, m] = P.useState(null), [h, k] = P.useState(!1), S = Zu(a.face), N = async () => {
    f("Look at the screen…"), k(!0);
    let y = 0;
    try {
      for (let L = 0; L < 3; L++) {
        await new Promise((R) => setTimeout(R, 900));
        const $ = S.grab();
        if (!$) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          y = (await c.call("/api/ha/hub/teach", { kind: "face", image: $ })).samples, f(`Got it (${L + 1} of 3). Turn your head a little.`);
        } catch (R) {
          f(R.message);
          return;
        }
      }
      f(`Thanks, ${o}. FAITH has ${y} pictures of your face (only numbers, never the photo).`);
    } finally {
      k(!1);
    }
  }, M = async () => {
    if (x) {
      x.stop(), m(null);
      return;
    }
    try {
      const y = await navigator.mediaDevices.getUserMedia({ audio: !0 }), L = new MediaRecorder(y), $ = [];
      L.ondataavailable = (R) => R.data.size && $.push(R.data), L.onstop = async () => {
        y.getTracks().forEach((q) => q.stop());
        const R = new Blob($, { type: L.mimeType || "audio/webm" });
        try {
          const q = await c.call("/api/ha/hub/teach", { kind: "voice", audio: No(new Uint8Array(await R.arrayBuffer())), mime: R.type.split(";")[0] });
          f(`Saved. FAITH has ${q.samples} recording${q.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (q) {
          f(q.message);
        }
      }, L.start(), m(L), f("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      f("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Teach FAITH ",
        o
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        x == null || x.stop(), m(null), v();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    a.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: N, disabled: !!x || h, children: h ? "Taking photos…" : "Teach my face" }),
    a.face && S.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: S.err }),
    a.voice && /* @__PURE__ */ l.jsx("button", { onClick: M, disabled: h, children: x ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function jo(c, a) {
  var v;
  const o = P.useRef(0);
  P.useEffect(() => {
    if (!(a != null && a.hub)) return;
    const d = () => {
      Date.now() - o.current > 15e3 && (o.current = Date.now(), c.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(v = a == null ? void 0 : a.hub) == null ? void 0 : v.person.id]), P.useEffect(() => {
    a && !a.hub && a.household && c.screen && Hu(c.screen) && vo(c.screen, null);
  }, [a]);
}
function So(c, a, o) {
  var m, h;
  const [v, d] = P.useState(0), [, f] = P.useState(0);
  P.useEffect(() => {
    d(a != null && a.hub ? Date.now() + a.hub.remaining_seconds * 1e3 : 0);
  }, [(m = a == null ? void 0 : a.hub) == null ? void 0 : m.remaining_seconds, (h = a == null ? void 0 : a.hub) == null ? void 0 : h.person.id]), P.useEffect(() => {
    if (!v) return;
    const k = setInterval(() => f((S) => S + 1), 1e3);
    return () => clearInterval(k);
  }, [v]);
  const x = v ? Math.max(0, Math.round((v - Date.now()) / 1e3)) : 1 / 0;
  return { soon: x <= 20, left: x, stay: () => c.call("/api/ha/hub/activity").then(o).catch(() => {
  }) };
}
const ol = async (c) => {
  await c.call("/api/ha/hub/signout").catch(() => {
  }), vo(c.screen, null);
};
function Kh({ api: c }) {
  const { data: a, err: o, load: v } = rr(c, "/api/ha/view", { cards: [] }, 1e4), [d, f] = P.useState(null), [x, m] = P.useState(null), [h, k] = P.useState("");
  jo(c, a);
  const S = So(c, a, v);
  return c.screen ? o ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(o) }) }) : a ? a.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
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
      /* @__PURE__ */ l.jsx("button", { onClick: () => ol(c), children: "Sign out" })
    ] })
  ] }) }) : a.person ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(pt, { p: a.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: a.person.name }),
      /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : a.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(ko, { api: c }) }) : x ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(wo, { api: c, people: d, pick: x, onBack: () => m(null), onDone: () => {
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
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => yo(c).then((N) => {
        f(N);
        const M = N.people.find((y) => y.id === N.suggested);
        M && m(M);
      }).catch((N) => k(N.message)), children: "Sign in" }) })
    ] }),
    h && /* @__PURE__ */ l.jsx("div", { className: "err", children: h })
  ] }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ l.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const Gh = [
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
], ed = (c) => {
  var a;
  return ((a = Gh.find(([o]) => o.test(c))) == null ? void 0 : a[1]) ?? c.replace(/_/g, " ");
};
function td(c) {
  const [a, o] = P.useState(!1), [v, d] = P.useState(1), [f, x] = P.useState(0);
  return P.useEffect(() => {
    let m = !0, h, k, S, N;
    const M = (L) => new Promise(($) => {
      const R = setTimeout($, L);
      N = () => {
        clearTimeout(R), $();
      };
    }), y = () => {
      document.hidden || N == null || N();
    };
    return document.addEventListener("visibilitychange", y), (async () => {
      for (; m; ) {
        if (document.hidden) {
          h = k = void 0, await M(6e4);
          continue;
        }
        try {
          const L = await c.call("/api/ha/activity", k === void 0 ? {} : { since: k });
          if (!m) return;
          if (!L.version) {
            await M(6e4);
            continue;
          }
          (h === void 0 || L.jobs < h) && (h = L.jobs), k = L.version, o(L.busy), x(L.jobs - h), clearTimeout(S), L.busy ? d(L.level) : S = setTimeout(() => d(1), 4e3);
        } catch (L) {
          if (!m || /can't call|not found/i.test((L == null ? void 0 : L.message) ?? "")) return;
          o(!1), d(1), h = k = void 0, await M(15e3);
        }
      }
    })(), () => {
      m = !1, clearTimeout(S), N == null || N(), document.removeEventListener("visibilitychange", y);
    };
  }, [c]), { busy: a, rings: v, jobs: f };
}
let Yh;
const bn = () => Yh ?? (Yh = new AudioContext()), Xh = (c) => {
  const a = new Uint8Array(c.fftSize);
  c.getByteTimeDomainData(a);
  let o = 0;
  for (const v of a) o += ((v - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(o / a.length) * 4);
}, No = (c) => {
  let a = "";
  for (let o = 0; o < c.length; o += 32768) a += String.fromCharCode(...c.subarray(o, o + 32768));
  return btoa(a);
};
function al(c, a, o = "") {
  const [v, d] = P.useState([]), [f, x] = P.useState(!1), [m, h] = P.useState(null), [k, S] = P.useState(!1), [N, M] = P.useState(0), y = P.useRef(null), L = P.useRef(null), $ = P.useRef(null), R = P.useCallback(() => {
    y.current = null, c.call("/api/ha/chat/history").then((ue) => {
      y.current = ue.conversation_id, d(ue.messages.map((le) => ({ me: le.role === "user", text: le.content })));
    }).catch(() => d([]));
  }, [c]);
  P.useEffect(() => {
    R();
    const ue = (le) => {
      var X;
      ((X = le.detail) == null ? void 0 : X.screen) === c.screen && R();
    };
    return window.addEventListener("faith-hub-changed", ue), () => window.removeEventListener("faith-hub-changed", ue);
  }, [R]);
  const [, q] = P.useState(0);
  P.useEffect(() => {
    if (!N) return;
    const ue = setTimeout(() => q((le) => le + 1), 3100);
    return () => clearTimeout(ue);
  }, [N]), P.useEffect(() => () => {
    var ue;
    (ue = $.current) == null || ue.pause();
  }, []);
  const J = async (ue) => {
    var le;
    try {
      const X = await c.call("/api/ha/speak", { text: ue });
      (le = $.current) == null || le.pause();
      const fe = new Audio(`data:${X.mime};base64,${X.audio}`), ce = bn().createAnalyser();
      ce.fftSize = 512, bn().createMediaElementSource(fe).connect(ce), ce.connect(bn().destination), $.current = fe, L.current = ce, S(!0);
      const W = () => {
        $.current === fe && (L.current = null, S(!1));
      };
      fe.onended = W, fe.onerror = W, await bn().resume(), await fe.play();
    } catch {
      L.current = null, S(!1);
    }
  }, Ce = async (ue, le) => {
    x(!0), d((X) => [...X, ...le ? [{ me: !0, text: le }] : [], { text: "…" }]);
    try {
      const X = await c.call("/api/ha/chat", { ...ue, ...o ? { lead: o } : {}, conversation_id: y.current });
      y.current = X.conversation_id, d((fe) => {
        var ce;
        return [
          ...fe.slice(0, -1),
          ...X.heard ? [{ me: !0, text: X.heard + (X.speaker ? ` (${X.speaker.name}${X.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...X.confirms.map((W) => ({ text: "", confirm: W })),
          ...X.approvals.map((W) => ({ text: "", waiting: W.summary })),
          { text: X.text, tools: X.tools, photos: (ce = X.photos) != null && ce.length ? X.photos : void 0 }
        ];
      }), M(Date.now()), a && X.text && J(X.text);
    } catch (X) {
      d((fe) => [...fe.slice(0, -1), { text: Ye(X.message) === X.message ? `Sorry, that didn't work: ${X.message}` : Ye(X.message) }]);
    } finally {
      x(!1);
    }
  }, Se = async () => {
    var ue;
    if (m) {
      m.stop(), h(null);
      return;
    }
    (ue = $.current) == null || ue.pause(), L.current = null, S(!1);
    try {
      const le = await navigator.mediaDevices.getUserMedia({ audio: !0 }), X = new MediaRecorder(le), fe = [];
      try {
        const ce = bn().createAnalyser();
        ce.fftSize = 512, bn().createMediaStreamSource(le).connect(ce), L.current = ce, bn().resume();
      } catch {
      }
      X.ondataavailable = (ce) => ce.data.size && fe.push(ce.data), X.onstop = async () => {
        le.getTracks().forEach((W) => W.stop()), L.current = null;
        const ce = new Blob(fe, { type: X.mimeType || "audio/webm" });
        Ce({ audio: No(new Uint8Array(await ce.arrayBuffer())), mime: ce.type.split(";")[0] }, "");
      }, X.start(), h(X);
    } catch {
      d((le) => [...le, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, _e = (ue, le) => c.call(`/api/ha/confirm/${ue}`, { approve: le }).then((X) => d((fe) => fe.map((ce) => {
    var W;
    return ((W = ce.confirm) == null ? void 0 : W.id) === ue ? { ...ce, confirm: { ...ce.confirm, done: X.text } } : ce;
  }))).catch((X) => d((fe) => [...fe, { text: X.message }])), Ee = P.useCallback(() => L.current ? Xh(L.current) : void 0, []), he = td(c), de = m ? "listening" : f || he.busy ? "thinking" : k || !a && Date.now() - N < 3e3 ? "speaking" : "idle", xe = `Thinking…${de === "thinking" && he.busy ? Vu[he.rings].replace(", ", " ") : ""}`, pe = () => {
    y.current = null, d([]);
  };
  return { lines: v, busy: f, rec: m, state: de, rings: he.rings, jobs: he.jobs, thinking: xe, level: Ee, send: Ce, mic: Se, answer: _e, fresh: pe };
}
function cl({ api: c, photos: a }) {
  const [o, v] = P.useState({});
  P.useEffect(() => {
    let f = !0;
    for (const x of a) c.call("/api/ha/photo", { source: x.source, id: x.id }).then((m) => f && v((h) => ({ ...h, [x.id]: m.data_url }))).catch(() => {
    });
    return () => {
      f = !1;
    };
  }, [a.map((f) => f.id).join()]);
  const d = (f) => {
    var x;
    return [f.kind === "video" ? "Video" : "Photo", f.taken && `from ${f.taken.slice(0, 10)}`, f.place && `in ${f.place}`, ((x = f.people) == null ? void 0 : x.length) && `with ${f.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ l.jsx("div", { className: "photos", children: a.map((f) => /* @__PURE__ */ l.jsxs("a", { href: f.link, target: "_blank", rel: "noreferrer", "aria-label": `${d(f)}. Opens in Immich.`, title: d(f), children: [
    o[f.id] ? /* @__PURE__ */ l.jsx("img", { src: o[f.id], alt: "" }) : /* @__PURE__ */ l.jsx("span", { className: "ph" }),
    f.kind === "video" && /* @__PURE__ */ l.jsx("span", { className: "vid", children: "Video" })
  ] }, f.id)) });
}
function Gr({ l: c, answer: a }) {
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
const Zh = 28e6;
async function qh(c) {
  var d;
  const a = await createImageBitmap(c), o = Math.min(1, 1600 / Math.max(a.width, a.height)), v = document.createElement("canvas");
  return v.width = Math.round(a.width * o), v.height = Math.round(a.height * o), v.getContext("2d").drawImage(a, 0, 0, v.width, v.height), (d = a.close) == null || d.call(a), v.toDataURL("image/jpeg", 0.85);
}
function ul({ c, placeholder: a = "Ask FAITH" }) {
  const [o, v] = P.useState(""), [d, f] = P.useState(null), [x, m] = P.useState(""), h = P.useRef(null), k = async (N) => {
    if (m(""), !!N)
      try {
        if (N.type.startsWith("video/")) {
          if (N.size > Zh) {
            m("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: No(new Uint8Array(await N.arrayBuffer())), mime: N.type, name: N.name });
        } else f({ kind: "photo", data: await qh(N) });
      } catch {
        m("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const N = o.trim();
    if (!N && !d || c.busy) return;
    const M = { text: N };
    (d == null ? void 0 : d.kind) === "photo" && (M.image = d.data), (d == null ? void 0 : d.kind) === "video" && (M.video = d.data, M.video_mime = d.mime), c.send(M, d ? `${d.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${N ? `: ${N}` : ""}` : N), v(""), f(null);
  };
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    (d || x) && /* @__PURE__ */ l.jsxs("div", { className: "attached", role: "status", children: [
      (d == null ? void 0 : d.kind) === "photo" && /* @__PURE__ */ l.jsx("img", { src: d.data, alt: "The photo you're sending" }),
      (d == null ? void 0 : d.kind) === "video" && /* @__PURE__ */ l.jsxs("span", { children: [
        "🎞️ ",
        d.name
      ] }),
      x && /* @__PURE__ */ l.jsx("span", { children: x }),
      d && /* @__PURE__ */ l.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => f(null), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (N) => {
      N.preventDefault(), S();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: c.rec ? "rec" : "", title: c.rec ? "Stop and send" : "Talk", "aria-label": c.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!c.rec, disabled: c.busy, onClick: c.mic, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: c.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: c.busy || !!c.rec, onClick: () => {
        var N;
        return (N = h.current) == null ? void 0 : N.click();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ l.jsx("input", { ref: h, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (N) => {
        var M;
        k((M = N.target.files) == null ? void 0 : M[0]), N.target.value = "";
      } }),
      /* @__PURE__ */ l.jsx("input", { value: o, onChange: (N) => v(N.target.value), "aria-label": "Message to FAITH", placeholder: c.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : a }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: c.busy || !o.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Jh({ api: c, config: a }) {
  const o = al(c, a.speak === !0), v = P.useRef(null);
  return P.useEffect(() => {
    var d;
    (d = v.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [o.lines]), /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx(nr, { className: "emblem", size: 56, tone: c.dark ? "dark" : "light", state: o.state, rings: o.rings, jobs: o.jobs, level: o.level }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Ask FAITH" }),
      o.lines.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: o.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !o.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      o.lines.map((d, f) => {
        var x, m;
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(Gr, { l: d, answer: o.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Kr, { text: d.text }) }),
          !!((x = d.photos) != null && x.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: d.photos }),
          !!((m = d.tools) != null && m.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(ed))].map((h) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: h }, h)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: v })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: o })
  ] });
}
const nd = (c) => c.getHours() < 5 ? "Good night" : c.getHours() < 12 ? "Good morning" : c.getHours() < 18 ? "Good afternoon" : "Good evening";
function rd({ api: c, config: a }) {
  var de, xe, pe, ue, le, X, fe, ce;
  const { data: o, err: v, load: d } = rr(c, "/api/ha/view", { cards: a.cards ?? ["today"] }, 3e4), f = al(c, a.speak !== !1), [x, m] = P.useState(/* @__PURE__ */ new Date()), [h, k] = P.useState(null), [S, N] = P.useState(null), [M, y] = P.useState(!1);
  P.useEffect(() => {
    const W = setInterval(() => m(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(W);
  }, []), P.useEffect(() => {
    o != null && o.hub || y(!1);
  }, [(de = o == null ? void 0 : o.hub) == null ? void 0 : de.person.id]), jo(c, o);
  const L = So(c, o, d), $ = !!c.screen && !!o && !o.person;
  P.useEffect(() => {
    $ && (o != null && o.can_sign_in) && yo(c).then(k).catch(() => {
    });
  }, [$, o == null ? void 0 : o.can_sign_in, (xe = o == null ? void 0 : o.hub) == null ? void 0 : xe.person.id]);
  const R = qu(c, !!($ && (h != null && h.face_scan) && !S && !M), (W) => k((me) => me && me.suggested !== W ? { ...me, suggested: W } : me)), q = ((pe = o == null ? void 0 : o.hub) == null ? void 0 : pe.person) ?? (o == null ? void 0 : o.person) ?? null, J = [...f.lines].reverse().find((W) => !W.me && !W.confirm && !W.waiting), Ce = [...f.lines].reverse().find((W) => W.me), Se = f.lines.filter((W) => W.confirm && !W.confirm.done || W.waiting).slice(-2), _e = o == null ? void 0 : o.cards.flatMap((W) => W.kind === "schedule" ? W.items ?? [] : []).find((W) => !W.done && Yu(W.time, x)), Ee = Number(a.size) || 300, he = f.rec ? "Listening… tap FAITH to send" : f.state === "thinking" ? f.thinking : f.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: x.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(o != null && o.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          o.pending_approvals,
          " waiting for approval"
        ] }),
        (o == null ? void 0 : o.hub) && L.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          o.hub.person.name,
          " in ",
          L.left,
          "s"
        ] }),
        (o == null ? void 0 : o.hub) && L.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: L.stay, children: "Stay" }),
        ((ue = o == null ? void 0 : o.hub) == null ? void 0 : ue.teach) && (o.hub.teach.face || o.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => y(!0), children: "Teach FAITH me" }),
        (o == null ? void 0 : o.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ol(c).then(d), children: [
          "Sign out ",
          o.hub.person.name
        ] })
      ] })
    ] }),
    v && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        nd(x),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: q ? q.name : "Everyone" }),
        "."
      ] }),
      (_e || !!((le = o == null ? void 0 : o.home) != null && le.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [_e ? `Next: ${tr(_e.time)} ${_e.title}` : "", (X = o == null ? void 0 : o.home) != null && X.length ? `Home now: ${o.home.map((W) => W.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(nr, { size: Ee, tone: c.dark ? "dark" : "light", state: f.state, rings: f.rings, jobs: f.jobs, level: f.level }) }),
      he && /* @__PURE__ */ l.jsx("div", { className: "hint", children: he }),
      Ce && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        Ce.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: J && J.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Kr, { text: J.text }),
        !!((fe = J.photos) != null && fe.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: J.photos.slice(0, 6) })
      ] }) }),
      Se.map((W, me) => /* @__PURE__ */ l.jsx(Gr, { l: W, answer: f.answer }, me))
    ] }),
    a.show_input !== !1 && /* @__PURE__ */ l.jsx(ul, { c: f, placeholder: "Or type to FAITH" }),
    $ && (o == null ? void 0 : o.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(ko, { api: c }) }),
    $ && h && !(o != null && o.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      h.people.map((W) => /* @__PURE__ */ l.jsxs("button", { className: `face ${h.suggested === W.id ? "on" : ""}`, "aria-current": h.suggested === W.id ? "true" : void 0, onClick: () => N(W), children: [
        /* @__PURE__ */ l.jsx(pt, { p: W, size: 56, ring: h.suggested === W.id }),
        W.name,
        h.suggested === W.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, W.id)),
      R && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: R })
    ] }),
    M && ((ce = o == null ? void 0 : o.hub) == null ? void 0 : ce.teach) && /* @__PURE__ */ l.jsx(Ju, { api: c, teach: o.hub.teach, name: o.hub.person.name, onClose: () => y(!1) }),
    S && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(wo, { api: c, people: h, pick: S, onBack: () => N(null), onDone: () => {
      N(null), d();
    } }) })
  ] });
}
const Au = (c) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: c.currency || "USD" }).format(c.amount);
  } catch {
    return `${c.amount.toFixed(2)} ${c.currency}`;
  }
};
function ep({ api: c, config: a }) {
  const { data: o, err: v, load: d } = rr(c, "/api/ha/rewards"), [f, x] = P.useState(""), m = (k, S, N) => c.call(k, { args: S }).then((M) => {
    x(M.approval ? `${N} A grown-up will approve it.` : N), d();
  }).catch((M) => x(M.message));
  if (v) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(v) }) });
  if (!o) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const h = (k) => `${k} pt${k === 1 ? "" : "s"}`;
  return /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Points & rewards" })
    ] }),
    o.me ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "section mine", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "honey", children: [
          /* @__PURE__ */ l.jsx("span", { className: "big", children: o.me.points }),
          /* @__PURE__ */ l.jsx("span", { className: "label", children: "points" })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            o.me.name,
            "'s points"
          ] }),
          /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Do jobs, ask a grown-up, and spend them on rewards." }),
          o.me.card && /* @__PURE__ */ l.jsxs("div", { className: "cardbal", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:credit-card-outline" }),
            "My card: ",
            /* @__PURE__ */ l.jsx("b", { children: Au(o.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Jobs" }),
        !o.activities.some((k) => k.kids_can_claim) && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: o.activities.filter((k) => k.kids_can_claim).map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsx("span", { className: "grow", children: k.name }),
          /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
            "+",
            h(k.points)
          ] }),
          /* @__PURE__ */ l.jsx("button", { onClick: () => m("/api/ha/rewards/claim", { activity: k.id }, `Asked for ${h(k.points)} for "${k.name}".`), children: "I did it" })
        ] }, k.id)) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Rewards" }),
        !o.rewards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: o.rewards.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
            k.name,
            k.kind === "money" && k.amount && o.me.card && !/card/i.test(k.name) ? /* @__PURE__ */ l.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "pill", children: h(k.cost) }),
          /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: o.me.points < k.cost, onClick: () => m("/api/ha/rewards/redeem", { reward: k.id }, `Asked for "${k.name}".`), children: "Get it" })
        ] }, k.id)) })
      ] })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      !o.kids.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ l.jsx("ul", { children: o.kids.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ l.jsx(pt, { p: k, size: 34 }),
        /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
          k.name,
          k.card && /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
            " · card ",
            Au(k.card)
          ] })
        ] }),
        /* @__PURE__ */ l.jsx("span", { className: "pill", children: h(k.points) }),
        o.can_give && /* @__PURE__ */ l.jsx("div", { className: "btns", children: o.allowed_points.map((S) => /* @__PURE__ */ l.jsxs("button", { "aria-label": `Give ${k.name} ${h(S)}`, onClick: () => m("/api/ha/rewards/award", { person: k.id, points: S, reason: "Well done (from the dashboard)" }, `Gave ${k.name} ${h(S)}.`), children: [
          "+",
          S
        ] }, S)) })
      ] }, k.id)) }),
      !o.can_give && o.kids.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: f })
  ] });
}
const Fu = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function tp({ api: c, config: a }) {
  const o = a.quote ?? Fu[Math.floor(Date.now() / 864e5) % Fu.length], v = P.useRef(null), d = td(c), f = () => {
    var x;
    return (x = v.current) == null ? void 0 : x.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: a.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: v, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: f, onKeyDown: (x) => {
    (x.key === "Enter" || x.key === " ") && f();
  }, children: [
    /* @__PURE__ */ l.jsx(nr, { size: a.size ?? 96, tone: c.dark ? "dark" : "light", state: d.busy ? "thinking" : "idle", rings: d.rings, jobs: d.jobs }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: o })
  ] }) });
}
function fn(c, a, o, v, d) {
  if (customElements.get(c)) return;
  class f extends HTMLElement {
    constructor() {
      super(...arguments);
      Oe(this, "_hass");
      Oe(this, "_config");
      Oe(this, "_root");
      Oe(this, "_api");
    }
    setConfig(h) {
      this._config = { ...h }, this._api = void 0, this.render();
    }
    set hass(h) {
      const k = !this._hass;
      this._hass = h, gh(h), k && this.render();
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
          const h = this.shadowRoot ?? this.attachShadow({ mode: "open" }), k = document.createElement("style");
          k.textContent = fh, h.appendChild(k);
          const S = document.createElement("div");
          h.appendChild(S), this._root = dh.createRoot(S);
        }
        this._api ?? (this._api = vh(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(v, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(c, f), (window.customCards ?? (window.customCards = [])).push({ type: c, name: a, description: o, preview: !1 });
}
let $u = !1;
function uo() {
  if (!$u) {
    $u = !0, fn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", Qh, 6), fn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", Kh, 2), fn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Jh, 6), fn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", rd, 9), fn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", Eh, 12), fn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", tp, 2), fn("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", Dh, 12), fn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", ep, 4);
    for (const c of [0, 500, 2e3, 6e3]) setTimeout(np, c);
  }
}
const Ou = () => !!customElements.get("home-assistant");
if (Ou()) uo();
else {
  const c = setInterval(() => {
    Ou() && (clearInterval(c), uo());
  }, 50);
  setTimeout(() => {
    clearInterval(c), uo();
  }, 2e4);
}
function np() {
  const c = [], a = (o) => o.querySelectorAll("*").forEach((v) => {
    var d;
    if (v.tagName === "HUI-ERROR-CARD") {
      const f = v._config ?? v.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && c.push(v);
    }
    v.shadowRoot && a(v.shadowRoot);
  });
  a(document);
  for (const o of c) o.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return c.length;
}
export {
  ul as AskBar,
  pt as Avatar,
  Gr as Held,
  rd as HubCard,
  Kr as Md,
  ko as PairForm,
  cl as Photos,
  wo as PinPad,
  Xu as Section,
  Ju as Teach,
  ed as friendly,
  nd as greeting,
  mo as inkOn,
  yo as loadPeople,
  tr as niceTime,
  Ye as plain,
  ol as signOut,
  Yu as upcoming,
  al as useChat,
  td as useDoing,
  qu as useFaceScan,
  jo as useHubKeepAlive,
  So as useSignOutIn,
  rr as useView
};
