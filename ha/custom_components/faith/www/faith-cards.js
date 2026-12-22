var Zf = Object.defineProperty;
var qf = (c, a, s) => a in c ? Zf(c, a, { enumerable: !0, configurable: !0, writable: !0, value: s }) : c[a] = s;
var Ke = (c, a, s) => qf(c, typeof a != "symbol" ? a + "" : a, s);
var ns = { exports: {} }, Br = {}, rs = { exports: {} }, de = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hu;
function Jf() {
  if (hu) return de;
  hu = 1;
  var c = Symbol.for("react.element"), a = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), g = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), w = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), N = Symbol.iterator;
  function L(v) {
    return v === null || typeof v != "object" ? null : (v = N && v[N] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var x = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, R = Object.assign, O = {};
  function A(v, z, B) {
    this.props = v, this.context = z, this.refs = O, this.updater = B || x;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(v, z) {
    if (typeof v != "object" && typeof v != "function" && v != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, v, z, "setState");
  }, A.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function X() {
  }
  X.prototype = A.prototype;
  function q(v, z, B) {
    this.props = v, this.context = z, this.refs = O, this.updater = B || x;
  }
  var Se = q.prototype = new X();
  Se.constructor = q, R(Se, A.prototype), Se.isPureReactComponent = !0;
  var ke = Array.isArray, Ne = Object.prototype.hasOwnProperty, ve = { current: null }, ue = { key: !0, ref: !0, __self: !0, __source: !0 };
  function _e(v, z, B) {
    var ne, le = {}, oe = null, pe = null;
    if (z != null) for (ne in z.ref !== void 0 && (pe = z.ref), z.key !== void 0 && (oe = "" + z.key), z) Ne.call(z, ne) && !ue.hasOwnProperty(ne) && (le[ne] = z[ne]);
    var te = arguments.length - 2;
    if (te === 1) le.children = B;
    else if (1 < te) {
      for (var ce = Array(te), be = 0; be < te; be++) ce[be] = arguments[be + 2];
      le.children = ce;
    }
    if (v && v.defaultProps) for (ne in te = v.defaultProps, te) le[ne] === void 0 && (le[ne] = te[ne]);
    return { $$typeof: c, type: v, key: oe, ref: pe, props: le, _owner: ve.current };
  }
  function ee(v, z) {
    return { $$typeof: c, type: v.type, key: z, ref: v.ref, props: v.props, _owner: v._owner };
  }
  function Z(v) {
    return typeof v == "object" && v !== null && v.$$typeof === c;
  }
  function K(v) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(B) {
      return z[B];
    });
  }
  var fe = /\/+/g;
  function ae(v, z) {
    return typeof v == "object" && v !== null && v.key != null ? K("" + v.key) : z.toString(36);
  }
  function xe(v, z, B, ne, le) {
    var oe = typeof v;
    (oe === "undefined" || oe === "boolean") && (v = null);
    var pe = !1;
    if (v === null) pe = !0;
    else switch (oe) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (v.$$typeof) {
          case c:
          case a:
            pe = !0;
        }
    }
    if (pe) return pe = v, le = le(pe), v = ne === "" ? "." + ae(pe, 0) : ne, ke(le) ? (B = "", v != null && (B = v.replace(fe, "$&/") + "/"), xe(le, z, B, "", function(be) {
      return be;
    })) : le != null && (Z(le) && (le = ee(le, B + (!le.key || pe && pe.key === le.key ? "" : ("" + le.key).replace(fe, "$&/") + "/") + v)), z.push(le)), 1;
    if (pe = 0, ne = ne === "" ? "." : ne + ":", ke(v)) for (var te = 0; te < v.length; te++) {
      oe = v[te];
      var ce = ne + ae(oe, te);
      pe += xe(oe, z, B, ce, le);
    }
    else if (ce = L(v), typeof ce == "function") for (v = ce.call(v), te = 0; !(oe = v.next()).done; ) oe = oe.value, ce = ne + ae(oe, te++), pe += xe(oe, z, B, ce, le);
    else if (oe === "object") throw z = String(v), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function Ie(v, z, B) {
    if (v == null) return v;
    var ne = [], le = 0;
    return xe(v, ne, "", "", function(oe) {
      return z.call(B, oe, le++);
    }), ne;
  }
  function J(v) {
    if (v._status === -1) {
      var z = v._result;
      z = z(), z.then(function(B) {
        (v._status === 0 || v._status === -1) && (v._status = 1, v._result = B);
      }, function(B) {
        (v._status === 0 || v._status === -1) && (v._status = 2, v._result = B);
      }), v._status === -1 && (v._status = 0, v._result = z);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var me = { current: null }, H = { transition: null }, _ = { ReactCurrentDispatcher: me, ReactCurrentBatchConfig: H, ReactCurrentOwner: ve };
  function M() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return de.Children = { map: Ie, forEach: function(v, z, B) {
    Ie(v, function() {
      z.apply(this, arguments);
    }, B);
  }, count: function(v) {
    var z = 0;
    return Ie(v, function() {
      z++;
    }), z;
  }, toArray: function(v) {
    return Ie(v, function(z) {
      return z;
    }) || [];
  }, only: function(v) {
    if (!Z(v)) throw Error("React.Children.only expected to receive a single React element child.");
    return v;
  } }, de.Component = A, de.Fragment = s, de.Profiler = d, de.PureComponent = q, de.StrictMode = g, de.Suspense = p, de.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = _, de.act = M, de.cloneElement = function(v, z, B) {
    if (v == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + v + ".");
    var ne = R({}, v.props), le = v.key, oe = v.ref, pe = v._owner;
    if (z != null) {
      if (z.ref !== void 0 && (oe = z.ref, pe = ve.current), z.key !== void 0 && (le = "" + z.key), v.type && v.type.defaultProps) var te = v.type.defaultProps;
      for (ce in z) Ne.call(z, ce) && !ue.hasOwnProperty(ce) && (ne[ce] = z[ce] === void 0 && te !== void 0 ? te[ce] : z[ce]);
    }
    var ce = arguments.length - 2;
    if (ce === 1) ne.children = B;
    else if (1 < ce) {
      te = Array(ce);
      for (var be = 0; be < ce; be++) te[be] = arguments[be + 2];
      ne.children = te;
    }
    return { $$typeof: c, type: v.type, key: le, ref: oe, props: ne, _owner: pe };
  }, de.createContext = function(v) {
    return v = { $$typeof: w, _currentValue: v, _currentValue2: v, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, v.Provider = { $$typeof: f, _context: v }, v.Consumer = v;
  }, de.createElement = _e, de.createFactory = function(v) {
    var z = _e.bind(null, v);
    return z.type = v, z;
  }, de.createRef = function() {
    return { current: null };
  }, de.forwardRef = function(v) {
    return { $$typeof: m, render: v };
  }, de.isValidElement = Z, de.lazy = function(v) {
    return { $$typeof: S, _payload: { _status: -1, _result: v }, _init: J };
  }, de.memo = function(v, z) {
    return { $$typeof: k, type: v, compare: z === void 0 ? null : z };
  }, de.startTransition = function(v) {
    var z = H.transition;
    H.transition = {};
    try {
      v();
    } finally {
      H.transition = z;
    }
  }, de.unstable_act = M, de.useCallback = function(v, z) {
    return me.current.useCallback(v, z);
  }, de.useContext = function(v) {
    return me.current.useContext(v);
  }, de.useDebugValue = function() {
  }, de.useDeferredValue = function(v) {
    return me.current.useDeferredValue(v);
  }, de.useEffect = function(v, z) {
    return me.current.useEffect(v, z);
  }, de.useId = function() {
    return me.current.useId();
  }, de.useImperativeHandle = function(v, z, B) {
    return me.current.useImperativeHandle(v, z, B);
  }, de.useInsertionEffect = function(v, z) {
    return me.current.useInsertionEffect(v, z);
  }, de.useLayoutEffect = function(v, z) {
    return me.current.useLayoutEffect(v, z);
  }, de.useMemo = function(v, z) {
    return me.current.useMemo(v, z);
  }, de.useReducer = function(v, z, B) {
    return me.current.useReducer(v, z, B);
  }, de.useRef = function(v) {
    return me.current.useRef(v);
  }, de.useState = function(v) {
    return me.current.useState(v);
  }, de.useSyncExternalStore = function(v, z, B) {
    return me.current.useSyncExternalStore(v, z, B);
  }, de.useTransition = function() {
    return me.current.useTransition();
  }, de.version = "18.3.1", de;
}
var mu;
function ms() {
  return mu || (mu = 1, rs.exports = Jf()), rs.exports;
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
var gu;
function ep() {
  if (gu) return Br;
  gu = 1;
  var c = ms(), a = Symbol.for("react.element"), s = Symbol.for("react.fragment"), g = Object.prototype.hasOwnProperty, d = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function w(m, p, k) {
    var S, N = {}, L = null, x = null;
    k !== void 0 && (L = "" + k), p.key !== void 0 && (L = "" + p.key), p.ref !== void 0 && (x = p.ref);
    for (S in p) g.call(p, S) && !f.hasOwnProperty(S) && (N[S] = p[S]);
    if (m && m.defaultProps) for (S in p = m.defaultProps, p) N[S] === void 0 && (N[S] = p[S]);
    return { $$typeof: a, type: m, key: L, ref: x, props: N, _owner: d.current };
  }
  return Br.Fragment = s, Br.jsx = w, Br.jsxs = w, Br;
}
var vu;
function tp() {
  return vu || (vu = 1, ns.exports = ep()), ns.exports;
}
var l = tp(), P = ms(), rl = {}, is = { exports: {} }, st = {}, ls = { exports: {} }, os = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xu;
function np() {
  return xu || (xu = 1, (function(c) {
    function a(H, _) {
      var M = H.length;
      H.push(_);
      e: for (; 0 < M; ) {
        var v = M - 1 >>> 1, z = H[v];
        if (0 < d(z, _)) H[v] = _, H[M] = z, M = v;
        else break e;
      }
    }
    function s(H) {
      return H.length === 0 ? null : H[0];
    }
    function g(H) {
      if (H.length === 0) return null;
      var _ = H[0], M = H.pop();
      if (M !== _) {
        H[0] = M;
        e: for (var v = 0, z = H.length, B = z >>> 1; v < B; ) {
          var ne = 2 * (v + 1) - 1, le = H[ne], oe = ne + 1, pe = H[oe];
          if (0 > d(le, M)) oe < z && 0 > d(pe, le) ? (H[v] = pe, H[oe] = M, v = oe) : (H[v] = le, H[ne] = M, v = ne);
          else if (oe < z && 0 > d(pe, M)) H[v] = pe, H[oe] = M, v = oe;
          else break e;
        }
      }
      return _;
    }
    function d(H, _) {
      var M = H.sortIndex - _.sortIndex;
      return M !== 0 ? M : H.id - _.id;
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
    var p = [], k = [], S = 1, N = null, L = 3, x = !1, R = !1, O = !1, A = typeof setTimeout == "function" ? setTimeout : null, X = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Se(H) {
      for (var _ = s(k); _ !== null; ) {
        if (_.callback === null) g(k);
        else if (_.startTime <= H) g(k), _.sortIndex = _.expirationTime, a(p, _);
        else break;
        _ = s(k);
      }
    }
    function ke(H) {
      if (O = !1, Se(H), !R) if (s(p) !== null) R = !0, J(Ne);
      else {
        var _ = s(k);
        _ !== null && me(ke, _.startTime - H);
      }
    }
    function Ne(H, _) {
      R = !1, O && (O = !1, X(_e), _e = -1), x = !0;
      var M = L;
      try {
        for (Se(_), N = s(p); N !== null && (!(N.expirationTime > _) || H && !K()); ) {
          var v = N.callback;
          if (typeof v == "function") {
            N.callback = null, L = N.priorityLevel;
            var z = v(N.expirationTime <= _);
            _ = c.unstable_now(), typeof z == "function" ? N.callback = z : N === s(p) && g(p), Se(_);
          } else g(p);
          N = s(p);
        }
        if (N !== null) var B = !0;
        else {
          var ne = s(k);
          ne !== null && me(ke, ne.startTime - _), B = !1;
        }
        return B;
      } finally {
        N = null, L = M, x = !1;
      }
    }
    var ve = !1, ue = null, _e = -1, ee = 5, Z = -1;
    function K() {
      return !(c.unstable_now() - Z < ee);
    }
    function fe() {
      if (ue !== null) {
        var H = c.unstable_now();
        Z = H;
        var _ = !0;
        try {
          _ = ue(!0, H);
        } finally {
          _ ? ae() : (ve = !1, ue = null);
        }
      } else ve = !1;
    }
    var ae;
    if (typeof q == "function") ae = function() {
      q(fe);
    };
    else if (typeof MessageChannel < "u") {
      var xe = new MessageChannel(), Ie = xe.port2;
      xe.port1.onmessage = fe, ae = function() {
        Ie.postMessage(null);
      };
    } else ae = function() {
      A(fe, 0);
    };
    function J(H) {
      ue = H, ve || (ve = !0, ae());
    }
    function me(H, _) {
      _e = A(function() {
        H(c.unstable_now());
      }, _);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(H) {
      H.callback = null;
    }, c.unstable_continueExecution = function() {
      R || x || (R = !0, J(Ne));
    }, c.unstable_forceFrameRate = function(H) {
      0 > H || 125 < H ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < H ? Math.floor(1e3 / H) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, c.unstable_getFirstCallbackNode = function() {
      return s(p);
    }, c.unstable_next = function(H) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var _ = 3;
          break;
        default:
          _ = L;
      }
      var M = L;
      L = _;
      try {
        return H();
      } finally {
        L = M;
      }
    }, c.unstable_pauseExecution = function() {
    }, c.unstable_requestPaint = function() {
    }, c.unstable_runWithPriority = function(H, _) {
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
      var M = L;
      L = H;
      try {
        return _();
      } finally {
        L = M;
      }
    }, c.unstable_scheduleCallback = function(H, _, M) {
      var v = c.unstable_now();
      switch (typeof M == "object" && M !== null ? (M = M.delay, M = typeof M == "number" && 0 < M ? v + M : v) : M = v, H) {
        case 1:
          var z = -1;
          break;
        case 2:
          z = 250;
          break;
        case 5:
          z = 1073741823;
          break;
        case 4:
          z = 1e4;
          break;
        default:
          z = 5e3;
      }
      return z = M + z, H = { id: S++, callback: _, priorityLevel: H, startTime: M, expirationTime: z, sortIndex: -1 }, M > v ? (H.sortIndex = M, a(k, H), s(p) === null && H === s(k) && (O ? (X(_e), _e = -1) : O = !0, me(ke, M - v))) : (H.sortIndex = z, a(p, H), R || x || (R = !0, J(Ne))), H;
    }, c.unstable_shouldYield = K, c.unstable_wrapCallback = function(H) {
      var _ = L;
      return function() {
        var M = L;
        L = _;
        try {
          return H.apply(this, arguments);
        } finally {
          L = M;
        }
      };
    };
  })(os)), os;
}
var yu;
function rp() {
  return yu || (yu = 1, ls.exports = np()), ls.exports;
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
var wu;
function ip() {
  if (wu) return st;
  wu = 1;
  var c = ms(), a = rp();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var g = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    w(e, t), w(e + "Capture", t);
  }
  function w(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) g.add(t[e]);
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
  function R(e, t, n, r) {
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
  var X = /[\-:]([a-z])/g;
  function q(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      X,
      q
    );
    A[t] = new O(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(X, q);
    A[t] = new O(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(X, q);
    A[t] = new O(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    A[e] = new O(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new O("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    A[e] = new O(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Se(e, t, n, r) {
    var i = A.hasOwnProperty(t) ? A[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (R(t, n, i, r) && (n = null), r || i === null ? L(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ke = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ne = Symbol.for("react.element"), ve = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), _e = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), K = Symbol.for("react.context"), fe = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), xe = Symbol.for("react.suspense_list"), Ie = Symbol.for("react.memo"), J = Symbol.for("react.lazy"), me = Symbol.for("react.offscreen"), H = Symbol.iterator;
  function _(e) {
    return e === null || typeof e != "object" ? null : (e = H && e[H] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var M = Object.assign, v;
  function z(e) {
    if (v === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      v = t && t[1] || "";
    }
    return `
` + v + e;
  }
  var B = !1;
  function ne(e, t) {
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
        } catch (b) {
          var r = b;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (b) {
          r = b;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (b) {
          r = b;
        }
        e();
      }
    } catch (b) {
      if (b && r && typeof b.stack == "string") {
        for (var i = b.stack.split(`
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
    return (e = e ? e.displayName || e.name : "") ? z(e) : "";
  }
  function le(e) {
    switch (e.tag) {
      case 5:
        return z(e.type);
      case 16:
        return z("Lazy");
      case 13:
        return z("Suspense");
      case 19:
        return z("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ne(e.type, !1), e;
      case 11:
        return e = ne(e.type.render, !1), e;
      case 1:
        return e = ne(e.type, !0), e;
      default:
        return "";
    }
  }
  function oe(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case ve:
        return "Portal";
      case ee:
        return "Profiler";
      case _e:
        return "StrictMode";
      case ae:
        return "Suspense";
      case xe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case K:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case fe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ie:
        return t = e.displayName || null, t !== null ? t : oe(e.type) || "Memo";
      case J:
        t = e._payload, e = e._init;
        try {
          return oe(e(t));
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
        return oe(t);
      case 8:
        return t === _e ? "StrictMode" : "Mode";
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
  function ce(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function be(e) {
    var t = ce(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
    e._valueTracker || (e._valueTracker = be(e));
  }
  function Vt(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ce(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function T(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function U(e, t) {
    var n = t.checked;
    return M({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function he(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = te(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ce(e, t) {
    t = t.checked, t != null && Se(e, "checked", t, !1);
  }
  function ge(e, t) {
    Ce(e, t);
    var n = te(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? It(e, t.type, n) : t.hasOwnProperty("defaultValue") && It(e, t.type, te(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function ht(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function It(e, t, n) {
    (t !== "number" || T(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return M({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ns(e, t) {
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
    e._wrapperState = { initialValue: te(n) };
  }
  function Cs(e, t) {
    var n = te(t.value), r = te(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Es(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function _s(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? _s(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Yr, bs = (function(e) {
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
  }, ed = ["Webkit", "ms", "Moz", "O"];
  Object.keys(or).forEach(function(e) {
    ed.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), or[t] = or[e];
    });
  });
  function Ts(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || or.hasOwnProperty(e) && or[e] ? ("" + t).trim() : t + "px";
  }
  function zs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = Ts(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var td = M({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function pl(e, t) {
    if (t) {
      if (td[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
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
  function Ps(e) {
    if (e = br(e)) {
      if (typeof vl != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = xi(t), vl(e.stateNode, e.type, t));
    }
  }
  function Ms(e) {
    Pn ? Mn ? Mn.push(e) : Mn = [e] : Pn = e;
  }
  function Ls() {
    if (Pn) {
      var e = Pn, t = Mn;
      if (Mn = Pn = null, Ps(e), t) for (e = 0; e < t.length; e++) Ps(t[e]);
    }
  }
  function Ds(e, t) {
    return e(t);
  }
  function Is() {
  }
  var xl = !1;
  function Rs(e, t, n) {
    if (xl) return e(t, n);
    xl = !0;
    try {
      return Ds(e, t, n);
    } finally {
      xl = !1, (Pn !== null || Mn !== null) && (Is(), Ls());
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
  function nd(e, t, n, r, i, o, u, h, y) {
    var b = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, b);
    } catch (I) {
      this.onError(I);
    }
  }
  var cr = !1, Xr = null, Zr = !1, wl = null, rd = { onError: function(e) {
    cr = !0, Xr = e;
  } };
  function id(e, t, n, r, i, o, u, h, y) {
    cr = !1, Xr = null, nd.apply(rd, arguments);
  }
  function ld(e, t, n, r, i, o, u, h, y) {
    if (id.apply(this, arguments), cr) {
      if (cr) {
        var b = Xr;
        cr = !1, Xr = null;
      } else throw Error(s(198));
      Zr || (Zr = !0, wl = b);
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
  function As(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Fs(e) {
    if (mn(e) !== e) throw Error(s(188));
  }
  function od(e) {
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
          if (o === n) return Fs(i), e;
          if (o === r) return Fs(i), t;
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
  function $s(e) {
    return e = od(e), e !== null ? Os(e) : null;
  }
  function Os(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Os(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Hs = a.unstable_scheduleCallback, Us = a.unstable_cancelCallback, sd = a.unstable_shouldYield, ad = a.unstable_requestPaint, Ae = a.unstable_now, cd = a.unstable_getCurrentPriorityLevel, kl = a.unstable_ImmediatePriority, Bs = a.unstable_UserBlockingPriority, qr = a.unstable_NormalPriority, ud = a.unstable_LowPriority, Ws = a.unstable_IdlePriority, Jr = null, zt = null;
  function dd(e) {
    if (zt && typeof zt.onCommitFiberRoot == "function") try {
      zt.onCommitFiberRoot(Jr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : hd, fd = Math.log, pd = Math.LN2;
  function hd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fd(e) / pd | 0) | 0;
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
  function md(e, t) {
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
  function gd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var u = 31 - jt(o), h = 1 << u, y = i[u];
      y === -1 ? ((h & n) === 0 || (h & r) !== 0) && (i[u] = md(h, t)) : y <= t && (e.expiredLanes |= h), o &= ~h;
    }
  }
  function jl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Vs() {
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
  function vd(e, t) {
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
  function Qs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ks, Cl, Gs, Ys, Xs, El = !1, ri = [], Qt = null, Kt = null, Gt = null, fr = /* @__PURE__ */ new Map(), pr = /* @__PURE__ */ new Map(), Yt = [], xd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Zs(e, t) {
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
        pr.delete(t.pointerId);
    }
  }
  function hr(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [i] }, t !== null && (t = br(t), t !== null && Cl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function yd(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Qt = hr(Qt, e, t, n, r, i), !0;
      case "dragenter":
        return Kt = hr(Kt, e, t, n, r, i), !0;
      case "mouseover":
        return Gt = hr(Gt, e, t, n, r, i), !0;
      case "pointerover":
        var o = i.pointerId;
        return fr.set(o, hr(fr.get(o) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return o = i.pointerId, pr.set(o, hr(pr.get(o) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function qs(e) {
    var t = gn(e.target);
    if (t !== null) {
      var n = mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = As(n), t !== null) {
            e.blockedOn = t, Xs(e.priority, function() {
              Gs(n);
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
  function Js(e, t, n) {
    ii(e) && n.delete(t);
  }
  function wd() {
    El = !1, Qt !== null && ii(Qt) && (Qt = null), Kt !== null && ii(Kt) && (Kt = null), Gt !== null && ii(Gt) && (Gt = null), fr.forEach(Js), pr.forEach(Js);
  }
  function mr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, El || (El = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, wd)));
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
    for (Qt !== null && mr(Qt, e), Kt !== null && mr(Kt, e), Gt !== null && mr(Gt, e), fr.forEach(t), pr.forEach(t), n = 0; n < Yt.length; n++) r = Yt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) qs(n), n.blockedOn === null && Yt.shift();
  }
  var Ln = ke.ReactCurrentBatchConfig, li = !0;
  function kd(e, t, n, r) {
    var i = je, o = Ln.transition;
    Ln.transition = null;
    try {
      je = 1, _l(e, t, n, r);
    } finally {
      je = i, Ln.transition = o;
    }
  }
  function jd(e, t, n, r) {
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
      if (i === null) Vl(e, t, r, oi, n), Zs(e, r);
      else if (yd(i, e, t, n, r)) r.stopPropagation();
      else if (Zs(e, r), t & 4 && -1 < xd.indexOf(e)) {
        for (; i !== null; ) {
          var o = br(i);
          if (o !== null && Ks(o), o = bl(e, t, n, r), o === null && Vl(e, t, r, oi, n), o === i) break;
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
      if (e = As(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return oi = e, null;
  }
  function ea(e) {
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
        switch (cd()) {
          case kl:
            return 1;
          case Bs:
            return 4;
          case qr:
          case ud:
            return 16;
          case Ws:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, Tl = null, si = null;
  function ta() {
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
  function na() {
    return !1;
  }
  function at(e) {
    function t(n, r, i, o, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = o, this.target = u, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? ci : na, this.isPropagationStopped = na, this;
    }
    return M(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ci);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ci);
    }, persist: function() {
    }, isPersistent: ci }), t;
  }
  var Dn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, zl = at(Dn), vr = M({}, Dn, { view: 0, detail: 0 }), Sd = at(vr), Pl, Ml, xr, ui = M({}, vr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Dl, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== xr && (xr && e.type === "mousemove" ? (Pl = e.screenX - xr.screenX, Ml = e.screenY - xr.screenY) : Ml = Pl = 0, xr = e), Pl);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ml;
  } }), ra = at(ui), Nd = M({}, ui, { dataTransfer: 0 }), Cd = at(Nd), Ed = M({}, vr, { relatedTarget: 0 }), Ll = at(Ed), _d = M({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), bd = at(_d), Td = M({}, Dn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), zd = at(Td), Pd = M({}, Dn, { data: 0 }), ia = at(Pd), Md = {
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
  }, Ld = {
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
  }, Dd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Id(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Dd[e]) ? !!t[e] : !1;
  }
  function Dl() {
    return Id;
  }
  var Rd = M({}, vr, { key: function(e) {
    if (e.key) {
      var t = Md[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ai(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ld[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Dl, charCode: function(e) {
    return e.type === "keypress" ? ai(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ai(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Ad = at(Rd), Fd = M({}, ui, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), la = at(Fd), $d = M({}, vr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Dl }), Od = at($d), Hd = M({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ud = at(Hd), Bd = M({}, ui, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wd = at(Bd), Vd = [9, 13, 27, 32], Il = m && "CompositionEvent" in window, yr = null;
  m && "documentMode" in document && (yr = document.documentMode);
  var Qd = m && "TextEvent" in window && !yr, oa = m && (!Il || yr && 8 < yr && 11 >= yr), sa = " ", aa = !1;
  function ca(e, t) {
    switch (e) {
      case "keyup":
        return Vd.indexOf(t.keyCode) !== -1;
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
  function ua(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var In = !1;
  function Kd(e, t) {
    switch (e) {
      case "compositionend":
        return ua(t);
      case "keypress":
        return t.which !== 32 ? null : (aa = !0, sa);
      case "textInput":
        return e = t.data, e === sa && aa ? null : e;
      default:
        return null;
    }
  }
  function Gd(e, t) {
    if (In) return e === "compositionend" || !Il && ca(e, t) ? (e = ta(), si = Tl = Xt = null, In = !1, e) : null;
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
  var Yd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function da(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yd[e.type] : t === "textarea";
  }
  function fa(e, t, n, r) {
    Ms(r), t = mi(t, "onChange"), 0 < t.length && (n = new zl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var wr = null, kr = null;
  function Xd(e) {
    za(e, 0);
  }
  function di(e) {
    var t = On(e);
    if (Vt(t)) return e;
  }
  function Zd(e, t) {
    if (e === "change") return t;
  }
  var pa = !1;
  if (m) {
    var Rl;
    if (m) {
      var Al = "oninput" in document;
      if (!Al) {
        var ha = document.createElement("div");
        ha.setAttribute("oninput", "return;"), Al = typeof ha.oninput == "function";
      }
      Rl = Al;
    } else Rl = !1;
    pa = Rl && (!document.documentMode || 9 < document.documentMode);
  }
  function ma() {
    wr && (wr.detachEvent("onpropertychange", ga), kr = wr = null);
  }
  function ga(e) {
    if (e.propertyName === "value" && di(kr)) {
      var t = [];
      fa(t, kr, e, gl(e)), Rs(Xd, t);
    }
  }
  function qd(e, t, n) {
    e === "focusin" ? (ma(), wr = t, kr = n, wr.attachEvent("onpropertychange", ga)) : e === "focusout" && ma();
  }
  function Jd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return di(kr);
  }
  function ef(e, t) {
    if (e === "click") return di(t);
  }
  function tf(e, t) {
    if (e === "input" || e === "change") return di(t);
  }
  function nf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var St = typeof Object.is == "function" ? Object.is : nf;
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
  function va(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function xa(e, t) {
    var n = va(e);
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
      n = va(n);
    }
  }
  function ya(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ya(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function wa() {
    for (var e = window, t = T(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = T(e.document);
    }
    return t;
  }
  function Fl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function rf(e) {
    var t = wa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ya(n.ownerDocument.documentElement, n)) {
      if (r !== null && Fl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, o = Math.min(r.start, i);
          r = r.end === void 0 ? o : Math.min(r.end, i), !e.extend && o > r && (i = r, r = o, o = i), i = xa(n, o);
          var u = xa(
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
  var lf = m && "documentMode" in document && 11 >= document.documentMode, Rn = null, $l = null, Sr = null, Ol = !1;
  function ka(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ol || Rn == null || Rn !== T(r) || (r = Rn, "selectionStart" in r && Fl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Sr && jr(Sr, r) || (Sr = r, r = mi($l, "onSelect"), 0 < r.length && (t = new zl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Rn)));
  }
  function fi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var An = { animationend: fi("Animation", "AnimationEnd"), animationiteration: fi("Animation", "AnimationIteration"), animationstart: fi("Animation", "AnimationStart"), transitionend: fi("Transition", "TransitionEnd") }, Hl = {}, ja = {};
  m && (ja = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function pi(e) {
    if (Hl[e]) return Hl[e];
    if (!An[e]) return e;
    var t = An[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ja) return Hl[e] = t[n];
    return e;
  }
  var Sa = pi("animationend"), Na = pi("animationiteration"), Ca = pi("animationstart"), Ea = pi("transitionend"), _a = /* @__PURE__ */ new Map(), ba = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    _a.set(e, t), f(t, [e]);
  }
  for (var Ul = 0; Ul < ba.length; Ul++) {
    var Bl = ba[Ul], of = Bl.toLowerCase(), sf = Bl[0].toUpperCase() + Bl.slice(1);
    Zt(of, "on" + sf);
  }
  Zt(Sa, "onAnimationEnd"), Zt(Na, "onAnimationIteration"), Zt(Ca, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(Ea, "onTransitionEnd"), w("onMouseEnter", ["mouseout", "mouseover"]), w("onMouseLeave", ["mouseout", "mouseover"]), w("onPointerEnter", ["pointerout", "pointerover"]), w("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Nr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), af = new Set("cancel close invalid load scroll toggle".split(" ").concat(Nr));
  function Ta(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, ld(r, t, void 0, e), e.currentTarget = null;
  }
  function za(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var h = r[u], y = h.instance, b = h.currentTarget;
          if (h = h.listener, y !== o && i.isPropagationStopped()) break e;
          Ta(i, h, b), o = y;
        }
        else for (u = 0; u < r.length; u++) {
          if (h = r[u], y = h.instance, b = h.currentTarget, h = h.listener, y !== o && i.isPropagationStopped()) break e;
          Ta(i, h, b), o = y;
        }
      }
    }
    if (Zr) throw e = wl, Zr = !1, wl = null, e;
  }
  function Te(e, t) {
    var n = t[Zl];
    n === void 0 && (n = t[Zl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Pa(t, e, 2, !1), n.add(r));
  }
  function Wl(e, t, n) {
    var r = 0;
    t && (r |= 4), Pa(n, e, r, t);
  }
  var hi = "_reactListening" + Math.random().toString(36).slice(2);
  function Cr(e) {
    if (!e[hi]) {
      e[hi] = !0, g.forEach(function(n) {
        n !== "selectionchange" && (af.has(n) || Wl(n, !1, e), Wl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[hi] || (t[hi] = !0, Wl("selectionchange", !1, t));
    }
  }
  function Pa(e, t, n, r) {
    switch (ea(t)) {
      case 1:
        var i = kd;
        break;
      case 4:
        i = jd;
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
    Rs(function() {
      var b = o, I = gl(n), F = [];
      e: {
        var D = _a.get(e);
        if (D !== void 0) {
          var W = zl, Q = e;
          switch (e) {
            case "keypress":
              if (ai(n) === 0) break e;
            case "keydown":
            case "keyup":
              W = Ad;
              break;
            case "focusin":
              Q = "focus", W = Ll;
              break;
            case "focusout":
              Q = "blur", W = Ll;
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
              W = ra;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              W = Cd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              W = Od;
              break;
            case Sa:
            case Na:
            case Ca:
              W = bd;
              break;
            case Ea:
              W = Ud;
              break;
            case "scroll":
              W = Sd;
              break;
            case "wheel":
              W = Wd;
              break;
            case "copy":
            case "cut":
            case "paste":
              W = zd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              W = la;
          }
          var G = (t & 4) !== 0, Fe = !G && e === "scroll", C = G ? D !== null ? D + "Capture" : null : D;
          G = [];
          for (var j = b, E; j !== null; ) {
            E = j;
            var $ = E.stateNode;
            if (E.tag === 5 && $ !== null && (E = $, C !== null && ($ = sr(j, C), $ != null && G.push(Er(j, $, E)))), Fe) break;
            j = j.return;
          }
          0 < G.length && (D = new W(D, Q, null, n, I), F.push({ event: D, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", W = e === "mouseout" || e === "pointerout", D && n !== ml && (Q = n.relatedTarget || n.fromElement) && (gn(Q) || Q[Rt])) break e;
          if ((W || D) && (D = I.window === I ? I : (D = I.ownerDocument) ? D.defaultView || D.parentWindow : window, W ? (Q = n.relatedTarget || n.toElement, W = b, Q = Q ? gn(Q) : null, Q !== null && (Fe = mn(Q), Q !== Fe || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (W = null, Q = b), W !== Q)) {
            if (G = ra, $ = "onMouseLeave", C = "onMouseEnter", j = "mouse", (e === "pointerout" || e === "pointerover") && (G = la, $ = "onPointerLeave", C = "onPointerEnter", j = "pointer"), Fe = W == null ? D : On(W), E = Q == null ? D : On(Q), D = new G($, j + "leave", W, n, I), D.target = Fe, D.relatedTarget = E, $ = null, gn(I) === b && (G = new G(C, j + "enter", Q, n, I), G.target = E, G.relatedTarget = Fe, $ = G), Fe = $, W && Q) t: {
              for (G = W, C = Q, j = 0, E = G; E; E = Fn(E)) j++;
              for (E = 0, $ = C; $; $ = Fn($)) E++;
              for (; 0 < j - E; ) G = Fn(G), j--;
              for (; 0 < E - j; ) C = Fn(C), E--;
              for (; j--; ) {
                if (G === C || C !== null && G === C.alternate) break t;
                G = Fn(G), C = Fn(C);
              }
              G = null;
            }
            else G = null;
            W !== null && Ma(F, D, W, G, !1), Q !== null && Fe !== null && Ma(F, Fe, Q, G, !0);
          }
        }
        e: {
          if (D = b ? On(b) : window, W = D.nodeName && D.nodeName.toLowerCase(), W === "select" || W === "input" && D.type === "file") var Y = Zd;
          else if (da(D)) if (pa) Y = tf;
          else {
            Y = Jd;
            var re = qd;
          }
          else (W = D.nodeName) && W.toLowerCase() === "input" && (D.type === "checkbox" || D.type === "radio") && (Y = ef);
          if (Y && (Y = Y(e, b))) {
            fa(F, Y, n, I);
            break e;
          }
          re && re(e, D, b), e === "focusout" && (re = D._wrapperState) && re.controlled && D.type === "number" && It(D, "number", D.value);
        }
        switch (re = b ? On(b) : window, e) {
          case "focusin":
            (da(re) || re.contentEditable === "true") && (Rn = re, $l = b, Sr = null);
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
            Ol = !1, ka(F, n, I);
            break;
          case "selectionchange":
            if (lf) break;
          case "keydown":
          case "keyup":
            ka(F, n, I);
        }
        var ie;
        if (Il) e: {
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
        else In ? ca(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (oa && n.locale !== "ko" && (In || se !== "onCompositionStart" ? se === "onCompositionEnd" && In && (ie = ta()) : (Xt = I, Tl = "value" in Xt ? Xt.value : Xt.textContent, In = !0)), re = mi(b, se), 0 < re.length && (se = new ia(se, e, null, n, I), F.push({ event: se, listeners: re }), ie ? se.data = ie : (ie = ua(n), ie !== null && (se.data = ie)))), (ie = Qd ? Kd(e, n) : Gd(e, n)) && (b = mi(b, "onBeforeInput"), 0 < b.length && (I = new ia("onBeforeInput", "beforeinput", null, n, I), F.push({ event: I, listeners: b }), I.data = ie));
      }
      za(F, t);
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
  function Ma(e, t, n, r, i) {
    for (var o = t._reactName, u = []; n !== null && n !== r; ) {
      var h = n, y = h.alternate, b = h.stateNode;
      if (y !== null && y === r) break;
      h.tag === 5 && b !== null && (h = b, i ? (y = sr(n, o), y != null && u.unshift(Er(n, y, h))) : i || (y = sr(n, o), y != null && u.push(Er(n, y, h)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var cf = /\r\n?/g, uf = /\u0000|\uFFFD/g;
  function La(e) {
    return (typeof e == "string" ? e : "" + e).replace(cf, `
`).replace(uf, "");
  }
  function gi(e, t, n) {
    if (t = La(t), La(e) !== t && n) throw Error(s(425));
  }
  function vi() {
  }
  var Ql = null, Kl = null;
  function Gl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Yl = typeof setTimeout == "function" ? setTimeout : void 0, df = typeof clearTimeout == "function" ? clearTimeout : void 0, Da = typeof Promise == "function" ? Promise : void 0, ff = typeof queueMicrotask == "function" ? queueMicrotask : typeof Da < "u" ? function(e) {
    return Da.resolve(null).then(e).catch(pf);
  } : Yl;
  function pf(e) {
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
  var $n = Math.random().toString(36).slice(2), Pt = "__reactFiber$" + $n, _r = "__reactProps$" + $n, Rt = "__reactContainer$" + $n, Zl = "__reactEvents$" + $n, hf = "__reactListeners$" + $n, mf = "__reactHandles$" + $n;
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
  function ze(e) {
    0 > Hn || (e.current = ql[Hn], ql[Hn] = null, Hn--);
  }
  function Ee(e, t) {
    Hn++, ql[Hn] = e.current, e.current = t;
  }
  var en = {}, Ye = Jt(en), nt = Jt(!1), vn = en;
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
    ze(nt), ze(Ye);
  }
  function Ra(e, t, n) {
    if (Ye.current !== en) throw Error(s(168));
    Ee(Ye, t), Ee(nt, n);
  }
  function Aa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(s(108, pe(e) || "Unknown", i));
    return M({}, n, r);
  }
  function wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, vn = Ye.current, Ee(Ye, e), Ee(nt, nt.current), !0;
  }
  function Fa(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Aa(e, t, vn), r.__reactInternalMemoizedMergedChildContext = e, ze(nt), ze(Ye), Ee(Ye, e)) : ze(nt), Ee(nt, n);
  }
  var At = null, ki = !1, Jl = !1;
  function $a(e) {
    At === null ? At = [e] : At.push(e);
  }
  function gf(e) {
    ki = !0, $a(e);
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
        throw At !== null && (At = At.slice(e + 1)), Hs(kl, tn), i;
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
  function Oa(e, t, n) {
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
    e.return !== null && (yn(e, 1), Oa(e, 1, 0));
  }
  function to(e) {
    for (; e === ji; ) ji = Bn[--Wn], Bn[Wn] = null, Si = Bn[--Wn], Bn[Wn] = null;
    for (; e === xn; ) xn = mt[--gt], mt[gt] = null, $t = mt[--gt], mt[gt] = null, Ft = mt[--gt], mt[gt] = null;
  }
  var ct = null, ut = null, Me = !1, Nt = null;
  function Ha(e, t) {
    var n = wt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ua(e, t) {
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
        if (!Ua(e, t)) {
          if (no(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = ct;
          t && Ua(e, t) ? Ha(r, n) : (e.flags = e.flags & -4097 | 2, Me = !1, ct = e);
        }
      } else {
        if (no(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Me = !1, ct = e;
      }
    }
  }
  function Ba(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ct = e;
  }
  function Ni(e) {
    if (e !== ct) return !1;
    if (!Me) return Ba(e), Me = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Gl(e.type, e.memoizedProps)), t && (t = ut)) {
      if (no(e)) throw Wa(), Error(s(418));
      for (; t; ) Ha(e, t), t = qt(t.nextSibling);
    }
    if (Ba(e), e.tag === 13) {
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
  function Wa() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Vn() {
    ut = ct = null, Me = !1;
  }
  function io(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var vf = ke.ReactCurrentBatchConfig;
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
  function Va(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Qa(e) {
    function t(C, j) {
      if (e) {
        var E = C.deletions;
        E === null ? (C.deletions = [j], C.flags |= 16) : E.push(j);
      }
    }
    function n(C, j) {
      if (!e) return null;
      for (; j !== null; ) t(C, j), j = j.sibling;
      return null;
    }
    function r(C, j) {
      for (C = /* @__PURE__ */ new Map(); j !== null; ) j.key !== null ? C.set(j.key, j) : C.set(j.index, j), j = j.sibling;
      return C;
    }
    function i(C, j) {
      return C = un(C, j), C.index = 0, C.sibling = null, C;
    }
    function o(C, j, E) {
      return C.index = E, e ? (E = C.alternate, E !== null ? (E = E.index, E < j ? (C.flags |= 2, j) : E) : (C.flags |= 2, j)) : (C.flags |= 1048576, j);
    }
    function u(C) {
      return e && C.alternate === null && (C.flags |= 2), C;
    }
    function h(C, j, E, $) {
      return j === null || j.tag !== 6 ? (j = Xo(E, C.mode, $), j.return = C, j) : (j = i(j, E), j.return = C, j);
    }
    function y(C, j, E, $) {
      var Y = E.type;
      return Y === ue ? I(C, j, E.props.children, $, E.key) : j !== null && (j.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === J && Va(Y) === j.type) ? ($ = i(j, E.props), $.ref = Tr(C, j, E), $.return = C, $) : ($ = Yi(E.type, E.key, E.props, null, C.mode, $), $.ref = Tr(C, j, E), $.return = C, $);
    }
    function b(C, j, E, $) {
      return j === null || j.tag !== 4 || j.stateNode.containerInfo !== E.containerInfo || j.stateNode.implementation !== E.implementation ? (j = Zo(E, C.mode, $), j.return = C, j) : (j = i(j, E.children || []), j.return = C, j);
    }
    function I(C, j, E, $, Y) {
      return j === null || j.tag !== 7 ? (j = _n(E, C.mode, $, Y), j.return = C, j) : (j = i(j, E), j.return = C, j);
    }
    function F(C, j, E) {
      if (typeof j == "string" && j !== "" || typeof j == "number") return j = Xo("" + j, C.mode, E), j.return = C, j;
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Ne:
            return E = Yi(j.type, j.key, j.props, null, C.mode, E), E.ref = Tr(C, null, j), E.return = C, E;
          case ve:
            return j = Zo(j, C.mode, E), j.return = C, j;
          case J:
            var $ = j._init;
            return F(C, $(j._payload), E);
        }
        if (ir(j) || _(j)) return j = _n(j, C.mode, E, null), j.return = C, j;
        Ci(C, j);
      }
      return null;
    }
    function D(C, j, E, $) {
      var Y = j !== null ? j.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return Y !== null ? null : h(C, j, "" + E, $);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ne:
            return E.key === Y ? y(C, j, E, $) : null;
          case ve:
            return E.key === Y ? b(C, j, E, $) : null;
          case J:
            return Y = E._init, D(
              C,
              j,
              Y(E._payload),
              $
            );
        }
        if (ir(E) || _(E)) return Y !== null ? null : I(C, j, E, $, null);
        Ci(C, E);
      }
      return null;
    }
    function W(C, j, E, $, Y) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return C = C.get(E) || null, h(j, C, "" + $, Y);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Ne:
            return C = C.get($.key === null ? E : $.key) || null, y(j, C, $, Y);
          case ve:
            return C = C.get($.key === null ? E : $.key) || null, b(j, C, $, Y);
          case J:
            var re = $._init;
            return W(C, j, E, re($._payload), Y);
        }
        if (ir($) || _($)) return C = C.get(E) || null, I(j, C, $, Y, null);
        Ci(j, $);
      }
      return null;
    }
    function Q(C, j, E, $) {
      for (var Y = null, re = null, ie = j, se = j = 0, We = null; ie !== null && se < E.length; se++) {
        ie.index > se ? (We = ie, ie = null) : We = ie.sibling;
        var we = D(C, ie, E[se], $);
        if (we === null) {
          ie === null && (ie = We);
          break;
        }
        e && ie && we.alternate === null && t(C, ie), j = o(we, j, se), re === null ? Y = we : re.sibling = we, re = we, ie = We;
      }
      if (se === E.length) return n(C, ie), Me && yn(C, se), Y;
      if (ie === null) {
        for (; se < E.length; se++) ie = F(C, E[se], $), ie !== null && (j = o(ie, j, se), re === null ? Y = ie : re.sibling = ie, re = ie);
        return Me && yn(C, se), Y;
      }
      for (ie = r(C, ie); se < E.length; se++) We = W(ie, C, se, E[se], $), We !== null && (e && We.alternate !== null && ie.delete(We.key === null ? se : We.key), j = o(We, j, se), re === null ? Y = We : re.sibling = We, re = We);
      return e && ie.forEach(function(dn) {
        return t(C, dn);
      }), Me && yn(C, se), Y;
    }
    function G(C, j, E, $) {
      var Y = _(E);
      if (typeof Y != "function") throw Error(s(150));
      if (E = Y.call(E), E == null) throw Error(s(151));
      for (var re = Y = null, ie = j, se = j = 0, We = null, we = E.next(); ie !== null && !we.done; se++, we = E.next()) {
        ie.index > se ? (We = ie, ie = null) : We = ie.sibling;
        var dn = D(C, ie, we.value, $);
        if (dn === null) {
          ie === null && (ie = We);
          break;
        }
        e && ie && dn.alternate === null && t(C, ie), j = o(dn, j, se), re === null ? Y = dn : re.sibling = dn, re = dn, ie = We;
      }
      if (we.done) return n(
        C,
        ie
      ), Me && yn(C, se), Y;
      if (ie === null) {
        for (; !we.done; se++, we = E.next()) we = F(C, we.value, $), we !== null && (j = o(we, j, se), re === null ? Y = we : re.sibling = we, re = we);
        return Me && yn(C, se), Y;
      }
      for (ie = r(C, ie); !we.done; se++, we = E.next()) we = W(ie, C, se, we.value, $), we !== null && (e && we.alternate !== null && ie.delete(we.key === null ? se : we.key), j = o(we, j, se), re === null ? Y = we : re.sibling = we, re = we);
      return e && ie.forEach(function(Xf) {
        return t(C, Xf);
      }), Me && yn(C, se), Y;
    }
    function Fe(C, j, E, $) {
      if (typeof E == "object" && E !== null && E.type === ue && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Ne:
            e: {
              for (var Y = E.key, re = j; re !== null; ) {
                if (re.key === Y) {
                  if (Y = E.type, Y === ue) {
                    if (re.tag === 7) {
                      n(C, re.sibling), j = i(re, E.props.children), j.return = C, C = j;
                      break e;
                    }
                  } else if (re.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === J && Va(Y) === re.type) {
                    n(C, re.sibling), j = i(re, E.props), j.ref = Tr(C, re, E), j.return = C, C = j;
                    break e;
                  }
                  n(C, re);
                  break;
                } else t(C, re);
                re = re.sibling;
              }
              E.type === ue ? (j = _n(E.props.children, C.mode, $, E.key), j.return = C, C = j) : ($ = Yi(E.type, E.key, E.props, null, C.mode, $), $.ref = Tr(C, j, E), $.return = C, C = $);
            }
            return u(C);
          case ve:
            e: {
              for (re = E.key; j !== null; ) {
                if (j.key === re) if (j.tag === 4 && j.stateNode.containerInfo === E.containerInfo && j.stateNode.implementation === E.implementation) {
                  n(C, j.sibling), j = i(j, E.children || []), j.return = C, C = j;
                  break e;
                } else {
                  n(C, j);
                  break;
                }
                else t(C, j);
                j = j.sibling;
              }
              j = Zo(E, C.mode, $), j.return = C, C = j;
            }
            return u(C);
          case J:
            return re = E._init, Fe(C, j, re(E._payload), $);
        }
        if (ir(E)) return Q(C, j, E, $);
        if (_(E)) return G(C, j, E, $);
        Ci(C, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, j !== null && j.tag === 6 ? (n(C, j.sibling), j = i(j, E), j.return = C, C = j) : (n(C, j), j = Xo(E, C.mode, $), j.return = C, C = j), u(C)) : n(C, j);
    }
    return Fe;
  }
  var Qn = Qa(!0), Ka = Qa(!1), Ei = Jt(null), _i = null, Kn = null, lo = null;
  function oo() {
    lo = Kn = _i = null;
  }
  function so(e) {
    var t = Ei.current;
    ze(Ei), e._currentValue = t;
  }
  function ao(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Gn(e, t) {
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
  function Ga(e, t, n, r) {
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
    if (r = r.shared, (ye & 2) !== 0) {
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
  function Xa(e, t) {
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
      var y = h, b = y.next;
      y.next = null, u === null ? o = b : u.next = b, u = y;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, h = I.lastBaseUpdate, h !== u && (h === null ? I.firstBaseUpdate = b : h.next = b, I.lastBaseUpdate = y));
    }
    if (o !== null) {
      var F = i.baseState;
      u = 0, I = b = y = null, h = o;
      do {
        var D = h.lane, W = h.eventTime;
        if ((r & D) === D) {
          I !== null && (I = I.next = {
            eventTime: W,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var Q = e, G = h;
            switch (D = t, W = n, G.tag) {
              case 1:
                if (Q = G.payload, typeof Q == "function") {
                  F = Q.call(W, F, D);
                  break e;
                }
                F = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = G.payload, D = typeof Q == "function" ? Q.call(W, F, D) : Q, D == null) break e;
                F = M({}, F, D);
                break e;
              case 2:
                nn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, D = i.effects, D === null ? i.effects = [h] : D.push(h));
        } else W = { eventTime: W, lane: D, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, I === null ? (b = I = W, y = F) : I = I.next = W, u |= D;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null) break;
          D = h, h = D.next, D.next = null, i.lastBaseUpdate = D, i.shared.pending = null;
        }
      } while (!0);
      if (I === null && (y = F), i.baseState = y, i.firstBaseUpdate = b, i.lastBaseUpdate = I, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else o === null && (i.shared.lanes = 0);
      Sn |= u, e.lanes = u, e.memoizedState = F;
    }
  }
  function Za(e, t, n) {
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
    switch (Ee(Mr, t), Ee(Pr, e), Ee(Mt, zr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : fl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = fl(t, e);
    }
    ze(Mt), Ee(Mt, t);
  }
  function Yn() {
    ze(Mt), ze(Pr), ze(Mr);
  }
  function qa(e) {
    kn(Mr.current);
    var t = kn(Mt.current), n = fl(t, e.type);
    t !== n && (Ee(Pr, e), Ee(Mt, n));
  }
  function po(e) {
    Pr.current === e && (ze(Mt), ze(Pr));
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
  var Pi = ke.ReactCurrentDispatcher, go = ke.ReactCurrentBatchConfig, jn = 0, De = null, Oe = null, Ue = null, Mi = !1, Lr = !1, Dr = 0, xf = 0;
  function Xe() {
    throw Error(s(321));
  }
  function vo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!St(e[n], t[n])) return !1;
    return !0;
  }
  function xo(e, t, n, r, i, o) {
    if (jn = o, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Pi.current = e === null || e.memoizedState === null ? jf : Sf, e = n(r, i), Lr) {
      o = 0;
      do {
        if (Lr = !1, Dr = 0, 25 <= o) throw Error(s(301));
        o += 1, Ue = Oe = null, t.updateQueue = null, Pi.current = Nf, e = n(r, i);
      } while (Lr);
    }
    if (Pi.current = Ii, t = Oe !== null && Oe.next !== null, jn = 0, Ue = Oe = De = null, Mi = !1, t) throw Error(s(300));
    return e;
  }
  function yo() {
    var e = Dr !== 0;
    return Dr = 0, e;
  }
  function Lt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ue === null ? De.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function xt() {
    if (Oe === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = Ue === null ? De.memoizedState : Ue.next;
    if (t !== null) Ue = t, Oe = e;
    else {
      if (e === null) throw Error(s(310));
      Oe = e, e = { memoizedState: Oe.memoizedState, baseState: Oe.baseState, baseQueue: Oe.baseQueue, queue: Oe.queue, next: null }, Ue === null ? De.memoizedState = Ue = e : Ue = Ue.next = e;
    }
    return Ue;
  }
  function Ir(e, t) {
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
      var h = u = null, y = null, b = o;
      do {
        var I = b.lane;
        if ((jn & I) === I) y !== null && (y = y.next = { lane: 0, action: b.action, hasEagerState: b.hasEagerState, eagerState: b.eagerState, next: null }), r = b.hasEagerState ? b.eagerState : e(r, b.action);
        else {
          var F = {
            lane: I,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          };
          y === null ? (h = y = F, u = r) : y = y.next = F, De.lanes |= I, Sn |= I;
        }
        b = b.next;
      } while (b !== null && b !== o);
      y === null ? u = r : y.next = h, St(r, t.memoizedState) || (it = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = y, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        o = i.lane, De.lanes |= o, Sn |= o, i = i.next;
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
  function Ja() {
  }
  function ec(e, t) {
    var n = De, r = xt(), i = t(), o = !St(r.memoizedState, i);
    if (o && (r.memoizedState = i, it = !0), r = r.queue, jo(rc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Ue !== null && Ue.memoizedState.tag & 1) {
      if (n.flags |= 2048, Rr(9, nc.bind(null, n, r, i, t), void 0, null), Be === null) throw Error(s(349));
      (jn & 30) !== 0 || tc(n, t, i);
    }
    return i;
  }
  function tc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function nc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, ic(t) && lc(e);
  }
  function rc(e, t, n) {
    return n(function() {
      ic(t) && lc(e);
    });
  }
  function ic(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !St(e, n);
    } catch {
      return !0;
    }
  }
  function lc(e) {
    var t = Ot(e, 1);
    t !== null && bt(t, e, 1, -1);
  }
  function oc(e) {
    var t = Lt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ir, lastRenderedState: e }, t.queue = e, e = e.dispatch = kf.bind(null, De, e), [t.memoizedState, e];
  }
  function Rr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function sc() {
    return xt().memoizedState;
  }
  function Li(e, t, n, r) {
    var i = Lt();
    De.flags |= e, i.memoizedState = Rr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Di(e, t, n, r) {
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
    De.flags |= e, i.memoizedState = Rr(1 | t, n, o, r);
  }
  function ac(e, t) {
    return Li(8390656, 8, e, t);
  }
  function jo(e, t) {
    return Di(2048, 8, e, t);
  }
  function cc(e, t) {
    return Di(4, 2, e, t);
  }
  function uc(e, t) {
    return Di(4, 4, e, t);
  }
  function dc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function fc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Di(4, 4, dc.bind(null, t, e), n);
  }
  function So() {
  }
  function pc(e, t) {
    var n = xt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function hc(e, t) {
    var n = xt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && vo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function mc(e, t, n) {
    return (jn & 21) === 0 ? (e.baseState && (e.baseState = !1, it = !0), e.memoizedState = n) : (St(n, t) || (n = Vs(), De.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function yf(e, t) {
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
  function gc() {
    return xt().memoizedState;
  }
  function wf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, vc(e)) xc(t, n);
    else if (n = Ga(e, t, n, r), n !== null) {
      var i = et();
      bt(n, e, r, i), yc(n, t, r);
    }
  }
  function kf(e, t, n) {
    var r = an(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (vc(e)) xc(t, i);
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
      n = Ga(e, t, i, r), n !== null && (i = et(), bt(n, e, r, i), yc(n, t, r));
    }
  }
  function vc(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function xc(e, t) {
    Lr = Mi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function yc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Nl(e, n);
    }
  }
  var Ii = { readContext: vt, useCallback: Xe, useContext: Xe, useEffect: Xe, useImperativeHandle: Xe, useInsertionEffect: Xe, useLayoutEffect: Xe, useMemo: Xe, useReducer: Xe, useRef: Xe, useState: Xe, useDebugValue: Xe, useDeferredValue: Xe, useTransition: Xe, useMutableSource: Xe, useSyncExternalStore: Xe, useId: Xe, unstable_isNewReconciler: !1 }, jf = { readContext: vt, useCallback: function(e, t) {
    return Lt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: vt, useEffect: ac, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Li(
      4194308,
      4,
      dc.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = wf.bind(null, De, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Lt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: oc, useDebugValue: So, useDeferredValue: function(e) {
    return Lt().memoizedState = e;
  }, useTransition: function() {
    var e = oc(!1), t = e[0];
    return e = yf.bind(null, e[1]), Lt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = De, i = Lt();
    if (Me) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (jn & 30) !== 0 || tc(r, t, n);
    }
    i.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return i.queue = o, ac(rc.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, Rr(9, nc.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Lt(), t = Be.identifierPrefix;
    if (Me) {
      var n = $t, r = Ft;
      n = (r & ~(1 << 32 - jt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Dr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = xf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Sf = {
    readContext: vt,
    useCallback: pc,
    useContext: vt,
    useEffect: jo,
    useImperativeHandle: fc,
    useInsertionEffect: cc,
    useLayoutEffect: uc,
    useMemo: hc,
    useReducer: wo,
    useRef: sc,
    useState: function() {
      return wo(Ir);
    },
    useDebugValue: So,
    useDeferredValue: function(e) {
      var t = xt();
      return mc(t, Oe.memoizedState, e);
    },
    useTransition: function() {
      var e = wo(Ir)[0], t = xt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ja,
    useSyncExternalStore: ec,
    useId: gc,
    unstable_isNewReconciler: !1
  }, Nf = { readContext: vt, useCallback: pc, useContext: vt, useEffect: jo, useImperativeHandle: fc, useInsertionEffect: cc, useLayoutEffect: uc, useMemo: hc, useReducer: ko, useRef: sc, useState: function() {
    return ko(Ir);
  }, useDebugValue: So, useDeferredValue: function(e) {
    var t = xt();
    return Oe === null ? t.memoizedState = e : mc(t, Oe.memoizedState, e);
  }, useTransition: function() {
    var e = ko(Ir)[0], t = xt().memoizedState;
    return [e, t];
  }, useMutableSource: Ja, useSyncExternalStore: ec, useId: gc, unstable_isNewReconciler: !1 };
  function Ct(e, t) {
    if (e && e.defaultProps) {
      t = M({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function No(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : M({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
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
  function wc(e, t, n, r, i, o, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, u) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, o) : !0;
  }
  function kc(e, t, n) {
    var r = !1, i = en, o = t.contextType;
    return typeof o == "object" && o !== null ? o = vt(o) : (i = rt(t) ? vn : Ye.current, r = t.contextTypes, o = (r = r != null) ? Un(e, i) : en), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ri, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function jc(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ri.enqueueReplaceState(t, t.state, null);
  }
  function Co(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, uo(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? i.context = vt(o) : (o = rt(t) ? vn : Ye.current, i.context = Un(e, o)), i.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (No(e, t, o, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && Ri.enqueueReplaceState(i, i.state, null), Ti(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xn(e, t) {
    try {
      var n = "", r = t;
      do
        n += le(r), r = r.return;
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
  var Cf = typeof WeakMap == "function" ? WeakMap : Map;
  function Sc(e, t, n) {
    n = Ht(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Bi || (Bi = !0, Uo = r), _o(e, t);
    }, n;
  }
  function Nc(e, t, n) {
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
  function Cc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Cf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = $f.bind(null, e, t, n), t.then(e, e));
  }
  function Ec(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function _c(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ht(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Ef = ke.ReactCurrentOwner, it = !1;
  function Je(e, t, n, r) {
    t.child = e === null ? Ka(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function bc(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return Gn(t, i), r = xo(e, t, n, r, o, i), n = yo(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Ut(e, t, i)) : (Me && n && eo(t), t.flags |= 1, Je(e, t, r, i), t.child);
  }
  function Tc(e, t, n, r, i) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Yo(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, zc(e, t, o, r, i)) : (e = Yi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & i) === 0) {
      var u = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : jr, n(u, r) && e.ref === t.ref) return Ut(e, t, i);
    }
    return t.flags |= 1, e = un(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zc(e, t, n, r, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (jr(o, r) && e.ref === t.ref) if (it = !1, t.pendingProps = r = o, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (it = !0);
      else return t.lanes = e.lanes, Ut(e, t, i);
    }
    return bo(e, t, n, r, i);
  }
  function Pc(e, t, n) {
    var r = t.pendingProps, i = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ee(qn, dt), dt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ee(qn, dt), dt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Ee(qn, dt), dt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Ee(qn, dt), dt |= r;
    return Je(e, t, i, n), t.child;
  }
  function Mc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function bo(e, t, n, r, i) {
    var o = rt(n) ? vn : Ye.current;
    return o = Un(t, o), Gn(t, i), n = xo(e, t, n, r, o, i), r = yo(), e !== null && !it ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Ut(e, t, i)) : (Me && r && eo(t), t.flags |= 1, Je(e, t, n, i), t.child);
  }
  function Lc(e, t, n, r, i) {
    if (rt(n)) {
      var o = !0;
      wi(t);
    } else o = !1;
    if (Gn(t, i), t.stateNode === null) Fi(e, t), kc(t, n, r), Co(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, h = t.memoizedProps;
      u.props = h;
      var y = u.context, b = n.contextType;
      typeof b == "object" && b !== null ? b = vt(b) : (b = rt(n) ? vn : Ye.current, b = Un(t, b));
      var I = n.getDerivedStateFromProps, F = typeof I == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== r || y !== b) && jc(t, u, r, b), nn = !1;
      var D = t.memoizedState;
      u.state = D, Ti(t, r, u, i), y = t.memoizedState, h !== r || D !== y || nt.current || nn ? (typeof I == "function" && (No(t, n, I, r), y = t.memoizedState), (h = nn || wc(t, n, h, r, D, y, b)) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = y), u.props = r, u.state = y, u.context = b, r = h) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, Ya(e, t), h = t.memoizedProps, b = t.type === t.elementType ? h : Ct(t.type, h), u.props = b, F = t.pendingProps, D = u.context, y = n.contextType, typeof y == "object" && y !== null ? y = vt(y) : (y = rt(n) ? vn : Ye.current, y = Un(t, y));
      var W = n.getDerivedStateFromProps;
      (I = typeof W == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== F || D !== y) && jc(t, u, r, y), nn = !1, D = t.memoizedState, u.state = D, Ti(t, r, u, i);
      var Q = t.memoizedState;
      h !== F || D !== Q || nt.current || nn ? (typeof W == "function" && (No(t, n, W, r), Q = t.memoizedState), (b = nn || wc(t, n, b, r, D, Q, y) || !1) ? (I || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, Q, y), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, Q, y)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Q), u.props = r, u.state = Q, u.context = y, r = b) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return To(e, t, n, r, o, i);
  }
  function To(e, t, n, r, i, o) {
    Mc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && Fa(t, n, !1), Ut(e, t, o);
    r = t.stateNode, Ef.current = t;
    var h = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Qn(t, e.child, null, o), t.child = Qn(t, null, h, o)) : Je(e, t, h, o), t.memoizedState = r.state, i && Fa(t, n, !0), t.child;
  }
  function Dc(e) {
    var t = e.stateNode;
    t.pendingContext ? Ra(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ra(e, t.context, !1), fo(e, t.containerInfo);
  }
  function Ic(e, t, n, r, i) {
    return Vn(), io(i), t.flags |= 256, Je(e, t, n, r), t.child;
  }
  var zo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Po(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Rc(e, t, n) {
    var r = t.pendingProps, i = Le.current, o = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), h ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Ee(Le, i & 1), e === null)
      return ro(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = u) : o = Xi(u, r, 0, null), e = _n(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Po(n), t.memoizedState = zo, e) : Mo(t, u));
    if (i = e.memoizedState, i !== null && (h = i.dehydrated, h !== null)) return _f(e, t, u, r, h, i, n);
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
  function _f(e, t, n, r, i, o, u) {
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
      return Go(), r = Eo(Error(s(421))), Ai(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Of.bind(null, e), i._reactRetry = t, null) : (e = o.treeContext, ut = qt(i.nextSibling), ct = t, Me = !0, Nt = null, e !== null && (mt[gt++] = Ft, mt[gt++] = $t, mt[gt++] = xn, Ft = e.id, $t = e.overflow, xn = t), t = Mo(t, r.children), t.flags |= 4096, t);
  }
  function Ac(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ao(e.return, t, n);
  }
  function Lo(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i);
  }
  function Fc(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, o = r.tail;
    if (Je(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ac(e, n, t);
        else if (e.tag === 19) Ac(e, n, t);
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
    if (Ee(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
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
  function bf(e, t, n) {
    switch (t.tag) {
      case 3:
        Dc(t), Vn();
        break;
      case 5:
        qa(t);
        break;
      case 1:
        rt(t.type) && wi(t);
        break;
      case 4:
        fo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        Ee(Ei, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ee(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Rc(e, t, n) : (Ee(Le, Le.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
        Ee(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Fc(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ee(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Pc(e, t, n);
    }
    return Ut(e, t, n);
  }
  var $c, Do, Oc, Hc;
  $c = function(e, t) {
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
  }, Do = function() {
  }, Oc = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, kn(Mt.current);
      var o = null;
      switch (n) {
        case "input":
          i = U(e, i), r = U(e, r), o = [];
          break;
        case "select":
          i = M({}, i, { value: void 0 }), r = M({}, r, { value: void 0 }), o = [];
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
      for (b in i) if (!r.hasOwnProperty(b) && i.hasOwnProperty(b) && i[b] != null) if (b === "style") {
        var h = i[b];
        for (u in h) h.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else b !== "dangerouslySetInnerHTML" && b !== "children" && b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && b !== "autoFocus" && (d.hasOwnProperty(b) ? o || (o = []) : (o = o || []).push(b, null));
      for (b in r) {
        var y = r[b];
        if (h = i != null ? i[b] : void 0, r.hasOwnProperty(b) && y !== h && (y != null || h != null)) if (b === "style") if (h) {
          for (u in h) !h.hasOwnProperty(u) || y && y.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in y) y.hasOwnProperty(u) && h[u] !== y[u] && (n || (n = {}), n[u] = y[u]);
        } else n || (o || (o = []), o.push(
          b,
          n
        )), n = y;
        else b === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, h = h ? h.__html : void 0, y != null && h !== y && (o = o || []).push(b, y)) : b === "children" ? typeof y != "string" && typeof y != "number" || (o = o || []).push(b, "" + y) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && (d.hasOwnProperty(b) ? (y != null && b === "onScroll" && Te("scroll", e), o || h === y || (o = [])) : (o = o || []).push(b, y));
      }
      n && (o = o || []).push("style", n);
      var b = o;
      (t.updateQueue = b) && (t.flags |= 4);
    }
  }, Hc = function(e, t, n, r) {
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
  function Tf(e, t, n) {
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
        return r = t.stateNode, Yn(), ze(nt), ze(Ye), mo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ni(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Vo(Nt), Nt = null))), Do(e, t), Ze(t), null;
      case 5:
        po(t);
        var i = kn(Mr.current);
        if (n = t.type, e !== null && t.stateNode != null) Oc(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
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
                Te("cancel", r), Te("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Te("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Nr.length; i++) Te(Nr[i], r);
                break;
              case "source":
                Te("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Te(
                  "error",
                  r
                ), Te("load", r);
                break;
              case "details":
                Te("toggle", r);
                break;
              case "input":
                he(r, o), Te("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, Te("invalid", r);
                break;
              case "textarea":
                Ns(r, o), Te("invalid", r);
            }
            pl(n, o), i = null;
            for (var u in o) if (o.hasOwnProperty(u)) {
              var h = o[u];
              u === "children" ? typeof h == "string" ? r.textContent !== h && (o.suppressHydrationWarning !== !0 && gi(r.textContent, h, e), i = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (o.suppressHydrationWarning !== !0 && gi(
                r.textContent,
                h,
                e
              ), i = ["children", "" + h]) : d.hasOwnProperty(u) && h != null && u === "onScroll" && Te("scroll", r);
            }
            switch (n) {
              case "input":
                tt(r), ht(r, o, !0);
                break;
              case "textarea":
                tt(r), Es(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = vi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = _s(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Pt] = t, e[_r] = r, $c(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = hl(n, r), n) {
                case "dialog":
                  Te("cancel", e), Te("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Te("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Nr.length; i++) Te(Nr[i], e);
                  i = r;
                  break;
                case "source":
                  Te("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Te(
                    "error",
                    e
                  ), Te("load", e), i = r;
                  break;
                case "details":
                  Te("toggle", e), i = r;
                  break;
                case "input":
                  he(e, r), i = U(e, r), Te("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = M({}, r, { value: void 0 }), Te("invalid", e);
                  break;
                case "textarea":
                  Ns(e, r), i = dl(e, r), Te("invalid", e);
                  break;
                default:
                  i = r;
              }
              pl(n, i), h = i;
              for (o in h) if (h.hasOwnProperty(o)) {
                var y = h[o];
                o === "style" ? zs(e, y) : o === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && bs(e, y)) : o === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && lr(e, y) : typeof y == "number" && lr(e, "" + y) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (d.hasOwnProperty(o) ? y != null && o === "onScroll" && Te("scroll", e) : y != null && Se(e, o, y, u));
              }
              switch (n) {
                case "input":
                  tt(e), ht(e, r, !1);
                  break;
                case "textarea":
                  tt(e), Es(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + te(r.value));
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
        if (e && t.stateNode != null) Hc(e, t, e.memoizedProps, r);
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
        if (ze(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Wa(), Vn(), t.flags |= 98560, o = !1;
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
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? He === 0 && (He = 3) : Go())), t.updateQueue !== null && (t.flags |= 4), Ze(t), null);
      case 4:
        return Yn(), Do(e, t), e === null && Cr(t.stateNode.containerInfo), Ze(t), null;
      case 10:
        return so(t.type._context), Ze(t), null;
      case 17:
        return rt(t.type) && yi(), Ze(t), null;
      case 19:
        if (ze(Le), o = t.memoizedState, o === null) return Ze(t), null;
        if (r = (t.flags & 128) !== 0, u = o.rendering, u === null) if (r) Ar(o, !1);
        else {
          if (He !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = zi(e), u !== null) {
              for (t.flags |= 128, Ar(o, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, u = o.alternate, u === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = u.childLanes, o.lanes = u.lanes, o.child = u.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = u.memoizedProps, o.memoizedState = u.memoizedState, o.updateQueue = u.updateQueue, o.type = u.type, e = u.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ee(Le, Le.current & 1 | 2), t.child;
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
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Ae(), t.sibling = null, n = Le.current, Ee(Le, r ? n & 1 | 2 : n & 1), t) : (Ze(t), null);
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
  function zf(e, t) {
    switch (to(t), t.tag) {
      case 1:
        return rt(t.type) && yi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(), ze(nt), ze(Ye), mo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return po(t), null;
      case 13:
        if (ze(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ze(Le), null;
      case 4:
        return Yn(), null;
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
  var $i = !1, qe = !1, Pf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Re(e, t, r);
    }
    else n.current = null;
  }
  function Io(e, t, n) {
    try {
      n();
    } catch (r) {
      Re(e, t, r);
    }
  }
  var Uc = !1;
  function Mf(e, t) {
    if (Ql = li, e = wa(), Fl(e)) {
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
          var u = 0, h = -1, y = -1, b = 0, I = 0, F = e, D = null;
          t: for (; ; ) {
            for (var W; F !== n || i !== 0 && F.nodeType !== 3 || (h = u + i), F !== o || r !== 0 && F.nodeType !== 3 || (y = u + r), F.nodeType === 3 && (u += F.nodeValue.length), (W = F.firstChild) !== null; )
              D = F, F = W;
            for (; ; ) {
              if (F === e) break t;
              if (D === n && ++b === i && (h = u), D === o && ++I === r && (y = u), (W = F.nextSibling) !== null) break;
              F = D, D = F.parentNode;
            }
            F = W;
          }
          n = h === -1 || y === -1 ? null : { start: h, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Kl = { focusedElem: e, selectionRange: n }, li = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
    else for (; V !== null; ) {
      t = V;
      try {
        var Q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Q !== null) {
              var G = Q.memoizedProps, Fe = Q.memoizedState, C = t.stateNode, j = C.getSnapshotBeforeUpdate(t.elementType === t.type ? G : Ct(t.type, G), Fe);
              C.__reactInternalSnapshotBeforeUpdate = j;
            }
            break;
          case 3:
            var E = t.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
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
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return Q = Uc, Uc = !1, Q;
  }
  function Fr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var o = i.destroy;
          i.destroy = void 0, o !== void 0 && Io(t, n, o);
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
  function Bc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Bc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Pt], delete t[_r], delete t[Zl], delete t[hf], delete t[mf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Wc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Wc(e.return)) return null;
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
    for (n = n.child; n !== null; ) Qc(e, t, n), n = n.sibling;
  }
  function Qc(e, t, n) {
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
            o = o.tag, u !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Io(n, t, u), i = i.next;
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
  function Kc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Pf()), t.forEach(function(r) {
        var i = Hf.bind(null, e, r);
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
        Qc(o, u, i), Ve = null, Et = !1;
        var y = i.alternate;
        y !== null && (y.return = null), i.return = null;
      } catch (b) {
        Re(i, t, b);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Gc(t, e), t = t.sibling;
  }
  function Gc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), Dt(e), r & 4) {
          try {
            Fr(3, e, e.return), Oi(3, e);
          } catch (G) {
            Re(e, e.return, G);
          }
          try {
            Fr(5, e, e.return);
          } catch (G) {
            Re(e, e.return, G);
          }
        }
        break;
      case 1:
        _t(t, e), Dt(e), r & 512 && n !== null && Zn(n, n.return);
        break;
      case 5:
        if (_t(t, e), Dt(e), r & 512 && n !== null && Zn(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            lr(i, "");
          } catch (G) {
            Re(e, e.return, G);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var o = e.memoizedProps, u = n !== null ? n.memoizedProps : o, h = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            h === "input" && o.type === "radio" && o.name != null && Ce(i, o), hl(h, u);
            var b = hl(h, o);
            for (u = 0; u < y.length; u += 2) {
              var I = y[u], F = y[u + 1];
              I === "style" ? zs(i, F) : I === "dangerouslySetInnerHTML" ? bs(i, F) : I === "children" ? lr(i, F) : Se(i, I, F, b);
            }
            switch (h) {
              case "input":
                ge(i, o);
                break;
              case "textarea":
                Cs(i, o);
                break;
              case "select":
                var D = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!o.multiple;
                var W = o.value;
                W != null ? zn(i, !!o.multiple, W, !1) : D !== !!o.multiple && (o.defaultValue != null ? zn(
                  i,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : zn(i, !!o.multiple, o.multiple ? [] : "", !1));
            }
            i[_r] = o;
          } catch (G) {
            Re(e, e.return, G);
          }
        }
        break;
      case 6:
        if (_t(t, e), Dt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          i = e.stateNode, o = e.memoizedProps;
          try {
            i.nodeValue = o;
          } catch (G) {
            Re(e, e.return, G);
          }
        }
        break;
      case 3:
        if (_t(t, e), Dt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          gr(t.containerInfo);
        } catch (G) {
          Re(e, e.return, G);
        }
        break;
      case 4:
        _t(t, e), Dt(e);
        break;
      case 13:
        _t(t, e), Dt(e), i = e.child, i.flags & 8192 && (o = i.memoizedState !== null, i.stateNode.isHidden = o, !o || i.alternate !== null && i.alternate.memoizedState !== null || (Ho = Ae())), r & 4 && Kc(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (qe = (b = qe) || I, _t(t, e), qe = b) : _t(t, e), Dt(e), r & 8192) {
          if (b = e.memoizedState !== null, (e.stateNode.isHidden = b) && !I && (e.mode & 1) !== 0) for (V = e, I = e.child; I !== null; ) {
            for (F = V = I; V !== null; ) {
              switch (D = V, W = D.child, D.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Fr(4, D, D.return);
                  break;
                case 1:
                  Zn(D, D.return);
                  var Q = D.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    r = D, n = D.return;
                    try {
                      t = r, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (G) {
                      Re(r, n, G);
                    }
                  }
                  break;
                case 5:
                  Zn(D, D.return);
                  break;
                case 22:
                  if (D.memoizedState !== null) {
                    Zc(F);
                    continue;
                  }
              }
              W !== null ? (W.return = D, V = W) : Zc(F);
            }
            I = I.sibling;
          }
          e: for (I = null, F = e; ; ) {
            if (F.tag === 5) {
              if (I === null) {
                I = F;
                try {
                  i = F.stateNode, b ? (o = i.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (h = F.stateNode, y = F.memoizedProps.style, u = y != null && y.hasOwnProperty("display") ? y.display : null, h.style.display = Ts("display", u));
                } catch (G) {
                  Re(e, e.return, G);
                }
              }
            } else if (F.tag === 6) {
              if (I === null) try {
                F.stateNode.nodeValue = b ? "" : F.memoizedProps;
              } catch (G) {
                Re(e, e.return, G);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              I === F && (I = null), F = F.return;
            }
            I === F && (I = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        _t(t, e), Dt(e), r & 4 && Kc(e);
        break;
      case 21:
        break;
      default:
        _t(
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
            if (Wc(n)) {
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
            var o = Vc(e);
            Fo(e, o, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, h = Vc(e);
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
  function Lf(e, t, n) {
    V = e, Yc(e);
  }
  function Yc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var i = V, o = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || $i;
        if (!u) {
          var h = i.alternate, y = h !== null && h.memoizedState !== null || qe;
          h = $i;
          var b = qe;
          if ($i = u, (qe = y) && !b) for (V = i; V !== null; ) u = V, y = u.child, u.tag === 22 && u.memoizedState !== null ? qc(i) : y !== null ? (y.return = u, V = y) : qc(i);
          for (; o !== null; ) V = o, Yc(o), o = o.sibling;
          V = i, $i = h, qe = b;
        }
        Xc(e);
      } else (i.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = i, V = o) : Xc(e);
    }
  }
  function Xc(e) {
    for (; V !== null; ) {
      var t = V;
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
              o !== null && Za(t, o, r);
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
                Za(t, u, n);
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
                var b = t.alternate;
                if (b !== null) {
                  var I = b.memoizedState;
                  if (I !== null) {
                    var F = I.dehydrated;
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
        } catch (D) {
          Re(t, t.return, D);
        }
      }
      if (t === e) {
        V = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, V = n;
        break;
      }
      V = t.return;
    }
  }
  function Zc(e) {
    for (; V !== null; ) {
      var t = V;
      if (t === e) {
        V = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, V = n;
        break;
      }
      V = t.return;
    }
  }
  function qc(e) {
    for (; V !== null; ) {
      var t = V;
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
        V = null;
        break;
      }
      var h = t.sibling;
      if (h !== null) {
        h.return = t.return, V = h;
        break;
      }
      V = t.return;
    }
  }
  var Df = Math.ceil, Hi = ke.ReactCurrentDispatcher, $o = ke.ReactCurrentOwner, yt = ke.ReactCurrentBatchConfig, ye = 0, Be = null, $e = null, Qe = 0, dt = 0, qn = Jt(0), He = 0, $r = null, Sn = 0, Ui = 0, Oo = 0, Or = null, lt = null, Ho = 0, Jn = 1 / 0, Bt = null, Bi = !1, Uo = null, on = null, Wi = !1, sn = null, Vi = 0, Hr = 0, Bo = null, Qi = -1, Ki = 0;
  function et() {
    return (ye & 6) !== 0 ? Ae() : Qi !== -1 ? Qi : Qi = Ae();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (ye & 2) !== 0 && Qe !== 0 ? Qe & -Qe : vf.transition !== null ? (Ki === 0 && (Ki = Vs()), Ki) : (e = je, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ea(e.type)), e);
  }
  function bt(e, t, n, r) {
    if (50 < Hr) throw Hr = 0, Bo = null, Error(s(185));
    dr(e, n, r), ((ye & 2) === 0 || e !== Be) && (e === Be && ((ye & 2) === 0 && (Ui |= n), He === 4 && cn(e, Qe)), ot(e, r), n === 1 && ye === 0 && (t.mode & 1) === 0 && (Jn = Ae() + 500, ki && tn()));
  }
  function ot(e, t) {
    var n = e.callbackNode;
    gd(e, t);
    var r = ni(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Us(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Us(n), t === 1) e.tag === 0 ? gf(eu.bind(null, e)) : $a(eu.bind(null, e)), ff(function() {
        (ye & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Qs(r)) {
          case 1:
            n = kl;
            break;
          case 4:
            n = Bs;
            break;
          case 16:
            n = qr;
            break;
          case 536870912:
            n = Ws;
            break;
          default:
            n = qr;
        }
        n = au(n, Jc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Jc(e, t) {
    if (Qi = -1, Ki = 0, (ye & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = ni(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Gi(e, r);
    else {
      t = r;
      var i = ye;
      ye |= 2;
      var o = nu();
      (Be !== e || Qe !== t) && (Bt = null, Jn = Ae() + 500, Cn(e, t));
      do
        try {
          Af();
          break;
        } catch (h) {
          tu(e, h);
        }
      while (!0);
      oo(), Hi.current = o, ye = i, $e !== null ? t = 0 : (Be = null, Qe = 0, t = He);
    }
    if (t !== 0) {
      if (t === 2 && (i = jl(e), i !== 0 && (r = i, t = Wo(e, i))), t === 1) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
      if (t === 6) cn(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !If(i) && (t = Gi(e, r), t === 2 && (o = jl(e), o !== 0 && (r = o, t = Wo(e, o))), t === 1)) throw n = $r, Cn(e, 0), cn(e, r), ot(e, Ae()), n;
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
              e.timeoutHandle = Yl(En.bind(null, e, lt, Bt), t);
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
            if (r = i, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Df(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Yl(En.bind(null, e, lt, Bt), r);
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
    return ot(e, Ae()), e.callbackNode === n ? Jc.bind(null, e) : null;
  }
  function Wo(e, t) {
    var n = Or;
    return e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256), e = Gi(e, t), e !== 2 && (t = lt, lt = n, t !== null && Vo(t)), e;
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
  function eu(e) {
    if ((ye & 6) !== 0) throw Error(s(327));
    er();
    var t = ni(e, 0);
    if ((t & 1) === 0) return ot(e, Ae()), null;
    var n = Gi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = jl(e);
      r !== 0 && (t = r, n = Wo(e, r));
    }
    if (n === 1) throw n = $r, Cn(e, 0), cn(e, t), ot(e, Ae()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), ot(e, Ae()), null;
  }
  function Qo(e, t) {
    var n = ye;
    ye |= 1;
    try {
      return e(t);
    } finally {
      ye = n, ye === 0 && (Jn = Ae() + 500, ki && tn());
    }
  }
  function Nn(e) {
    sn !== null && sn.tag === 0 && (ye & 6) === 0 && er();
    var t = ye;
    ye |= 1;
    var n = yt.transition, r = je;
    try {
      if (yt.transition = null, je = 1, e) return e();
    } finally {
      je = r, yt.transition = n, ye = t, (ye & 6) === 0 && tn();
    }
  }
  function Ko() {
    dt = qn.current, ze(qn);
  }
  function Cn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, df(n)), $e !== null) for (n = $e.return; n !== null; ) {
      var r = n;
      switch (to(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && yi();
          break;
        case 3:
          Yn(), ze(nt), ze(Ye), mo();
          break;
        case 5:
          po(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          ze(Le);
          break;
        case 19:
          ze(Le);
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
  function tu(e, t) {
    do {
      var n = $e;
      try {
        if (oo(), Pi.current = Ii, Mi) {
          for (var r = De.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Mi = !1;
        }
        if (jn = 0, Ue = Oe = De = null, Lr = !1, Dr = 0, $o.current = null, n === null || n.return === null) {
          He = 1, $r = t, $e = null;
          break;
        }
        e: {
          var o = e, u = n.return, h = n, y = t;
          if (t = Qe, h.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var b = y, I = h, F = I.tag;
            if ((I.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var D = I.alternate;
              D ? (I.updateQueue = D.updateQueue, I.memoizedState = D.memoizedState, I.lanes = D.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var W = Ec(u);
            if (W !== null) {
              W.flags &= -257, _c(W, u, h, o, t), W.mode & 1 && Cc(o, b, t), t = W, y = b;
              var Q = t.updateQueue;
              if (Q === null) {
                var G = /* @__PURE__ */ new Set();
                G.add(y), t.updateQueue = G;
              } else Q.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Cc(o, b, t), Go();
                break e;
              }
              y = Error(s(426));
            }
          } else if (Me && h.mode & 1) {
            var Fe = Ec(u);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), _c(Fe, u, h, o, t), io(Xn(y, h));
              break e;
            }
          }
          o = y = Xn(y, h), He !== 4 && (He = 2), Or === null ? Or = [o] : Or.push(o), o = u;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var C = Sc(o, y, t);
                Xa(o, C);
                break e;
              case 1:
                h = y;
                var j = o.type, E = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof j.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (on === null || !on.has(E)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var $ = Nc(o, h, t);
                  Xa(o, $);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        iu(n);
      } catch (Y) {
        t = Y, $e === n && n !== null && ($e = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function nu() {
    var e = Hi.current;
    return Hi.current = Ii, e === null ? Ii : e;
  }
  function Go() {
    (He === 0 || He === 3 || He === 2) && (He = 4), Be === null || (Sn & 268435455) === 0 && (Ui & 268435455) === 0 || cn(Be, Qe);
  }
  function Gi(e, t) {
    var n = ye;
    ye |= 2;
    var r = nu();
    (Be !== e || Qe !== t) && (Bt = null, Cn(e, t));
    do
      try {
        Rf();
        break;
      } catch (i) {
        tu(e, i);
      }
    while (!0);
    if (oo(), ye = n, Hi.current = r, $e !== null) throw Error(s(261));
    return Be = null, Qe = 0, He;
  }
  function Rf() {
    for (; $e !== null; ) ru($e);
  }
  function Af() {
    for (; $e !== null && !sd(); ) ru($e);
  }
  function ru(e) {
    var t = su(e.alternate, e, dt);
    e.memoizedProps = e.pendingProps, t === null ? iu(e) : $e = t, $o.current = null;
  }
  function iu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Tf(n, t, dt), n !== null) {
          $e = n;
          return;
        }
      } else {
        if (n = zf(n, t), n !== null) {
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
      yt.transition = null, je = 1, Ff(e, t, n, r);
    } finally {
      yt.transition = i, je = r;
    }
    return null;
  }
  function Ff(e, t, n, r) {
    do
      er();
    while (sn !== null);
    if ((ye & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (vd(e, o), e === Be && ($e = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Wi || (Wi = !0, au(qr, function() {
      return er(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = yt.transition, yt.transition = null;
      var u = je;
      je = 1;
      var h = ye;
      ye |= 4, $o.current = null, Mf(e, n), Gc(n, e), rf(Kl), li = !!Ql, Kl = Ql = null, e.current = n, Lf(n), ad(), ye = h, je = u, yt.transition = o;
    } else e.current = n;
    if (Wi && (Wi = !1, sn = e, Vi = i), o = e.pendingLanes, o === 0 && (on = null), dd(n.stateNode), ot(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Bi) throw Bi = !1, e = Uo, Uo = null, e;
    return (Vi & 1) !== 0 && e.tag !== 0 && er(), o = e.pendingLanes, (o & 1) !== 0 ? e === Bo ? Hr++ : (Hr = 0, Bo = e) : Hr = 0, tn(), null;
  }
  function er() {
    if (sn !== null) {
      var e = Qs(Vi), t = yt.transition, n = je;
      try {
        if (yt.transition = null, je = 16 > e ? 16 : e, sn === null) var r = !1;
        else {
          if (e = sn, sn = null, Vi = 0, (ye & 6) !== 0) throw Error(s(331));
          var i = ye;
          for (ye |= 4, V = e.current; V !== null; ) {
            var o = V, u = o.child;
            if ((V.flags & 16) !== 0) {
              var h = o.deletions;
              if (h !== null) {
                for (var y = 0; y < h.length; y++) {
                  var b = h[y];
                  for (V = b; V !== null; ) {
                    var I = V;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Fr(8, I, o);
                    }
                    var F = I.child;
                    if (F !== null) F.return = I, V = F;
                    else for (; V !== null; ) {
                      I = V;
                      var D = I.sibling, W = I.return;
                      if (Bc(I), I === b) {
                        V = null;
                        break;
                      }
                      if (D !== null) {
                        D.return = W, V = D;
                        break;
                      }
                      V = W;
                    }
                  }
                }
                var Q = o.alternate;
                if (Q !== null) {
                  var G = Q.child;
                  if (G !== null) {
                    Q.child = null;
                    do {
                      var Fe = G.sibling;
                      G.sibling = null, G = Fe;
                    } while (G !== null);
                  }
                }
                V = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && u !== null) u.return = o, V = u;
            else e: for (; V !== null; ) {
              if (o = V, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  Fr(9, o, o.return);
              }
              var C = o.sibling;
              if (C !== null) {
                C.return = o.return, V = C;
                break e;
              }
              V = o.return;
            }
          }
          var j = e.current;
          for (V = j; V !== null; ) {
            u = V;
            var E = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && E !== null) E.return = u, V = E;
            else e: for (u = j; V !== null; ) {
              if (h = V, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Oi(9, h);
                }
              } catch (Y) {
                Re(h, h.return, Y);
              }
              if (h === u) {
                V = null;
                break e;
              }
              var $ = h.sibling;
              if ($ !== null) {
                $.return = h.return, V = $;
                break e;
              }
              V = h.return;
            }
          }
          if (ye = i, tn(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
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
  function lu(e, t, n) {
    t = Xn(n, t), t = Sc(e, t, 1), e = rn(e, t, 1), t = et(), e !== null && (dr(e, 1, t), ot(e, t));
  }
  function Re(e, t, n) {
    if (e.tag === 3) lu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        lu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Xn(n, e), e = Nc(t, e, 1), t = rn(t, e, 1), e = et(), t !== null && (dr(t, 1, e), ot(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function $f(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = et(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (He === 4 || He === 3 && (Qe & 130023424) === Qe && 500 > Ae() - Ho ? Cn(e, 0) : Oo |= n), ot(e, t);
  }
  function ou(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ti, ti <<= 1, (ti & 130023424) === 0 && (ti = 4194304)));
    var n = et();
    e = Ot(e, t), e !== null && (dr(e, t, n), ot(e, n));
  }
  function Of(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ou(e, n);
  }
  function Hf(e, t) {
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
    r !== null && r.delete(t), ou(e, n);
  }
  var su;
  su = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || nt.current) it = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return it = !1, bf(e, t, n);
      it = (e.flags & 131072) !== 0;
    }
    else it = !1, Me && (t.flags & 1048576) !== 0 && Oa(t, Si, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Fi(e, t), e = t.pendingProps;
        var i = Un(t, Ye.current);
        Gn(t, n), i = xo(null, t, r, e, i, n);
        var o = yo();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, rt(r) ? (o = !0, wi(t)) : o = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, uo(t), i.updater = Ri, t.stateNode = i, i._reactInternals = t, Co(t, r, e, n), t = To(null, t, r, !0, o, n)) : (t.tag = 0, Me && o && eo(t), Je(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Fi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Bf(r), e = Ct(r, e), i) {
            case 0:
              t = bo(null, t, r, e, n);
              break e;
            case 1:
              t = Lc(null, t, r, e, n);
              break e;
            case 11:
              t = bc(null, t, r, e, n);
              break e;
            case 14:
              t = Tc(null, t, r, Ct(r.type, e), n);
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
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), Lc(e, t, r, i, n);
      case 3:
        e: {
          if (Dc(t), e === null) throw Error(s(387));
          r = t.pendingProps, o = t.memoizedState, i = o.element, Ya(e, t), Ti(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            i = Xn(Error(s(423)), t), t = Ic(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = Xn(Error(s(424)), t), t = Ic(e, t, r, n, i);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), ct = t, Me = !0, Nt = null, n = Ka(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return qa(t), e === null && ro(t), r = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, u = i.children, Gl(r, i) ? u = null : o !== null && Gl(r, o) && (t.flags |= 32), Mc(e, t), Je(e, t, u, n), t.child;
      case 6:
        return e === null && ro(t), null;
      case 13:
        return Rc(e, t, n);
      case 4:
        return fo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : Je(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), bc(e, t, r, i, n);
      case 7:
        return Je(e, t, t.pendingProps, n), t.child;
      case 8:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, o = t.memoizedProps, u = i.value, Ee(Ei, r._currentValue), r._currentValue = u, o !== null) if (St(o.value, u)) {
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
                    var b = o.updateQueue;
                    if (b !== null) {
                      b = b.shared;
                      var I = b.pending;
                      I === null ? y.next = y : (y.next = I.next, I.next = y), b.pending = y;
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
        return i = t.type, r = t.pendingProps.children, Gn(t, n), i = vt(i), r = r(i), t.flags |= 1, Je(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = Ct(r, t.pendingProps), i = Ct(r.type, i), Tc(e, t, r, i, n);
      case 15:
        return zc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ct(r, i), Fi(e, t), t.tag = 1, rt(r) ? (e = !0, wi(t)) : e = !1, Gn(t, n), kc(t, r, i), Co(t, r, i, n), To(null, t, r, !0, e, n);
      case 19:
        return Fc(e, t, n);
      case 22:
        return Pc(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function au(e, t) {
    return Hs(e, t);
  }
  function Uf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function wt(e, t, n, r) {
    return new Uf(e, t, n, r);
  }
  function Yo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Bf(e) {
    if (typeof e == "function") return Yo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === fe) return 11;
      if (e === Ie) return 14;
    }
    return 2;
  }
  function un(e, t) {
    var n = e.alternate;
    return n === null ? (n = wt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Yi(e, t, n, r, i, o) {
    var u = 2;
    if (r = e, typeof e == "function") Yo(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ue:
        return _n(n.children, i, o, t);
      case _e:
        u = 8, i |= 8;
        break;
      case ee:
        return e = wt(12, n, t, i | 2), e.elementType = ee, e.lanes = o, e;
      case ae:
        return e = wt(13, n, t, i), e.elementType = ae, e.lanes = o, e;
      case xe:
        return e = wt(19, n, t, i), e.elementType = xe, e.lanes = o, e;
      case me:
        return Xi(n, i, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            u = 10;
            break e;
          case K:
            u = 9;
            break e;
          case fe:
            u = 11;
            break e;
          case Ie:
            u = 14;
            break e;
          case J:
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
    return e = wt(22, e, r, t), e.elementType = me, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Xo(e, t, n) {
    return e = wt(6, e, null, t), e.lanes = n, e;
  }
  function Zo(e, t, n) {
    return t = wt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Wf(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Sl(0), this.expirationTimes = Sl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Sl(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function qo(e, t, n, r, i, o, u, h, y) {
    return e = new Wf(e, t, n, h, y), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = wt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, uo(o), e;
  }
  function Vf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ve, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function cu(e) {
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
      if (rt(n)) return Aa(e, n, t);
    }
    return t;
  }
  function uu(e, t, n, r, i, o, u, h, y) {
    return e = qo(n, r, !0, e, i, o, u, h, y), e.context = cu(null), n = e.current, r = et(), i = an(n), o = Ht(r, i), o.callback = t ?? null, rn(n, o, i), e.current.lanes = i, dr(e, i, r), ot(e, r), e;
  }
  function Zi(e, t, n, r) {
    var i = t.current, o = et(), u = an(i);
    return n = cu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ht(o, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(i, t, u), e !== null && (bt(e, i, u, o), bi(e, i, u)), u;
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
  function du(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Jo(e, t) {
    du(e, t), (e = e.alternate) && du(e, t);
  }
  function Qf() {
    return null;
  }
  var fu = typeof reportError == "function" ? reportError : function(e) {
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
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
      Yt.splice(n, 0, e), n === 0 && qs(e);
    }
  };
  function ts(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function el(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function pu() {
  }
  function Kf(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var b = qi(u);
          o.call(b);
        };
      }
      var u = uu(t, r, e, 0, null, !1, !1, "", pu);
      return e._reactRootContainer = u, e[Rt] = u.current, Cr(e.nodeType === 8 ? e.parentNode : e), Nn(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var b = qi(y);
        h.call(b);
      };
    }
    var y = qo(e, 0, !1, null, null, !1, !1, "", pu);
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
    } else u = Kf(n, t, e, i, r);
    return qi(u);
  }
  Ks = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = ur(t.pendingLanes);
          n !== 0 && (Nl(t, n | 1), ot(t, Ae()), (ye & 6) === 0 && (Jn = Ae() + 500, tn()));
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
  }, Gs = function(e) {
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
  }, Xs = function(e, t) {
    var n = je;
    try {
      return je = e, t();
    } finally {
      je = n;
    }
  }, vl = function(e, t, n) {
    switch (t) {
      case "input":
        if (ge(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = xi(r);
              if (!i) throw Error(s(90));
              Vt(r), ge(r, i);
            }
          }
        }
        break;
      case "textarea":
        Cs(e, n);
        break;
      case "select":
        t = n.value, t != null && zn(e, !!n.multiple, t, !1);
    }
  }, Ds = Qo, Is = Nn;
  var Gf = { usingClientEntryPoint: !1, Events: [br, On, xi, Ms, Ls, Qo] }, Ur = { findFiberByHostInstance: gn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Yf = { bundleType: Ur.bundleType, version: Ur.version, rendererPackageName: Ur.rendererPackageName, rendererConfig: Ur.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ke.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = $s(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Ur.findFiberByHostInstance || Qf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var nl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!nl.isDisabled && nl.supportsFiber) try {
      Jr = nl.inject(Yf), zt = nl;
    } catch {
    }
  }
  return st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gf, st.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ts(t)) throw Error(s(200));
    return Vf(e, t, null, n);
  }, st.createRoot = function(e, t) {
    if (!ts(e)) throw Error(s(299));
    var n = !1, r = "", i = fu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = qo(e, 1, !1, null, null, n, !1, r, i), e[Rt] = t.current, Cr(e.nodeType === 8 ? e.parentNode : e), new es(t);
  }, st.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = $s(t), e = e === null ? null : e.stateNode, e;
  }, st.flushSync = function(e) {
    return Nn(e);
  }, st.hydrate = function(e, t, n) {
    if (!el(t)) throw Error(s(200));
    return tl(null, e, t, !0, n);
  }, st.hydrateRoot = function(e, t, n) {
    if (!ts(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, i = !1, o = "", u = fu;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = uu(t, null, e, 1, n ?? null, i, !1, o, u), e[Rt] = t.current, Cr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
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
var ku;
function lp() {
  if (ku) return is.exports;
  ku = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (a) {
        console.error(a);
      }
  }
  return c(), is.exports = ip(), is.exports;
}
var ju;
function op() {
  if (ju) return rl;
  ju = 1;
  var c = lp();
  return rl.createRoot = c.createRoot, rl.hydrateRoot = c.hydrateRoot, rl;
}
var sp = op();
const ap = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}', ds = (c) => `faith.hub.${c}`, $u = (c) => {
  if (c)
    try {
      return localStorage.getItem(ds(c)) || void 0;
    } catch {
      return;
    }
};
function gs(c, a) {
  try {
    a ? localStorage.setItem(ds(c), a) : localStorage.removeItem(ds(c));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
const Ou = (c) => `faith.device.${c}`, cp = (c) => {
  if (c)
    try {
      return localStorage.getItem(Ou(c)) || void 0;
    } catch {
      return;
    }
};
function up(c, a) {
  try {
    localStorage.setItem(Ou(c), a);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: c } }));
}
const fs = "faith-data-changed", dp = "sensor.house_data_changed";
let ss;
function fp(c) {
  var g, d;
  const a = (d = (g = c.states) == null ? void 0 : g[dp]) == null ? void 0 : d.state;
  if (!a || a === "unavailable" || a === ss) return;
  const s = ss === void 0;
  ss = a, s || window.dispatchEvent(new Event(fs));
}
function pp(c, a) {
  return {
    screen: a.screen,
    get user() {
      var s;
      return (s = c()) == null ? void 0 : s.user;
    },
    get dark() {
      var s, g;
      return !!((g = (s = c()) == null ? void 0 : s.themes) != null && g.darkMode);
    },
    call: async (s, g = {}) => {
      const d = c();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = $u(a.screen), w = cp(a.screen);
      try {
        return await d.callWS({ type: "faith/call", path: s, body: { ...g, ...a.screen ? { screen: a.screen } : {}, ...f ? { hub_session: f } : {}, ...w ? { device_token: w } : {} } });
      } catch (m) {
        throw new Error((m == null ? void 0 : m.message) || (m == null ? void 0 : m.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Wr = (1 + Math.sqrt(5)) / 2, ft = Math.PI * 2, ps = (() => {
  const c = Math.hypot(1, Wr), a = [];
  for (const s of [-1, 1]) for (const g of [-Wr, Wr]) a.push([0, s / c, g / c], [s / c, g / c, 0], [g / c, 0, s / c]);
  return a;
})(), hp = (c, a) => (c[0] - a[0]) ** 2 + (c[1] - a[1]) ** 2 + (c[2] - a[2]) ** 2, mp = 4 / (1 + Wr * Wr), vs = [];
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) Math.abs(hp(ps[c], ps[a]) - mp) < 0.01 && vs.push([c, a]);
const Hu = [], as = (c, a) => vs.some(([s, g]) => s === c && g === a || s === a && g === c);
for (let c = 0; c < 12; c++) for (let a = c + 1; a < 12; a++) for (let s = a + 1; s < 12; s++) as(c, a) && as(a, s) && as(c, s) && Hu.push([c, a, s]);
const Vr = 7, pn = (c) => {
  const a = Math.sin(c * 127.1 + 311.7) * 43758.5453;
  return a - Math.floor(a);
}, Su = Array.from({ length: Vr }, (c, a) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * pn(a * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * pn(a * 9 + s + 3)),
  p: [0, 1, 2].map((s) => ft * pn(a * 9 + s + 6)),
  flap: ft * pn(a * 3 + 100)
})), Uu = -1, Qr = [];
for (let c = 0; c < Vr; c++) Qr.push({ a: Uu, b: c, kind: "core", seed: pn(c + 40) });
for (let c = 0; c < Vr; c++) Qr.push({ a: c, b: (c + 1) % Vr, kind: "bee", seed: pn(c + 60) });
for (const [c, a] of [[0, 3], [2, 5], [4, 6]]) Qr.push({ a: c, b: a, kind: "bee", seed: pn(c * 7 + a) });
for (const [c, a] of [[1, 0], [3, 7], [5, 10]]) Qr.push({ a: c, b: a, kind: "shell", seed: pn(c + a * 3) });
const gp = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], Nu = ([c, a, s], g) => {
  const d = Math.cos(g), f = Math.sin(g);
  return [c, a * d - s * f, a * f + s * d];
}, Cu = ([c, a, s], g) => {
  const d = Math.cos(g), f = Math.sin(g);
  return [c * d + s * f, a, -c * f + s * d];
}, Eu = ([c, a, s], g) => {
  const d = Math.cos(g), f = Math.sin(g);
  return [c * d - a * f, c * f + a * d, s];
}, vp = {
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
}, Pe = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`, il = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class xp {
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
      const g = Math.min(0.05, (s - this.last) / 1e3);
      this.last = s, this.frame(g), this.raf = requestAnimationFrame(a);
    };
    this.raf = requestAnimationFrame(a);
  }
  frame(a) {
    const s = il[this.opts.state], g = Math.min(1, a * 2.5);
    for (const d of Object.keys(s)) this.cur[d] += (s[d] - this.cur[d]) * g;
    this.t += a, this.acc.spin += this.cur.spin * a, this.acc.bees += this.cur.bees * a, this.acc.rings += this.cur.rings * a, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * a, this.draw();
  }
  level() {
    const a = this.opts.state;
    if (a !== "listening" && a !== "speaking") return 0;
    const s = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof s == "number") return Math.max(0, Math.min(1, s));
    const g = this.t;
    return a === "speaking" ? 0.5 + 0.5 * Math.sin(g * 9) * Math.sin(g * 2.3) : 0.3 + 0.2 * Math.sin(g * 3);
  }
  draw() {
    const { ctx: a, w: s, h: g } = this, d = vp[this.opts.tone], f = s / 2, w = g / 2, m = Math.min(s, g) / 2 / 1.86, p = 5, k = this.level(), S = this.acc.spin, N = 0.38 + 0.12 * Math.sin(this.t * 0.31), L = 0.08 * Math.sin(this.t * 0.23), x = (_) => Nu(Eu(Cu(_, S), L), N), R = (_) => {
      const M = p / (p - _[2]);
      return { x: f + _[0] * m * M, y: w - _[1] * m * M, z: _[2], s: M };
    }, O = (_) => (_ + 1) / 2;
    a.clearRect(0, 0, s, g);
    const A = this.cur.glow + k * 0.5, X = a.createRadialGradient(f, w, 0, f, w, m * 1.6);
    X.addColorStop(0, Pe(d.glow, 0.26 * A)), X.addColorStop(0.45, Pe(d.glow, 0.1 * A)), X.addColorStop(1, Pe(d.glow, 0)), a.fillStyle = X, a.fillRect(0, 0, s, g);
    const q = [], Se = [], ke = [];
    gp.forEach((_, M) => {
      const v = _.phase + this.acc.rings * _.precess, z = (te, ce = _.r) => Cu(Eu(Nu([Math.cos(te) * ce, 0, Math.sin(te) * ce], _.tiltX), _.tiltZ), v), B = 96, ne = [];
      let le = R(z(0));
      for (let te = 1; te <= B; te++) {
        const ce = z(te / B * ft), be = R(ce);
        ne.push({ a: le, b: be, z: (le.z + be.z) / 2, wd: _.width }), le = be;
      }
      q.push(ne);
      const oe = [], pe = this.acc.rings * 0.35 * (M ? -1 : 1);
      for (let te = 0; te < _.ticks; te++) {
        const ce = te / _.ticks * ft + pe, be = te % 3 === 0 ? 0.07 : 0.035, tt = R(z(ce, _.r - be)), Vt = R(z(ce, _.r + be));
        oe.push({ a: tt, b: Vt, z: (tt.z + Vt.z) / 2 });
      }
      if (Se.push(oe), M === 0) for (const te of [0, Math.PI]) ke.push(R(z(pe * 1.6 + te)));
      else ke.push(R(z(-pe * 1.2 + 1)));
    });
    const Ne = (_) => {
      a.lineCap = "round", q.forEach((M) => {
        for (const v of M) {
          if (v.z >= 0 !== _) continue;
          const z = O(v.z);
          a.strokeStyle = `rgb(${d.ringLo.map((B, ne) => Math.round(B + (d.ringHi[ne] - B) * z)).join(",")})`, a.globalAlpha = _ ? 1 : 0.55, a.lineWidth = Math.max(this.dpr * 1.2, m * v.wd * v.a.s), a.beginPath(), a.moveTo(v.a.x, v.a.y), a.lineTo(v.b.x, v.b.y), a.stroke();
        }
      }), a.lineWidth = m * 8e-3;
      for (const M of Se) for (const v of M)
        v.z >= 0 === _ && (a.strokeStyle = Pe(d.ringHi, (_ ? 0.9 : 0.35) * (0.4 + 0.6 * O(v.z))), a.beginPath(), a.moveTo(v.a.x, v.a.y), a.lineTo(v.b.x, v.b.y), a.stroke());
      for (const M of ke) {
        if (M.z >= 0 !== _) continue;
        a.globalAlpha = _ ? 1 : 0.5;
        const v = m * 0.034 * M.s, z = a.createRadialGradient(M.x - v * 0.3, M.y - v * 0.3, v * 0.1, M.x, M.y, v);
        z.addColorStop(0, Pe(d.spark, 1)), z.addColorStop(1, Pe(d.ringLo, 1)), a.fillStyle = z, a.beginPath(), a.arc(M.x, M.y, v, 0, ft), a.fill();
      }
      a.globalAlpha = 1;
    };
    Ne(!1);
    const ve = ps.map(x), ue = ve.map(R), _e = (_) => {
      for (const [M, v] of vs) {
        const z = (ve[M][2] + ve[v][2]) / 2;
        z >= -0.05 === _ && (a.strokeStyle = _ ? Pe(d.edge, 0.55 + 0.45 * O(z)) : Pe(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), a.lineWidth = Math.max(this.dpr * (_ ? 1 : 0.6), m * (_ ? 0.013 : 8e-3)), a.beginPath(), a.moveTo(ue[M].x, ue[M].y), a.lineTo(ue[v].x, ue[v].y), a.stroke());
      }
    };
    _e(!1);
    const ee = 1 - this.cur.gather, Z = Su.map((_) => {
      const M = (B) => [_.a[0] * Math.sin(_.w[0] * B + _.p[0]) * ee, _.a[1] * Math.sin(_.w[1] * B + _.p[1]) * ee, _.a[2] * Math.cos(_.w[2] * B + _.p[2]) * ee], v = x(M(this.acc.bees)), z = R(x(M(this.acc.bees + 0.05)));
      return { v, p: R(v), next: z };
    }), K = R([0, 0, 0]), fe = (_, M, v) => v === "a" && _ === Uu ? K : M === "shell" && v === "b" ? ue[_] : Z[_].p, ae = Qr.map((_) => ({ l: _, A: fe(_.a, _.kind, "a"), B: fe(_.b, _.kind, "b") })), xe = (_, M) => {
      const v = Math.hypot(M.x - _.x, M.y - _.y);
      return { mx: (_.x + M.x) / 2, my: (_.y + M.y) / 2 + v * 0.12 };
    };
    a.lineCap = "round";
    for (const { l: _, A: M, B: v } of ae) {
      const { mx: z, my: B } = xe(M, v), ne = (M.z + v.z) / 2;
      a.strokeStyle = Pe(d.thread, (_.kind === "core" ? 0.6 : _.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * O(ne))), a.lineWidth = Math.max(this.dpr * 0.6, m * (_.kind === "core" ? 9e-3 : 65e-4)), a.beginPath(), a.moveTo(M.x, M.y), a.quadraticCurveTo(z, B, v.x, v.y), a.stroke();
    }
    for (const { l: _, A: M, B: v } of ae) {
      if (_.kind === "shell") continue;
      const z = this.cur.sparks;
      if (_.seed > z + 0.15) continue;
      const B = (this.acc.sparks * (0.6 + _.seed) + _.seed * 7) % 1, { mx: ne, my: le } = xe(M, v), oe = 1 - B, pe = oe * oe * M.x + 2 * oe * B * ne + B * B * v.x, te = oe * oe * M.y + 2 * oe * B * le + B * B * v.y, ce = m * 0.018 * (0.6 + z * 0.6), be = Math.sin(B * Math.PI), tt = a.createRadialGradient(pe, te, 0, pe, te, ce * 2.4);
      tt.addColorStop(0, Pe(d.spark, 0.95 * be)), tt.addColorStop(1, Pe(d.spark, 0)), a.fillStyle = tt, a.beginPath(), a.arc(pe, te, ce * 2.4, 0, ft), a.fill();
    }
    const Ie = m * (0.085 + 0.035 * k + 0.01 * Math.sin(this.t * 2)), J = a.createRadialGradient(K.x, K.y, 0, K.x, K.y, Ie * 3.2);
    J.addColorStop(0, Pe(d.core, 0.55 * A)), J.addColorStop(1, Pe(d.core, 0)), a.fillStyle = J, a.beginPath(), a.arc(K.x, K.y, Ie * 3.2, 0, ft), a.fill(), this.hex(K.x, K.y, Ie, this.acc.spin * 0.5, d);
    const me = Z.map((_, M) => M).sort((_, M) => Z[_].v[2] - Z[M].v[2]);
    for (const _ of me) {
      const M = Z[_];
      let z = Math.atan2(M.next.y - M.p.y, M.next.x - M.p.x) - this.heading[_];
      z = ((z + Math.PI) % ft + ft) % ft - Math.PI, this.heading[_] += this.opts.still ? z : z * 0.15;
      const B = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + Su[_].flap));
      this.bee(M.p.x, M.p.y, m * 0.15 * M.p.s, this.heading[_], B, 0.55 + 0.45 * O(M.v[2]), d);
    }
    const H = [-0.4, 0.6, 0.7];
    for (const [_, M, v] of Hu) {
      const z = ve[_], B = ve[M], ne = ve[v], le = [(z[0] + B[0] + ne[0]) / 3, (z[1] + B[1] + ne[1]) / 3, (z[2] + B[2] + ne[2]) / 3];
      if (le[2] <= 0) continue;
      const oe = Math.max(0, (le[0] * H[0] + le[1] * H[1] + le[2] * H[2]) / Math.hypot(...le));
      a.fillStyle = Pe(d.face, 0.03 + 0.07 * oe * oe), a.beginPath(), a.moveTo(ue[_].x, ue[_].y), a.lineTo(ue[M].x, ue[M].y), a.lineTo(ue[v].x, ue[v].y), a.closePath(), a.fill();
    }
    _e(!0);
    for (let _ = 0; _ < 12; _++)
      ve[_][2] < -0.05 || (a.fillStyle = Pe(d.edge, 0.6 + 0.4 * O(ve[_][2])), a.beginPath(), a.arc(ue[_].x, ue[_].y, m * 0.02 * ue[_].s, 0, ft), a.fill());
    Ne(!0);
  }
  hex(a, s, g, d, f) {
    const { ctx: w } = this, m = Array.from({ length: 6 }, (p, k) => [a + g * Math.cos(d + k * ft / 6), s + g * Math.sin(d + k * ft / 6)]);
    for (let p = 0; p < 6; p++) {
      const [k, S] = m[p], [N, L] = m[(p + 1) % 6];
      w.fillStyle = Pe(f.bee[p % 3], 1), w.beginPath(), w.moveTo(a, s), w.lineTo(k, S), w.lineTo(N, L), w.closePath(), w.fill();
    }
    w.strokeStyle = Pe(f.spark, 0.9), w.lineWidth = g * 0.12, w.beginPath(), m.forEach(([p, k], S) => S ? w.lineTo(p, k) : w.moveTo(p, k)), w.closePath(), w.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(a, s, g, d, f, w, m) {
    const { ctx: p } = this;
    p.save(), p.translate(a, s), p.rotate(d), p.scale(g, g), p.globalAlpha = w;
    const k = (L) => {
      p.beginPath(), L.forEach(([x, R], O) => O ? p.lineTo(x, R) : p.moveTo(x, R)), p.closePath();
    };
    p.fillStyle = Pe(m.head, 1), k([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), p.fill();
    const S = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], N = [-0.3, 0];
    for (let L = 0; L < S.length; L++)
      p.fillStyle = Pe(m.bee[L % 3], 1), k([N, S[L], S[(L + 1) % S.length]]), p.fill();
    p.save(), k(S), p.clip(), p.fillStyle = Pe(m.stripe, 0.92), k([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), p.fill(), k([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), p.fill(), p.restore(), p.fillStyle = Pe(m.head, 1), k([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), p.fill(), p.fillStyle = Pe(m.bee[1], 0.9), k([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), p.fill(), k([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), p.fill(), p.strokeStyle = Pe(m.head, 1), p.lineWidth = 0.06, p.lineCap = "round", p.beginPath(), p.moveTo(0.9, -0.1), p.lineTo(1.08, -0.2), p.lineTo(1.2, -0.4), p.moveTo(0.9, 0.1), p.lineTo(1.08, 0.2), p.lineTo(1.2, 0.4), p.stroke();
    for (const L of [-1, 1]) {
      const x = L * f, R = [[0.22, 0.16 * L], [0.05, 1.08 * x], [-0.5, 0.92 * x], [-0.22, 0.24 * L]];
      p.fillStyle = Pe(m.wing, 0.38), k(R), p.fill(), p.strokeStyle = Pe(m.bee[1], 0.85), p.lineWidth = 0.04, p.stroke(), p.beginPath(), p.moveTo(0.05, 0.2 * L), p.lineTo(-0.22, 0.95 * x), p.stroke();
    }
    p.restore();
  }
}
const _u = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function nr({ size: c = 160, state: a = "idle", level: s, tone: g = "dark", still: d, className: f }) {
  const w = P.useRef(null), m = P.useRef();
  return P.useEffect(() => (m.current = new xp(w.current, { state: a, level: s, tone: g, still: d ?? _u() }), () => {
    var p;
    return (p = m.current) == null ? void 0 : p.destroy();
  }), []), P.useEffect(() => {
    var p;
    (p = m.current) == null || p.set({ state: a, level: s, tone: g, still: d ?? _u() });
  }, [a, s, g, d]), /* @__PURE__ */ l.jsx("canvas", { ref: w, className: f, style: { width: c, height: c, display: "block" }, role: "img", "aria-label": `FAITH (${a})` });
}
const bu = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], Tu = (c) => String(c).padStart(2, "0"), Tt = (c) => `${c.getFullYear()}-${Tu(c.getMonth() + 1)}-${Tu(c.getDate())}`, Wt = (c) => /* @__PURE__ */ new Date(`${c}T00:00:00`), hn = (c, a) => {
  const s = new Date(c);
  return s.setDate(s.getDate() + a), s;
}, kt = (c) => /^\d{4}-\d{2}-\d{2}$/.test(c) ? Wt(c) : new Date(c), Tn = (c) => c.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (a, s) => s.toLowerCase() + "m"), zu = (c, a) => hn(c, -((c.getDay() - (a === "monday" ? 1 : 0) + 7) % 7));
function yp(c, a, s) {
  const g = Wt(a);
  return c === "day" ? { start: a, days: 1 } : c === "week" ? { start: Tt(zu(g, s)), days: 7 } : { start: Tt(zu(new Date(g.getFullYear(), g.getMonth(), 1), s)), days: 42 };
}
function cs(c, a) {
  const s = kt(c.start), g = kt(c.end), d = hn(a, 1);
  return c.all_day ? s < d && g > a : s < d && (g > a || s >= a);
}
const Pu = (c, a, s, g) => {
  const d = Wt(a), f = hn(d, s - 1);
  if (c === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (c === "month") return Wt(g).toLocaleDateString([], { month: "long", year: "numeric" });
  const w = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], w ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, wp = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, kp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function jp({ api: c, config: a }) {
  const s = ["day", "week", "month"].includes(String(a.view)) ? a.view : "week", [g, d] = P.useState(/* @__PURE__ */ new Date()), f = Tt(g), [w, m] = P.useState(s), [p, k] = P.useState(f), [S, N] = P.useState(a.week_starts === "monday" ? "monday" : "sunday"), L = yp(w, p, S), { data: x, err: R, load: O } = rr(c, "/api/ha/wall", L, 6e4), [A, X] = P.useState([]), [q, Se] = P.useState(null), [ke, Ne] = P.useState(!1), [ve, ue] = P.useState(!1), [_e, ee] = P.useState(!1), [Z, K] = P.useState(null), [fe, ae] = P.useState(!1), [xe, Ie] = P.useState(""), J = P.useRef(Date.now());
  P.useEffect(() => {
    const T = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(T);
  }, []), P.useEffect(() => {
    x && x.week_starts !== S && N(x.week_starts);
  }, [x == null ? void 0 : x.week_starts]), P.useEffect(() => {
    if (ke || q || ve || _e || Z) {
      J.current = Date.now();
      return;
    }
    const T = Date.now() - J.current;
    T > 12e4 && (w !== s || p !== f || A.length) && (m(s), k(f), X([])), x != null && x.photos.enabled && !fe && T > x.photos.after_minutes * 6e4 && ae(!0);
  }, [g]);
  const me = (T, U) => c.call("/api/ha/wall/zone", { phase: T, chore: U.chore, minutes: U.minutes, ...U.person ? { person: U.person.id } : {} }).then((he) => {
    he != null && he.note && Ie(he.note);
  }).catch((he) => Ie(Ge(he.message)));
  P.useEffect(() => {
    if (!Z || Z.over) return;
    const T = setInterval(() => {
      Date.now() >= Z.ends && (K((U) => U && { ...U, over: !0 }), me("end", Z));
    }, 500);
    return () => clearInterval(T);
  }, [Z]);
  const H = (T) => c.call("/api/ha/wall/note", T).then(() => (O(), "")).catch((U) => Ge(U.message)), _ = P.useMemo(() => {
    const T = /* @__PURE__ */ new Map();
    return ((x == null ? void 0 : x.people) ?? []).forEach((U, he) => T.set(U.id, U.color || bu[he % bu.length])), T;
  }, [x == null ? void 0 : x.people]), M = (T) => x == null ? void 0 : x.people.find((U) => U.id === T), v = (T) => {
    var U;
    return (T.people.length ? _.get(T.people[0]) : (U = x == null ? void 0 : x.calendars.find((he) => he.entity === T.calendar)) == null ? void 0 : U.color) || "var(--fc-accent)";
  }, z = (T) => !A.length || T.people.some((U) => A.includes(U)) || A.includes("") && !T.people.length, B = ((x == null ? void 0 : x.events) ?? []).filter(z), ne = (T) => {
    const U = Wt(p);
    k(Tt(w === "day" ? hn(U, T) : w === "week" ? hn(U, 7 * T) : new Date(U.getFullYear(), U.getMonth() + T, 1)));
  }, le = Array.from({ length: L.days }, (T, U) => hn(Wt(L.start), U)), oe = (T) => (x == null ? void 0 : x.meals.find((U) => U.date === T && /dinner|supper/i.test(U.meal))) ?? (x == null ? void 0 : x.meals.find((U) => U.date === T)), pe = ({ e: T, compact: U }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${T.all_day ? "allday" : ""} ${U ? "compact" : ""}`,
      style: { "--c": v(T), ...T.all_day && hs(v(T)) ? { color: hs(v(T)), textShadow: "none" } : {} },
      onClick: () => Se(T),
      "aria-label": `${T.title}, ${T.all_day ? "all day" : Tn(kt(T.start))}${T.people.length ? `, ${T.people.map((he) => {
        var Ce;
        return ((Ce = M(he)) == null ? void 0 : Ce.name) ?? he;
      }).join(" and ")}` : ""}`,
      children: [
        !T.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: Tn(kt(T.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: T.title }),
        !U && T.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: T.people.slice(0, 3).map((he) => M(he) && /* @__PURE__ */ l.jsx(pt, { p: { ...M(he), color: _.get(he) }, size: 18 }, he)) })
      ]
    }
  );
  let te;
  if (!x) te = /* @__PURE__ */ l.jsx("div", { className: "empty", role: "status", children: R ? "" : "Loading the calendar…" });
  else if (!x.calendars.length) te = /* @__PURE__ */ l.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ l.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (w === "month") {
    const T = Wt(p).getMonth();
    te = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": Pu(w, L.start, L.days, p), children: [
      le.slice(0, 7).map((U) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: U.toLocaleDateString([], { weekday: "short" }) }, `h${U.getDay()}`)),
      le.map((U) => {
        const he = Tt(U), Ce = B.filter((ge) => cs(ge, U));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${he === f ? "today" : ""} ${U.getMonth() !== T ? "other" : ""}`,
            onClick: () => {
              k(he), m("day");
            },
            "aria-label": `${U.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${Ce.length ? `${Ce.length} event${Ce.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: U.getDate() }),
              Ce.slice(0, 3).map((ge) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": v(ge) }, children: [
                !ge.all_day && /* @__PURE__ */ l.jsx("b", { children: Tn(kt(ge.start)) }),
                " ",
                ge.title
              ] }, ge.id)),
              Ce.length > 3 && /* @__PURE__ */ l.jsxs("span", { className: "more", children: [
                "+",
                Ce.length - 3,
                " more"
              ] })
            ]
          },
          he
        );
      })
    ] });
  } else if (w === "day") {
    const T = le[0], U = B.filter((ge) => cs(ge, T)), he = [...x.people.filter((ge) => U.some((ht) => ht.people.includes(ge.id))).map((ge) => ({ id: ge.id, p: ge })), ...U.some((ge) => !ge.people.length) ? [{ id: "", p: null }] : []], Ce = oe(Tt(T));
    te = /* @__PURE__ */ l.jsxs("div", { className: "dayview", children: [
      !U.length && /* @__PURE__ */ l.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Tt(T) === f ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ l.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "dcols", style: { "--n": Math.max(1, he.length) }, children: he.map(({ id: ge, p: ht }) => /* @__PURE__ */ l.jsxs("section", { className: "dcol", "aria-label": ht ? ht.name : "Everyone", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          ht ? /* @__PURE__ */ l.jsx(pt, { p: { ...ht, color: _.get(ht.id) }, size: 30 }) : /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }),
          ht ? ht.name : "Everyone"
        ] }),
        U.filter((It) => ge ? It.people.includes(ge) : !It.people.length).map((It) => /* @__PURE__ */ l.jsx(pe, { e: It }, It.id))
      ] }, ge || "family")) }),
      Ce && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: Ce.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: Ce.what })
      ] })
    ] });
  } else
    te = /* @__PURE__ */ l.jsx("div", { className: "week", children: le.map((T) => {
      const U = Tt(T), he = B.filter((ge) => cs(ge, T)), Ce = oe(U);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${U === f ? "today" : ""} ${U < f ? "past" : ""}`, "aria-label": T.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          k(U), m("day");
        }, "aria-label": `Open ${T.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: T.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: T.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          he.map((ge) => /* @__PURE__ */ l.jsx(pe, { e: ge }, ge.id)),
          !he.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        Ce && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${Ce.meal}: ${Ce.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: Ce.what })
        ] })
      ] }, U);
    }) });
  const ce = ((x == null ? void 0 : x.events) ?? []).filter(z).filter((T) => !T.all_day && kt(T.start) > g && Tt(kt(T.start)) === f)[0], be = oe(f), tt = x != null && x.chores ? [
    ...x.people.filter((T) => x.chores.some((U) => U.people.includes(T.id)) || T.points !== void 0).map((T) => ({ p: T, list: x.chores.filter((U) => U.people.includes(T.id)) })),
    ...x.chores.some((T) => !T.people.length) ? [{ p: null, list: x.chores.filter((T) => !T.people.length) }] : []
  ] : [], Vt = ce ? Math.round((kt(ce.start).getTime() - g.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    J.current = Date.now();
  }, onKeyDown: () => {
    J.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: a.title ?? `${(x == null ? void 0 : x.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          g.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: g.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (x == null ? void 0 : x.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${x.weather.condition}, ${x.weather.temperature}${x.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: kp[x.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          x.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          wp[x.weather.condition] ?? x.weather.condition,
          x.weather.high != null && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
            /* @__PURE__ */ l.jsx("br", {}),
            x.weather.high,
            "° / ",
            x.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "clock", "aria-live": "off", children: g.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${w}`, onClick: () => ne(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          k(f);
        }, disabled: p === f && w !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${w}`, onClick: () => ne(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: Pu(w, L.start, L.days, p) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((T) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": w === T, onClick: () => m(T), children: T[0].toUpperCase() + T.slice(1) }, T)) }),
      x && x.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !A.length, onClick: () => X([]), children: "Everyone" }),
        x.people.map((T) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": A.includes(T.id), onClick: () => X((U) => U.includes(T.id) ? U.filter((he) => he !== T.id) : [...U, T.id]), children: [
          /* @__PURE__ */ l.jsx(pt, { p: { ...T, color: _.get(T.id) }, size: 26 }),
          T.name
        ] }, T.id))
      ] }),
      (x == null ? void 0 : x.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => Ne(!0), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (R || !!(x != null && x.errors.length)) && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: R ? Ge(R) : `Some of the calendar didn't load: ${x.errors.join("; ")}` }),
    (x == null ? void 0 : x.hub) && /* @__PURE__ */ l.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
        x.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => sl(c).then(O), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: te }),
      /* @__PURE__ */ l.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        be && /* @__PURE__ */ l.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ l.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            be.what
          ] })
        ] }),
        ce && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Vt < 60 ? `in ${Vt} min` : `at ${Tn(kt(ce.start))}`
          ] }),
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => Se(ce), style: { "--c": v(ce) }, children: ce.title })
        ] }),
        tt.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => ee(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: tt.map(({ p: T, list: U }) => {
            const he = U.filter((ge) => ge.done).length, Ce = U.filter((ge) => !ge.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              T ? /* @__PURE__ */ l.jsx(Mu, { c: _.get(T.id), done: he, total: U.length, children: /* @__PURE__ */ l.jsx(pt, { p: { ...T, color: _.get(T.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(Mu, { c: "var(--fc-accent)", done: he, total: U.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  T ? T.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: U.length ? `${he} of ${U.length}` : "no chores" })
                ] }),
                Ce.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  Ce.slice(0, 2).map((ge) => ge.title).join(" · "),
                  Ce.length > 2 ? ` +${Ce.length - 2}` : ""
                ] })
              ] }),
              (T == null ? void 0 : T.points) !== void 0 && /* @__PURE__ */ l.jsxs("span", { className: "coin", "aria-label": `${T.points} points`, children: [
                T.points,
                /* @__PURE__ */ l.jsx("small", { children: "pts" })
              ] })
            ] }, (T == null ? void 0 : T.id) ?? "anyone");
          }) })
        ] }),
        (x == null ? void 0 : x.notes) && /* @__PURE__ */ l.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => ue(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !x.notes.length && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ l.jsx("ul", { className: "stickies", children: x.notes.map((T) => /* @__PURE__ */ l.jsxs("li", { style: { "--c": T.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              T.text,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                T.by
              ] })
            ] }),
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${T.text}`, onClick: () => H({ done: T.id }).then(Ie), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, T.id)) })
        ] }),
        !!(x != null && x.countdowns.length) && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ l.jsx("ul", { className: "counts", children: x.countdowns.slice(0, 4).map((T) => /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsxs("span", { className: "days", style: { "--c": T.people[0] ? _.get(T.people[0]) : "var(--fc-accent)" }, children: [
              T.days === 0 ? "Today" : T.days,
              T.days > 0 && /* @__PURE__ */ l.jsx("small", { children: T.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
              T.title,
              /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
                " · ",
                Wt(T.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, T.title + T.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: xe }),
    xe && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => Ie(""), children: xe }),
    ve && /* @__PURE__ */ l.jsx(Cp, { onSave: (T) => H({ text: T }), onClose: () => ue(!1) }),
    _e && x && /* @__PURE__ */ l.jsx(Ep, { data: x, color: _, onStart: (T) => {
      ee(!1), K(T), me("start", T);
    }, onClose: () => ee(!1) }),
    Z && /* @__PURE__ */ l.jsx(
      _p,
      {
        z: Z,
        c: Z.person ? _.get(Z.person.id) : "var(--fc-accent)",
        now: g,
        onDone: () => {
          Z.over || me("end", Z), K(null);
        },
        onStop: () => {
          me("stop", Z), K(null);
        }
      }
    ),
    fe && x && !Z && /* @__PURE__ */ l.jsx(bp, { api: c, seconds: x.photos.seconds, now: g, next: ce, onWake: () => {
      J.current = Date.now(), ae(!1);
    } }),
    q && /* @__PURE__ */ l.jsx(Sp, { e: q, color: v(q), who: q.people.map((T) => M(T)).filter(Boolean).map((T) => ({ ...T, color: _.get(T.id) })), onClose: () => Se(null) }),
    ke && /* @__PURE__ */ l.jsx(Np, { api: c, onClose: () => {
      Ne(!1), O();
    } })
  ] });
}
function Mu({ c, done: a, total: s, children: g }) {
  const d = s ? a / s : 0, f = 25, w = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${a} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: c }, strokeDasharray: `${w * d} ${w}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: g })
  ] });
}
function Sp({ e: c, color: a, who: s, onClose: g }) {
  const d = kt(c.start), f = kt(c.end), w = c.all_day ? Tt(hn(f, -1)) === Tt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${hn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(d)} – ${Tn(f)}`;
  return P.useEffect(() => {
    const m = (p) => p.key === "Escape" && g();
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": c.title, onClick: (m) => m.target === m.currentTarget && g(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": a }, children: [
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
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: g, children: "Done" })
  ] }) });
}
function Np({ api: c, onClose: a }) {
  const s = al(c, !1, "Add this to the family calendar:"), [g, d] = P.useState(""), [f, w] = P.useState(!1), m = f ? [...s.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, p = f ? s.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], k = () => {
    const S = g.trim();
    !S || s.busy || (w(!0), s.send({ text: S }, S), d(""));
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
      /* @__PURE__ */ l.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        w(!0), s.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: g, onChange: (S) => d(S.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !g.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      m && !s.busy && /* @__PURE__ */ l.jsx(Kr, { text: m.text })
    ] }),
    p.map((S, N) => /* @__PURE__ */ l.jsx(Gr, { l: S, answer: s.answer }, N)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Done" }) })
  ] }) });
}
function Cp({ onSave: c, onClose: a }) {
  const [s, g] = P.useState(""), [d, f] = P.useState(""), [w, m] = P.useState(!1);
  P.useEffect(() => {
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
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (k) => g(k.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: w || !s.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Cancel" }) })
  ] }) });
}
function Ep({ data: c, color: a, onStart: s, onClose: g }) {
  var N, L;
  const d = (c.chores ?? []).filter((x) => !x.done), [f, w] = P.useState(((N = d[0]) == null ? void 0 : N.title) ?? ""), [m, p] = P.useState(((L = d[0]) == null ? void 0 : L.people[0]) ?? ""), [k, S] = P.useState(c.zone.minutes[0]);
  return P.useEffect(() => {
    const x = (R) => R.key === "Escape" && g();
    return window.addEventListener("keydown", x), () => window.removeEventListener("keydown", x);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (x) => x.target === x.currentTarget && g(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet zone-sheet", children: [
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
        const R = d.find((O) => O.title === x.target.value);
        R != null && R.people[0] && p(R.people[0]);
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
      /* @__PURE__ */ l.jsx("button", { onClick: g, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => s({ chore: f.trim(), person: c.people.find((x) => x.id === m), minutes: k, ends: Date.now() + k * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function _p({ z: c, c: a, onDone: s, onStop: g }) {
  const [, d] = P.useState(0);
  P.useEffect(() => {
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
      !c.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: g, children: "Stop the timer" })
    ] })
  ] });
}
function bp({ api: c, seconds: a, now: s, next: g, onWake: d }) {
  const [f, w] = P.useState(null), [m, p] = P.useState(0), [k, S] = P.useState(""), [N, L] = P.useState("");
  P.useEffect(() => {
    c.call("/api/ha/wall/photos", {}).then((R) => {
      w(R.photos || []), R.error && L(R.error);
    }).catch((R) => {
      w([]), L(Ge(R.message));
    });
  }, []), P.useEffect(() => {
    if (!(f != null && f.length)) return;
    const R = setInterval(() => p((O) => (O + 1) % f.length), a * 1e3);
    return () => clearInterval(R);
  }, [f]), P.useEffect(() => {
    const R = f == null ? void 0 : f[m];
    R && c.call("/api/ha/wall/photo", { id: R.id }).then((O) => S(O.data)).catch(() => p((O) => (O + 1) % (f.length || 1)));
  }, [m, f]), P.useEffect(() => {
    f && !f.length && !N && d();
  }, [f]);
  const x = f == null ? void 0 : f[m];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    k && /* @__PURE__ */ l.jsx("img", { src: k, alt: x ? `A family photo${x.place ? ` in ${x.place}` : ""}${x.taken ? `, ${x.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      g && /* @__PURE__ */ l.jsxs("div", { className: "nextline", children: [
        "Next: ",
        g.title,
        " at ",
        Tn(kt(g.start))
      ] }),
      x && (x.place || x.taken) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [x.place, x.taken ? Wt(x.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      N && /* @__PURE__ */ l.jsx("div", { className: "meta", children: N })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "ghost wake", onClick: d, children: "Back to the calendar" })
  ] });
}
function Tp(c, a, s) {
  const g = c.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(g.width * d)), w = Math.max(1, Math.round(g.height * d));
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
function zp(c, a, s) {
  const g = c.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((a - g.left) / g.width * 1e3), d((s - g.top) / g.height * 1e3)];
}
const Bu = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Lu = (c) => Bu.some(([a]) => a === c);
function Pp({ api: c, config: a }) {
  const s = `faith.home.layout.${c.screen || "mine"}`, [g, d] = P.useState(() => {
    let m = null;
    try {
      m = localStorage.getItem(s);
    } catch {
    }
    return Lu(m) ? m : Lu(a.layout) ? a.layout : "dashboard";
  }), f = (m) => {
    d(m);
    try {
      localStorage.setItem(s, m);
    } catch {
    }
  }, w = a.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: Bu.map(([m, p, k]) => /* @__PURE__ */ l.jsxs("button", { className: g === m ? "on" : "", "aria-pressed": g === m, onClick: () => f(m), title: p, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: k }),
    /* @__PURE__ */ l.jsx("span", { children: p })
  ] }, m)) });
  return g === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    w && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: w }),
    /* @__PURE__ */ l.jsx(Ju, { api: c, config: { ...a, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(Lp, { api: c, config: a, mode: g, switcher: w });
}
function Mp() {
  const [c, a] = P.useState(/* @__PURE__ */ new Date());
  return P.useEffect(() => {
    const s = setInterval(() => a(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(s);
  }, []), c;
}
function Lp({ api: c, config: a, mode: s, switcher: g }) {
  var ke, Ne, ve, ue, _e;
  const { data: d, err: f, load: w } = rr(c, "/api/ha/view", {}, 3e4), m = al(c, s === "panel" ? a.speak !== !1 : a.speak === !0), p = Mp(), [k, S] = P.useState(null), [N, L] = P.useState(null), [x, R] = P.useState(!1);
  P.useEffect(() => {
    d != null && d.hub || R(!1);
  }, [(ke = d == null ? void 0 : d.hub) == null ? void 0 : ke.person.id]), ks(c, d);
  const O = js(c, d, w), A = !!c.screen && !!d && !d.person;
  P.useEffect(() => {
    A && (d != null && d.can_sign_in) && xs(c).then(S).catch(() => {
    });
  }, [A, d == null ? void 0 : d.can_sign_in, (Ne = d == null ? void 0 : d.hub) == null ? void 0 : Ne.person.id]);
  const X = Yu(c, !!(A && (k != null && k.face_scan) && !N && !x), (ee) => S((Z) => Z && Z.suggested !== ee ? { ...Z, suggested: ee } : Z)), q = ((ve = d == null ? void 0 : d.hub) == null ? void 0 : ve.person) ?? (d == null ? void 0 : d.person) ?? null, Se = (ee) => {
    m.busy || m.send({ text: ee }, ee);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: p.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: p.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        qu(p),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: q ? q.name : "Everyone" }),
        "."
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(d != null && d.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          d.pending_approvals,
          " waiting for approval"
        ] }),
        (d == null ? void 0 : d.hub) && O.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          d.hub.person.name,
          " in ",
          O.left,
          "s"
        ] }),
        (d == null ? void 0 : d.hub) && O.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: O.stay, children: "Stay" }),
        ((ue = d == null ? void 0 : d.hub) == null ? void 0 : ue.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => R(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => sl(c).then(w), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        A && k && !(d != null && d.hub) && k.people.map((ee) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${k.suggested === ee.id ? "on" : ""}`, "aria-label": `Sign in as ${ee.name}`, "aria-current": k.suggested === ee.id ? "true" : void 0, onClick: () => L(ee), children: [
          /* @__PURE__ */ l.jsx(pt, { p: ee, size: 40, ring: k.suggested === ee.id }),
          /* @__PURE__ */ l.jsx("span", { children: k.suggested === ee.id ? `${ee.name}? Tap` : ee.name })
        ] }, ee.id)),
        g
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ge(f) }),
    X && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: X }),
    A && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(ws, { api: c }),
    s === "panel" ? /* @__PURE__ */ l.jsx(Dp, { api: c, c: m, data: d, now: p, ask: Se }) : /* @__PURE__ */ l.jsx(Ip, { api: c, c: m, data: d, reload: w }),
    x && ((_e = d == null ? void 0 : d.hub) == null ? void 0 : _e.teach) && /* @__PURE__ */ l.jsx(Xu, { api: c, teach: d.hub.teach, name: d.hub.person.name, onClose: () => R(!1) }),
    N && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(ys, { api: c, people: k, pick: N, onBack: () => L(null), onDone: () => {
      L(null), w();
    } }) })
  ] });
}
const ll = (c, a, s) => c == null ? void 0 : c.cards.find((g) => s ? g.id === s : g.kind === a);
function Dp({ api: c, c: a, data: s, now: g, ask: d }) {
  var R, O, A, X;
  const f = [...a.lines].reverse().find((q) => !q.me && !q.confirm && !q.waiting), w = [...a.lines].reverse().find((q) => q.me), m = a.lines.filter((q) => q.confirm && !q.confirm.done || q.waiting).slice(-2), p = s == null ? void 0 : s.cards.flatMap((q) => q.kind === "schedule" ? q.items ?? [] : []).find((q) => !q.done && Qu(q.time, g)), k = ((R = ll(s, "meals")) == null ? void 0 : R.items) ?? [], S = k.find((q) => /dinner/i.test(q.label ?? "")) ?? k[0], N = ll(s, "", "shopping") ?? ll(s, "checklist"), L = ll(s, "entities"), x = a.rec ? "Listening… tap FAITH to send" : a.busy ? "Thinking…" : a.state === "speaking" ? "" : "Tap FAITH to talk";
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
      m.map((q, Se) => /* @__PURE__ */ l.jsx(Gr, { l: q, answer: a.answer }, Se))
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
      /* @__PURE__ */ l.jsx(ol, { icon: "mdi:cart-outline", title: `Shopping${(A = N == null ? void 0 : N.items) != null && A.length ? ` (${N.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (X = N == null ? void 0 : N.items) != null && X.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        N.items.slice(0, 4).map((q) => q.title).join(", "),
        N.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      L && /* @__PURE__ */ l.jsx(ol, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (L.entities ?? []).slice(0, 3).map((q) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        q.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: q.state })
      ] }, q.entity_id)) }),
      /* @__PURE__ */ l.jsx(Vu, { api: c, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: a, placeholder: "Or type to FAITH" })
  ] });
}
function ol({ icon: c, title: a, onAsk: s, children: g }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: s, "aria-label": `${a}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: c }),
      a
    ] }),
    g
  ] });
}
function Ip({ api: c, c: a, data: s, reload: g }) {
  const [d, f] = P.useState(""), w = P.useRef(null);
  return P.useEffect(() => {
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
          return m.confirm || m.waiting ? /* @__PURE__ */ l.jsx(Gr, { l: m, answer: a.answer }, p) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: m.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${m.me ? "me" : "faith"}`, children: m.me ? m.text : /* @__PURE__ */ l.jsx(Kr, { text: m.text }) }),
            !!((k = m.photos) != null && k.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: m.photos }),
            !!((S = m.tools) != null && S.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(m.tools.map(Zu))].map((N) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: N }, N)) })
          ] }, p);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: w })
      ] }),
      /* @__PURE__ */ l.jsx(ul, { c: a })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((s == null ? void 0 : s.cards) ?? []).map((m) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(Ku, { c: m, api: c, can: !!(s != null && s.can_approve), reload: g, say: f }) }, m.id)),
      /* @__PURE__ */ l.jsx(Vu, { api: c }),
      s && !s.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const Du = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function Rp(c, a) {
  const [s, g] = P.useState(null), [d, f] = P.useState(""), w = P.useRef(void 0), m = P.useRef(void 0), p = P.useCallback(async (k = !1) => {
    try {
      const S = !k && m.current === a, N = await c.call("/api/ha/whiteboard", { ...a ? { board: a } : {}, ...S && w.current !== void 0 ? { since: w.current } : {} });
      if (f(""), N.board.unchanged) return;
      w.current = N.board.version, m.current = a, g({ boards: N.boards, board: { ...N.board, strokes: N.board.strokes ?? [] } });
    } catch (S) {
      f(Ge(S.message));
    }
  }, [c, a]);
  return P.useEffect(() => {
    p(!0);
    const k = setInterval(() => {
      document.hidden || p();
    }, 4e3);
    return () => clearInterval(k);
  }, [p]), { view: s, setView: g, err: d, load: p, ver: w };
}
function Wu({ strokes: c, draw: a, label: s }) {
  const g = P.useRef(null), d = P.useRef(null), f = P.useCallback(() => {
    g.current && Tp(g.current, c, d.current);
  }, [c]);
  P.useEffect(() => {
    f();
    const p = new ResizeObserver(f);
    return g.current && p.observe(g.current), () => p.disconnect();
  }, [f]);
  const w = (p) => zp(g.current, p.clientX, p.clientY), m = a ? {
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
  return /* @__PURE__ */ l.jsx("canvas", { ref: g, className: `wb-canvas ${a ? "draw" : ""}`, role: "img", "aria-label": s, ...m });
}
function Vu({ api: c, small: a }) {
  var k;
  const [s, g] = P.useState(!1), [d, f] = P.useState(), w = Rp(c, d);
  if (w.err && !w.view) return null;
  const m = (k = w.view) == null ? void 0 : k.board, p = (m == null ? void 0 : m.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${a ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          w.view && w.view.boards.length > 1 ? `Whiteboard: ${m == null ? void 0 : m.name}` : "Whiteboard"
        ] }),
        !a && /* @__PURE__ */ l.jsxs("button", { onClick: () => g(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => g(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(Wu, { strokes: p, label: p.length ? `The whiteboard, ${p.length} lines` : "The whiteboard, empty" }) })
    ] }),
    s && /* @__PURE__ */ l.jsx(Ap, { api: c, b: w, pick: d, setPick: f, onClose: () => g(!1) })
  ] });
}
function Ap({ api: c, b: a, pick: s, setPick: g, onClose: d }) {
  var O;
  const [f, w] = P.useState(Du[0][0]), [m, p] = P.useState(4), [k, S] = P.useState(""), N = (O = a.view) == null ? void 0 : O.board, L = (N == null ? void 0 : N.strokes) ?? [], x = async (A, X) => {
    if (N)
      try {
        await c.call(`/api/ha/whiteboard/${A}`, { board: N.id }), S(X), await a.load(!0);
      } catch (q) {
        S(Ge(q.message));
      }
  }, R = async (A) => {
    if (N) {
      a.setView((X) => X && { ...X, board: { ...X.board, strokes: [...X.board.strokes ?? [], A] } });
      try {
        const X = await c.call("/api/ha/whiteboard/strokes", { board: N.id, stroke: A });
        a.ver.current = X.version;
      } catch (X) {
        S(Ge(X.message)), await a.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      a.view && a.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: s ?? (N == null ? void 0 : N.id), onChange: (A) => g(A.target.value), children: a.view.boards.map((A) => /* @__PURE__ */ l.jsx("option", { value: A.id, children: A.name }, A.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        Du.map(([A, X]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === A, "aria-label": X, className: `pen ${f === A ? "on" : ""}`, onClick: () => w(A), children: /* @__PURE__ */ l.jsx("span", { style: { background: A } }) }, A)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => w("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([A, X]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": m === A, className: m === A ? "on" : "", onClick: () => p(A), children: X }, A)) }),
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
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: N && /* @__PURE__ */ l.jsx(Wu, { strokes: L, draw: { pen: f, size: m, onLine: R }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const Fp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, $p = (c) => c.split(/\s+/).map((a) => a[0]).join("").slice(0, 2).toUpperCase(), pt = ({ p: c, size: a = 40, ring: s }) => {
  const g = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: a, height: a, fontSize: a * 0.36, background: c.color || "var(--fc-accent)", color: hs(c.color) }, children: $p(c.name) });
  return s ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: g }) : g;
};
function hs(c) {
  const a = /^#?([0-9a-f]{6})$/i.exec(c || "");
  if (!a) return;
  const s = (d) => {
    const f = parseInt(a[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, g = 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4);
  return (g + 0.05) / 0.0625 > 1.05 / (g + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ge = (c) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(c) ? "FAITH isn't answering. Check that its container is running." : c;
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
  let g = [];
  const d = () => {
    g.length && s.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: g }, `l${s.length}`)), g = [];
  };
  return c.split(`
`).forEach((f, w) => {
    const m = f.replace(/^#{1,6}\s+/, ""), p = m.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (p) {
      g.push(/* @__PURE__ */ l.jsx("li", { children: a(p[1]) }, w));
      return;
    }
    d(), s.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      a(m),
      `
`
    ] }, w));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: s });
}
const Qu = (c, a = /* @__PURE__ */ new Date()) => {
  if (!c || !/^\d{2}:\d{2}$/.test(c)) return !0;
  const [s, g] = c.split(":").map(Number);
  return s * 60 + g >= a.getHours() * 60 + a.getMinutes();
};
function rr(c, a, s = {}, g = 6e4) {
  const [d, f] = P.useState(null), [w, m] = P.useState(""), p = P.useCallback(() => c.call(a, s).then((k) => {
    f(k), m("");
  }).catch((k) => m(k.message)), [c, a, JSON.stringify(s)]);
  return P.useEffect(() => {
    p();
    const k = setInterval(p, g), S = (N) => {
      var x;
      const L = (x = N.detail) == null ? void 0 : x.screen;
      (!L || L === c.screen) && p();
    };
    return window.addEventListener("faith-hub-changed", S), window.addEventListener(fs, p), () => {
      clearInterval(k), window.removeEventListener("faith-hub-changed", S), window.removeEventListener(fs, p);
    };
  }, [p, g]), { data: d, err: w, load: p };
}
function Op({ api: c, items: a, can: s, onDone: g, say: d }) {
  const f = (w, m) => c.call(`/api/ha/approvals/${w}`, { approve: m }).then((p) => {
    d(p.text), g();
  }).catch((p) => d(Ge(p.message)));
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
function Ku({ c, api: a, can: s, reload: g, say: d }) {
  var k;
  const f = (S) => a.call("/api/ha/shopping/done", { args: { item: S } }).then((N) => {
    d(N.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), g();
  }).catch((N) => d(Ge(N.message))), w = c.items ?? [];
  let m;
  c.error ? m = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ge(c.error) }) : c.empty ? m = /* @__PURE__ */ l.jsx("div", { className: "empty", children: c.empty }) : c.kind === "schedule" ? m = /* @__PURE__ */ l.jsx("ul", { children: w.map((S, N) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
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
  ] }, S.entity_id)) }) : c.kind === "approvals" ? m = /* @__PURE__ */ l.jsx(Op, { api: a, items: c.approvals ?? [], can: s, onDone: g, say: d }) : m = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: c.text });
  const p = c.kind === "checklist" ? w.length : c.kind === "approvals" ? (k = c.approvals) == null ? void 0 : k.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: Fp[c.id] || "mdi:note-text-outline" }),
      c.title,
      p ? /* @__PURE__ */ l.jsx("span", { className: "count", children: p }) : null
    ] }),
    m
  ] });
}
function Hp({ api: c, layout: a, onDone: s }) {
  const g = a.available, [d, f] = P.useState([...a.order, ...g.map((x) => x.id).filter((x) => !a.order.includes(x))]), [w, m] = P.useState(a.hidden), [p, k] = P.useState(""), S = (x) => {
    var R;
    return ((R = g.find((O) => O.id === x)) == null ? void 0 : R.title) ?? x;
  }, N = (x, R) => f((O) => {
    const A = [...O], X = x + R;
    return X < 0 || X >= A.length ? O : ([A[x], A[X]] = [A[X], A[x]], A);
  }), L = (x) => c.call("/api/ha/prefs/cards", x).then(s).catch((R) => k(R.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((x, R) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !w.includes(x), onChange: (O) => m((A) => O.target.checked ? A.filter((X) => X !== x) : [...A, x]) }),
        "Show ",
        S(x)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(x)} up`, disabled: R === 0, onClick: () => N(R, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(x)} down`, disabled: R === d.length - 1, onClick: () => N(R, 1), children: "↓" })
    ] }, x)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => L({ order: d, hidden: w }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: s, children: "Cancel" }),
      a.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => L({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: p })
  ] });
}
function Up({ api: c, config: a }) {
  var S;
  const { data: s, err: g, load: d } = rr(c, "/api/ha/view", a.cards ? { cards: a.cards } : {}), [f, w] = P.useState(!1), [m, p] = P.useState("");
  if (g) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ge(g) }) });
  if (!s) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const k = s.person ? `${s.person.name}'s` : "The family's";
  return f && s.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Hp, { api: c, layout: s.layout, onDone: () => {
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
    s.cards.map((N) => /* @__PURE__ */ l.jsx(Ku, { c: N, api: c, can: s.can_approve, reload: d, say: p }, N.id)),
    !s.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: m })
  ] });
}
const xs = (c) => c.call("/api/ha/hub/people");
function ys({ api: c, people: a, pick: s, onBack: g, onDone: d }) {
  const [f, w] = P.useState(""), [m, p] = P.useState(""), k = async (N) => {
    p("");
    try {
      const L = await c.call("/api/ha/hub/signin", N);
      gs(c.screen, L.hub_session), d();
    } catch (L) {
      p(L.message), w("");
    }
  }, S = (N) => w((L) => (L + N).slice(0, 8));
  return P.useEffect(() => {
    const N = (L) => {
      const x = L.composedPath()[0];
      if (!(x && /^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName))) {
        if (/^[0-9]$/.test(L.key)) S(L.key);
        else if (L.key === "Backspace") w((R) => R.slice(0, -1));
        else if (L.key === "Enter")
          f.length >= 4 && k({ person: s.id, pin: f });
        else if (L.key === "Escape") g();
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
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: g, children: "Back" })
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
function ws({ api: c }) {
  const [a, s] = P.useState(""), [g, d] = P.useState(""), [f, w] = P.useState(!1), m = (k) => {
    k.length !== 6 || f || (w(!0), d(""), c.call("/api/ha/hub/pair", { code: k }).then((S) => up(c.screen, S.device_token)).catch((S) => {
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
    g ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: g }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Gu(c) {
  const a = P.useRef(null), [s, g] = P.useState("");
  return P.useEffect(() => {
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
      }), a.current = k, g("");
    }).catch(() => g("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      w = !0, f == null || f.getTracks().forEach((p) => p.stop()), a.current = null;
    };
  }, [c]), { grab: P.useCallback(() => {
    const f = a.current;
    if (!f || !f.videoWidth) return null;
    const w = Math.min(1, 640 / f.videoWidth), m = document.createElement("canvas");
    return m.width = Math.round(f.videoWidth * w), m.height = Math.round(f.videoHeight * w), m.getContext("2d").drawImage(f, 0, 0, m.width, m.height), m.toDataURL("image/jpeg", 0.8);
  }, []), err: s };
}
function Yu(c, a, s) {
  const g = Gu(a);
  return P.useEffect(() => {
    if (!a) return;
    let d = !1;
    const w = setInterval(async () => {
      if (d || document.hidden) return;
      const m = g.grab();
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
  }, [a, g.grab]), g.err;
}
function Xu({ api: c, teach: a, name: s, onClose: g }) {
  const [d, f] = P.useState(""), [w, m] = P.useState(null), [p, k] = P.useState(!1), S = Gu(a.face), N = async () => {
    f("Look at the screen…"), k(!0);
    let x = 0;
    try {
      for (let R = 0; R < 3; R++) {
        await new Promise((A) => setTimeout(A, 900));
        const O = S.grab();
        if (!O) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          x = (await c.call("/api/ha/hub/teach", { kind: "face", image: O })).samples, f(`Got it (${R + 1} of 3). Turn your head a little.`);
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
      const x = await navigator.mediaDevices.getUserMedia({ audio: !0 }), R = new MediaRecorder(x), O = [];
      R.ondataavailable = (A) => A.data.size && O.push(A.data), R.onstop = async () => {
        x.getTracks().forEach((X) => X.stop());
        const A = new Blob(O, { type: R.mimeType || "audio/webm" });
        try {
          const X = await c.call("/api/ha/hub/teach", { kind: "voice", audio: Ss(new Uint8Array(await A.arrayBuffer())), mime: A.type.split(";")[0] });
          f(`Saved. FAITH has ${X.samples} recording${X.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (X) {
          f(X.message);
        }
      }, R.start(), m(R), f("Say a sentence or two in your normal voice, then tap Stop.");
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
        w == null || w.stop(), m(null), g();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    a.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: N, disabled: !!w || p, children: p ? "Taking photos…" : "Teach my face" }),
    a.face && S.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: S.err }),
    a.voice && /* @__PURE__ */ l.jsx("button", { onClick: L, disabled: p, children: w ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function ks(c, a) {
  var g;
  const s = P.useRef(0);
  P.useEffect(() => {
    if (!(a != null && a.hub)) return;
    const d = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), c.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(g = a == null ? void 0 : a.hub) == null ? void 0 : g.person.id]), P.useEffect(() => {
    a && !a.hub && a.household && c.screen && $u(c.screen) && gs(c.screen, null);
  }, [a]);
}
function js(c, a, s) {
  var m, p;
  const [g, d] = P.useState(0), [, f] = P.useState(0);
  P.useEffect(() => {
    d(a != null && a.hub ? Date.now() + a.hub.remaining_seconds * 1e3 : 0);
  }, [(m = a == null ? void 0 : a.hub) == null ? void 0 : m.remaining_seconds, (p = a == null ? void 0 : a.hub) == null ? void 0 : p.person.id]), P.useEffect(() => {
    if (!g) return;
    const k = setInterval(() => f((S) => S + 1), 1e3);
    return () => clearInterval(k);
  }, [g]);
  const w = g ? Math.max(0, Math.round((g - Date.now()) / 1e3)) : 1 / 0;
  return { soon: w <= 20, left: w, stay: () => c.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const sl = async (c) => {
  await c.call("/api/ha/hub/signout").catch(() => {
  }), gs(c.screen, null);
};
function Bp({ api: c }) {
  const { data: a, err: s, load: g } = rr(c, "/api/ha/view", { cards: [] }, 1e4), [d, f] = P.useState(null), [w, m] = P.useState(null), [p, k] = P.useState("");
  ks(c, a);
  const S = js(c, a, g);
  return c.screen ? s ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ge(s) }) }) : a ? a.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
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
  ] }) }) : a.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(ws, { api: c }) }) : w ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(ys, { api: c, people: d, pick: w, onBack: () => m(null), onDone: () => {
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
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => xs(c).then((N) => {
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
const Wp = [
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
], Zu = (c) => {
  var a;
  return ((a = Wp.find(([s]) => s.test(c))) == null ? void 0 : a[1]) ?? c.replace(/_/g, " ");
};
let Vp;
const bn = () => Vp ?? (Vp = new AudioContext()), Qp = (c) => {
  const a = new Uint8Array(c.fftSize);
  c.getByteTimeDomainData(a);
  let s = 0;
  for (const g of a) s += ((g - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / a.length) * 4);
}, Ss = (c) => {
  let a = "";
  for (let s = 0; s < c.length; s += 32768) a += String.fromCharCode(...c.subarray(s, s + 32768));
  return btoa(a);
};
function al(c, a, s = "") {
  const [g, d] = P.useState([]), [f, w] = P.useState(!1), [m, p] = P.useState(null), [k, S] = P.useState(!1), [N, L] = P.useState(0), x = P.useRef(null), R = P.useRef(null), O = P.useRef(null), A = P.useCallback(() => {
    x.current = null, c.call("/api/ha/chat/history").then((ee) => {
      x.current = ee.conversation_id, d(ee.messages.map((Z) => ({ me: Z.role === "user", text: Z.content })));
    }).catch(() => d([]));
  }, [c]);
  P.useEffect(() => {
    A();
    const ee = (Z) => {
      var K;
      ((K = Z.detail) == null ? void 0 : K.screen) === c.screen && A();
    };
    return window.addEventListener("faith-hub-changed", ee), () => window.removeEventListener("faith-hub-changed", ee);
  }, [A]);
  const [, X] = P.useState(0);
  P.useEffect(() => {
    if (!N) return;
    const ee = setTimeout(() => X((Z) => Z + 1), 3100);
    return () => clearTimeout(ee);
  }, [N]), P.useEffect(() => () => {
    var ee;
    (ee = O.current) == null || ee.pause();
  }, []);
  const q = async (ee) => {
    var Z;
    try {
      const K = await c.call("/api/ha/speak", { text: ee });
      (Z = O.current) == null || Z.pause();
      const fe = new Audio(`data:${K.mime};base64,${K.audio}`), ae = bn().createAnalyser();
      ae.fftSize = 512, bn().createMediaElementSource(fe).connect(ae), ae.connect(bn().destination), O.current = fe, R.current = ae, S(!0);
      const xe = () => {
        O.current === fe && (R.current = null, S(!1));
      };
      fe.onended = xe, fe.onerror = xe, await bn().resume(), await fe.play();
    } catch {
      R.current = null, S(!1);
    }
  }, Se = async (ee, Z) => {
    w(!0), d((K) => [...K, ...Z ? [{ me: !0, text: Z }] : [], { text: "…" }]);
    try {
      const K = await c.call("/api/ha/chat", { ...ee, ...s ? { lead: s } : {}, conversation_id: x.current });
      x.current = K.conversation_id, d((fe) => {
        var ae;
        return [
          ...fe.slice(0, -1),
          ...K.heard ? [{ me: !0, text: K.heard + (K.speaker ? ` (${K.speaker.name}${K.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...K.confirms.map((xe) => ({ text: "", confirm: xe })),
          ...K.approvals.map((xe) => ({ text: "", waiting: xe.summary })),
          { text: K.text, tools: K.tools, photos: (ae = K.photos) != null && ae.length ? K.photos : void 0 }
        ];
      }), L(Date.now()), a && K.text && q(K.text);
    } catch (K) {
      d((fe) => [...fe.slice(0, -1), { text: Ge(K.message) === K.message ? `Sorry, that didn't work: ${K.message}` : Ge(K.message) }]);
    } finally {
      w(!1);
    }
  }, ke = async () => {
    var ee;
    if (m) {
      m.stop(), p(null);
      return;
    }
    (ee = O.current) == null || ee.pause(), R.current = null, S(!1);
    try {
      const Z = await navigator.mediaDevices.getUserMedia({ audio: !0 }), K = new MediaRecorder(Z), fe = [];
      try {
        const ae = bn().createAnalyser();
        ae.fftSize = 512, bn().createMediaStreamSource(Z).connect(ae), R.current = ae, bn().resume();
      } catch {
      }
      K.ondataavailable = (ae) => ae.data.size && fe.push(ae.data), K.onstop = async () => {
        Z.getTracks().forEach((xe) => xe.stop()), R.current = null;
        const ae = new Blob(fe, { type: K.mimeType || "audio/webm" });
        Se({ audio: Ss(new Uint8Array(await ae.arrayBuffer())), mime: ae.type.split(";")[0] }, "");
      }, K.start(), p(K);
    } catch {
      d((Z) => [...Z, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, Ne = (ee, Z) => c.call(`/api/ha/confirm/${ee}`, { approve: Z }).then((K) => d((fe) => fe.map((ae) => {
    var xe;
    return ((xe = ae.confirm) == null ? void 0 : xe.id) === ee ? { ...ae, confirm: { ...ae.confirm, done: K.text } } : ae;
  }))).catch((K) => d((fe) => [...fe, { text: K.message }])), ve = P.useCallback(() => R.current ? Qp(R.current) : void 0, []), ue = m ? "listening" : f ? "thinking" : k || !a && Date.now() - N < 3e3 ? "speaking" : "idle";
  return { lines: g, busy: f, rec: m, state: ue, level: ve, send: Se, mic: ke, answer: Ne, fresh: () => {
    x.current = null, d([]);
  } };
}
function cl({ api: c, photos: a }) {
  const [s, g] = P.useState({});
  P.useEffect(() => {
    let f = !0;
    for (const w of a) c.call("/api/ha/photo", { source: w.source, id: w.id }).then((m) => f && g((p) => ({ ...p, [w.id]: m.data_url }))).catch(() => {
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
const Kp = 28e6;
async function Gp(c) {
  var d;
  const a = await createImageBitmap(c), s = Math.min(1, 1600 / Math.max(a.width, a.height)), g = document.createElement("canvas");
  return g.width = Math.round(a.width * s), g.height = Math.round(a.height * s), g.getContext("2d").drawImage(a, 0, 0, g.width, g.height), (d = a.close) == null || d.call(a), g.toDataURL("image/jpeg", 0.85);
}
function ul({ c, placeholder: a = "Ask FAITH" }) {
  const [s, g] = P.useState(""), [d, f] = P.useState(null), [w, m] = P.useState(""), p = P.useRef(null), k = async (N) => {
    if (m(""), !!N)
      try {
        if (N.type.startsWith("video/")) {
          if (N.size > Kp) {
            m("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: Ss(new Uint8Array(await N.arrayBuffer())), mime: N.type, name: N.name });
        } else f({ kind: "photo", data: await Gp(N) });
      } catch {
        m("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const N = s.trim();
    if (!N && !d || c.busy) return;
    const L = { text: N };
    (d == null ? void 0 : d.kind) === "photo" && (L.image = d.data), (d == null ? void 0 : d.kind) === "video" && (L.video = d.data, L.video_mime = d.mime), c.send(L, d ? `${d.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${N ? `: ${N}` : ""}` : N), g(""), f(null);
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
      /* @__PURE__ */ l.jsx("input", { value: s, onChange: (N) => g(N.target.value), "aria-label": "Message to FAITH", placeholder: c.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : a }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: c.busy || !s.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Yp({ api: c, config: a }) {
  const s = al(c, a.speak === !0), g = P.useRef(null);
  return P.useEffect(() => {
    var d;
    (d = g.current) == null || d.scrollIntoView({ block: "nearest" });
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
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(Gr, { l: d, answer: s.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Kr, { text: d.text }) }),
          !!((w = d.photos) != null && w.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: d.photos }),
          !!((m = d.tools) != null && m.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(Zu))].map((p) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: p }, p)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: g })
    ] }),
    /* @__PURE__ */ l.jsx(ul, { c: s })
  ] });
}
const qu = (c) => c.getHours() < 5 ? "Good night" : c.getHours() < 12 ? "Good morning" : c.getHours() < 18 ? "Good afternoon" : "Good evening";
function Ju({ api: c, config: a }) {
  var _e, ee, Z, K, fe, ae, xe, Ie;
  const { data: s, err: g, load: d } = rr(c, "/api/ha/view", { cards: a.cards ?? ["today"] }, 3e4), f = al(c, a.speak !== !1), [w, m] = P.useState(/* @__PURE__ */ new Date()), [p, k] = P.useState(null), [S, N] = P.useState(null), [L, x] = P.useState(!1);
  P.useEffect(() => {
    const J = setInterval(() => m(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(J);
  }, []), P.useEffect(() => {
    s != null && s.hub || x(!1);
  }, [(_e = s == null ? void 0 : s.hub) == null ? void 0 : _e.person.id]), ks(c, s);
  const R = js(c, s, d), O = !!c.screen && !!s && !s.person;
  P.useEffect(() => {
    O && (s != null && s.can_sign_in) && xs(c).then(k).catch(() => {
    });
  }, [O, s == null ? void 0 : s.can_sign_in, (ee = s == null ? void 0 : s.hub) == null ? void 0 : ee.person.id]);
  const A = Yu(c, !!(O && (p != null && p.face_scan) && !S && !L), (J) => k((me) => me && me.suggested !== J ? { ...me, suggested: J } : me)), X = ((Z = s == null ? void 0 : s.hub) == null ? void 0 : Z.person) ?? (s == null ? void 0 : s.person) ?? null, q = [...f.lines].reverse().find((J) => !J.me && !J.confirm && !J.waiting), Se = [...f.lines].reverse().find((J) => J.me), ke = f.lines.filter((J) => J.confirm && !J.confirm.done || J.waiting).slice(-2), Ne = s == null ? void 0 : s.cards.flatMap((J) => J.kind === "schedule" ? J.items ?? [] : []).find((J) => !J.done && Qu(J.time, w)), ve = Number(a.size) || 300, ue = f.rec ? "Listening… tap FAITH to send" : f.busy ? "Thinking…" : f.state === "speaking" ? "" : "Tap FAITH to talk";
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
        (s == null ? void 0 : s.hub) && R.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          s.hub.person.name,
          " in ",
          R.left,
          "s"
        ] }),
        (s == null ? void 0 : s.hub) && R.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: R.stay, children: "Stay" }),
        ((K = s == null ? void 0 : s.hub) == null ? void 0 : K.teach) && (s.hub.teach.face || s.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => x(!0), children: "Teach FAITH me" }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => sl(c).then(d), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    g && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ge(g) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        qu(w),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: X ? X.name : "Everyone" }),
        "."
      ] }),
      (Ne || !!((fe = s == null ? void 0 : s.home) != null && fe.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [Ne ? `Next: ${tr(Ne.time)} ${Ne.title}` : "", (ae = s == null ? void 0 : s.home) != null && ae.length ? `Home now: ${s.home.map((J) => J.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(nr, { size: ve, tone: c.dark ? "dark" : "light", state: f.state, level: f.level }) }),
      ue && /* @__PURE__ */ l.jsx("div", { className: "hint", children: ue }),
      Se && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        Se.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: q && q.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Kr, { text: q.text }),
        !!((xe = q.photos) != null && xe.length) && /* @__PURE__ */ l.jsx(cl, { api: c, photos: q.photos.slice(0, 6) })
      ] }) }),
      ke.map((J, me) => /* @__PURE__ */ l.jsx(Gr, { l: J, answer: f.answer }, me))
    ] }),
    a.show_input !== !1 && /* @__PURE__ */ l.jsx(ul, { c: f, placeholder: "Or type to FAITH" }),
    O && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(ws, { api: c }) }),
    O && p && !(s != null && s.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      p.people.map((J) => /* @__PURE__ */ l.jsxs("button", { className: `face ${p.suggested === J.id ? "on" : ""}`, "aria-current": p.suggested === J.id ? "true" : void 0, onClick: () => N(J), children: [
        /* @__PURE__ */ l.jsx(pt, { p: J, size: 56, ring: p.suggested === J.id }),
        J.name,
        p.suggested === J.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, J.id)),
      A && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: A })
    ] }),
    L && ((Ie = s == null ? void 0 : s.hub) == null ? void 0 : Ie.teach) && /* @__PURE__ */ l.jsx(Xu, { api: c, teach: s.hub.teach, name: s.hub.person.name, onClose: () => x(!1) }),
    S && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(ys, { api: c, people: p, pick: S, onBack: () => N(null), onDone: () => {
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
function Xp({ api: c, config: a }) {
  const { data: s, err: g, load: d } = rr(c, "/api/ha/rewards"), [f, w] = P.useState(""), m = (k, S, N) => c.call(k, { args: S }).then((L) => {
    w(L.approval ? `${N} A grown-up will approve it.` : N), d();
  }).catch((L) => w(L.message));
  if (g) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ge(g) }) });
  if (!s) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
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
const Ru = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Zp({ api: c, config: a }) {
  const s = a.quote ?? Ru[Math.floor(Date.now() / 864e5) % Ru.length], g = P.useRef(null), d = () => {
    var f;
    return (f = g.current) == null ? void 0 : f.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: a.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: g, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: d, onKeyDown: (f) => {
    (f.key === "Enter" || f.key === " ") && d();
  }, children: [
    /* @__PURE__ */ l.jsx(nr, { size: a.size ?? 72, tone: c.dark ? "dark" : "light", state: "idle" }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: s })
  ] }) });
}
function fn(c, a, s, g, d) {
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
      this._hass = p, fp(p), k && this.render();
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
          k.textContent = ap, p.appendChild(k);
          const S = document.createElement("div");
          p.appendChild(S), this._root = sp.createRoot(S);
        }
        this._api ?? (this._api = pp(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(g, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(c, f), (window.customCards ?? (window.customCards = [])).push({ type: c, name: a, description: s, preview: !1 });
}
let Au = !1;
function us() {
  if (!Au) {
    Au = !0, fn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", Up, 6), fn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", Bp, 2), fn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Yp, 6), fn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Ju, 9), fn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", jp, 12), fn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Zp, 2), fn("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", Pp, 12), fn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Xp, 4);
    for (const c of [0, 500, 2e3, 6e3]) setTimeout(qp, c);
  }
}
const Fu = () => !!customElements.get("home-assistant");
if (Fu()) us();
else {
  const c = setInterval(() => {
    Fu() && (clearInterval(c), us());
  }, 50);
  setTimeout(() => {
    clearInterval(c), us();
  }, 2e4);
}
function qp() {
  const c = [], a = (s) => s.querySelectorAll("*").forEach((g) => {
    var d;
    if (g.tagName === "HUI-ERROR-CARD") {
      const f = g._config ?? g.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && c.push(g);
    }
    g.shadowRoot && a(g.shadowRoot);
  });
  a(document);
  for (const s of c) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return c.length;
}
export {
  ul as AskBar,
  pt as Avatar,
  Gr as Held,
  Ju as HubCard,
  Kr as Md,
  ws as PairForm,
  cl as Photos,
  ys as PinPad,
  Ku as Section,
  Xu as Teach,
  Zu as friendly,
  qu as greeting,
  hs as inkOn,
  xs as loadPeople,
  tr as niceTime,
  Ge as plain,
  sl as signOut,
  Qu as upcoming,
  al as useChat,
  Yu as useFaceScan,
  ks as useHubKeepAlive,
  js as useSignOutIn,
  rr as useView
};
