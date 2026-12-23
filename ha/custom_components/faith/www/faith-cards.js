var jh = Object.defineProperty;
var Sh = (o, a, c) => a in o ? jh(o, a, { enumerable: !0, configurable: !0, writable: !0, value: c }) : o[a] = c;
var Fe = (o, a, c) => Sh(o, typeof a != "symbol" ? a + "" : a, c);
var oo = { exports: {} }, Kr = {}, ao = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tu;
function Nh() {
  if (Tu) return xe;
  Tu = 1;
  var o = Symbol.for("react.element"), a = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), x = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), w = Symbol.iterator;
  function M(p) {
    return p === null || typeof p != "object" ? null : (p = w && p[w] || p["@@iterator"], typeof p == "function" ? p : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, P = Object.assign, F = {};
  function L(p, C, R) {
    this.props = p, this.context = C, this.refs = F, this.updater = R || y;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(p, C) {
    if (typeof p != "object" && typeof p != "function" && p != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, C, "setState");
  }, L.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function Y() {
  }
  Y.prototype = L.prototype;
  function J(p, C, R) {
    this.props = p, this.context = C, this.refs = F, this.updater = R || y;
  }
  var Ne = J.prototype = new Y();
  Ne.constructor = J, P(Ne, L.prototype), Ne.isPureReactComponent = !0;
  var je = Array.isArray, Ee = Object.prototype.hasOwnProperty, ye = { current: null }, ce = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ue(p, C, R) {
    var O, G = {}, te = null, de = null;
    if (C != null) for (O in C.ref !== void 0 && (de = C.ref), C.key !== void 0 && (te = "" + C.key), C) Ee.call(C, O) && !ce.hasOwnProperty(O) && (G[O] = C[O]);
    var ae = arguments.length - 2;
    if (ae === 1) G.children = R;
    else if (1 < ae) {
      for (var fe = Array(ae), Le = 0; Le < ae; Le++) fe[Le] = arguments[Le + 2];
      G.children = fe;
    }
    if (p && p.defaultProps) for (O in ae = p.defaultProps, ae) G[O] === void 0 && (G[O] = ae[O]);
    return { $$typeof: o, type: p, key: te, ref: de, props: G, _owner: ye.current };
  }
  function me(p, C) {
    return { $$typeof: o, type: p.type, key: C, ref: p.ref, props: p.props, _owner: p._owner };
  }
  function he(p) {
    return typeof p == "object" && p !== null && p.$$typeof === o;
  }
  function re(p) {
    var C = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function(R) {
      return C[R];
    });
  }
  var ne = /\/+/g;
  function Q(p, C) {
    return typeof p == "object" && p !== null && p.key != null ? re("" + p.key) : C.toString(36);
  }
  function pe(p, C, R, O, G) {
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
          case o:
          case a:
            de = !0;
        }
    }
    if (de) return de = p, G = G(de), p = O === "" ? "." + Q(de, 0) : O, je(G) ? (R = "", p != null && (R = p.replace(ne, "$&/") + "/"), pe(G, C, R, "", function(Le) {
      return Le;
    })) : G != null && (he(G) && (G = me(G, R + (!G.key || de && de.key === G.key ? "" : ("" + G.key).replace(ne, "$&/") + "/") + p)), C.push(G)), 1;
    if (de = 0, O = O === "" ? "." : O + ":", je(p)) for (var ae = 0; ae < p.length; ae++) {
      te = p[ae];
      var fe = O + Q(te, ae);
      de += pe(te, C, R, fe, G);
    }
    else if (fe = M(p), typeof fe == "function") for (p = fe.call(p), ae = 0; !(te = p.next()).done; ) te = te.value, fe = O + Q(te, ae++), de += pe(te, C, R, fe, G);
    else if (te === "object") throw C = String(p), Error("Objects are not valid as a React child (found: " + (C === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : C) + "). If you meant to render a collection of children, use an array instead.");
    return de;
  }
  function oe(p, C, R) {
    if (p == null) return p;
    var O = [], G = 0;
    return pe(p, O, "", "", function(te) {
      return C.call(R, te, G++);
    }), O;
  }
  function V(p) {
    if (p._status === -1) {
      var C = p._result;
      C = C(), C.then(function(R) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = R);
      }, function(R) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = R);
      }), p._status === -1 && (p._status = 0, p._result = C);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var ve = { current: null }, U = { transition: null }, Z = { ReactCurrentDispatcher: ve, ReactCurrentBatchConfig: U, ReactCurrentOwner: ye };
  function B() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return xe.Children = { map: oe, forEach: function(p, C, R) {
    oe(p, function() {
      C.apply(this, arguments);
    }, R);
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
  } }, xe.Component = L, xe.Fragment = c, xe.Profiler = d, xe.PureComponent = J, xe.StrictMode = h, xe.Suspense = m, xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z, xe.act = B, xe.cloneElement = function(p, C, R) {
    if (p == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + p + ".");
    var O = P({}, p.props), G = p.key, te = p.ref, de = p._owner;
    if (C != null) {
      if (C.ref !== void 0 && (te = C.ref, de = ye.current), C.key !== void 0 && (G = "" + C.key), p.type && p.type.defaultProps) var ae = p.type.defaultProps;
      for (fe in C) Ee.call(C, fe) && !ce.hasOwnProperty(fe) && (O[fe] = C[fe] === void 0 && ae !== void 0 ? ae[fe] : C[fe]);
    }
    var fe = arguments.length - 2;
    if (fe === 1) O.children = R;
    else if (1 < fe) {
      ae = Array(fe);
      for (var Le = 0; Le < fe; Le++) ae[Le] = arguments[Le + 2];
      O.children = ae;
    }
    return { $$typeof: o, type: p.type, key: G, ref: te, props: O, _owner: de };
  }, xe.createContext = function(p) {
    return p = { $$typeof: x, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, p.Provider = { $$typeof: f, _context: p }, p.Consumer = p;
  }, xe.createElement = ue, xe.createFactory = function(p) {
    var C = ue.bind(null, p);
    return C.type = p, C;
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(p) {
    return { $$typeof: v, render: p };
  }, xe.isValidElement = he, xe.lazy = function(p) {
    return { $$typeof: N, _payload: { _status: -1, _result: p }, _init: V };
  }, xe.memo = function(p, C) {
    return { $$typeof: k, type: p, compare: C === void 0 ? null : C };
  }, xe.startTransition = function(p) {
    var C = U.transition;
    U.transition = {};
    try {
      p();
    } finally {
      U.transition = C;
    }
  }, xe.unstable_act = B, xe.useCallback = function(p, C) {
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
  }, xe.useImperativeHandle = function(p, C, R) {
    return ve.current.useImperativeHandle(p, C, R);
  }, xe.useInsertionEffect = function(p, C) {
    return ve.current.useInsertionEffect(p, C);
  }, xe.useLayoutEffect = function(p, C) {
    return ve.current.useLayoutEffect(p, C);
  }, xe.useMemo = function(p, C) {
    return ve.current.useMemo(p, C);
  }, xe.useReducer = function(p, C, R) {
    return ve.current.useReducer(p, C, R);
  }, xe.useRef = function(p) {
    return ve.current.useRef(p);
  }, xe.useState = function(p) {
    return ve.current.useState(p);
  }, xe.useSyncExternalStore = function(p, C, R) {
    return ve.current.useSyncExternalStore(p, C, R);
  }, xe.useTransition = function() {
    return ve.current.useTransition();
  }, xe.version = "18.3.1", xe;
}
var zu;
function bo() {
  return zu || (zu = 1, ao.exports = Nh()), ao.exports;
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
var Mu;
function Eh() {
  if (Mu) return Kr;
  Mu = 1;
  var o = bo(), a = Symbol.for("react.element"), c = Symbol.for("react.fragment"), h = Object.prototype.hasOwnProperty, d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function x(v, m, k) {
    var N, w = {}, M = null, y = null;
    k !== void 0 && (M = "" + k), m.key !== void 0 && (M = "" + m.key), m.ref !== void 0 && (y = m.ref);
    for (N in m) h.call(m, N) && !f.hasOwnProperty(N) && (w[N] = m[N]);
    if (v && v.defaultProps) for (N in m = v.defaultProps, m) w[N] === void 0 && (w[N] = m[N]);
    return { $$typeof: a, type: v, key: M, ref: y, props: w, _owner: d.current };
  }
  return Kr.Fragment = c, Kr.jsx = x, Kr.jsxs = x, Kr;
}
var Pu;
function Ch() {
  return Pu || (Pu = 1, oo.exports = Eh()), oo.exports;
}
var l = Ch(), z = bo(), sl = {}, co = { exports: {} }, ct = {}, uo = { exports: {} }, fo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Lu;
function bh() {
  return Lu || (Lu = 1, (function(o) {
    function a(U, Z) {
      var B = U.length;
      U.push(Z);
      e: for (; 0 < B; ) {
        var p = B - 1 >>> 1, C = U[p];
        if (0 < d(C, Z)) U[p] = Z, U[B] = C, B = p;
        else break e;
      }
    }
    function c(U) {
      return U.length === 0 ? null : U[0];
    }
    function h(U) {
      if (U.length === 0) return null;
      var Z = U[0], B = U.pop();
      if (B !== Z) {
        U[0] = B;
        e: for (var p = 0, C = U.length, R = C >>> 1; p < R; ) {
          var O = 2 * (p + 1) - 1, G = U[O], te = O + 1, de = U[te];
          if (0 > d(G, B)) te < C && 0 > d(de, G) ? (U[p] = de, U[te] = B, p = te) : (U[p] = G, U[O] = B, p = O);
          else if (te < C && 0 > d(de, B)) U[p] = de, U[te] = B, p = te;
          else break e;
        }
      }
      return Z;
    }
    function d(U, Z) {
      var B = U.sortIndex - Z.sortIndex;
      return B !== 0 ? B : U.id - Z.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      o.unstable_now = function() {
        return f.now();
      };
    } else {
      var x = Date, v = x.now();
      o.unstable_now = function() {
        return x.now() - v;
      };
    }
    var m = [], k = [], N = 1, w = null, M = 3, y = !1, P = !1, F = !1, L = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, J = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ne(U) {
      for (var Z = c(k); Z !== null; ) {
        if (Z.callback === null) h(k);
        else if (Z.startTime <= U) h(k), Z.sortIndex = Z.expirationTime, a(m, Z);
        else break;
        Z = c(k);
      }
    }
    function je(U) {
      if (F = !1, Ne(U), !P) if (c(m) !== null) P = !0, V(Ee);
      else {
        var Z = c(k);
        Z !== null && ve(je, Z.startTime - U);
      }
    }
    function Ee(U, Z) {
      P = !1, F && (F = !1, Y(ue), ue = -1), y = !0;
      var B = M;
      try {
        for (Ne(Z), w = c(m); w !== null && (!(w.expirationTime > Z) || U && !re()); ) {
          var p = w.callback;
          if (typeof p == "function") {
            w.callback = null, M = w.priorityLevel;
            var C = p(w.expirationTime <= Z);
            Z = o.unstable_now(), typeof C == "function" ? w.callback = C : w === c(m) && h(m), Ne(Z);
          } else h(m);
          w = c(m);
        }
        if (w !== null) var R = !0;
        else {
          var O = c(k);
          O !== null && ve(je, O.startTime - Z), R = !1;
        }
        return R;
      } finally {
        w = null, M = B, y = !1;
      }
    }
    var ye = !1, ce = null, ue = -1, me = 5, he = -1;
    function re() {
      return !(o.unstable_now() - he < me);
    }
    function ne() {
      if (ce !== null) {
        var U = o.unstable_now();
        he = U;
        var Z = !0;
        try {
          Z = ce(!0, U);
        } finally {
          Z ? Q() : (ye = !1, ce = null);
        }
      } else ye = !1;
    }
    var Q;
    if (typeof J == "function") Q = function() {
      J(ne);
    };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), oe = pe.port2;
      pe.port1.onmessage = ne, Q = function() {
        oe.postMessage(null);
      };
    } else Q = function() {
      L(ne, 0);
    };
    function V(U) {
      ce = U, ye || (ye = !0, Q());
    }
    function ve(U, Z) {
      ue = L(function() {
        U(o.unstable_now());
      }, Z);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, o.unstable_continueExecution = function() {
      P || y || (P = !0, V(Ee));
    }, o.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : me = 0 < U ? Math.floor(1e3 / U) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, o.unstable_getFirstCallbackNode = function() {
      return c(m);
    }, o.unstable_next = function(U) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = M;
      }
      var B = M;
      M = Z;
      try {
        return U();
      } finally {
        M = B;
      }
    }, o.unstable_pauseExecution = function() {
    }, o.unstable_requestPaint = function() {
    }, o.unstable_runWithPriority = function(U, Z) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var B = M;
      M = U;
      try {
        return Z();
      } finally {
        M = B;
      }
    }, o.unstable_scheduleCallback = function(U, Z, B) {
      var p = o.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? p + B : p) : B = p, U) {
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
      return C = B + C, U = { id: N++, callback: Z, priorityLevel: U, startTime: B, expirationTime: C, sortIndex: -1 }, B > p ? (U.sortIndex = B, a(k, U), c(m) === null && U === c(k) && (F ? (Y(ue), ue = -1) : F = !0, ve(je, B - p))) : (U.sortIndex = C, a(m, U), P || y || (P = !0, V(Ee))), U;
    }, o.unstable_shouldYield = re, o.unstable_wrapCallback = function(U) {
      var Z = M;
      return function() {
        var B = M;
        M = Z;
        try {
          return U.apply(this, arguments);
        } finally {
          M = B;
        }
      };
    };
  })(fo)), fo;
}
var Du;
function _h() {
  return Du || (Du = 1, uo.exports = bh()), uo.exports;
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
var Iu;
function Th() {
  if (Iu) return ct;
  Iu = 1;
  var o = bo(), a = _h();
  function c(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var h = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    x(e, t), x(e + "Capture", t);
  }
  function x(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) h.add(t[e]);
  }
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, N = {}, w = {};
  function M(e) {
    return m.call(w, e) ? !0 : m.call(N, e) ? !1 : k.test(e) ? w[e] = !0 : (N[e] = !0, !1);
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
  function F(e, t, n, r, i, s, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = u;
  }
  var L = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    L[e] = new F(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    L[t] = new F(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    L[e] = new F(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    L[e] = new F(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    L[e] = new F(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    L[e] = new F(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    L[e] = new F(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    L[e] = new F(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    L[e] = new F(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Y = /[\-:]([a-z])/g;
  function J(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Y,
      J
    );
    L[t] = new F(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Y, J);
    L[t] = new F(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Y, J);
    L[t] = new F(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    L[e] = new F(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), L.xlinkHref = new F("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    L[e] = new F(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ne(e, t, n, r) {
    var i = L.hasOwnProperty(t) ? L[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (P(t, n, i, r) && (n = null), r || i === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var je = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ee = Symbol.for("react.element"), ye = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), ue = Symbol.for("react.strict_mode"), me = Symbol.for("react.profiler"), he = Symbol.for("react.provider"), re = Symbol.for("react.context"), ne = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), ve = Symbol.for("react.offscreen"), U = Symbol.iterator;
  function Z(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var B = Object.assign, p;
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
  var R = !1;
  function O(e, t) {
    if (!e || R) return "";
    R = !0;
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
`), u = i.length - 1, g = s.length - 1; 1 <= u && 0 <= g && i[u] !== s[g]; ) g--;
        for (; 1 <= u && 0 <= g; u--, g--) if (i[u] !== s[g]) {
          if (u !== 1 || g !== 1)
            do
              if (u--, g--, 0 > g || i[u] !== s[g]) {
                var j = `
` + i[u].replace(" at new ", " at ");
                return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
              }
            while (1 <= u && 0 <= g);
          break;
        }
      }
    } finally {
      R = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? C(e) : "";
  }
  function G(e) {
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
      case Q:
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
      case V:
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
  function Le(e) {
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
  function ze(e) {
    e._valueTracker || (e._valueTracker = Le(e));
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
    return B({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ge(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ae(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function be(e, t) {
    t = t.checked, t != null && Ne(e, "checked", t, !1);
  }
  function we(e, t) {
    be(e, t);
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
  function Pn(e, t, n, r) {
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
  function vl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(c(91));
    return B({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function $o(e, t) {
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
  function Oo(e, t) {
    var n = ae(t.value), r = ae(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Ho(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Uo(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function xl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Uo(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var qr, Bo = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (qr = qr || document.createElement("div"), qr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = qr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  }, Ed = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ur).forEach(function(e) {
    Ed.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), ur[t] = ur[e];
    });
  });
  function Wo(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ur.hasOwnProperty(e) && ur[e] ? ("" + t).trim() : t + "px";
  }
  function Vo(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = Wo(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var Cd = B({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function yl(e, t) {
    if (t) {
      if (Cd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(c(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(c(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(c(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(c(62));
    }
  }
  function wl(e, t) {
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
  var kl = null;
  function jl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Sl = null, Ln = null, Dn = null;
  function Qo(e) {
    if (e = Pr(e)) {
      if (typeof Sl != "function") throw Error(c(280));
      var t = e.stateNode;
      t && (t = ki(t), Sl(e.stateNode, e.type, t));
    }
  }
  function Ko(e) {
    Ln ? Dn ? Dn.push(e) : Dn = [e] : Ln = e;
  }
  function Go() {
    if (Ln) {
      var e = Ln, t = Dn;
      if (Dn = Ln = null, Qo(e), t) for (e = 0; e < t.length; e++) Qo(t[e]);
    }
  }
  function Yo(e, t) {
    return e(t);
  }
  function Xo() {
  }
  var Nl = !1;
  function Zo(e, t, n) {
    if (Nl) return e(t, n);
    Nl = !0;
    try {
      return Yo(e, t, n);
    } finally {
      Nl = !1, (Ln !== null || Dn !== null) && (Xo(), Go());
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
  var El = !1;
  if (v) try {
    var fr = {};
    Object.defineProperty(fr, "passive", { get: function() {
      El = !0;
    } }), window.addEventListener("test", fr, fr), window.removeEventListener("test", fr, fr);
  } catch {
    El = !1;
  }
  function bd(e, t, n, r, i, s, u, g, j) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (I) {
      this.onError(I);
    }
  }
  var hr = !1, Jr = null, ei = !1, Cl = null, _d = { onError: function(e) {
    hr = !0, Jr = e;
  } };
  function Td(e, t, n, r, i, s, u, g, j) {
    hr = !1, Jr = null, bd.apply(_d, arguments);
  }
  function zd(e, t, n, r, i, s, u, g, j) {
    if (Td.apply(this, arguments), hr) {
      if (hr) {
        var T = Jr;
        hr = !1, Jr = null;
      } else throw Error(c(198));
      ei || (ei = !0, Cl = T);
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
  function qo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Jo(e) {
    if (gn(e) !== e) throw Error(c(188));
  }
  function Md(e) {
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
          if (s === n) return Jo(i), e;
          if (s === r) return Jo(i), t;
          s = s.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== r.return) n = i, r = s;
      else {
        for (var u = !1, g = i.child; g; ) {
          if (g === n) {
            u = !0, n = i, r = s;
            break;
          }
          if (g === r) {
            u = !0, r = i, n = s;
            break;
          }
          g = g.sibling;
        }
        if (!u) {
          for (g = s.child; g; ) {
            if (g === n) {
              u = !0, n = s, r = i;
              break;
            }
            if (g === r) {
              u = !0, r = s, n = i;
              break;
            }
            g = g.sibling;
          }
          if (!u) throw Error(c(189));
        }
      }
      if (n.alternate !== r) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function ea(e) {
    return e = Md(e), e !== null ? ta(e) : null;
  }
  function ta(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ta(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var na = a.unstable_scheduleCallback, ra = a.unstable_cancelCallback, Pd = a.unstable_shouldYield, Ld = a.unstable_requestPaint, $e = a.unstable_now, Dd = a.unstable_getCurrentPriorityLevel, bl = a.unstable_ImmediatePriority, ia = a.unstable_UserBlockingPriority, ti = a.unstable_NormalPriority, Id = a.unstable_LowPriority, la = a.unstable_IdlePriority, ni = null, Pt = null;
  function Rd(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(ni, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Nt = Math.clz32 ? Math.clz32 : $d, Ad = Math.log, Fd = Math.LN2;
  function $d(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ad(e) / Fd | 0) | 0;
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
      var g = u & ~i;
      g !== 0 ? r = pr(g) : (s &= u, s !== 0 && (r = pr(s)));
    } else u = n & ~i, u !== 0 ? r = pr(u) : s !== 0 && (r = pr(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Nt(t), i = 1 << n, r |= e[n], t &= ~i;
    return r;
  }
  function Od(e, t) {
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
  function Hd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var u = 31 - Nt(s), g = 1 << u, j = i[u];
      j === -1 ? ((g & n) === 0 || (g & r) !== 0) && (i[u] = Od(g, t)) : j <= t && (e.expiredLanes |= g), s &= ~g;
    }
  }
  function _l(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function sa() {
    var e = ri;
    return ri <<= 1, (ri & 4194240) === 0 && (ri = 64), e;
  }
  function Tl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function mr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Nt(t), e[t] = n;
  }
  function Ud(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - Nt(n), s = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s;
    }
  }
  function zl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - Nt(n), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), n &= ~i;
    }
  }
  var Ce = 0;
  function oa(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var aa, Ml, ca, ua, da, Pl = !1, si = [], Kt = null, Gt = null, Yt = null, gr = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Map(), Xt = [], Bd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function fa(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Kt = null;
        break;
      case "dragenter":
      case "dragleave":
        Gt = null;
        break;
      case "mouseover":
      case "mouseout":
        Yt = null;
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
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = Pr(t), t !== null && Ml(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Wd(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return Kt = xr(Kt, e, t, n, r, i), !0;
      case "dragenter":
        return Gt = xr(Gt, e, t, n, r, i), !0;
      case "mouseover":
        return Yt = xr(Yt, e, t, n, r, i), !0;
      case "pointerover":
        var s = i.pointerId;
        return gr.set(s, xr(gr.get(s) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return s = i.pointerId, vr.set(s, xr(vr.get(s) || null, e, t, n, r, i)), !0;
    }
    return !1;
  }
  function ha(e) {
    var t = vn(e.target);
    if (t !== null) {
      var n = gn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = qo(n), t !== null) {
            e.blockedOn = t, da(e.priority, function() {
              ca(n);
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
      var n = Dl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        kl = r, n.target.dispatchEvent(r), kl = null;
      } else return t = Pr(n), t !== null && Ml(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function pa(e, t, n) {
    oi(e) && n.delete(t);
  }
  function Vd() {
    Pl = !1, Kt !== null && oi(Kt) && (Kt = null), Gt !== null && oi(Gt) && (Gt = null), Yt !== null && oi(Yt) && (Yt = null), gr.forEach(pa), vr.forEach(pa);
  }
  function yr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Pl || (Pl = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, Vd)));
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
    for (Kt !== null && yr(Kt, e), Gt !== null && yr(Gt, e), Yt !== null && yr(Yt, e), gr.forEach(t), vr.forEach(t), n = 0; n < Xt.length; n++) r = Xt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Xt.length && (n = Xt[0], n.blockedOn === null); ) ha(n), n.blockedOn === null && Xt.shift();
  }
  var In = je.ReactCurrentBatchConfig, ai = !0;
  function Qd(e, t, n, r) {
    var i = Ce, s = In.transition;
    In.transition = null;
    try {
      Ce = 1, Ll(e, t, n, r);
    } finally {
      Ce = i, In.transition = s;
    }
  }
  function Kd(e, t, n, r) {
    var i = Ce, s = In.transition;
    In.transition = null;
    try {
      Ce = 4, Ll(e, t, n, r);
    } finally {
      Ce = i, In.transition = s;
    }
  }
  function Ll(e, t, n, r) {
    if (ai) {
      var i = Dl(e, t, n, r);
      if (i === null) Zl(e, t, r, ci, n), fa(e, r);
      else if (Wd(i, e, t, n, r)) r.stopPropagation();
      else if (fa(e, r), t & 4 && -1 < Bd.indexOf(e)) {
        for (; i !== null; ) {
          var s = Pr(i);
          if (s !== null && aa(s), s = Dl(e, t, n, r), s === null && Zl(e, t, r, ci, n), s === i) break;
          i = s;
        }
        i !== null && r.stopPropagation();
      } else Zl(e, t, r, null, n);
    }
  }
  var ci = null;
  function Dl(e, t, n, r) {
    if (ci = null, e = jl(r), e = vn(e), e !== null) if (t = gn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = qo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ci = e, null;
  }
  function ma(e) {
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
        switch (Dd()) {
          case bl:
            return 1;
          case ia:
            return 4;
          case ti:
          case Id:
            return 16;
          case la:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Zt = null, Il = null, ui = null;
  function ga() {
    if (ui) return ui;
    var e, t = Il, n = t.length, r, i = "value" in Zt ? Zt.value : Zt.textContent, s = i.length;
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
  function va() {
    return !1;
  }
  function ut(e) {
    function t(n, r, i, s, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = u, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(s) : s[g]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? fi : va, this.isPropagationStopped = va, this;
    }
    return B(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = fi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = fi);
    }, persist: function() {
    }, isPersistent: fi }), t;
  }
  var Rn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Rl = ut(Rn), kr = B({}, Rn, { view: 0, detail: 0 }), Gd = ut(kr), Al, Fl, jr, hi = B({}, kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ol, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== jr && (jr && e.type === "mousemove" ? (Al = e.screenX - jr.screenX, Fl = e.screenY - jr.screenY) : Fl = Al = 0, jr = e), Al);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Fl;
  } }), xa = ut(hi), Yd = B({}, hi, { dataTransfer: 0 }), Xd = ut(Yd), Zd = B({}, kr, { relatedTarget: 0 }), $l = ut(Zd), qd = B({}, Rn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Jd = ut(qd), ef = B({}, Rn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), tf = ut(ef), nf = B({}, Rn, { data: 0 }), ya = ut(nf), rf = {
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
  }, lf = {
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
  }, sf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function of(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = sf[e]) ? !!t[e] : !1;
  }
  function Ol() {
    return of;
  }
  var af = B({}, kr, { key: function(e) {
    if (e.key) {
      var t = rf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = di(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ol, charCode: function(e) {
    return e.type === "keypress" ? di(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), cf = ut(af), uf = B({}, hi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), wa = ut(uf), df = B({}, kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ol }), ff = ut(df), hf = B({}, Rn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), pf = ut(hf), mf = B({}, hi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gf = ut(mf), vf = [9, 13, 27, 32], Hl = v && "CompositionEvent" in window, Sr = null;
  v && "documentMode" in document && (Sr = document.documentMode);
  var xf = v && "TextEvent" in window && !Sr, ka = v && (!Hl || Sr && 8 < Sr && 11 >= Sr), ja = " ", Sa = !1;
  function Na(e, t) {
    switch (e) {
      case "keyup":
        return vf.indexOf(t.keyCode) !== -1;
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
  function Ea(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var An = !1;
  function yf(e, t) {
    switch (e) {
      case "compositionend":
        return Ea(t);
      case "keypress":
        return t.which !== 32 ? null : (Sa = !0, ja);
      case "textInput":
        return e = t.data, e === ja && Sa ? null : e;
      default:
        return null;
    }
  }
  function wf(e, t) {
    if (An) return e === "compositionend" || !Hl && Na(e, t) ? (e = ga(), ui = Il = Zt = null, An = !1, e) : null;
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
        return ka && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var kf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ca(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!kf[e.type] : t === "textarea";
  }
  function ba(e, t, n, r) {
    Ko(r), t = xi(t, "onChange"), 0 < t.length && (n = new Rl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Nr = null, Er = null;
  function jf(e) {
    Va(e, 0);
  }
  function pi(e) {
    var t = Un(e);
    if (Xe(t)) return e;
  }
  function Sf(e, t) {
    if (e === "change") return t;
  }
  var _a = !1;
  if (v) {
    var Ul;
    if (v) {
      var Bl = "oninput" in document;
      if (!Bl) {
        var Ta = document.createElement("div");
        Ta.setAttribute("oninput", "return;"), Bl = typeof Ta.oninput == "function";
      }
      Ul = Bl;
    } else Ul = !1;
    _a = Ul && (!document.documentMode || 9 < document.documentMode);
  }
  function za() {
    Nr && (Nr.detachEvent("onpropertychange", Ma), Er = Nr = null);
  }
  function Ma(e) {
    if (e.propertyName === "value" && pi(Er)) {
      var t = [];
      ba(t, Er, e, jl(e)), Zo(jf, t);
    }
  }
  function Nf(e, t, n) {
    e === "focusin" ? (za(), Nr = t, Er = n, Nr.attachEvent("onpropertychange", Ma)) : e === "focusout" && za();
  }
  function Ef(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return pi(Er);
  }
  function Cf(e, t) {
    if (e === "click") return pi(t);
  }
  function bf(e, t) {
    if (e === "input" || e === "change") return pi(t);
  }
  function _f(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Et = typeof Object.is == "function" ? Object.is : _f;
  function Cr(e, t) {
    if (Et(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!m.call(t, i) || !Et(e[i], t[i])) return !1;
    }
    return !0;
  }
  function Pa(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function La(e, t) {
    var n = Pa(e);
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
      n = Pa(n);
    }
  }
  function Da(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Da(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ia() {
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
  function Wl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Tf(e) {
    var t = Ia(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Da(n.ownerDocument.documentElement, n)) {
      if (r !== null && Wl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, s = Math.min(r.start, i);
          r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = La(n, s);
          var u = La(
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
  var zf = v && "documentMode" in document && 11 >= document.documentMode, Fn = null, Vl = null, br = null, Ql = !1;
  function Ra(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ql || Fn == null || Fn !== _(r) || (r = Fn, "selectionStart" in r && Wl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), br && Cr(br, r) || (br = r, r = xi(Vl, "onSelect"), 0 < r.length && (t = new Rl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Fn)));
  }
  function mi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $n = { animationend: mi("Animation", "AnimationEnd"), animationiteration: mi("Animation", "AnimationIteration"), animationstart: mi("Animation", "AnimationStart"), transitionend: mi("Transition", "TransitionEnd") }, Kl = {}, Aa = {};
  v && (Aa = document.createElement("div").style, "AnimationEvent" in window || (delete $n.animationend.animation, delete $n.animationiteration.animation, delete $n.animationstart.animation), "TransitionEvent" in window || delete $n.transitionend.transition);
  function gi(e) {
    if (Kl[e]) return Kl[e];
    if (!$n[e]) return e;
    var t = $n[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Aa) return Kl[e] = t[n];
    return e;
  }
  var Fa = gi("animationend"), $a = gi("animationiteration"), Oa = gi("animationstart"), Ha = gi("transitionend"), Ua = /* @__PURE__ */ new Map(), Ba = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function qt(e, t) {
    Ua.set(e, t), f(t, [e]);
  }
  for (var Gl = 0; Gl < Ba.length; Gl++) {
    var Yl = Ba[Gl], Mf = Yl.toLowerCase(), Pf = Yl[0].toUpperCase() + Yl.slice(1);
    qt(Mf, "on" + Pf);
  }
  qt(Fa, "onAnimationEnd"), qt($a, "onAnimationIteration"), qt(Oa, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(Ha, "onTransitionEnd"), x("onMouseEnter", ["mouseout", "mouseover"]), x("onMouseLeave", ["mouseout", "mouseover"]), x("onPointerEnter", ["pointerout", "pointerover"]), x("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Lf = new Set("cancel close invalid load scroll toggle".split(" ").concat(_r));
  function Wa(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, zd(r, t, void 0, e), e.currentTarget = null;
  }
  function Va(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var g = r[u], j = g.instance, T = g.currentTarget;
          if (g = g.listener, j !== s && i.isPropagationStopped()) break e;
          Wa(i, g, T), s = j;
        }
        else for (u = 0; u < r.length; u++) {
          if (g = r[u], j = g.instance, T = g.currentTarget, g = g.listener, j !== s && i.isPropagationStopped()) break e;
          Wa(i, g, T), s = j;
        }
      }
    }
    if (ei) throw e = Cl, ei = !1, Cl = null, e;
  }
  function Me(e, t) {
    var n = t[rs];
    n === void 0 && (n = t[rs] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Qa(t, e, 2, !1), n.add(r));
  }
  function Xl(e, t, n) {
    var r = 0;
    t && (r |= 4), Qa(n, e, r, t);
  }
  var vi = "_reactListening" + Math.random().toString(36).slice(2);
  function Tr(e) {
    if (!e[vi]) {
      e[vi] = !0, h.forEach(function(n) {
        n !== "selectionchange" && (Lf.has(n) || Xl(n, !1, e), Xl(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vi] || (t[vi] = !0, Xl("selectionchange", !1, t));
    }
  }
  function Qa(e, t, n, r) {
    switch (ma(t)) {
      case 1:
        var i = Qd;
        break;
      case 4:
        i = Kd;
        break;
      default:
        i = Ll;
    }
    n = i.bind(null, t, n, e), i = void 0, !El || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: i }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, !1);
  }
  function Zl(e, t, n, r, i) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var g = r.stateNode.containerInfo;
        if (g === i || g.nodeType === 8 && g.parentNode === i) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var j = u.tag;
          if ((j === 3 || j === 4) && (j = u.stateNode.containerInfo, j === i || j.nodeType === 8 && j.parentNode === i)) return;
          u = u.return;
        }
        for (; g !== null; ) {
          if (u = vn(g), u === null) return;
          if (j = u.tag, j === 5 || j === 6) {
            r = s = u;
            continue e;
          }
          g = g.parentNode;
        }
      }
      r = r.return;
    }
    Zo(function() {
      var T = s, I = jl(n), A = [];
      e: {
        var D = Ua.get(e);
        if (D !== void 0) {
          var W = Rl, X = e;
          switch (e) {
            case "keypress":
              if (di(n) === 0) break e;
            case "keydown":
            case "keyup":
              W = cf;
              break;
            case "focusin":
              X = "focus", W = $l;
              break;
            case "focusout":
              X = "blur", W = $l;
              break;
            case "beforeblur":
            case "afterblur":
              W = $l;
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
              W = xa;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              W = Xd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              W = ff;
              break;
            case Fa:
            case $a:
            case Oa:
              W = Jd;
              break;
            case Ha:
              W = pf;
              break;
            case "scroll":
              W = Gd;
              break;
            case "wheel":
              W = gf;
              break;
            case "copy":
            case "cut":
            case "paste":
              W = tf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              W = wa;
          }
          var q = (t & 4) !== 0, Oe = !q && e === "scroll", E = q ? D !== null ? D + "Capture" : null : D;
          q = [];
          for (var S = T, b; S !== null; ) {
            b = S;
            var $ = b.stateNode;
            if (b.tag === 5 && $ !== null && (b = $, E !== null && ($ = dr(S, E), $ != null && q.push(zr(S, $, b)))), Oe) break;
            S = S.return;
          }
          0 < q.length && (D = new W(D, X, null, n, I), A.push({ event: D, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", W = e === "mouseout" || e === "pointerout", D && n !== kl && (X = n.relatedTarget || n.fromElement) && (vn(X) || X[Ft])) break e;
          if ((W || D) && (D = I.window === I ? I : (D = I.ownerDocument) ? D.defaultView || D.parentWindow : window, W ? (X = n.relatedTarget || n.toElement, W = T, X = X ? vn(X) : null, X !== null && (Oe = gn(X), X !== Oe || X.tag !== 5 && X.tag !== 6) && (X = null)) : (W = null, X = T), W !== X)) {
            if (q = xa, $ = "onMouseLeave", E = "onMouseEnter", S = "mouse", (e === "pointerout" || e === "pointerover") && (q = wa, $ = "onPointerLeave", E = "onPointerEnter", S = "pointer"), Oe = W == null ? D : Un(W), b = X == null ? D : Un(X), D = new q($, S + "leave", W, n, I), D.target = Oe, D.relatedTarget = b, $ = null, vn(I) === T && (q = new q(E, S + "enter", X, n, I), q.target = b, q.relatedTarget = Oe, $ = q), Oe = $, W && X) t: {
              for (q = W, E = X, S = 0, b = q; b; b = On(b)) S++;
              for (b = 0, $ = E; $; $ = On($)) b++;
              for (; 0 < S - b; ) q = On(q), S--;
              for (; 0 < b - S; ) E = On(E), b--;
              for (; S--; ) {
                if (q === E || E !== null && q === E.alternate) break t;
                q = On(q), E = On(E);
              }
              q = null;
            }
            else q = null;
            W !== null && Ka(A, D, W, q, !1), X !== null && Oe !== null && Ka(A, Oe, X, q, !0);
          }
        }
        e: {
          if (D = T ? Un(T) : window, W = D.nodeName && D.nodeName.toLowerCase(), W === "select" || W === "input" && D.type === "file") var ee = Sf;
          else if (Ca(D)) if (_a) ee = bf;
          else {
            ee = Ef;
            var ie = Nf;
          }
          else (W = D.nodeName) && W.toLowerCase() === "input" && (D.type === "checkbox" || D.type === "radio") && (ee = Cf);
          if (ee && (ee = ee(e, T))) {
            ba(A, ee, n, I);
            break e;
          }
          ie && ie(e, D, T), e === "focusout" && (ie = D._wrapperState) && ie.controlled && D.type === "number" && At(D, "number", D.value);
        }
        switch (ie = T ? Un(T) : window, e) {
          case "focusin":
            (Ca(ie) || ie.contentEditable === "true") && (Fn = ie, Vl = T, br = null);
            break;
          case "focusout":
            br = Vl = Fn = null;
            break;
          case "mousedown":
            Ql = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ql = !1, Ra(A, n, I);
            break;
          case "selectionchange":
            if (zf) break;
          case "keydown":
          case "keyup":
            Ra(A, n, I);
        }
        var le;
        if (Hl) e: {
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
        else An ? Na(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (ka && n.locale !== "ko" && (An || se !== "onCompositionStart" ? se === "onCompositionEnd" && An && (le = ga()) : (Zt = I, Il = "value" in Zt ? Zt.value : Zt.textContent, An = !0)), ie = xi(T, se), 0 < ie.length && (se = new ya(se, e, null, n, I), A.push({ event: se, listeners: ie }), le ? se.data = le : (le = Ea(n), le !== null && (se.data = le)))), (le = xf ? yf(e, n) : wf(e, n)) && (T = xi(T, "onBeforeInput"), 0 < T.length && (I = new ya("onBeforeInput", "beforeinput", null, n, I), A.push({ event: I, listeners: T }), I.data = le));
      }
      Va(A, t);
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
  function On(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Ka(e, t, n, r, i) {
    for (var s = t._reactName, u = []; n !== null && n !== r; ) {
      var g = n, j = g.alternate, T = g.stateNode;
      if (j !== null && j === r) break;
      g.tag === 5 && T !== null && (g = T, i ? (j = dr(n, s), j != null && u.unshift(zr(n, j, g))) : i || (j = dr(n, s), j != null && u.push(zr(n, j, g)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Df = /\r\n?/g, If = /\u0000|\uFFFD/g;
  function Ga(e) {
    return (typeof e == "string" ? e : "" + e).replace(Df, `
`).replace(If, "");
  }
  function yi(e, t, n) {
    if (t = Ga(t), Ga(e) !== t && n) throw Error(c(425));
  }
  function wi() {
  }
  var ql = null, Jl = null;
  function es(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ts = typeof setTimeout == "function" ? setTimeout : void 0, Rf = typeof clearTimeout == "function" ? clearTimeout : void 0, Ya = typeof Promise == "function" ? Promise : void 0, Af = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ya < "u" ? function(e) {
    return Ya.resolve(null).then(e).catch(Ff);
  } : ts;
  function Ff(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ns(e, t) {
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
  function Jt(e) {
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
  function Xa(e) {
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
  var Hn = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Hn, Mr = "__reactProps$" + Hn, Ft = "__reactContainer$" + Hn, rs = "__reactEvents$" + Hn, $f = "__reactListeners$" + Hn, Of = "__reactHandles$" + Hn;
  function vn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Lt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Xa(e); e !== null; ) {
          if (n = e[Lt]) return n;
          e = Xa(e);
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
  function Un(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(c(33));
  }
  function ki(e) {
    return e[Mr] || null;
  }
  var is = [], Bn = -1;
  function en(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > Bn || (e.current = is[Bn], is[Bn] = null, Bn--);
  }
  function _e(e, t) {
    Bn++, is[Bn] = e.current, e.current = t;
  }
  var tn = {}, Ze = en(tn), it = en(!1), xn = tn;
  function Wn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return tn;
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
    Pe(it), Pe(Ze);
  }
  function Za(e, t, n) {
    if (Ze.current !== tn) throw Error(c(168));
    _e(Ze, t), _e(it, n);
  }
  function qa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(c(108, de(e) || "Unknown", i));
    return B({}, n, r);
  }
  function Si(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || tn, xn = Ze.current, _e(Ze, e), _e(it, it.current), !0;
  }
  function Ja(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(c(169));
    n ? (e = qa(e, t, xn), r.__reactInternalMemoizedMergedChildContext = e, Pe(it), Pe(Ze), _e(Ze, e)) : Pe(it), _e(it, n);
  }
  var $t = null, Ni = !1, ls = !1;
  function ec(e) {
    $t === null ? $t = [e] : $t.push(e);
  }
  function Hf(e) {
    Ni = !0, ec(e);
  }
  function nn() {
    if (!ls && $t !== null) {
      ls = !0;
      var e = 0, t = Ce;
      try {
        var n = $t;
        for (Ce = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        $t = null, Ni = !1;
      } catch (i) {
        throw $t !== null && ($t = $t.slice(e + 1)), na(bl, nn), i;
      } finally {
        Ce = t, ls = !1;
      }
    }
    return null;
  }
  var Vn = [], Qn = 0, Ei = null, Ci = 0, vt = [], xt = 0, yn = null, Ot = 1, Ht = "";
  function wn(e, t) {
    Vn[Qn++] = Ci, Vn[Qn++] = Ei, Ei = e, Ci = t;
  }
  function tc(e, t, n) {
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
  function ss(e) {
    e.return !== null && (wn(e, 1), tc(e, 1, 0));
  }
  function os(e) {
    for (; e === Ei; ) Ei = Vn[--Qn], Vn[Qn] = null, Ci = Vn[--Qn], Vn[Qn] = null;
    for (; e === yn; ) yn = vt[--xt], vt[xt] = null, Ht = vt[--xt], vt[xt] = null, Ot = vt[--xt], vt[xt] = null;
  }
  var dt = null, ft = null, De = !1, Ct = null;
  function nc(e, t) {
    var n = jt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function rc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = Jt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, dt = e, ft = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yn !== null ? { id: Ot, overflow: Ht } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = jt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, dt = e, ft = null, !0) : !1;
      default:
        return !1;
    }
  }
  function as(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function cs(e) {
    if (De) {
      var t = ft;
      if (t) {
        var n = t;
        if (!rc(e, t)) {
          if (as(e)) throw Error(c(418));
          t = Jt(n.nextSibling);
          var r = dt;
          t && rc(e, t) ? nc(r, n) : (e.flags = e.flags & -4097 | 2, De = !1, dt = e);
        }
      } else {
        if (as(e)) throw Error(c(418));
        e.flags = e.flags & -4097 | 2, De = !1, dt = e;
      }
    }
  }
  function ic(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    dt = e;
  }
  function bi(e) {
    if (e !== dt) return !1;
    if (!De) return ic(e), De = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !es(e.type, e.memoizedProps)), t && (t = ft)) {
      if (as(e)) throw lc(), Error(c(418));
      for (; t; ) nc(e, t), t = Jt(t.nextSibling);
    }
    if (ic(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                ft = Jt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ft = null;
      }
    } else ft = dt ? Jt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function lc() {
    for (var e = ft; e; ) e = Jt(e.nextSibling);
  }
  function Kn() {
    ft = dt = null, De = !1;
  }
  function us(e) {
    Ct === null ? Ct = [e] : Ct.push(e);
  }
  var Uf = je.ReactCurrentBatchConfig;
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
          var g = i.refs;
          u === null ? delete g[s] : g[s] = u;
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
  function sc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function oc(e) {
    function t(E, S) {
      if (e) {
        var b = E.deletions;
        b === null ? (E.deletions = [S], E.flags |= 16) : b.push(S);
      }
    }
    function n(E, S) {
      if (!e) return null;
      for (; S !== null; ) t(E, S), S = S.sibling;
      return null;
    }
    function r(E, S) {
      for (E = /* @__PURE__ */ new Map(); S !== null; ) S.key !== null ? E.set(S.key, S) : E.set(S.index, S), S = S.sibling;
      return E;
    }
    function i(E, S) {
      return E = dn(E, S), E.index = 0, E.sibling = null, E;
    }
    function s(E, S, b) {
      return E.index = b, e ? (b = E.alternate, b !== null ? (b = b.index, b < S ? (E.flags |= 2, S) : b) : (E.flags |= 2, S)) : (E.flags |= 1048576, S);
    }
    function u(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function g(E, S, b, $) {
      return S === null || S.tag !== 6 ? (S = to(b, E.mode, $), S.return = E, S) : (S = i(S, b), S.return = E, S);
    }
    function j(E, S, b, $) {
      var ee = b.type;
      return ee === ce ? I(E, S, b.props.children, $, b.key) : S !== null && (S.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === V && sc(ee) === S.type) ? ($ = i(S, b.props), $.ref = Lr(E, S, b), $.return = E, $) : ($ = qi(b.type, b.key, b.props, null, E.mode, $), $.ref = Lr(E, S, b), $.return = E, $);
    }
    function T(E, S, b, $) {
      return S === null || S.tag !== 4 || S.stateNode.containerInfo !== b.containerInfo || S.stateNode.implementation !== b.implementation ? (S = no(b, E.mode, $), S.return = E, S) : (S = i(S, b.children || []), S.return = E, S);
    }
    function I(E, S, b, $, ee) {
      return S === null || S.tag !== 7 ? (S = _n(b, E.mode, $, ee), S.return = E, S) : (S = i(S, b), S.return = E, S);
    }
    function A(E, S, b) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return S = to("" + S, E.mode, b), S.return = E, S;
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Ee:
            return b = qi(S.type, S.key, S.props, null, E.mode, b), b.ref = Lr(E, null, S), b.return = E, b;
          case ye:
            return S = no(S, E.mode, b), S.return = E, S;
          case V:
            var $ = S._init;
            return A(E, $(S._payload), b);
        }
        if (ar(S) || Z(S)) return S = _n(S, E.mode, b, null), S.return = E, S;
        _i(E, S);
      }
      return null;
    }
    function D(E, S, b, $) {
      var ee = S !== null ? S.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number") return ee !== null ? null : g(E, S, "" + b, $);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ee:
            return b.key === ee ? j(E, S, b, $) : null;
          case ye:
            return b.key === ee ? T(E, S, b, $) : null;
          case V:
            return ee = b._init, D(
              E,
              S,
              ee(b._payload),
              $
            );
        }
        if (ar(b) || Z(b)) return ee !== null ? null : I(E, S, b, $, null);
        _i(E, b);
      }
      return null;
    }
    function W(E, S, b, $, ee) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return E = E.get(b) || null, g(S, E, "" + $, ee);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Ee:
            return E = E.get($.key === null ? b : $.key) || null, j(S, E, $, ee);
          case ye:
            return E = E.get($.key === null ? b : $.key) || null, T(S, E, $, ee);
          case V:
            var ie = $._init;
            return W(E, S, b, ie($._payload), ee);
        }
        if (ar($) || Z($)) return E = E.get(b) || null, I(S, E, $, ee, null);
        _i(S, $);
      }
      return null;
    }
    function X(E, S, b, $) {
      for (var ee = null, ie = null, le = S, se = S = 0, Qe = null; le !== null && se < b.length; se++) {
        le.index > se ? (Qe = le, le = null) : Qe = le.sibling;
        var Se = D(E, le, b[se], $);
        if (Se === null) {
          le === null && (le = Qe);
          break;
        }
        e && le && Se.alternate === null && t(E, le), S = s(Se, S, se), ie === null ? ee = Se : ie.sibling = Se, ie = Se, le = Qe;
      }
      if (se === b.length) return n(E, le), De && wn(E, se), ee;
      if (le === null) {
        for (; se < b.length; se++) le = A(E, b[se], $), le !== null && (S = s(le, S, se), ie === null ? ee = le : ie.sibling = le, ie = le);
        return De && wn(E, se), ee;
      }
      for (le = r(E, le); se < b.length; se++) Qe = W(le, E, se, b[se], $), Qe !== null && (e && Qe.alternate !== null && le.delete(Qe.key === null ? se : Qe.key), S = s(Qe, S, se), ie === null ? ee = Qe : ie.sibling = Qe, ie = Qe);
      return e && le.forEach(function(fn) {
        return t(E, fn);
      }), De && wn(E, se), ee;
    }
    function q(E, S, b, $) {
      var ee = Z(b);
      if (typeof ee != "function") throw Error(c(150));
      if (b = ee.call(b), b == null) throw Error(c(151));
      for (var ie = ee = null, le = S, se = S = 0, Qe = null, Se = b.next(); le !== null && !Se.done; se++, Se = b.next()) {
        le.index > se ? (Qe = le, le = null) : Qe = le.sibling;
        var fn = D(E, le, Se.value, $);
        if (fn === null) {
          le === null && (le = Qe);
          break;
        }
        e && le && fn.alternate === null && t(E, le), S = s(fn, S, se), ie === null ? ee = fn : ie.sibling = fn, ie = fn, le = Qe;
      }
      if (Se.done) return n(
        E,
        le
      ), De && wn(E, se), ee;
      if (le === null) {
        for (; !Se.done; se++, Se = b.next()) Se = A(E, Se.value, $), Se !== null && (S = s(Se, S, se), ie === null ? ee = Se : ie.sibling = Se, ie = Se);
        return De && wn(E, se), ee;
      }
      for (le = r(E, le); !Se.done; se++, Se = b.next()) Se = W(le, E, se, Se.value, $), Se !== null && (e && Se.alternate !== null && le.delete(Se.key === null ? se : Se.key), S = s(Se, S, se), ie === null ? ee = Se : ie.sibling = Se, ie = Se);
      return e && le.forEach(function(kh) {
        return t(E, kh);
      }), De && wn(E, se), ee;
    }
    function Oe(E, S, b, $) {
      if (typeof b == "object" && b !== null && b.type === ce && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ee:
            e: {
              for (var ee = b.key, ie = S; ie !== null; ) {
                if (ie.key === ee) {
                  if (ee = b.type, ee === ce) {
                    if (ie.tag === 7) {
                      n(E, ie.sibling), S = i(ie, b.props.children), S.return = E, E = S;
                      break e;
                    }
                  } else if (ie.elementType === ee || typeof ee == "object" && ee !== null && ee.$$typeof === V && sc(ee) === ie.type) {
                    n(E, ie.sibling), S = i(ie, b.props), S.ref = Lr(E, ie, b), S.return = E, E = S;
                    break e;
                  }
                  n(E, ie);
                  break;
                } else t(E, ie);
                ie = ie.sibling;
              }
              b.type === ce ? (S = _n(b.props.children, E.mode, $, b.key), S.return = E, E = S) : ($ = qi(b.type, b.key, b.props, null, E.mode, $), $.ref = Lr(E, S, b), $.return = E, E = $);
            }
            return u(E);
          case ye:
            e: {
              for (ie = b.key; S !== null; ) {
                if (S.key === ie) if (S.tag === 4 && S.stateNode.containerInfo === b.containerInfo && S.stateNode.implementation === b.implementation) {
                  n(E, S.sibling), S = i(S, b.children || []), S.return = E, E = S;
                  break e;
                } else {
                  n(E, S);
                  break;
                }
                else t(E, S);
                S = S.sibling;
              }
              S = no(b, E.mode, $), S.return = E, E = S;
            }
            return u(E);
          case V:
            return ie = b._init, Oe(E, S, ie(b._payload), $);
        }
        if (ar(b)) return X(E, S, b, $);
        if (Z(b)) return q(E, S, b, $);
        _i(E, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" ? (b = "" + b, S !== null && S.tag === 6 ? (n(E, S.sibling), S = i(S, b), S.return = E, E = S) : (n(E, S), S = to(b, E.mode, $), S.return = E, E = S), u(E)) : n(E, S);
    }
    return Oe;
  }
  var Gn = oc(!0), ac = oc(!1), Ti = en(null), zi = null, Yn = null, ds = null;
  function fs() {
    ds = Yn = zi = null;
  }
  function hs(e) {
    var t = Ti.current;
    Pe(Ti), e._currentValue = t;
  }
  function ps(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Xn(e, t) {
    zi = e, ds = Yn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (ds !== e) if (e = { context: e, memoizedValue: t, next: null }, Yn === null) {
      if (zi === null) throw Error(c(308));
      Yn = e, zi.dependencies = { lanes: 0, firstContext: e };
    } else Yn = Yn.next = e;
    return t;
  }
  var kn = null;
  function ms(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  function cc(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, ms(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ut(e, r);
  }
  function Ut(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var rn = !1;
  function gs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function uc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Bt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ln(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ke & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Ut(e, n);
    }
    return i = r.interleaved, i === null ? (t.next = t, ms(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ut(e, n);
  }
  function Mi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, zl(e, n);
    }
  }
  function dc(e, t) {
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
    rn = !1;
    var s = i.firstBaseUpdate, u = i.lastBaseUpdate, g = i.shared.pending;
    if (g !== null) {
      i.shared.pending = null;
      var j = g, T = j.next;
      j.next = null, u === null ? s = T : u.next = T, u = j;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, g = I.lastBaseUpdate, g !== u && (g === null ? I.firstBaseUpdate = T : g.next = T, I.lastBaseUpdate = j));
    }
    if (s !== null) {
      var A = i.baseState;
      u = 0, I = T = j = null, g = s;
      do {
        var D = g.lane, W = g.eventTime;
        if ((r & D) === D) {
          I !== null && (I = I.next = {
            eventTime: W,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var X = e, q = g;
            switch (D = t, W = n, q.tag) {
              case 1:
                if (X = q.payload, typeof X == "function") {
                  A = X.call(W, A, D);
                  break e;
                }
                A = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = q.payload, D = typeof X == "function" ? X.call(W, A, D) : X, D == null) break e;
                A = B({}, A, D);
                break e;
              case 2:
                rn = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, D = i.effects, D === null ? i.effects = [g] : D.push(g));
        } else W = { eventTime: W, lane: D, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, I === null ? (T = I = W, j = A) : I = I.next = W, u |= D;
        if (g = g.next, g === null) {
          if (g = i.shared.pending, g === null) break;
          D = g, g = D.next, D.next = null, i.lastBaseUpdate = D, i.shared.pending = null;
        }
      } while (!0);
      if (I === null && (j = A), i.baseState = j, i.firstBaseUpdate = T, i.lastBaseUpdate = I, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else s === null && (i.shared.lanes = 0);
      Nn |= u, e.lanes = u, e.memoizedState = A;
    }
  }
  function fc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(c(191, i));
        i.call(r);
      }
    }
  }
  var Dr = {}, Dt = en(Dr), Ir = en(Dr), Rr = en(Dr);
  function jn(e) {
    if (e === Dr) throw Error(c(174));
    return e;
  }
  function vs(e, t) {
    switch (_e(Rr, t), _e(Ir, e), _e(Dt, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : xl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = xl(t, e);
    }
    Pe(Dt), _e(Dt, t);
  }
  function Zn() {
    Pe(Dt), Pe(Ir), Pe(Rr);
  }
  function hc(e) {
    jn(Rr.current);
    var t = jn(Dt.current), n = xl(t, e.type);
    t !== n && (_e(Ir, e), _e(Dt, n));
  }
  function xs(e) {
    Ir.current === e && (Pe(Dt), Pe(Ir));
  }
  var Ie = en(0);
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
  var ys = [];
  function ws() {
    for (var e = 0; e < ys.length; e++) ys[e]._workInProgressVersionPrimary = null;
    ys.length = 0;
  }
  var Di = je.ReactCurrentDispatcher, ks = je.ReactCurrentBatchConfig, Sn = 0, Re = null, Ue = null, We = null, Ii = !1, Ar = !1, Fr = 0, Bf = 0;
  function qe() {
    throw Error(c(321));
  }
  function js(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Et(e[n], t[n])) return !1;
    return !0;
  }
  function Ss(e, t, n, r, i, s) {
    if (Sn = s, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Di.current = e === null || e.memoizedState === null ? Kf : Gf, e = n(r, i), Ar) {
      s = 0;
      do {
        if (Ar = !1, Fr = 0, 25 <= s) throw Error(c(301));
        s += 1, We = Ue = null, t.updateQueue = null, Di.current = Yf, e = n(r, i);
      } while (Ar);
    }
    if (Di.current = Fi, t = Ue !== null && Ue.next !== null, Sn = 0, We = Ue = Re = null, Ii = !1, t) throw Error(c(300));
    return e;
  }
  function Ns() {
    var e = Fr !== 0;
    return Fr = 0, e;
  }
  function It() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return We === null ? Re.memoizedState = We = e : We = We.next = e, We;
  }
  function wt() {
    if (Ue === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ue.next;
    var t = We === null ? Re.memoizedState : We.next;
    if (t !== null) We = t, Ue = e;
    else {
      if (e === null) throw Error(c(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, We === null ? Re.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function $r(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Es(e) {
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
      var g = u = null, j = null, T = s;
      do {
        var I = T.lane;
        if ((Sn & I) === I) j !== null && (j = j.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var A = {
            lane: I,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          j === null ? (g = j = A, u = r) : j = j.next = A, Re.lanes |= I, Nn |= I;
        }
        T = T.next;
      } while (T !== null && T !== s);
      j === null ? u = r : j.next = g, Et(r, t.memoizedState) || (st = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = j, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        s = i.lane, Re.lanes |= s, Nn |= s, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Cs(e) {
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
  function pc() {
  }
  function mc(e, t) {
    var n = Re, r = wt(), i = t(), s = !Et(r.memoizedState, i);
    if (s && (r.memoizedState = i, st = !0), r = r.queue, bs(xc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, Or(9, vc.bind(null, n, r, i, t), void 0, null), Ve === null) throw Error(c(349));
      (Sn & 30) !== 0 || gc(n, t, i);
    }
    return i;
  }
  function gc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, yc(t) && wc(e);
  }
  function xc(e, t, n) {
    return n(function() {
      yc(t) && wc(e);
    });
  }
  function yc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Et(e, n);
    } catch {
      return !0;
    }
  }
  function wc(e) {
    var t = Ut(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function kc(e) {
    var t = It();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $r, lastRenderedState: e }, t.queue = e, e = e.dispatch = Qf.bind(null, Re, e), [t.memoizedState, e];
  }
  function Or(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function jc() {
    return wt().memoizedState;
  }
  function Ri(e, t, n, r) {
    var i = It();
    Re.flags |= e, i.memoizedState = Or(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ai(e, t, n, r) {
    var i = wt();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (Ue !== null) {
      var u = Ue.memoizedState;
      if (s = u.destroy, r !== null && js(r, u.deps)) {
        i.memoizedState = Or(t, n, s, r);
        return;
      }
    }
    Re.flags |= e, i.memoizedState = Or(1 | t, n, s, r);
  }
  function Sc(e, t) {
    return Ri(8390656, 8, e, t);
  }
  function bs(e, t) {
    return Ai(2048, 8, e, t);
  }
  function Nc(e, t) {
    return Ai(4, 2, e, t);
  }
  function Ec(e, t) {
    return Ai(4, 4, e, t);
  }
  function Cc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function bc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ai(4, 4, Cc.bind(null, t, e), n);
  }
  function _s() {
  }
  function _c(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && js(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Tc(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && js(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function zc(e, t, n) {
    return (Sn & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = n) : (Et(n, t) || (n = sa(), Re.lanes |= n, Nn |= n, e.baseState = !0), t);
  }
  function Wf(e, t) {
    var n = Ce;
    Ce = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = ks.transition;
    ks.transition = {};
    try {
      e(!1), t();
    } finally {
      Ce = n, ks.transition = r;
    }
  }
  function Mc() {
    return wt().memoizedState;
  }
  function Vf(e, t, n) {
    var r = cn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Pc(e)) Lc(t, n);
    else if (n = cc(e, t, n, r), n !== null) {
      var i = nt();
      zt(n, e, r, i), Dc(n, t, r);
    }
  }
  function Qf(e, t, n) {
    var r = cn(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Pc(e)) Lc(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var u = t.lastRenderedState, g = s(u, n);
        if (i.hasEagerState = !0, i.eagerState = g, Et(g, u)) {
          var j = t.interleaved;
          j === null ? (i.next = i, ms(t)) : (i.next = j.next, j.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = cc(e, t, i, r), n !== null && (i = nt(), zt(n, e, r, i), Dc(n, t, r));
    }
  }
  function Pc(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Lc(e, t) {
    Ar = Ii = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Dc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, zl(e, n);
    }
  }
  var Fi = { readContext: yt, useCallback: qe, useContext: qe, useEffect: qe, useImperativeHandle: qe, useInsertionEffect: qe, useLayoutEffect: qe, useMemo: qe, useReducer: qe, useRef: qe, useState: qe, useDebugValue: qe, useDeferredValue: qe, useTransition: qe, useMutableSource: qe, useSyncExternalStore: qe, useId: qe, unstable_isNewReconciler: !1 }, Kf = { readContext: yt, useCallback: function(e, t) {
    return It().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: Sc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ri(
      4194308,
      4,
      Cc.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Vf.bind(null, Re, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = It();
    return e = { current: e }, t.memoizedState = e;
  }, useState: kc, useDebugValue: _s, useDeferredValue: function(e) {
    return It().memoizedState = e;
  }, useTransition: function() {
    var e = kc(!1), t = e[0];
    return e = Wf.bind(null, e[1]), It().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Re, i = It();
    if (De) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else {
      if (n = t(), Ve === null) throw Error(c(349));
      (Sn & 30) !== 0 || gc(r, t, n);
    }
    i.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return i.queue = s, Sc(xc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Or(9, vc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = It(), t = Ve.identifierPrefix;
    if (De) {
      var n = Ht, r = Ot;
      n = (r & ~(1 << 32 - Nt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Fr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Bf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Gf = {
    readContext: yt,
    useCallback: _c,
    useContext: yt,
    useEffect: bs,
    useImperativeHandle: bc,
    useInsertionEffect: Nc,
    useLayoutEffect: Ec,
    useMemo: Tc,
    useReducer: Es,
    useRef: jc,
    useState: function() {
      return Es($r);
    },
    useDebugValue: _s,
    useDeferredValue: function(e) {
      var t = wt();
      return zc(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = Es($r)[0], t = wt().memoizedState;
      return [e, t];
    },
    useMutableSource: pc,
    useSyncExternalStore: mc,
    useId: Mc,
    unstable_isNewReconciler: !1
  }, Yf = { readContext: yt, useCallback: _c, useContext: yt, useEffect: bs, useImperativeHandle: bc, useInsertionEffect: Nc, useLayoutEffect: Ec, useMemo: Tc, useReducer: Cs, useRef: jc, useState: function() {
    return Cs($r);
  }, useDebugValue: _s, useDeferredValue: function(e) {
    var t = wt();
    return Ue === null ? t.memoizedState = e : zc(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = Cs($r)[0], t = wt().memoizedState;
    return [e, t];
  }, useMutableSource: pc, useSyncExternalStore: mc, useId: Mc, unstable_isNewReconciler: !1 };
  function bt(e, t) {
    if (e && e.defaultProps) {
      t = B({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ts(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : B({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var $i = { isMounted: function(e) {
    return (e = e._reactInternals) ? gn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = cn(e), s = Bt(r, i);
    s.payload = t, n != null && (s.callback = n), t = ln(e, s, i), t !== null && (zt(t, e, i, r), Mi(t, e, i));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = nt(), i = cn(e), s = Bt(r, i);
    s.tag = 1, s.payload = t, n != null && (s.callback = n), t = ln(e, s, i), t !== null && (zt(t, e, i, r), Mi(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = nt(), r = cn(e), i = Bt(n, r);
    i.tag = 2, t != null && (i.callback = t), t = ln(e, i, r), t !== null && (zt(t, e, r, n), Mi(t, e, r));
  } };
  function Ic(e, t, n, r, i, s, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, u) : t.prototype && t.prototype.isPureReactComponent ? !Cr(n, r) || !Cr(i, s) : !0;
  }
  function Rc(e, t, n) {
    var r = !1, i = tn, s = t.contextType;
    return typeof s == "object" && s !== null ? s = yt(s) : (i = lt(t) ? xn : Ze.current, r = t.contextTypes, s = (r = r != null) ? Wn(e, i) : tn), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $i, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function Ac(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $i.enqueueReplaceState(t, t.state, null);
  }
  function zs(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, gs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = yt(s) : (s = lt(t) ? xn : Ze.current, i.context = Wn(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ts(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && $i.enqueueReplaceState(i, i.state, null), Pi(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function qn(e, t) {
    try {
      var n = "", r = t;
      do
        n += G(r), r = r.return;
      while (r);
      var i = n;
    } catch (s) {
      i = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function Ms(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ps(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Xf = typeof WeakMap == "function" ? WeakMap : Map;
  function Fc(e, t, n) {
    n = Bt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Qi || (Qi = !0, Ks = r), Ps(e, t);
    }, n;
  }
  function $c(e, t, n) {
    n = Bt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      n.payload = function() {
        return r(i);
      }, n.callback = function() {
        Ps(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
      Ps(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Oc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Xf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = uh.bind(null, e, t, n), t.then(e, e));
  }
  function Hc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Uc(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Bt(-1, 1), t.tag = 2, ln(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Zf = je.ReactCurrentOwner, st = !1;
  function tt(e, t, n, r) {
    t.child = e === null ? ac(t, null, n, r) : Gn(t, e.child, n, r);
  }
  function Bc(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return Xn(t, i), r = Ss(e, t, n, r, s, i), n = Ns(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (De && n && ss(t), t.flags |= 1, tt(e, t, r, i), t.child);
  }
  function Wc(e, t, n, r, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !eo(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Vc(e, t, s, r, i)) : (e = qi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & i) === 0) {
      var u = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Cr, n(u, r) && e.ref === t.ref) return Wt(e, t, i);
    }
    return t.flags |= 1, e = dn(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Vc(e, t, n, r, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Cr(s, r) && e.ref === t.ref) if (st = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Wt(e, t, i);
    }
    return Ls(e, t, n, r, i);
  }
  function Qc(e, t, n) {
    var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(er, ht), ht |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(er, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, _e(er, ht), ht |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, _e(er, ht), ht |= r;
    return tt(e, t, i, n), t.child;
  }
  function Kc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ls(e, t, n, r, i) {
    var s = lt(n) ? xn : Ze.current;
    return s = Wn(t, s), Xn(t, i), n = Ss(e, t, n, r, s, i), r = Ns(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (De && r && ss(t), t.flags |= 1, tt(e, t, n, i), t.child);
  }
  function Gc(e, t, n, r, i) {
    if (lt(n)) {
      var s = !0;
      Si(t);
    } else s = !1;
    if (Xn(t, i), t.stateNode === null) Hi(e, t), Rc(t, n, r), zs(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, g = t.memoizedProps;
      u.props = g;
      var j = u.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = yt(T) : (T = lt(n) ? xn : Ze.current, T = Wn(t, T));
      var I = n.getDerivedStateFromProps, A = typeof I == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      A || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g !== r || j !== T) && Ac(t, u, r, T), rn = !1;
      var D = t.memoizedState;
      u.state = D, Pi(t, r, u, i), j = t.memoizedState, g !== r || D !== j || it.current || rn ? (typeof I == "function" && (Ts(t, n, I, r), j = t.memoizedState), (g = rn || Ic(t, n, g, r, D, j, T)) ? (A || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = j), u.props = r, u.state = j, u.context = T, r = g) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, uc(e, t), g = t.memoizedProps, T = t.type === t.elementType ? g : bt(t.type, g), u.props = T, A = t.pendingProps, D = u.context, j = n.contextType, typeof j == "object" && j !== null ? j = yt(j) : (j = lt(n) ? xn : Ze.current, j = Wn(t, j));
      var W = n.getDerivedStateFromProps;
      (I = typeof W == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g !== A || D !== j) && Ac(t, u, r, j), rn = !1, D = t.memoizedState, u.state = D, Pi(t, r, u, i);
      var X = t.memoizedState;
      g !== A || D !== X || it.current || rn ? (typeof W == "function" && (Ts(t, n, W, r), X = t.memoizedState), (T = rn || Ic(t, n, T, r, D, X, j) || !1) ? (I || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, X, j), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, X, j)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || g === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = X), u.props = r, u.state = X, u.context = j, r = T) : (typeof u.componentDidUpdate != "function" || g === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Ds(e, t, n, r, s, i);
  }
  function Ds(e, t, n, r, i, s) {
    Kc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && Ja(t, n, !1), Wt(e, t, s);
    r = t.stateNode, Zf.current = t;
    var g = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Gn(t, e.child, null, s), t.child = Gn(t, null, g, s)) : tt(e, t, g, s), t.memoizedState = r.state, i && Ja(t, n, !0), t.child;
  }
  function Yc(e) {
    var t = e.stateNode;
    t.pendingContext ? Za(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Za(e, t.context, !1), vs(e, t.containerInfo);
  }
  function Xc(e, t, n, r, i) {
    return Kn(), us(i), t.flags |= 256, tt(e, t, n, r), t.child;
  }
  var Is = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Rs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Zc(e, t, n) {
    var r = t.pendingProps, i = Ie.current, s = !1, u = (t.flags & 128) !== 0, g;
    if ((g = u) || (g = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), g ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), _e(Ie, i & 1), e === null)
      return cs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = u) : s = Ji(u, r, 0, null), e = _n(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Rs(n), t.memoizedState = Is, e) : As(t, u));
    if (i = e.memoizedState, i !== null && (g = i.dehydrated, g !== null)) return qf(e, t, u, r, g, i, n);
    if (s) {
      s = r.fallback, u = t.mode, i = e.child, g = i.sibling;
      var j = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = j, t.deletions = null) : (r = dn(i, j), r.subtreeFlags = i.subtreeFlags & 14680064), g !== null ? s = dn(g, s) : (s = _n(s, u, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, u = e.child.memoizedState, u = u === null ? Rs(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, s.memoizedState = u, s.childLanes = e.childLanes & ~n, t.memoizedState = Is, r;
    }
    return s = e.child, e = s.sibling, r = dn(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function As(e, t) {
    return t = Ji({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Oi(e, t, n, r) {
    return r !== null && us(r), Gn(t, e.child, null, n), e = As(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function qf(e, t, n, r, i, s, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ms(Error(c(422))), Oi(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Ji({ mode: "visible", children: r.children }, i, 0, null), s = _n(s, i, u, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Gn(t, e.child, null, u), t.child.memoizedState = Rs(u), t.memoizedState = Is, s);
    if ((t.mode & 1) === 0) return Oi(e, t, u, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var g = r.dgst;
      return r = g, s = Error(c(419)), r = Ms(s, r, void 0), Oi(e, t, u, r);
    }
    if (g = (u & e.childLanes) !== 0, st || g) {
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
      return Js(), r = Ms(Error(c(421))), Oi(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = dh.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, ft = Jt(i.nextSibling), dt = t, De = !0, Ct = null, e !== null && (vt[xt++] = Ot, vt[xt++] = Ht, vt[xt++] = yn, Ot = e.id, Ht = e.overflow, yn = t), t = As(t, r.children), t.flags |= 4096, t);
  }
  function qc(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ps(e.return, t, n);
  }
  function Fs(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
  }
  function Jc(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, s = r.tail;
    if (tt(e, t, r.children, n), r = Ie.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && qc(e, n, t);
        else if (e.tag === 19) qc(e, n, t);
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
    if (_e(Ie, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && Li(e) === null && (i = n), n = n.sibling;
        n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Fs(t, !1, i, n, s);
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && Li(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = n, n = i, i = e;
        }
        Fs(t, !0, n, null, s);
        break;
      case "together":
        Fs(t, !1, null, null, void 0);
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
      for (e = t.child, n = dn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Jf(e, t, n) {
    switch (t.tag) {
      case 3:
        Yc(t), Kn();
        break;
      case 5:
        hc(t);
        break;
      case 1:
        lt(t.type) && Si(t);
        break;
      case 4:
        vs(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        _e(Ti, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (_e(Ie, Ie.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Zc(e, t, n) : (_e(Ie, Ie.current & 1), e = Wt(e, t, n), e !== null ? e.sibling : null);
        _e(Ie, Ie.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Jc(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), _e(Ie, Ie.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Qc(e, t, n);
    }
    return Wt(e, t, n);
  }
  var eu, $s, tu, nu;
  eu = function(e, t) {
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
  }, $s = function() {
  }, tu = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, jn(Dt.current);
      var s = null;
      switch (n) {
        case "input":
          i = H(e, i), r = H(e, r), s = [];
          break;
        case "select":
          i = B({}, i, { value: void 0 }), r = B({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          i = vl(e, i), r = vl(e, r), s = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = wi);
      }
      yl(n, r);
      var u;
      n = null;
      for (T in i) if (!r.hasOwnProperty(T) && i.hasOwnProperty(T) && i[T] != null) if (T === "style") {
        var g = i[T];
        for (u in g) g.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (d.hasOwnProperty(T) ? s || (s = []) : (s = s || []).push(T, null));
      for (T in r) {
        var j = r[T];
        if (g = i != null ? i[T] : void 0, r.hasOwnProperty(T) && j !== g && (j != null || g != null)) if (T === "style") if (g) {
          for (u in g) !g.hasOwnProperty(u) || j && j.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in j) j.hasOwnProperty(u) && g[u] !== j[u] && (n || (n = {}), n[u] = j[u]);
        } else n || (s || (s = []), s.push(
          T,
          n
        )), n = j;
        else T === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, g = g ? g.__html : void 0, j != null && g !== j && (s = s || []).push(T, j)) : T === "children" ? typeof j != "string" && typeof j != "number" || (s = s || []).push(T, "" + j) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (d.hasOwnProperty(T) ? (j != null && T === "onScroll" && Me("scroll", e), s || g === j || (s = [])) : (s = s || []).push(T, j));
      }
      n && (s = s || []).push("style", n);
      var T = s;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, nu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Hr(e, t) {
    if (!De) switch (e.tailMode) {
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
  function eh(e, t, n) {
    var r = t.pendingProps;
    switch (os(t), t.tag) {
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
        return r = t.stateNode, Zn(), Pe(it), Pe(Ze), ws(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ct !== null && (Xs(Ct), Ct = null))), $s(e, t), Je(t), null;
      case 5:
        xs(t);
        var i = jn(Rr.current);
        if (n = t.type, e !== null && t.stateNode != null) tu(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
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
                Me("cancel", r), Me("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Me("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < _r.length; i++) Me(_r[i], r);
                break;
              case "source":
                Me("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Me(
                  "error",
                  r
                ), Me("load", r);
                break;
              case "details":
                Me("toggle", r);
                break;
              case "input":
                ge(r, s), Me("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, Me("invalid", r);
                break;
              case "textarea":
                $o(r, s), Me("invalid", r);
            }
            yl(n, s), i = null;
            for (var u in s) if (s.hasOwnProperty(u)) {
              var g = s[u];
              u === "children" ? typeof g == "string" ? r.textContent !== g && (s.suppressHydrationWarning !== !0 && yi(r.textContent, g, e), i = ["children", g]) : typeof g == "number" && r.textContent !== "" + g && (s.suppressHydrationWarning !== !0 && yi(
                r.textContent,
                g,
                e
              ), i = ["children", "" + g]) : d.hasOwnProperty(u) && g != null && u === "onScroll" && Me("scroll", r);
            }
            switch (n) {
              case "input":
                ze(r), gt(r, s, !0);
                break;
              case "textarea":
                ze(r), Ho(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = wi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Uo(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Lt] = t, e[Mr] = r, eu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = wl(n, r), n) {
                case "dialog":
                  Me("cancel", e), Me("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Me("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < _r.length; i++) Me(_r[i], e);
                  i = r;
                  break;
                case "source":
                  Me("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Me(
                    "error",
                    e
                  ), Me("load", e), i = r;
                  break;
                case "details":
                  Me("toggle", e), i = r;
                  break;
                case "input":
                  ge(e, r), i = H(e, r), Me("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = B({}, r, { value: void 0 }), Me("invalid", e);
                  break;
                case "textarea":
                  $o(e, r), i = vl(e, r), Me("invalid", e);
                  break;
                default:
                  i = r;
              }
              yl(n, i), g = i;
              for (s in g) if (g.hasOwnProperty(s)) {
                var j = g[s];
                s === "style" ? Vo(e, j) : s === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && Bo(e, j)) : s === "children" ? typeof j == "string" ? (n !== "textarea" || j !== "") && cr(e, j) : typeof j == "number" && cr(e, "" + j) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (d.hasOwnProperty(s) ? j != null && s === "onScroll" && Me("scroll", e) : j != null && Ne(e, s, j, u));
              }
              switch (n) {
                case "input":
                  ze(e), gt(e, r, !1);
                  break;
                case "textarea":
                  ze(e), Ho(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ae(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? Pn(e, !!r.multiple, s, !1) : r.defaultValue != null && Pn(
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
        if (e && t.stateNode != null) nu(e, t, e.memoizedProps, r);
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
        if (Pe(Ie), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (De && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) lc(), Kn(), t.flags |= 98560, s = !1;
          else if (s = bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(c(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(c(317));
              s[Lt] = t;
            } else Kn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), s = !1;
          } else Ct !== null && (Xs(Ct), Ct = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ie.current & 1) !== 0 ? Be === 0 && (Be = 3) : Js())), t.updateQueue !== null && (t.flags |= 4), Je(t), null);
      case 4:
        return Zn(), $s(e, t), e === null && Tr(t.stateNode.containerInfo), Je(t), null;
      case 10:
        return hs(t.type._context), Je(t), null;
      case 17:
        return lt(t.type) && ji(), Je(t), null;
      case 19:
        if (Pe(Ie), s = t.memoizedState, s === null) return Je(t), null;
        if (r = (t.flags & 128) !== 0, u = s.rendering, u === null) if (r) Hr(s, !1);
        else {
          if (Be !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = Li(e), u !== null) {
              for (t.flags |= 128, Hr(s, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, u = s.alternate, u === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = u.childLanes, s.lanes = u.lanes, s.child = u.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = u.memoizedProps, s.memoizedState = u.memoizedState, s.updateQueue = u.updateQueue, s.type = u.type, e = u.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return _e(Ie, Ie.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && $e() > tr && (t.flags |= 128, r = !0, Hr(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Li(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hr(s, !0), s.tail === null && s.tailMode === "hidden" && !u.alternate && !De) return Je(t), null;
          } else 2 * $e() - s.renderingStartTime > tr && n !== 1073741824 && (t.flags |= 128, r = !0, Hr(s, !1), t.lanes = 4194304);
          s.isBackwards ? (u.sibling = t.child, t.child = u) : (n = s.last, n !== null ? n.sibling = u : t.child = u, s.last = u);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = $e(), t.sibling = null, n = Ie.current, _e(Ie, r ? n & 1 | 2 : n & 1), t) : (Je(t), null);
      case 22:
      case 23:
        return qs(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function th(e, t) {
    switch (os(t), t.tag) {
      case 1:
        return lt(t.type) && ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zn(), Pe(it), Pe(Ze), ws(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return xs(t), null;
      case 13:
        if (Pe(Ie), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(c(340));
          Kn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Pe(Ie), null;
      case 4:
        return Zn(), null;
      case 10:
        return hs(t.type._context), null;
      case 22:
      case 23:
        return qs(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Ui = !1, et = !1, nh = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Jn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ae(e, t, r);
    }
    else n.current = null;
  }
  function Os(e, t, n) {
    try {
      n();
    } catch (r) {
      Ae(e, t, r);
    }
  }
  var ru = !1;
  function rh(e, t) {
    if (ql = ai, e = Ia(), Wl(e)) {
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
          var u = 0, g = -1, j = -1, T = 0, I = 0, A = e, D = null;
          t: for (; ; ) {
            for (var W; A !== n || i !== 0 && A.nodeType !== 3 || (g = u + i), A !== s || r !== 0 && A.nodeType !== 3 || (j = u + r), A.nodeType === 3 && (u += A.nodeValue.length), (W = A.firstChild) !== null; )
              D = A, A = W;
            for (; ; ) {
              if (A === e) break t;
              if (D === n && ++T === i && (g = u), D === s && ++I === r && (j = u), (W = A.nextSibling) !== null) break;
              A = D, D = A.parentNode;
            }
            A = W;
          }
          n = g === -1 || j === -1 ? null : { start: g, end: j };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Jl = { focusedElem: e, selectionRange: n }, ai = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
    else for (; K !== null; ) {
      t = K;
      try {
        var X = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (X !== null) {
              var q = X.memoizedProps, Oe = X.memoizedState, E = t.stateNode, S = E.getSnapshotBeforeUpdate(t.elementType === t.type ? q : bt(t.type, q), Oe);
              E.__reactInternalSnapshotBeforeUpdate = S;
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
        Ae(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return X = ru, ru = !1, X;
  }
  function Ur(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var s = i.destroy;
          i.destroy = void 0, s !== void 0 && Os(t, n, s);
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
  function Hs(e) {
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
  function iu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, iu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Mr], delete t[rs], delete t[$f], delete t[Of])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function su(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || lu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Us(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = wi));
    else if (r !== 4 && (e = e.child, e !== null)) for (Us(e, t, n), e = e.sibling; e !== null; ) Us(e, t, n), e = e.sibling;
  }
  function Bs(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Bs(e, t, n), e = e.sibling; e !== null; ) Bs(e, t, n), e = e.sibling;
  }
  var Ke = null, _t = !1;
  function sn(e, t, n) {
    for (n = n.child; n !== null; ) ou(e, t, n), n = n.sibling;
  }
  function ou(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(ni, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        et || Jn(n, t);
      case 6:
        var r = Ke, i = _t;
        Ke = null, sn(e, t, n), Ke = r, _t = i, Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ke.removeChild(n.stateNode));
        break;
      case 18:
        Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? ns(e.parentNode, n) : e.nodeType === 1 && ns(e, n), wr(e)) : ns(Ke, n.stateNode));
        break;
      case 4:
        r = Ke, i = _t, Ke = n.stateNode.containerInfo, _t = !0, sn(e, t, n), Ke = r, _t = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!et && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var s = i, u = s.destroy;
            s = s.tag, u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && Os(n, t, u), i = i.next;
          } while (i !== r);
        }
        sn(e, t, n);
        break;
      case 1:
        if (!et && (Jn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (g) {
          Ae(n, t, g);
        }
        sn(e, t, n);
        break;
      case 21:
        sn(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (et = (r = et) || n.memoizedState !== null, sn(e, t, n), et = r) : sn(e, t, n);
        break;
      default:
        sn(e, t, n);
    }
  }
  function au(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new nh()), t.forEach(function(r) {
        var i = fh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      });
    }
  }
  function Tt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var s = e, u = t, g = u;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 5:
              Ke = g.stateNode, _t = !1;
              break e;
            case 3:
              Ke = g.stateNode.containerInfo, _t = !0;
              break e;
            case 4:
              Ke = g.stateNode.containerInfo, _t = !0;
              break e;
          }
          g = g.return;
        }
        if (Ke === null) throw Error(c(160));
        ou(s, u, i), Ke = null, _t = !1;
        var j = i.alternate;
        j !== null && (j.return = null), i.return = null;
      } catch (T) {
        Ae(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) cu(t, e), t = t.sibling;
  }
  function cu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Tt(t, e), Rt(e), r & 4) {
          try {
            Ur(3, e, e.return), Bi(3, e);
          } catch (q) {
            Ae(e, e.return, q);
          }
          try {
            Ur(5, e, e.return);
          } catch (q) {
            Ae(e, e.return, q);
          }
        }
        break;
      case 1:
        Tt(t, e), Rt(e), r & 512 && n !== null && Jn(n, n.return);
        break;
      case 5:
        if (Tt(t, e), Rt(e), r & 512 && n !== null && Jn(n, n.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            cr(i, "");
          } catch (q) {
            Ae(e, e.return, q);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var s = e.memoizedProps, u = n !== null ? n.memoizedProps : s, g = e.type, j = e.updateQueue;
          if (e.updateQueue = null, j !== null) try {
            g === "input" && s.type === "radio" && s.name != null && be(i, s), wl(g, u);
            var T = wl(g, s);
            for (u = 0; u < j.length; u += 2) {
              var I = j[u], A = j[u + 1];
              I === "style" ? Vo(i, A) : I === "dangerouslySetInnerHTML" ? Bo(i, A) : I === "children" ? cr(i, A) : Ne(i, I, A, T);
            }
            switch (g) {
              case "input":
                we(i, s);
                break;
              case "textarea":
                Oo(i, s);
                break;
              case "select":
                var D = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var W = s.value;
                W != null ? Pn(i, !!s.multiple, W, !1) : D !== !!s.multiple && (s.defaultValue != null ? Pn(
                  i,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : Pn(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[Mr] = s;
          } catch (q) {
            Ae(e, e.return, q);
          }
        }
        break;
      case 6:
        if (Tt(t, e), Rt(e), r & 4) {
          if (e.stateNode === null) throw Error(c(162));
          i = e.stateNode, s = e.memoizedProps;
          try {
            i.nodeValue = s;
          } catch (q) {
            Ae(e, e.return, q);
          }
        }
        break;
      case 3:
        if (Tt(t, e), Rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          wr(t.containerInfo);
        } catch (q) {
          Ae(e, e.return, q);
        }
        break;
      case 4:
        Tt(t, e), Rt(e);
        break;
      case 13:
        Tt(t, e), Rt(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Qs = $e())), r & 4 && au(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (et = (T = et) || I, Tt(t, e), et = T) : Tt(t, e), Rt(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !I && (e.mode & 1) !== 0) for (K = e, I = e.child; I !== null; ) {
            for (A = K = I; K !== null; ) {
              switch (D = K, W = D.child, D.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ur(4, D, D.return);
                  break;
                case 1:
                  Jn(D, D.return);
                  var X = D.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    r = D, n = D.return;
                    try {
                      t = r, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (q) {
                      Ae(r, n, q);
                    }
                  }
                  break;
                case 5:
                  Jn(D, D.return);
                  break;
                case 22:
                  if (D.memoizedState !== null) {
                    fu(A);
                    continue;
                  }
              }
              W !== null ? (W.return = D, K = W) : fu(A);
            }
            I = I.sibling;
          }
          e: for (I = null, A = e; ; ) {
            if (A.tag === 5) {
              if (I === null) {
                I = A;
                try {
                  i = A.stateNode, T ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (g = A.stateNode, j = A.memoizedProps.style, u = j != null && j.hasOwnProperty("display") ? j.display : null, g.style.display = Wo("display", u));
                } catch (q) {
                  Ae(e, e.return, q);
                }
              }
            } else if (A.tag === 6) {
              if (I === null) try {
                A.stateNode.nodeValue = T ? "" : A.memoizedProps;
              } catch (q) {
                Ae(e, e.return, q);
              }
            } else if ((A.tag !== 22 && A.tag !== 23 || A.memoizedState === null || A === e) && A.child !== null) {
              A.child.return = A, A = A.child;
              continue;
            }
            if (A === e) break e;
            for (; A.sibling === null; ) {
              if (A.return === null || A.return === e) break e;
              I === A && (I = null), A = A.return;
            }
            I === A && (I = null), A.sibling.return = A.return, A = A.sibling;
          }
        }
        break;
      case 19:
        Tt(t, e), Rt(e), r & 4 && au(e);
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
            if (lu(n)) {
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
            var s = su(e);
            Bs(e, s, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, g = su(e);
            Us(e, g, u);
            break;
          default:
            throw Error(c(161));
        }
      } catch (j) {
        Ae(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function ih(e, t, n) {
    K = e, uu(e);
  }
  function uu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var i = K, s = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || Ui;
        if (!u) {
          var g = i.alternate, j = g !== null && g.memoizedState !== null || et;
          g = Ui;
          var T = et;
          if (Ui = u, (et = j) && !T) for (K = i; K !== null; ) u = K, j = u.child, u.tag === 22 && u.memoizedState !== null ? hu(i) : j !== null ? (j.return = u, K = j) : hu(i);
          for (; s !== null; ) K = s, uu(s), s = s.sibling;
          K = i, Ui = g, et = T;
        }
        du(e);
      } else (i.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = i, K = s) : du(e);
    }
  }
  function du(e) {
    for (; K !== null; ) {
      var t = K;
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
              s !== null && fc(t, s, r);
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
                fc(t, u, n);
              }
              break;
            case 5:
              var g = t.stateNode;
              if (n === null && t.flags & 4) {
                n = g;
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
                  var I = T.memoizedState;
                  if (I !== null) {
                    var A = I.dehydrated;
                    A !== null && wr(A);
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
          et || t.flags & 512 && Hs(t);
        } catch (D) {
          Ae(t, t.return, D);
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
  function fu(e) {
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
  function hu(e) {
    for (; K !== null; ) {
      var t = K;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Bi(4, t);
            } catch (j) {
              Ae(t, n, j);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (j) {
                Ae(t, i, j);
              }
            }
            var s = t.return;
            try {
              Hs(t);
            } catch (j) {
              Ae(t, s, j);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Hs(t);
            } catch (j) {
              Ae(t, u, j);
            }
        }
      } catch (j) {
        Ae(t, t.return, j);
      }
      if (t === e) {
        K = null;
        break;
      }
      var g = t.sibling;
      if (g !== null) {
        g.return = t.return, K = g;
        break;
      }
      K = t.return;
    }
  }
  var lh = Math.ceil, Wi = je.ReactCurrentDispatcher, Ws = je.ReactCurrentOwner, kt = je.ReactCurrentBatchConfig, ke = 0, Ve = null, He = null, Ge = 0, ht = 0, er = en(0), Be = 0, Br = null, Nn = 0, Vi = 0, Vs = 0, Wr = null, ot = null, Qs = 0, tr = 1 / 0, Vt = null, Qi = !1, Ks = null, on = null, Ki = !1, an = null, Gi = 0, Vr = 0, Gs = null, Yi = -1, Xi = 0;
  function nt() {
    return (ke & 6) !== 0 ? $e() : Yi !== -1 ? Yi : Yi = $e();
  }
  function cn(e) {
    return (e.mode & 1) === 0 ? 1 : (ke & 2) !== 0 && Ge !== 0 ? Ge & -Ge : Uf.transition !== null ? (Xi === 0 && (Xi = sa()), Xi) : (e = Ce, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ma(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Vr) throw Vr = 0, Gs = null, Error(c(185));
    mr(e, n, r), ((ke & 2) === 0 || e !== Ve) && (e === Ve && ((ke & 2) === 0 && (Vi |= n), Be === 4 && un(e, Ge)), at(e, r), n === 1 && ke === 0 && (t.mode & 1) === 0 && (tr = $e() + 500, Ni && nn()));
  }
  function at(e, t) {
    var n = e.callbackNode;
    Hd(e, t);
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) n !== null && ra(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && ra(n), t === 1) e.tag === 0 ? Hf(mu.bind(null, e)) : ec(mu.bind(null, e)), Af(function() {
        (ke & 6) === 0 && nn();
      }), n = null;
      else {
        switch (oa(r)) {
          case 1:
            n = bl;
            break;
          case 4:
            n = ia;
            break;
          case 16:
            n = ti;
            break;
          case 536870912:
            n = la;
            break;
          default:
            n = ti;
        }
        n = Su(n, pu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function pu(e, t) {
    if (Yi = -1, Xi = 0, (ke & 6) !== 0) throw Error(c(327));
    var n = e.callbackNode;
    if (nr() && e.callbackNode !== n) return null;
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Zi(e, r);
    else {
      t = r;
      var i = ke;
      ke |= 2;
      var s = vu();
      (Ve !== e || Ge !== t) && (Vt = null, tr = $e() + 500, Cn(e, t));
      do
        try {
          ah();
          break;
        } catch (g) {
          gu(e, g);
        }
      while (!0);
      fs(), Wi.current = s, ke = i, He !== null ? t = 0 : (Ve = null, Ge = 0, t = Be);
    }
    if (t !== 0) {
      if (t === 2 && (i = _l(e), i !== 0 && (r = i, t = Ys(e, i))), t === 1) throw n = Br, Cn(e, 0), un(e, r), at(e, $e()), n;
      if (t === 6) un(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !sh(i) && (t = Zi(e, r), t === 2 && (s = _l(e), s !== 0 && (r = s, t = Ys(e, s))), t === 1)) throw n = Br, Cn(e, 0), un(e, r), at(e, $e()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(c(345));
          case 2:
            bn(e, ot, Vt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Qs + 500 - $e(), 10 < t)) {
              if (li(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                nt(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = ts(bn.bind(null, e, ot, Vt), t);
              break;
            }
            bn(e, ot, Vt);
            break;
          case 4:
            if (un(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var u = 31 - Nt(r);
              s = 1 << u, u = t[u], u > i && (i = u), r &= ~s;
            }
            if (r = i, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * lh(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = ts(bn.bind(null, e, ot, Vt), r);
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
    return at(e, $e()), e.callbackNode === n ? pu.bind(null, e) : null;
  }
  function Ys(e, t) {
    var n = Wr;
    return e.current.memoizedState.isDehydrated && (Cn(e, t).flags |= 256), e = Zi(e, t), e !== 2 && (t = ot, ot = n, t !== null && Xs(t)), e;
  }
  function Xs(e) {
    ot === null ? ot = e : ot.push.apply(ot, e);
  }
  function sh(e) {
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
  function un(e, t) {
    for (t &= ~Vs, t &= ~Vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Nt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function mu(e) {
    if ((ke & 6) !== 0) throw Error(c(327));
    nr();
    var t = li(e, 0);
    if ((t & 1) === 0) return at(e, $e()), null;
    var n = Zi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = _l(e);
      r !== 0 && (t = r, n = Ys(e, r));
    }
    if (n === 1) throw n = Br, Cn(e, 0), un(e, t), at(e, $e()), n;
    if (n === 6) throw Error(c(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, bn(e, ot, Vt), at(e, $e()), null;
  }
  function Zs(e, t) {
    var n = ke;
    ke |= 1;
    try {
      return e(t);
    } finally {
      ke = n, ke === 0 && (tr = $e() + 500, Ni && nn());
    }
  }
  function En(e) {
    an !== null && an.tag === 0 && (ke & 6) === 0 && nr();
    var t = ke;
    ke |= 1;
    var n = kt.transition, r = Ce;
    try {
      if (kt.transition = null, Ce = 1, e) return e();
    } finally {
      Ce = r, kt.transition = n, ke = t, (ke & 6) === 0 && nn();
    }
  }
  function qs() {
    ht = er.current, Pe(er);
  }
  function Cn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Rf(n)), He !== null) for (n = He.return; n !== null; ) {
      var r = n;
      switch (os(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && ji();
          break;
        case 3:
          Zn(), Pe(it), Pe(Ze), ws();
          break;
        case 5:
          xs(r);
          break;
        case 4:
          Zn();
          break;
        case 13:
          Pe(Ie);
          break;
        case 19:
          Pe(Ie);
          break;
        case 10:
          hs(r.type._context);
          break;
        case 22:
        case 23:
          qs();
      }
      n = n.return;
    }
    if (Ve = e, He = e = dn(e.current, null), Ge = ht = t, Be = 0, Br = null, Vs = Vi = Nn = 0, ot = Wr = null, kn !== null) {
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
  function gu(e, t) {
    do {
      var n = He;
      try {
        if (fs(), Di.current = Fi, Ii) {
          for (var r = Re.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Ii = !1;
        }
        if (Sn = 0, We = Ue = Re = null, Ar = !1, Fr = 0, Ws.current = null, n === null || n.return === null) {
          Be = 1, Br = t, He = null;
          break;
        }
        e: {
          var s = e, u = n.return, g = n, j = t;
          if (t = Ge, g.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
            var T = j, I = g, A = I.tag;
            if ((I.mode & 1) === 0 && (A === 0 || A === 11 || A === 15)) {
              var D = I.alternate;
              D ? (I.updateQueue = D.updateQueue, I.memoizedState = D.memoizedState, I.lanes = D.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var W = Hc(u);
            if (W !== null) {
              W.flags &= -257, Uc(W, u, g, s, t), W.mode & 1 && Oc(s, T, t), t = W, j = T;
              var X = t.updateQueue;
              if (X === null) {
                var q = /* @__PURE__ */ new Set();
                q.add(j), t.updateQueue = q;
              } else X.add(j);
              break e;
            } else {
              if ((t & 1) === 0) {
                Oc(s, T, t), Js();
                break e;
              }
              j = Error(c(426));
            }
          } else if (De && g.mode & 1) {
            var Oe = Hc(u);
            if (Oe !== null) {
              (Oe.flags & 65536) === 0 && (Oe.flags |= 256), Uc(Oe, u, g, s, t), us(qn(j, g));
              break e;
            }
          }
          s = j = qn(j, g), Be !== 4 && (Be = 2), Wr === null ? Wr = [s] : Wr.push(s), s = u;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var E = Fc(s, j, t);
                dc(s, E);
                break e;
              case 1:
                g = j;
                var S = s.type, b = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof S.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (on === null || !on.has(b)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var $ = $c(s, g, t);
                  dc(s, $);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        yu(n);
      } catch (ee) {
        t = ee, He === n && n !== null && (He = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function vu() {
    var e = Wi.current;
    return Wi.current = Fi, e === null ? Fi : e;
  }
  function Js() {
    (Be === 0 || Be === 3 || Be === 2) && (Be = 4), Ve === null || (Nn & 268435455) === 0 && (Vi & 268435455) === 0 || un(Ve, Ge);
  }
  function Zi(e, t) {
    var n = ke;
    ke |= 2;
    var r = vu();
    (Ve !== e || Ge !== t) && (Vt = null, Cn(e, t));
    do
      try {
        oh();
        break;
      } catch (i) {
        gu(e, i);
      }
    while (!0);
    if (fs(), ke = n, Wi.current = r, He !== null) throw Error(c(261));
    return Ve = null, Ge = 0, Be;
  }
  function oh() {
    for (; He !== null; ) xu(He);
  }
  function ah() {
    for (; He !== null && !Pd(); ) xu(He);
  }
  function xu(e) {
    var t = ju(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? yu(e) : He = t, Ws.current = null;
  }
  function yu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = eh(n, t, ht), n !== null) {
          He = n;
          return;
        }
      } else {
        if (n = th(n, t), n !== null) {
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
    var r = Ce, i = kt.transition;
    try {
      kt.transition = null, Ce = 1, ch(e, t, n, r);
    } finally {
      kt.transition = i, Ce = r;
    }
    return null;
  }
  function ch(e, t, n, r) {
    do
      nr();
    while (an !== null);
    if ((ke & 6) !== 0) throw Error(c(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(c(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Ud(e, s), e === Ve && (He = Ve = null, Ge = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ki || (Ki = !0, Su(ti, function() {
      return nr(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = kt.transition, kt.transition = null;
      var u = Ce;
      Ce = 1;
      var g = ke;
      ke |= 4, Ws.current = null, rh(e, n), cu(n, e), Tf(Jl), ai = !!ql, Jl = ql = null, e.current = n, ih(n), Ld(), ke = g, Ce = u, kt.transition = s;
    } else e.current = n;
    if (Ki && (Ki = !1, an = e, Gi = i), s = e.pendingLanes, s === 0 && (on = null), Rd(n.stateNode), at(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Qi) throw Qi = !1, e = Ks, Ks = null, e;
    return (Gi & 1) !== 0 && e.tag !== 0 && nr(), s = e.pendingLanes, (s & 1) !== 0 ? e === Gs ? Vr++ : (Vr = 0, Gs = e) : Vr = 0, nn(), null;
  }
  function nr() {
    if (an !== null) {
      var e = oa(Gi), t = kt.transition, n = Ce;
      try {
        if (kt.transition = null, Ce = 16 > e ? 16 : e, an === null) var r = !1;
        else {
          if (e = an, an = null, Gi = 0, (ke & 6) !== 0) throw Error(c(331));
          var i = ke;
          for (ke |= 4, K = e.current; K !== null; ) {
            var s = K, u = s.child;
            if ((K.flags & 16) !== 0) {
              var g = s.deletions;
              if (g !== null) {
                for (var j = 0; j < g.length; j++) {
                  var T = g[j];
                  for (K = T; K !== null; ) {
                    var I = K;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ur(8, I, s);
                    }
                    var A = I.child;
                    if (A !== null) A.return = I, K = A;
                    else for (; K !== null; ) {
                      I = K;
                      var D = I.sibling, W = I.return;
                      if (iu(I), I === T) {
                        K = null;
                        break;
                      }
                      if (D !== null) {
                        D.return = W, K = D;
                        break;
                      }
                      K = W;
                    }
                  }
                }
                var X = s.alternate;
                if (X !== null) {
                  var q = X.child;
                  if (q !== null) {
                    X.child = null;
                    do {
                      var Oe = q.sibling;
                      q.sibling = null, q = Oe;
                    } while (q !== null);
                  }
                }
                K = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && u !== null) u.return = s, K = u;
            else e: for (; K !== null; ) {
              if (s = K, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Ur(9, s, s.return);
              }
              var E = s.sibling;
              if (E !== null) {
                E.return = s.return, K = E;
                break e;
              }
              K = s.return;
            }
          }
          var S = e.current;
          for (K = S; K !== null; ) {
            u = K;
            var b = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && b !== null) b.return = u, K = b;
            else e: for (u = S; K !== null; ) {
              if (g = K, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bi(9, g);
                }
              } catch (ee) {
                Ae(g, g.return, ee);
              }
              if (g === u) {
                K = null;
                break e;
              }
              var $ = g.sibling;
              if ($ !== null) {
                $.return = g.return, K = $;
                break e;
              }
              K = g.return;
            }
          }
          if (ke = i, nn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(ni, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ce = n, kt.transition = t;
      }
    }
    return !1;
  }
  function wu(e, t, n) {
    t = qn(n, t), t = Fc(e, t, 1), e = ln(e, t, 1), t = nt(), e !== null && (mr(e, 1, t), at(e, t));
  }
  function Ae(e, t, n) {
    if (e.tag === 3) wu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        wu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = qn(n, e), e = $c(t, e, 1), t = ln(t, e, 1), e = nt(), t !== null && (mr(t, 1, e), at(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function uh(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & n, Ve === e && (Ge & n) === n && (Be === 4 || Be === 3 && (Ge & 130023424) === Ge && 500 > $e() - Qs ? Cn(e, 0) : Vs |= n), at(e, t);
  }
  function ku(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ii, ii <<= 1, (ii & 130023424) === 0 && (ii = 4194304)));
    var n = nt();
    e = Ut(e, t), e !== null && (mr(e, t, n), at(e, n));
  }
  function dh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ku(e, n);
  }
  function fh(e, t) {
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
    r !== null && r.delete(t), ku(e, n);
  }
  var ju;
  ju = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || it.current) st = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return st = !1, Jf(e, t, n);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, De && (t.flags & 1048576) !== 0 && tc(t, Ci, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Hi(e, t), e = t.pendingProps;
        var i = Wn(t, Ze.current);
        Xn(t, n), i = Ss(null, t, r, e, i, n);
        var s = Ns();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, lt(r) ? (s = !0, Si(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, gs(t), i.updater = $i, t.stateNode = i, i._reactInternals = t, zs(t, r, e, n), t = Ds(null, t, r, !0, s, n)) : (t.tag = 0, De && s && ss(t), tt(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Hi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = ph(r), e = bt(r, e), i) {
            case 0:
              t = Ls(null, t, r, e, n);
              break e;
            case 1:
              t = Gc(null, t, r, e, n);
              break e;
            case 11:
              t = Bc(null, t, r, e, n);
              break e;
            case 14:
              t = Wc(null, t, r, bt(r.type, e), n);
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
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Ls(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Gc(e, t, r, i, n);
      case 3:
        e: {
          if (Yc(t), e === null) throw Error(c(387));
          r = t.pendingProps, s = t.memoizedState, i = s.element, uc(e, t), Pi(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            i = qn(Error(c(423)), t), t = Xc(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = qn(Error(c(424)), t), t = Xc(e, t, r, n, i);
            break e;
          } else for (ft = Jt(t.stateNode.containerInfo.firstChild), dt = t, De = !0, Ct = null, n = ac(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Kn(), r === i) {
              t = Wt(e, t, n);
              break e;
            }
            tt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return hc(t), e === null && cs(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, u = i.children, es(r, i) ? u = null : s !== null && es(r, s) && (t.flags |= 32), Kc(e, t), tt(e, t, u, n), t.child;
      case 6:
        return e === null && cs(t), null;
      case 13:
        return Zc(e, t, n);
      case 4:
        return vs(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Gn(t, null, r, n) : tt(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Bc(e, t, r, i, n);
      case 7:
        return tt(e, t, t.pendingProps, n), t.child;
      case 8:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, u = i.value, _e(Ti, r._currentValue), r._currentValue = u, s !== null) if (Et(s.value, u)) {
            if (s.children === i.children && !it.current) {
              t = Wt(e, t, n);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var g = s.dependencies;
            if (g !== null) {
              u = s.child;
              for (var j = g.firstContext; j !== null; ) {
                if (j.context === r) {
                  if (s.tag === 1) {
                    j = Bt(-1, n & -n), j.tag = 2;
                    var T = s.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var I = T.pending;
                      I === null ? j.next = j : (j.next = I.next, I.next = j), T.pending = j;
                    }
                  }
                  s.lanes |= n, j = s.alternate, j !== null && (j.lanes |= n), ps(
                    s.return,
                    n,
                    t
                  ), g.lanes |= n;
                  break;
                }
                j = j.next;
              }
            } else if (s.tag === 10) u = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (u = s.return, u === null) throw Error(c(341));
              u.lanes |= n, g = u.alternate, g !== null && (g.lanes |= n), ps(u, n, t), u = s.sibling;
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
        return i = t.type, r = t.pendingProps.children, Xn(t, n), i = yt(i), r = r(i), t.flags |= 1, tt(e, t, r, n), t.child;
      case 14:
        return r = t.type, i = bt(r, t.pendingProps), i = bt(r.type, i), Wc(e, t, r, i, n);
      case 15:
        return Vc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Hi(e, t), t.tag = 1, lt(r) ? (e = !0, Si(t)) : e = !1, Xn(t, n), Rc(t, r, i), zs(t, r, i, n), Ds(null, t, r, !0, e, n);
      case 19:
        return Jc(e, t, n);
      case 22:
        return Qc(e, t, n);
    }
    throw Error(c(156, t.tag));
  };
  function Su(e, t) {
    return na(e, t);
  }
  function hh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, n, r) {
    return new hh(e, t, n, r);
  }
  function eo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ph(e) {
    if (typeof e == "function") return eo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ne) return 11;
      if (e === oe) return 14;
    }
    return 2;
  }
  function dn(e, t) {
    var n = e.alternate;
    return n === null ? (n = jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function qi(e, t, n, r, i, s) {
    var u = 2;
    if (r = e, typeof e == "function") eo(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ce:
        return _n(n.children, i, s, t);
      case ue:
        u = 8, i |= 8;
        break;
      case me:
        return e = jt(12, n, t, i | 2), e.elementType = me, e.lanes = s, e;
      case Q:
        return e = jt(13, n, t, i), e.elementType = Q, e.lanes = s, e;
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
          case V:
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
  function to(e, t, n) {
    return e = jt(6, e, null, t), e.lanes = n, e;
  }
  function no(e, t, n) {
    return t = jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function mh(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Tl(0), this.expirationTimes = Tl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tl(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function ro(e, t, n, r, i, s, u, g, j) {
    return e = new mh(e, t, n, g, j), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = jt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, gs(s), e;
  }
  function gh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ye, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Nu(e) {
    if (!e) return tn;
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
      if (lt(n)) return qa(e, n, t);
    }
    return t;
  }
  function Eu(e, t, n, r, i, s, u, g, j) {
    return e = ro(n, r, !0, e, i, s, u, g, j), e.context = Nu(null), n = e.current, r = nt(), i = cn(n), s = Bt(r, i), s.callback = t ?? null, ln(n, s, i), e.current.lanes = i, mr(e, i, r), at(e, r), e;
  }
  function el(e, t, n, r) {
    var i = t.current, s = nt(), u = cn(i);
    return n = Nu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Bt(s, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ln(i, t, u), e !== null && (zt(e, i, u, s), Mi(e, i, u)), u;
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
  function Cu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function io(e, t) {
    Cu(e, t), (e = e.alternate) && Cu(e, t);
  }
  function vh() {
    return null;
  }
  var bu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function lo(e) {
    this._internalRoot = e;
  }
  nl.prototype.render = lo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    el(e, t, null, null);
  }, nl.prototype.unmount = lo.prototype.unmount = function() {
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
      var t = ua();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Xt.length && t !== 0 && t < Xt[n].priority; n++) ;
      Xt.splice(n, 0, e), n === 0 && ha(e);
    }
  };
  function so(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function rl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function _u() {
  }
  function xh(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var T = tl(u);
          s.call(T);
        };
      }
      var u = Eu(t, r, e, 0, null, !1, !1, "", _u);
      return e._reactRootContainer = u, e[Ft] = u.current, Tr(e.nodeType === 8 ? e.parentNode : e), En(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var g = r;
      r = function() {
        var T = tl(j);
        g.call(T);
      };
    }
    var j = ro(e, 0, !1, null, null, !1, !1, "", _u);
    return e._reactRootContainer = j, e[Ft] = j.current, Tr(e.nodeType === 8 ? e.parentNode : e), En(function() {
      el(t, j, n, r);
    }), j;
  }
  function il(e, t, n, r, i) {
    var s = n._reactRootContainer;
    if (s) {
      var u = s;
      if (typeof i == "function") {
        var g = i;
        i = function() {
          var j = tl(u);
          g.call(j);
        };
      }
      el(t, u, e, i);
    } else u = xh(n, t, e, i, r);
    return tl(u);
  }
  aa = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = pr(t.pendingLanes);
          n !== 0 && (zl(t, n | 1), at(t, $e()), (ke & 6) === 0 && (tr = $e() + 500, nn()));
        }
        break;
      case 13:
        En(function() {
          var r = Ut(e, 1);
          if (r !== null) {
            var i = nt();
            zt(r, e, 1, i);
          }
        }), io(e, 1);
    }
  }, Ml = function(e) {
    if (e.tag === 13) {
      var t = Ut(e, 134217728);
      if (t !== null) {
        var n = nt();
        zt(t, e, 134217728, n);
      }
      io(e, 134217728);
    }
  }, ca = function(e) {
    if (e.tag === 13) {
      var t = cn(e), n = Ut(e, t);
      if (n !== null) {
        var r = nt();
        zt(n, e, t, r);
      }
      io(e, t);
    }
  }, ua = function() {
    return Ce;
  }, da = function(e, t) {
    var n = Ce;
    try {
      return Ce = e, t();
    } finally {
      Ce = n;
    }
  }, Sl = function(e, t, n) {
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
        Oo(e, n);
        break;
      case "select":
        t = n.value, t != null && Pn(e, !!n.multiple, t, !1);
    }
  }, Yo = Zs, Xo = En;
  var yh = { usingClientEntryPoint: !1, Events: [Pr, Un, ki, Ko, Go, Zs] }, Qr = { findFiberByHostInstance: vn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, wh = { bundleType: Qr.bundleType, version: Qr.version, rendererPackageName: Qr.rendererPackageName, rendererConfig: Qr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: je.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ea(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Qr.findFiberByHostInstance || vh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ll = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ll.isDisabled && ll.supportsFiber) try {
      ni = ll.inject(wh), Pt = ll;
    } catch {
    }
  }
  return ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yh, ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!so(t)) throw Error(c(200));
    return gh(e, t, null, n);
  }, ct.createRoot = function(e, t) {
    if (!so(e)) throw Error(c(299));
    var n = !1, r = "", i = bu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ro(e, 1, !1, null, null, n, !1, r, i), e[Ft] = t.current, Tr(e.nodeType === 8 ? e.parentNode : e), new lo(t);
  }, ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = ea(t), e = e === null ? null : e.stateNode, e;
  }, ct.flushSync = function(e) {
    return En(e);
  }, ct.hydrate = function(e, t, n) {
    if (!rl(t)) throw Error(c(200));
    return il(null, e, t, !0, n);
  }, ct.hydrateRoot = function(e, t, n) {
    if (!so(e)) throw Error(c(405));
    var r = n != null && n.hydratedSources || null, i = !1, s = "", u = bu;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Eu(t, null, e, 1, n ?? null, i, !1, s, u), e[Ft] = t.current, Tr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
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
  }, ct.unstable_batchedUpdates = Zs, ct.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!rl(n)) throw Error(c(200));
    if (e == null || e._reactInternals === void 0) throw Error(c(38));
    return il(e, t, n, !1, r);
  }, ct.version = "18.3.1-next-f1338f8080-20240426", ct;
}
var Ru;
function zh() {
  if (Ru) return co.exports;
  Ru = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (a) {
        console.error(a);
      }
  }
  return o(), co.exports = Th(), co.exports;
}
var Au;
function Mh() {
  if (Au) return sl;
  Au = 1;
  var o = zh();
  return sl.createRoot = o.createRoot, sl.hydrateRoot = o.hydrateRoot, sl;
}
var Ph = Mh();
const Lh = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}', yo = (o) => `faith.hub.${o}`, rd = (o) => {
  if (o)
    try {
      return localStorage.getItem(yo(o)) || void 0;
    } catch {
      return;
    }
};
function _o(o, a) {
  try {
    a ? localStorage.setItem(yo(o), a) : localStorage.removeItem(yo(o));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: o } }));
}
const id = (o) => `faith.device.${o}`, Dh = (o) => {
  if (o)
    try {
      return localStorage.getItem(id(o)) || void 0;
    } catch {
      return;
    }
};
function Ih(o, a) {
  try {
    localStorage.setItem(id(o), a);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: o } }));
}
const wo = "faith-data-changed", Rh = "sensor.house_data_changed";
let ho;
function Ah(o) {
  var h, d;
  const a = (d = (h = o.states) == null ? void 0 : h[Rh]) == null ? void 0 : d.state;
  if (!a || a === "unavailable" || a === ho) return;
  const c = ho === void 0;
  ho = a, c || window.dispatchEvent(new Event(wo));
}
function Fh(o, a) {
  return {
    screen: a.screen,
    get user() {
      var c;
      return (c = o()) == null ? void 0 : c.user;
    },
    get dark() {
      var c, h;
      return !!((h = (c = o()) == null ? void 0 : c.themes) != null && h.darkMode);
    },
    call: async (c, h = {}) => {
      const d = o();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = rd(a.screen), x = Dh(a.screen);
      try {
        return await d.callWS({ type: "faith/call", path: c, body: { ...h, ...a.screen ? { screen: a.screen } : {}, ...f ? { hub_session: f } : {}, ...x ? { device_token: x } : {} } });
      } catch (v) {
        throw new Error((v == null ? void 0 : v.message) || (v == null ? void 0 : v.code) || "FAITH didn't answer.");
      }
    }
  };
}
const ld = {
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
}, Te = (o, a) => `rgba(${o[0]},${o[1]},${o[2]},${Math.max(0, Math.min(1, a))})`;
function sd(o, a, c, h, d, f, x, v) {
  o.save(), o.translate(a, c), o.rotate(d), o.scale(h, h), o.globalAlpha = x;
  const m = (w) => {
    o.beginPath(), w.forEach(([M, y], P) => P ? o.lineTo(M, y) : o.moveTo(M, y)), o.closePath();
  };
  o.fillStyle = Te(v.head, 1), m([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), o.fill();
  const k = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], N = [-0.3, 0];
  for (let w = 0; w < k.length; w++)
    o.fillStyle = Te(v.bee[w % 3], 1), m([N, k[w], k[(w + 1) % k.length]]), o.fill();
  o.save(), m(k), o.clip(), o.fillStyle = Te(v.stripe, 0.92), m([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), o.fill(), m([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), o.fill(), o.restore(), o.fillStyle = Te(v.head, 1), m([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), o.fill(), o.fillStyle = Te(v.bee[1], 0.9), m([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), o.fill(), m([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), o.fill(), o.strokeStyle = Te(v.head, 1), o.lineWidth = 0.06, o.lineCap = "round", o.beginPath(), o.moveTo(0.9, -0.1), o.lineTo(1.08, -0.2), o.lineTo(1.2, -0.4), o.moveTo(0.9, 0.1), o.lineTo(1.08, 0.2), o.lineTo(1.2, 0.4), o.stroke();
  for (const w of [-1, 1]) {
    const M = w * f, y = [[0.22, 0.16 * w], [0.05, 1.08 * M], [-0.5, 0.92 * M], [-0.22, 0.24 * w]];
    o.fillStyle = Te(v.wing, 0.38), m(y), o.fill(), o.strokeStyle = Te(v.bee[1], 0.85), o.lineWidth = 0.04, o.stroke(), o.beginPath(), o.moveTo(0.05, 0.2 * w), o.lineTo(-0.22, 0.95 * M), o.stroke();
  }
  o.restore();
}
const ko = 0.35, $h = 0.3, Oh = 0.12, od = (o) => 0.55 * Math.hypot(o.w, o.h);
function fl(o, a, c, h, d) {
  const f = Math.cos(c), x = Math.sin(c), v = f > 1e-9 ? (h.w + d - o) / f : f < -1e-9 ? (-d - o) / f : 1 / 0, m = x > 1e-9 ? (h.h + d - a) / x : x < -1e-9 ? (-d - a) / x : 1 / 0;
  return Math.max(0, Math.min(v, m));
}
const jo = (o, a) => o <= 0 ? 0 : a * (o - ko * (1 - Math.exp(-o / ko)));
function Fu(o, a) {
  if (o <= 0) return 0;
  let c = 0, h = o / a + ko;
  for (let d = 0; d < 40; d++) {
    const f = (c + h) / 2;
    jo(f, a) < o ? c = f : h = f;
  }
  return h;
}
function Hh(o, a, c, h, d, f) {
  const x = od(d), v = x / (Math.hypot(d.w, d.h) / 2), m = o.map((w, M) => {
    const y = w.start + Fu(fl(c, h, w.ang, d, f), x), P = Math.max(a, y + $h), F = w.ang + w.turn * v * (P - y);
    return { i: M, ang: F, ready: P + Fu(fl(c, h, F, d, f), x) };
  }), k = Math.max(...m.map((w) => w.ready)), N = [];
  return [...m].sort((w, M) => w.ready - M.ready).forEach((w, M) => {
    N[w.i] = { ang: w.ang, land: k + M * Oh };
  }), N;
}
const $u = Math.PI * 2, Uh = 2.39996;
let ir = [], Bh = 0, rt, lr = 0, ol = [];
const To = () => performance.now() / 1e3, ad = () => ({ w: innerWidth, h: innerHeight }), cd = (o) => Math.max(11, Math.min(24, Math.min(o.w, o.h) * 0.02)), ud = (o) => Math.min(o.w, o.h) * 0.018, So = (o) => cd(o) * 1.4 + ud(o);
function Wh(o, a = 0) {
  if (document.hidden) return;
  const c = o.leave();
  if (c === void 0) return;
  const h = Bh++;
  ir.push({ nest: o, n: c, ang: -0.9 + h * Uh, turn: h % 2 ? -1 : 1, start: To() + a }), lr || (lr = requestAnimationFrame(Mo));
}
function Vh(o) {
  const a = ir.filter((d) => d.nest === o && !d.home), c = ad(), h = a.length ? o.place(a[0].n) : void 0;
  if (!h) {
    a.forEach(zo);
    return;
  }
  Hh(a, To(), h.x, h.y, c, So(c)).forEach((d, f) => {
    a[f].home = d;
  }), lr || (lr = requestAnimationFrame(Mo));
}
function Ou(o) {
  ir.filter((a) => a.nest === o).forEach(zo);
}
function zo(o) {
  ir = ir.filter((a) => a !== o), o.nest.back(o.n);
}
function Mo() {
  lr = 0;
  const o = ad(), a = To(), c = Qh(o).getContext("2d"), h = od(o), d = cd(o), f = ud(o), x = Math.hypot(o.w, o.h) * 0.24;
  for (const [m, k, N, w] of ol) c.clearRect(m, k, N, w);
  ol = [];
  let v = !1;
  for (const m of [...ir]) {
    const k = m.nest.place(m.n);
    if (!k || m.home && a >= m.home.land) {
      zo(m);
      continue;
    }
    const N = fl(k.x, k.y, m.ang, o, So(o)), w = jo(a - m.start, h) < N;
    if (!w && !m.home || (v = !0, a < m.start)) continue;
    const M = w ? m.ang : m.home.ang, y = w ? N : fl(k.x, k.y, M, o, So(o)), P = (re) => jo(w ? re - m.start : m.home.land - re, h), F = (re) => {
      const ne = P(re), Q = f * Math.sin($u * ne / x) * Math.min(1, ne / (f * 4));
      return [k.x + ne * Math.cos(M) - Q * Math.sin(M), k.y + ne * Math.sin(M) + Q * Math.cos(M), ne];
    }, [L, Y, J] = F(a);
    if (J >= y) continue;
    const [Ne, je] = F(a + 0.02), Ee = ld[m.nest.tone], ye = k.k + (d - k.k) * Math.min(1, J / (d * 5));
    let ce = L - ye * 1.6, ue = Y - ye * 1.6, me = L + ye * 1.6, he = Y + ye * 1.6;
    for (let re = 1; re <= 10; re++) {
      const ne = a - re * 0.035;
      if (w && ne < m.start) break;
      const [Q, pe] = F(ne), oe = Math.max(1, ye * 0.11 * (1 - re / 14));
      c.fillStyle = Te(Ee.spark, 0.7 * (1 - re / 11)), c.beginPath(), c.arc(Q, pe, oe, 0, $u), c.fill(), ce = Math.min(ce, Q - 3), ue = Math.min(ue, pe - 3), me = Math.max(me, Q + 3), he = Math.max(he, pe + 3);
    }
    sd(c, L, Y, ye, Math.atan2(je - Y, Ne - L), 0.35 + 0.65 * Math.abs(Math.sin(a * 30 + m.n)), 1, Ee), ol.push([Math.floor(ce) - 1, Math.floor(ue) - 1, Math.ceil(me - ce) + 3, Math.ceil(he - ue) + 3]);
  }
  v ? lr = requestAnimationFrame(Mo) : (rt == null || rt.remove(), rt = void 0, ol = []);
}
function Qh(o) {
  const a = Math.min(2, devicePixelRatio || 1), c = Math.round(o.w * a), h = Math.round(o.h * a);
  return rt || (rt = document.createElement("canvas"), rt.setAttribute("aria-hidden", "true"), rt.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000", document.body.append(rt)), (rt.width !== c || rt.height !== h) && (rt.width = c, rt.height = h, rt.getContext("2d").scale(a, a)), rt;
}
const Gr = (1 + Math.sqrt(5)) / 2, pt = Math.PI * 2, No = (() => {
  const o = Math.hypot(1, Gr), a = [];
  for (const c of [-1, 1]) for (const h of [-Gr, Gr]) a.push([0, c / o, h / o], [c / o, h / o, 0], [h / o, 0, c / o]);
  return a;
})(), Kh = (o, a) => (o[0] - a[0]) ** 2 + (o[1] - a[1]) ** 2 + (o[2] - a[2]) ** 2, Gh = 4 / (1 + Gr * Gr), Po = [];
for (let o = 0; o < 12; o++) for (let a = o + 1; a < 12; a++) Math.abs(Kh(No[o], No[a]) - Gh) < 0.01 && Po.push([o, a]);
const dd = [], po = (o, a) => Po.some(([c, h]) => c === o && h === a || c === a && h === o);
for (let o = 0; o < 12; o++) for (let a = o + 1; a < 12; a++) for (let c = a + 1; c < 12; c++) po(o, a) && po(a, c) && po(o, c) && dd.push([o, a, c]);
const Mn = 7, pn = (o) => {
  const a = Math.sin(o * 127.1 + 311.7) * 43758.5453;
  return a - Math.floor(a);
}, mo = Array.from({ length: Mn }, (o, a) => ({
  a: [0, 1, 2].map((c) => 0.3 + 0.16 * pn(a * 9 + c)),
  w: [0, 1, 2].map((c) => 0.22 + 0.3 * pn(a * 9 + c + 3)),
  p: [0, 1, 2].map((c) => pt * pn(a * 9 + c + 6)),
  flap: pt * pn(a * 3 + 100)
})), Eo = -1, Yr = [];
for (let o = 0; o < Mn; o++) Yr.push({ a: Eo, b: o, kind: "core", seed: pn(o + 40) });
for (let o = 0; o < Mn; o++) Yr.push({ a: o, b: (o + 1) % Mn, kind: "bee", seed: pn(o + 60) });
for (const [o, a] of [[0, 3], [2, 5], [4, 6]]) Yr.push({ a: o, b: a, kind: "bee", seed: pn(o * 7 + a) });
for (const [o, a] of [[1, 0], [3, 7], [5, 10]]) Yr.push({ a: o, b: a, kind: "shell", seed: pn(o + a * 3) });
const go = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.02, ticks: 0 },
  { r: 1.66, tiltX: 0.86, tiltZ: 1.02, precess: 0.27, phase: 2.2, width: 0.026, ticks: 0 }
], Hu = ([o, a, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o, a * d - c * f, a * f + c * d];
}, Uu = ([o, a, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o * d + c * f, a, -o * f + c * d];
}, Bu = ([o, a, c], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o * d - a * f, o * f + a * d, c];
}, al = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
}, Wu = (o) => Object.fromEntries(Object.entries(o).filter(([, a]) => a !== void 0)), cl = /* @__PURE__ */ new Set();
class Yh {
  constructor(a, c = {}) {
    Fe(this, "ctx");
    Fe(this, "opts");
    Fe(this, "raf", 0);
    Fe(this, "last", 0);
    Fe(this, "t", 0);
    Fe(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Fe(this, "cur", { ...al.idle });
    Fe(this, "ro");
    Fe(this, "shown", [1, 0, 0]);
    // how far in each ring is, 0..1
    Fe(this, "follows", !1);
    Fe(this, "inside", new Array(Mn).fill(1));
    // how much of each hive bee is home, 0..1
    Fe(this, "away", /* @__PURE__ */ new Set());
    // the ones out on a task
    Fe(this, "at", []);
    // where each hive bee is on the canvas
    Fe(this, "heading", new Array(Mn).fill(0));
    Fe(this, "w", 0);
    Fe(this, "h", 0);
    Fe(this, "dpr", 1);
    this.canvas = a, this.ctx = a.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, rings: 1, jobs: 0, busy: !1, ...Wu(c) }, this.follows = c.jobs !== void 0, this.shown = go.map((h, d) => d < this.opts.rings ? 1 : 0), this.cur = { ...al[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(a)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(a) {
    const c = this.opts.still, h = this.opts.jobs, d = this.opts.busy;
    if (this.opts = { ...this.opts, ...Wu(a) }, a.jobs !== void 0 && (this.follows = !0), this.follows && !this.opts.still ? cl.add(this) : cl.delete(this), this.opts.jobs > h && this.sends()) for (let f = h; f < this.opts.jobs; f++) Wh(this, (f - h) * 0.25);
    !this.opts.busy && (d || this.opts.jobs > h) && Vh(this), this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...al[this.opts.state] }, Ou(this), this.away.clear(), this.inside.fill(1), this.shown = go.map((f, x) => x < this.opts.rings ? 1 : 0), this.frame(0)) : (c || !this.raf) && this.loop();
  }
  destroy() {
    var a;
    cancelAnimationFrame(this.raf), this.raf = 0, (a = this.ro) == null || a.disconnect(), cl.delete(this), Ou(this);
  }
  // ---- the nest: what the flight needs to know (flight.ts) ----
  box() {
    const a = this.canvas.getBoundingClientRect(), c = a.left + a.width / 2, h = a.top + a.height / 2;
    return a.width > 0 && c > 0 && h > 0 && c < innerWidth && h < innerHeight ? a : void 0;
  }
  sends() {
    const a = (c) => {
      var h;
      return ((h = c.box()) == null ? void 0 : h.width) ?? 0;
    };
    return a(this) > 0 && ![...cl].some((c) => c !== this && a(c) > a(this));
  }
  get tone() {
    return this.opts.tone;
  }
  /** A bee from the hive for the next task, or undefined when enough are out. */
  leave() {
    const a = this.away.size < Mn - 2 ? mo.findIndex((c, h) => !this.away.has(h)) : -1;
    if (!(a < 0))
      return this.away.add(a), a;
  }
  back(a) {
    this.away.delete(a);
  }
  /** Where that bee's place is on the screen now, and how big it is there. */
  place(a) {
    const c = this.box(), h = this.at[a];
    return c && h ? { x: c.left + h.x / this.w * c.width, y: c.top + h.y / this.h * c.height, k: h.k / this.w * c.width } : void 0;
  }
  resize() {
    this.dpr = Math.min(2, typeof devicePixelRatio == "number" && devicePixelRatio || 1);
    const a = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round((a.width || this.canvas.width) * this.dpr)), this.h = Math.max(1, Math.round((a.height || this.canvas.height) * this.dpr)), this.canvas.width !== this.w && (this.canvas.width = this.w), this.canvas.height !== this.h && (this.canvas.height = this.h);
  }
  loop() {
    this.last = performance.now();
    const a = (c) => {
      const h = Math.min(0.05, (c - this.last) / 1e3);
      this.last = c, this.frame(h), this.raf = requestAnimationFrame(a);
    };
    this.raf = requestAnimationFrame(a);
  }
  frame(a) {
    const c = al[this.opts.state], h = Math.min(1, a * 2.5);
    for (const d of Object.keys(c)) this.cur[d] += (c[d] - this.cur[d]) * h;
    this.t += a, this.shown = this.shown.map((d, f) => {
      const x = f < this.opts.rings ? 1 : 0;
      return Math.abs(x - d) < 0.01 ? x : d + (x - d) * Math.min(1, a * 5);
    }), this.inside = this.inside.map((d, f) => {
      const x = this.away.has(f) ? 0 : 1;
      return Math.abs(x - d) < 0.02 ? x : d + (x - d) * Math.min(1, a * 12);
    }), this.acc.spin += this.cur.spin * a, this.acc.bees += this.cur.bees * a, this.acc.rings += this.cur.rings * a, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * a, this.draw();
  }
  level() {
    const a = this.opts.state;
    if (a !== "listening" && a !== "speaking") return 0;
    const c = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof c == "number") return Math.max(0, Math.min(1, c));
    const h = this.t;
    return a === "speaking" ? 0.5 + 0.5 * Math.sin(h * 9) * Math.sin(h * 2.3) : 0.3 + 0.2 * Math.sin(h * 3);
  }
  draw() {
    const { ctx: a, w: c, h } = this, d = ld[this.opts.tone], f = c / 2, x = h / 2, v = Math.min(c, h) / 2 / 1.86, m = 5, k = this.level(), N = this.acc.spin, w = 0.38 + 0.12 * Math.sin(this.t * 0.31), M = 0.08 * Math.sin(this.t * 0.23), y = (p) => Hu(Bu(Uu(p, N), M), w), P = (p) => {
      const C = m / (m - p[2]);
      return { x: f + p[0] * v * C, y: x - p[1] * v * C, z: p[2], s: C };
    }, F = (p) => (p + 1) / 2;
    a.clearRect(0, 0, c, h);
    const L = this.cur.glow + k * 0.5, Y = a.createRadialGradient(f, x, 0, f, x, v * 1.6);
    Y.addColorStop(0, Te(d.glow, 0.26 * L)), Y.addColorStop(0.45, Te(d.glow, 0.1 * L)), Y.addColorStop(1, Te(d.glow, 0)), a.fillStyle = Y, a.fillRect(0, 0, c, h);
    const J = [], Ne = [], je = [], Ee = (p) => p < 2 ? 0 : p - 1;
    go.forEach((p, C) => {
      const R = { ...p, r: p.r - 0.16 * (1 - this.shown[C]) }, O = R.phase + this.acc.rings * R.precess, G = (ze, Xe = R.r) => Uu(Bu(Hu([Math.cos(ze) * Xe, 0, Math.sin(ze) * Xe], R.tiltX), R.tiltZ), O), te = 96, de = [];
      let ae = P(G(0));
      for (let ze = 1; ze <= te; ze++) {
        const Xe = G(ze / te * pt), _ = P(Xe);
        de.push({ a: ae, b: _, z: (ae.z + _.z) / 2, wd: R.width }), ae = _;
      }
      J.push(de);
      const fe = [], Le = this.acc.rings * 0.35 * (C ? -1 : 1);
      for (let ze = 0; ze < R.ticks; ze++) {
        const Xe = ze / R.ticks * pt + Le, _ = ze % 3 === 0 ? 0.07 : 0.035, H = P(G(Xe, R.r - _)), ge = P(G(Xe, R.r + _));
        fe.push({ a: H, b: ge, z: (H.z + ge.z) / 2 });
      }
      if (Ne.push(fe), C === 0) for (const ze of [0, Math.PI]) je.push(P(G(Le * 1.6 + ze)));
      else je.push(P(G((C === 1 ? -1.2 : 1.4) * Le + C)));
    });
    const ye = (p) => {
      a.lineCap = "round", J.forEach((C, R) => {
        if (this.shown[R])
          for (const O of C) {
            if (O.z >= 0 !== p) continue;
            const G = F(O.z);
            a.strokeStyle = `rgb(${d.ringLo.map((te, de) => Math.round(te + (d.ringHi[de] - te) * G)).join(",")})`, a.globalAlpha = (p ? 1 : 0.55) * this.shown[R], a.lineWidth = Math.max(this.dpr * 1.2, v * O.wd * O.a.s), a.beginPath(), a.moveTo(O.a.x, O.a.y), a.lineTo(O.b.x, O.b.y), a.stroke();
          }
      }), a.lineWidth = v * 8e-3;
      for (const C of Ne) for (const R of C)
        R.z >= 0 === p && (a.strokeStyle = Te(d.ringHi, (p ? 0.9 : 0.35) * (0.4 + 0.6 * F(R.z))), a.beginPath(), a.moveTo(R.a.x, R.a.y), a.lineTo(R.b.x, R.b.y), a.stroke());
      for (const [C, R] of je.entries()) {
        if (R.z >= 0 !== p || !this.shown[Ee(C)]) continue;
        a.globalAlpha = (p ? 1 : 0.5) * this.shown[Ee(C)];
        const O = v * 0.034 * R.s, G = a.createRadialGradient(R.x - O * 0.3, R.y - O * 0.3, O * 0.1, R.x, R.y, O);
        G.addColorStop(0, Te(d.spark, 1)), G.addColorStop(1, Te(d.ringLo, 1)), a.fillStyle = G, a.beginPath(), a.arc(R.x, R.y, O, 0, pt), a.fill();
      }
      a.globalAlpha = 1;
    };
    ye(!1);
    const ce = No.map(y), ue = ce.map(P), me = (p) => {
      for (const [C, R] of Po) {
        const O = (ce[C][2] + ce[R][2]) / 2;
        O >= -0.05 === p && (a.strokeStyle = p ? Te(d.edge, 0.55 + 0.45 * F(O)) : Te(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), a.lineWidth = Math.max(this.dpr * (p ? 1 : 0.6), v * (p ? 0.013 : 8e-3)), a.beginPath(), a.moveTo(ue[C].x, ue[C].y), a.lineTo(ue[R].x, ue[R].y), a.stroke());
      }
    };
    me(!1);
    const he = 1 - this.cur.gather, re = mo.map((p) => {
      const C = (G) => [p.a[0] * Math.sin(p.w[0] * G + p.p[0]) * he, p.a[1] * Math.sin(p.w[1] * G + p.p[1]) * he, p.a[2] * Math.cos(p.w[2] * G + p.p[2]) * he], R = y(C(this.acc.bees)), O = P(y(C(this.acc.bees + 0.05)));
      return { v: R, p: P(R), next: O };
    }), ne = P([0, 0, 0]), Q = (p, C, R) => R === "a" && p === Eo ? ne : C === "shell" && R === "b" ? ue[p] : re[p].p, pe = (p) => (p.a === Eo ? 1 : this.inside[p.a]) * (p.kind === "shell" ? 1 : this.inside[p.b]), oe = Yr.map((p) => ({ l: p, on: pe(p), A: Q(p.a, p.kind, "a"), B: Q(p.b, p.kind, "b") })), V = (p, C) => {
      const R = Math.hypot(C.x - p.x, C.y - p.y);
      return { mx: (p.x + C.x) / 2, my: (p.y + C.y) / 2 + R * 0.12 };
    };
    a.lineCap = "round";
    for (const { l: p, on: C, A: R, B: O } of oe) {
      if (!C) continue;
      const { mx: G, my: te } = V(R, O), de = (R.z + O.z) / 2;
      a.strokeStyle = Te(d.thread, (p.kind === "core" ? 0.6 : p.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * F(de)) * C), a.lineWidth = Math.max(this.dpr * 0.6, v * (p.kind === "core" ? 9e-3 : 65e-4)), a.beginPath(), a.moveTo(R.x, R.y), a.quadraticCurveTo(G, te, O.x, O.y), a.stroke();
    }
    for (const { l: p, on: C, A: R, B: O } of oe) {
      if (p.kind === "shell" || C < 1) continue;
      const G = this.cur.sparks;
      if (p.seed > G + 0.15) continue;
      const te = (this.acc.sparks * (0.6 + p.seed) + p.seed * 7) % 1, { mx: de, my: ae } = V(R, O), fe = 1 - te, Le = fe * fe * R.x + 2 * fe * te * de + te * te * O.x, ze = fe * fe * R.y + 2 * fe * te * ae + te * te * O.y, Xe = v * 0.018 * (0.6 + G * 0.6), _ = Math.sin(te * Math.PI), H = a.createRadialGradient(Le, ze, 0, Le, ze, Xe * 2.4);
      H.addColorStop(0, Te(d.spark, 0.95 * _)), H.addColorStop(1, Te(d.spark, 0)), a.fillStyle = H, a.beginPath(), a.arc(Le, ze, Xe * 2.4, 0, pt), a.fill();
    }
    const ve = v * (0.085 + 0.035 * k + 0.01 * Math.sin(this.t * 2)), U = a.createRadialGradient(ne.x, ne.y, 0, ne.x, ne.y, ve * 3.2);
    U.addColorStop(0, Te(d.core, 0.55 * L)), U.addColorStop(1, Te(d.core, 0)), a.fillStyle = U, a.beginPath(), a.arc(ne.x, ne.y, ve * 3.2, 0, pt), a.fill(), this.hex(ne.x, ne.y, ve, this.acc.spin * 0.5, d);
    const Z = re.map((p, C) => C).sort((p, C) => re[p].v[2] - re[C].v[2]);
    for (const p of Z) {
      const C = re[p];
      let O = Math.atan2(C.next.y - C.p.y, C.next.x - C.p.x) - this.heading[p];
      O = ((O + Math.PI) % pt + pt) % pt - Math.PI, this.heading[p] += this.opts.still ? O : O * 0.15;
      const G = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + mo[p].flap));
      this.at[p] = { x: C.p.x, y: C.p.y, k: v * 0.15 * C.p.s }, this.inside[p] && sd(a, C.p.x, C.p.y, v * 0.15 * C.p.s, this.heading[p], G, (0.55 + 0.45 * F(C.v[2])) * this.inside[p], d);
    }
    const B = [-0.4, 0.6, 0.7];
    for (const [p, C, R] of dd) {
      const O = ce[p], G = ce[C], te = ce[R], de = [(O[0] + G[0] + te[0]) / 3, (O[1] + G[1] + te[1]) / 3, (O[2] + G[2] + te[2]) / 3];
      if (de[2] <= 0) continue;
      const ae = Math.max(0, (de[0] * B[0] + de[1] * B[1] + de[2] * B[2]) / Math.hypot(...de));
      a.fillStyle = Te(d.face, 0.03 + 0.07 * ae * ae), a.beginPath(), a.moveTo(ue[p].x, ue[p].y), a.lineTo(ue[C].x, ue[C].y), a.lineTo(ue[R].x, ue[R].y), a.closePath(), a.fill();
    }
    me(!0);
    for (let p = 0; p < 12; p++)
      ce[p][2] < -0.05 || (a.fillStyle = Te(d.edge, 0.6 + 0.4 * F(ce[p][2])), a.beginPath(), a.arc(ue[p].x, ue[p].y, v * 0.02 * ue[p].s, 0, pt), a.fill());
    ye(!0);
  }
  hex(a, c, h, d, f) {
    const { ctx: x } = this, v = Array.from({ length: 6 }, (m, k) => [a + h * Math.cos(d + k * pt / 6), c + h * Math.sin(d + k * pt / 6)]);
    for (let m = 0; m < 6; m++) {
      const [k, N] = v[m], [w, M] = v[(m + 1) % 6];
      x.fillStyle = Te(f.bee[m % 3], 1), x.beginPath(), x.moveTo(a, c), x.lineTo(k, N), x.lineTo(w, M), x.closePath(), x.fill();
    }
    x.strokeStyle = Te(f.spark, 0.9), x.lineWidth = h * 0.12, x.beginPath(), v.forEach(([m, k], N) => N ? x.lineTo(m, k) : x.moveTo(m, k)), x.closePath(), x.stroke();
  }
}
const Vu = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, fd = { 1: "", 2: ", small model", 3: ", big model" };
function sr({ size: o = 160, state: a = "idle", level: c, tone: h = "dark", still: d, className: f, rings: x = 1, jobs: v, busy: m }) {
  const k = z.useRef(null), N = z.useRef();
  return z.useEffect(() => (N.current = new Yh(k.current, { state: a, level: c, tone: h, rings: x, jobs: v, busy: m, still: d ?? Vu() }), () => {
    var w;
    return (w = N.current) == null ? void 0 : w.destroy();
  }), []), z.useEffect(() => {
    var w;
    (w = N.current) == null || w.set({ state: a, level: c, tone: h, rings: x, jobs: v, busy: m, still: d ?? Vu() });
  }, [a, c, h, d, x, v, m]), /* @__PURE__ */ l.jsx("canvas", { ref: k, className: f, style: { width: o, height: o, display: "block" }, role: "img", "aria-label": `FAITH (${a}${a === "thinking" ? fd[x] : ""})` });
}
const Qu = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], Ku = (o) => String(o).padStart(2, "0"), Mt = (o) => `${o.getFullYear()}-${Ku(o.getMonth() + 1)}-${Ku(o.getDate())}`, Qt = (o) => /* @__PURE__ */ new Date(`${o}T00:00:00`), mn = (o, a) => {
  const c = new Date(o);
  return c.setDate(c.getDate() + a), c;
}, St = (o) => /^\d{4}-\d{2}-\d{2}$/.test(o) ? Qt(o) : new Date(o), zn = (o) => o.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (a, c) => c.toLowerCase() + "m"), Gu = (o, a) => mn(o, -((o.getDay() - (a === "monday" ? 1 : 0) + 7) % 7));
function Xh(o, a, c) {
  const h = Qt(a);
  return o === "day" ? { start: a, days: 1 } : o === "week" ? { start: Mt(Gu(h, c)), days: 7 } : { start: Mt(Gu(new Date(h.getFullYear(), h.getMonth(), 1), c)), days: 42 };
}
function vo(o, a) {
  const c = St(o.start), h = St(o.end), d = mn(a, 1);
  return o.all_day ? c < d && h > a : c < d && (h > a || c >= a);
}
const Yu = (o, a, c, h) => {
  const d = Qt(a), f = mn(d, c - 1);
  if (o === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (o === "month") return Qt(h).toLocaleDateString([], { month: "long", year: "numeric" });
  const x = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], x ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, Zh = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, qh = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function Jh({ api: o, config: a }) {
  const c = ["day", "week", "month"].includes(String(a.view)) ? a.view : "week", [h, d] = z.useState(/* @__PURE__ */ new Date()), f = Mt(h), [x, v] = z.useState(c), [m, k] = z.useState(f), [N, w] = z.useState(a.week_starts === "monday" ? "monday" : "sunday"), M = Xh(x, m, N), { data: y, err: P, load: F } = or(o, "/api/ha/wall", M, 6e4), [L, Y] = z.useState([]), [J, Ne] = z.useState(null), [je, Ee] = z.useState(!1), [ye, ce] = z.useState(!1), [ue, me] = z.useState(!1), [he, re] = z.useState(null), [ne, Q] = z.useState(!1), [pe, oe] = z.useState(""), V = z.useRef(Date.now());
  z.useEffect(() => {
    const _ = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(_);
  }, []), z.useEffect(() => {
    y && y.week_starts !== N && w(y.week_starts);
  }, [y == null ? void 0 : y.week_starts]), z.useEffect(() => {
    if (je || J || ye || ue || he) {
      V.current = Date.now();
      return;
    }
    const _ = Date.now() - V.current;
    _ > 12e4 && (x !== c || m !== f || L.length) && (v(c), k(f), Y([])), y != null && y.photos.enabled && !ne && _ > y.photos.after_minutes * 6e4 && Q(!0);
  }, [h]);
  const ve = (_, H) => o.call("/api/ha/wall/zone", { phase: _, chore: H.chore, minutes: H.minutes, ...H.person ? { person: H.person.id } : {} }).then((ge) => {
    ge != null && ge.note && oe(ge.note);
  }).catch((ge) => oe(Ye(ge.message)));
  z.useEffect(() => {
    if (!he || he.over) return;
    const _ = setInterval(() => {
      Date.now() >= he.ends && (re((H) => H && { ...H, over: !0 }), ve("end", he));
    }, 500);
    return () => clearInterval(_);
  }, [he]);
  const U = (_) => o.call("/api/ha/wall/note", _).then(() => (F(), "")).catch((H) => Ye(H.message)), Z = z.useMemo(() => {
    const _ = /* @__PURE__ */ new Map();
    return ((y == null ? void 0 : y.people) ?? []).forEach((H, ge) => _.set(H.id, H.color || Qu[ge % Qu.length])), _;
  }, [y == null ? void 0 : y.people]), B = (_) => y == null ? void 0 : y.people.find((H) => H.id === _), p = (_) => {
    var H;
    return (_.people.length ? Z.get(_.people[0]) : (H = y == null ? void 0 : y.calendars.find((ge) => ge.entity === _.calendar)) == null ? void 0 : H.color) || "var(--fc-accent)";
  }, C = (_) => !L.length || _.people.some((H) => L.includes(H)) || L.includes("") && !_.people.length, R = ((y == null ? void 0 : y.events) ?? []).filter(C), O = (_) => {
    const H = Qt(m);
    k(Mt(x === "day" ? mn(H, _) : x === "week" ? mn(H, 7 * _) : new Date(H.getFullYear(), H.getMonth() + _, 1)));
  }, G = Array.from({ length: M.days }, (_, H) => mn(Qt(M.start), H)), te = (_) => (y == null ? void 0 : y.meals.find((H) => H.date === _ && /dinner|supper/i.test(H.meal))) ?? (y == null ? void 0 : y.meals.find((H) => H.date === _)), de = ({ e: _, compact: H }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${_.all_day ? "allday" : ""} ${H ? "compact" : ""}`,
      style: { "--c": p(_), ..._.all_day && Co(p(_)) ? { color: Co(p(_)), textShadow: "none" } : {} },
      onClick: () => Ne(_),
      "aria-label": `${_.title}, ${_.all_day ? "all day" : zn(St(_.start))}${_.people.length ? `, ${_.people.map((ge) => {
        var be;
        return ((be = B(ge)) == null ? void 0 : be.name) ?? ge;
      }).join(" and ")}` : ""}`,
      children: [
        !_.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: zn(St(_.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: _.title }),
        !H && _.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: _.people.slice(0, 3).map((ge) => B(ge) && /* @__PURE__ */ l.jsx(mt, { p: { ...B(ge), color: Z.get(ge) }, size: 18 }, ge)) })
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
  else if (x === "month") {
    const _ = Qt(m).getMonth();
    ae = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": Yu(x, M.start, M.days, m), children: [
      G.slice(0, 7).map((H) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: H.toLocaleDateString([], { weekday: "short" }) }, `h${H.getDay()}`)),
      G.map((H) => {
        const ge = Mt(H), be = R.filter((we) => vo(we, H));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${ge === f ? "today" : ""} ${H.getMonth() !== _ ? "other" : ""}`,
            onClick: () => {
              k(ge), v("day");
            },
            "aria-label": `${H.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${be.length ? `${be.length} event${be.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: H.getDate() }),
              be.slice(0, 3).map((we) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": p(we) }, children: [
                !we.all_day && /* @__PURE__ */ l.jsx("b", { children: zn(St(we.start)) }),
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
          ge
        );
      })
    ] });
  } else if (x === "day") {
    const _ = G[0], H = R.filter((we) => vo(we, _)), ge = [...y.people.filter((we) => H.some((gt) => gt.people.includes(we.id))).map((we) => ({ id: we.id, p: we })), ...H.some((we) => !we.people.length) ? [{ id: "", p: null }] : []], be = te(Mt(_));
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
      be && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: be.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: be.what })
      ] })
    ] });
  } else
    ae = /* @__PURE__ */ l.jsx("div", { className: "week", children: G.map((_) => {
      const H = Mt(_), ge = R.filter((we) => vo(we, _)), be = te(H);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${H === f ? "today" : ""} ${H < f ? "past" : ""}`, "aria-label": _.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          k(H), v("day");
        }, "aria-label": `Open ${_.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: _.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: _.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          ge.map((we) => /* @__PURE__ */ l.jsx(de, { e: we }, we.id)),
          !ge.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        be && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${be.meal}: ${be.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: be.what })
        ] })
      ] }, H);
    }) });
  const fe = ((y == null ? void 0 : y.events) ?? []).filter(C).filter((_) => !_.all_day && St(_.start) > h && Mt(St(_.start)) === f)[0], Le = te(f), ze = y != null && y.chores ? [
    ...y.people.filter((_) => y.chores.some((H) => H.people.includes(_.id)) || _.points !== void 0).map((_) => ({ p: _, list: y.chores.filter((H) => H.people.includes(_.id)) })),
    ...y.chores.some((_) => !_.people.length) ? [{ p: null, list: y.chores.filter((_) => !_.people.length) }] : []
  ] : [], Xe = fe ? Math.round((St(fe.start).getTime() - h.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    V.current = Date.now();
  }, onKeyDown: () => {
    V.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: a.title ?? `${(y == null ? void 0 : y.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          h.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: h.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (y == null ? void 0 : y.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${y.weather.condition}, ${y.weather.temperature}${y.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: qh[y.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          y.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          Zh[y.weather.condition] ?? y.weather.condition,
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
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${x}`, onClick: () => O(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          k(f);
        }, disabled: m === f && x !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${x}`, onClick: () => O(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: Yu(x, M.start, M.days, m) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((_) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": x === _, onClick: () => v(_), children: _[0].toUpperCase() + _.slice(1) }, _)) }),
      y && y.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !L.length, onClick: () => Y([]), children: "Everyone" }),
        y.people.map((_) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": L.includes(_.id), onClick: () => Y((H) => H.includes(_.id) ? H.filter((ge) => ge !== _.id) : [...H, _.id]), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: Z.get(_.id) }, size: 26 }),
          _.name
        ] }, _.id))
      ] }),
      (y == null ? void 0 : y.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => Ee(!0), children: [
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
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => hl(o).then(F), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: ae }),
      /* @__PURE__ */ l.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        Le && /* @__PURE__ */ l.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ l.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            Le.what
          ] })
        ] }),
        fe && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Xe < 60 ? `in ${Xe} min` : `at ${zn(St(fe.start))}`
          ] }),
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => Ne(fe), style: { "--c": p(fe) }, children: fe.title })
        ] }),
        ze.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => me(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: ze.map(({ p: _, list: H }) => {
            const ge = H.filter((we) => we.done).length, be = H.filter((we) => !we.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              _ ? /* @__PURE__ */ l.jsx(Xu, { c: Z.get(_.id), done: ge, total: H.length, children: /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: Z.get(_.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(Xu, { c: "var(--fc-accent)", done: ge, total: H.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  _ ? _.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: H.length ? `${ge} of ${H.length}` : "no chores" })
                ] }),
                be.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  be.slice(0, 2).map((we) => we.title).join(" · "),
                  be.length > 2 ? ` +${be.length - 2}` : ""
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
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${_.text}`, onClick: () => U({ done: _.id }).then(oe), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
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
                Qt(_.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, _.title + _.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: pe }),
    pe && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => oe(""), children: pe }),
    ye && /* @__PURE__ */ l.jsx(np, { onSave: (_) => U({ text: _ }), onClose: () => ce(!1) }),
    ue && y && /* @__PURE__ */ l.jsx(rp, { data: y, color: Z, onStart: (_) => {
      me(!1), re(_), ve("start", _);
    }, onClose: () => me(!1) }),
    he && /* @__PURE__ */ l.jsx(
      ip,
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
    ne && y && !he && /* @__PURE__ */ l.jsx(lp, { api: o, seconds: y.photos.seconds, now: h, next: fe, onWake: () => {
      V.current = Date.now(), Q(!1);
    } }),
    J && /* @__PURE__ */ l.jsx(ep, { e: J, color: p(J), who: J.people.map((_) => B(_)).filter(Boolean).map((_) => ({ ..._, color: Z.get(_.id) })), onClose: () => Ne(null) }),
    je && /* @__PURE__ */ l.jsx(tp, { api: o, onClose: () => {
      Ee(!1), F();
    } })
  ] });
}
function Xu({ c: o, done: a, total: c, children: h }) {
  const d = c ? a / c : 0, f = 25, x = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": c ? `${a} of ${c} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: o }, strokeDasharray: `${x * d} ${x}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: h })
  ] });
}
function ep({ e: o, color: a, who: c, onClose: h }) {
  const d = St(o.start), f = St(o.end), x = o.all_day ? Mt(mn(f, -1)) === Mt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${mn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${zn(d)} – ${zn(f)}`;
  return z.useEffect(() => {
    const v = (m) => m.key === "Escape" && h();
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": o.title, onClick: (v) => v.target === v.currentTarget && h(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "bar" }),
    /* @__PURE__ */ l.jsx("h2", { children: o.title }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      x
    ] }),
    o.location && /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      o.location
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      o.calendar_name
    ] }),
    c.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "row", children: c.map((v) => /* @__PURE__ */ l.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ l.jsx(mt, { p: v, size: 26 }),
      v.name
    ] }, v.id)) }),
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: h, children: "Done" })
  ] }) });
}
function tp({ api: o, onClose: a }) {
  const c = pl(o, !1, "Add this to the family calendar:"), [h, d] = z.useState(""), [f, x] = z.useState(!1), v = f ? [...c.lines].reverse().find((N) => !N.me && !N.confirm && !N.waiting && N.text !== "…") : void 0, m = f ? c.lines.filter((N) => N.confirm && !N.confirm.done || N.waiting).slice(-2) : [], k = () => {
    const N = h.trim();
    !N || c.busy || (x(!0), c.send({ text: N }, N), d(""));
  };
  return z.useEffect(() => {
    const N = (w) => w.key === "Escape" && a();
    return window.addEventListener("keydown", N), () => window.removeEventListener("keydown", N);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (N) => N.target === N.currentTarget && a(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ l.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ l.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (N) => {
      N.preventDefault(), k();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: c.rec ? "rec" : "", "aria-label": c.rec ? "Stop and send" : "Say it", "aria-pressed": !!c.rec, disabled: c.busy, onClick: () => {
        x(!0), c.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: c.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: h, onChange: (N) => d(N.target.value), "aria-label": "What's happening?", placeholder: c.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: c.busy || !h.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      c.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      v && !c.busy && /* @__PURE__ */ l.jsx(Xr, { text: v.text })
    ] }),
    m.map((N, w) => /* @__PURE__ */ l.jsx(Zr, { l: N, answer: c.answer }, w)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Done" }) })
  ] }) });
}
function np({ onSave: o, onClose: a }) {
  const [c, h] = z.useState(""), [d, f] = z.useState(""), [x, v] = z.useState(!1);
  z.useEffect(() => {
    const k = (N) => N.key === "Escape" && a();
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, []);
  const m = async () => {
    if (!c.trim() || x) return;
    v(!0);
    const k = await o(c.trim());
    v(!1), k ? f(k) : a();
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
      k.preventDefault(), m();
    }, children: [
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: c, onChange: (k) => h(k.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: x || !c.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Cancel" }) })
  ] }) });
}
function rp({ data: o, color: a, onStart: c, onClose: h }) {
  var w, M;
  const d = (o.chores ?? []).filter((y) => !y.done), [f, x] = z.useState(((w = d[0]) == null ? void 0 : w.title) ?? ""), [v, m] = z.useState(((M = d[0]) == null ? void 0 : M.people[0]) ?? ""), [k, N] = z.useState(o.zone.minutes[0]);
  return z.useEffect(() => {
    const y = (P) => P.key === "Escape" && h();
    return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (y) => y.target === y.currentTarget && h(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ l.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ l.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      o.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ l.jsx("input", { list: "faith-zone-chores", value: f, onChange: (y) => {
        x(y.target.value);
        const P = d.find((F) => F.title === y.target.value);
        P != null && P.people[0] && m(P.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ l.jsx("datalist", { id: "faith-zone-chores", children: d.map((y) => /* @__PURE__ */ l.jsx("option", { value: y.title }, y.title)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ l.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !v, onClick: () => m(""), children: "Everyone" }),
        o.people.map((y) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": v === y.id, onClick: () => m(y.id), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ...y, color: a.get(y.id) }, size: 26 }),
          y.name
        ] }, y.id))
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ l.jsx("div", { className: "seg", children: o.zone.minutes.map((y) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": k === y, onClick: () => N(y), children: [
        y,
        " min"
      ] }, y)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ l.jsx("button", { onClick: h, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => c({ chore: f.trim(), person: o.people.find((y) => y.id === v), minutes: k, ends: Date.now() + k * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function ip({ z: o, c: a, onDone: c, onStop: h }) {
  const [, d] = z.useState(0);
  z.useEffect(() => {
    const M = setInterval(() => d((y) => y + 1), 1e3);
    return () => clearInterval(M);
  }, []);
  const f = Math.max(0, o.ends - Date.now()), x = o.minutes * 6e4, v = 1 - f / x, m = 120, k = 2 * Math.PI * m, N = Math.floor(f / 6e4), w = Math.floor(f % 6e4 / 1e3);
  return /* @__PURE__ */ l.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${o.chore}`, style: { "--c": a }, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      o.person ? ` · ${o.person.name}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("h2", { children: o.chore }),
    /* @__PURE__ */ l.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: m, className: "track" }),
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: m, style: { stroke: a }, strokeDasharray: `${k * v} ${k}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: o.over ? "Time!" : `${N}:${String(w).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: o.over ? `Time's up for ${o.chore}.` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "primary big", onClick: c, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check-bold" }),
        o.over ? "Finished" : "Done!"
      ] }),
      !o.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: h, children: "Stop the timer" })
    ] })
  ] });
}
function lp({ api: o, seconds: a, now: c, next: h, onWake: d }) {
  const [f, x] = z.useState(null), [v, m] = z.useState(0), [k, N] = z.useState(""), [w, M] = z.useState("");
  z.useEffect(() => {
    o.call("/api/ha/wall/photos", {}).then((P) => {
      x(P.photos || []), P.error && M(P.error);
    }).catch((P) => {
      x([]), M(Ye(P.message));
    });
  }, []), z.useEffect(() => {
    if (!(f != null && f.length)) return;
    const P = setInterval(() => m((F) => (F + 1) % f.length), a * 1e3);
    return () => clearInterval(P);
  }, [f]), z.useEffect(() => {
    const P = f == null ? void 0 : f[v];
    P && o.call("/api/ha/wall/photo", { id: P.id }).then((F) => N(F.data)).catch(() => m((F) => (F + 1) % (f.length || 1)));
  }, [v, f]), z.useEffect(() => {
    f && !f.length && !w && d();
  }, [f]);
  const y = f == null ? void 0 : f[v];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    k && /* @__PURE__ */ l.jsx("img", { src: k, alt: y ? `A family photo${y.place ? ` in ${y.place}` : ""}${y.taken ? `, ${y.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: c.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: c.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      h && /* @__PURE__ */ l.jsxs("div", { className: "nextline", children: [
        "Next: ",
        h.title,
        " at ",
        zn(St(h.start))
      ] }),
      y && (y.place || y.taken) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [y.place, y.taken ? Qt(y.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      w && /* @__PURE__ */ l.jsx("div", { className: "meta", children: w })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "ghost wake", onClick: d, children: "Back to the calendar" })
  ] });
}
function sp(o, a, c) {
  const h = o.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(h.width * d)), x = Math.max(1, Math.round(h.height * d));
  (o.width !== f || o.height !== x) && (o.width = f, o.height = x);
  const v = o.getContext("2d");
  v.clearRect(0, 0, f, x), v.lineCap = "round", v.lineJoin = "round";
  for (const m of c ? [...a, c] : a) {
    v.globalCompositeOperation = m.c === "erase" ? "destination-out" : "source-over", v.strokeStyle = m.c === "erase" ? "#000" : m.c, v.lineWidth = Math.max(1, m.w * f / 1e3), v.beginPath(), v.moveTo(m.p[0] * f / 1e3, m.p[1] * x / 1e3), m.p.length === 2 && v.lineTo(m.p[0] * f / 1e3 + 0.1, m.p[1] * x / 1e3);
    for (let k = 2; k < m.p.length; k += 2) v.lineTo(m.p[k] * f / 1e3, m.p[k + 1] * x / 1e3);
    v.stroke();
  }
  v.globalCompositeOperation = "source-over";
}
function op(o, a, c) {
  const h = o.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((a - h.left) / h.width * 1e3), d((c - h.top) / h.height * 1e3)];
}
const hd = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Zu = (o) => hd.some(([a]) => a === o);
function ap({ api: o, config: a }) {
  const c = `faith.home.layout.${o.screen || "mine"}`, [h, d] = z.useState(() => {
    let v = null;
    try {
      v = localStorage.getItem(c);
    } catch {
    }
    return Zu(v) ? v : Zu(a.layout) ? a.layout : "dashboard";
  }), f = (v) => {
    d(v);
    try {
      localStorage.setItem(c, v);
    } catch {
    }
  }, x = a.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: hd.map(([v, m, k]) => /* @__PURE__ */ l.jsxs("button", { className: h === v ? "on" : "", "aria-pressed": h === v, onClick: () => f(v), title: m, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: k }),
    /* @__PURE__ */ l.jsx("span", { children: m })
  ] }, v)) });
  return h === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    x && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: x }),
    /* @__PURE__ */ l.jsx(Nd, { api: o, config: { ...a, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(up, { api: o, config: a, mode: h, switcher: x });
}
function cp() {
  const [o, a] = z.useState(/* @__PURE__ */ new Date());
  return z.useEffect(() => {
    const c = setInterval(() => a(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(c);
  }, []), o;
}
function up({ api: o, config: a, mode: c, switcher: h }) {
  var je, Ee, ye, ce, ue;
  const { data: d, err: f, load: x } = or(o, "/api/ha/view", {}, 3e4), v = pl(o, c === "panel" ? a.speak !== !1 : a.speak === !0), m = cp(), [k, N] = z.useState(null), [w, M] = z.useState(null), [y, P] = z.useState(!1);
  z.useEffect(() => {
    d != null && d.hub || P(!1);
  }, [(je = d == null ? void 0 : d.hub) == null ? void 0 : je.person.id]), Ro(o, d);
  const F = Ao(o, d, x), L = !!o.screen && !!d && !d.person;
  z.useEffect(() => {
    L && (d != null && d.can_sign_in) && Lo(o).then(N).catch(() => {
    });
  }, [L, d == null ? void 0 : d.can_sign_in, (Ee = d == null ? void 0 : d.hub) == null ? void 0 : Ee.person.id]);
  const Y = yd(o, !!(L && (k != null && k.face_scan) && !w && !y), (me) => N((he) => he && he.suggested !== me ? { ...he, suggested: me } : he)), J = ((ye = d == null ? void 0 : d.hub) == null ? void 0 : ye.person) ?? (d == null ? void 0 : d.person) ?? null, Ne = (me) => {
    v.busy || v.send({ text: me }, me);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: m.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: m.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Sd(m),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: J ? J.name : "Everyone" }),
        "."
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(d != null && d.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          d.pending_approvals,
          " waiting for approval"
        ] }),
        (d == null ? void 0 : d.hub) && F.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          d.hub.person.name,
          " in ",
          F.left,
          "s"
        ] }),
        (d == null ? void 0 : d.hub) && F.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: F.stay, children: "Stay" }),
        ((ce = d == null ? void 0 : d.hub) == null ? void 0 : ce.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => P(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => hl(o).then(x), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        L && k && !(d != null && d.hub) && k.people.map((me) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${k.suggested === me.id ? "on" : ""}`, "aria-label": `Sign in as ${me.name}`, "aria-current": k.suggested === me.id ? "true" : void 0, onClick: () => M(me), children: [
          /* @__PURE__ */ l.jsx(mt, { p: me, size: 40, ring: k.suggested === me.id }),
          /* @__PURE__ */ l.jsx("span", { children: k.suggested === me.id ? `${me.name}? Tap` : me.name })
        ] }, me.id)),
        h
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(f) }),
    Y && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: Y }),
    L && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(Io, { api: o }),
    c === "panel" ? /* @__PURE__ */ l.jsx(dp, { api: o, c: v, data: d, now: m, ask: Ne }) : /* @__PURE__ */ l.jsx(fp, { api: o, c: v, data: d, reload: x }),
    y && ((ue = d == null ? void 0 : d.hub) == null ? void 0 : ue.teach) && /* @__PURE__ */ l.jsx(wd, { api: o, teach: d.hub.teach, name: d.hub.person.name, onClose: () => P(!1) }),
    w && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Do, { api: o, people: k, pick: w, onBack: () => M(null), onDone: () => {
      M(null), x();
    } }) })
  ] });
}
const ul = (o, a, c) => o == null ? void 0 : o.cards.find((h) => c ? h.id === c : h.kind === a);
function dp({ api: o, c: a, data: c, now: h, ask: d }) {
  var P, F, L, Y;
  const f = [...a.lines].reverse().find((J) => !J.me && !J.confirm && !J.waiting), x = [...a.lines].reverse().find((J) => J.me), v = a.lines.filter((J) => J.confirm && !J.confirm.done || J.waiting).slice(-2), m = c == null ? void 0 : c.cards.flatMap((J) => J.kind === "schedule" ? J.items ?? [] : []).find((J) => !J.done && gd(J.time, h)), k = ((P = ul(c, "meals")) == null ? void 0 : P.items) ?? [], N = k.find((J) => /dinner/i.test(J.label ?? "")) ?? k[0], w = ul(c, "", "shopping") ?? ul(c, "checklist"), M = ul(c, "entities"), y = a.rec ? "Listening… tap FAITH to send" : a.state === "thinking" ? a.thinking : a.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: a.mic, disabled: a.busy, "aria-label": a.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(sr, { size: 200, tone: o.dark ? "dark" : "light", state: a.state, rings: a.rings, jobs: a.jobs, busy: a.out, level: a.level }) }),
      y && /* @__PURE__ */ l.jsx("div", { className: "hint", children: y }),
      x && !a.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        x.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: f && f.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: f.text }),
        !!((F = f.photos) != null && F.length) && /* @__PURE__ */ l.jsx(ml, { api: o, photos: f.photos.slice(0, 6) })
      ] }) }),
      v.map((J, Ne) => /* @__PURE__ */ l.jsx(Zr, { l: J, answer: a.answer }, Ne))
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-panels", children: [
      /* @__PURE__ */ l.jsx(dl, { icon: "mdi:calendar-clock", title: "Next up", onAsk: () => d("What's next today?"), children: m ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("div", { className: "v", children: m.title }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          rr(m.time),
          m.meta ? ` · ${m.meta}` : ""
        ] })
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing else today." }) }),
      /* @__PURE__ */ l.jsx(dl, { icon: "mdi:silverware-fork-knife", title: "Dinner", onAsk: () => d("What's for dinner?"), children: N ? /* @__PURE__ */ l.jsx("div", { className: "v", children: N.title }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Not planned yet." }) }),
      /* @__PURE__ */ l.jsx(dl, { icon: "mdi:cart-outline", title: `Shopping${(L = w == null ? void 0 : w.items) != null && L.length ? ` (${w.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (Y = w == null ? void 0 : w.items) != null && Y.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        w.items.slice(0, 4).map((J) => J.title).join(", "),
        w.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      M && /* @__PURE__ */ l.jsx(dl, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (M.entities ?? []).slice(0, 3).map((J) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        J.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: J.state })
      ] }, J.entity_id)) }),
      /* @__PURE__ */ l.jsx(md, { api: o, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(gl, { c: a, placeholder: "Or type to FAITH" })
  ] });
}
function dl({ icon: o, title: a, onAsk: c, children: h }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: c, "aria-label": `${a}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: o }),
      a
    ] }),
    h
  ] });
}
function fp({ api: o, c: a, data: c, reload: h }) {
  const [d, f] = z.useState(""), x = z.useRef(null);
  return z.useEffect(() => {
    var v;
    (v = x.current) == null || v.scrollIntoView({ block: "nearest" });
  }, [a.lines]), /* @__PURE__ */ l.jsxs("div", { className: "home-dash", children: [
    /* @__PURE__ */ l.jsxs("section", { className: "home-box home-chat", "aria-label": "Ask FAITH", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          /* @__PURE__ */ l.jsx(sr, { size: 36, tone: o.dark ? "dark" : "light", state: a.state, rings: a.rings, jobs: a.jobs, busy: a.out, level: a.level }),
          "Ask FAITH"
        ] }),
        a.lines.length > 0 && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: a.fresh, children: "New" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
        !a.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list." }),
        a.lines.slice(-12).map((v, m) => {
          var k, N;
          return v.confirm || v.waiting ? /* @__PURE__ */ l.jsx(Zr, { l: v, answer: a.answer }, m) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: v.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${v.me ? "me" : "faith"}`, children: v.me ? v.text : /* @__PURE__ */ l.jsx(Xr, { text: v.text }) }),
            !!((k = v.photos) != null && k.length) && /* @__PURE__ */ l.jsx(ml, { api: o, photos: v.photos }),
            !!((N = v.tools) != null && N.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(v.tools.map(kd))].map((w) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: w }, w)) })
          ] }, m);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: x })
      ] }),
      /* @__PURE__ */ l.jsx(gl, { c: a })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((c == null ? void 0 : c.cards) ?? []).map((v) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(vd, { c: v, api: o, can: !!(c != null && c.can_approve), reload: h, say: f }) }, v.id)),
      /* @__PURE__ */ l.jsx(md, { api: o }),
      c && !c.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const qu = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function hp(o, a) {
  const [c, h] = z.useState(null), [d, f] = z.useState(""), x = z.useRef(void 0), v = z.useRef(void 0), m = z.useCallback(async (k = !1) => {
    try {
      const N = !k && v.current === a, w = await o.call("/api/ha/whiteboard", { ...a ? { board: a } : {}, ...N && x.current !== void 0 ? { since: x.current } : {} });
      if (f(""), w.board.unchanged) return;
      x.current = w.board.version, v.current = a, h({ boards: w.boards, board: { ...w.board, strokes: w.board.strokes ?? [] } });
    } catch (N) {
      f(Ye(N.message));
    }
  }, [o, a]);
  return z.useEffect(() => {
    m(!0);
    const k = setInterval(() => {
      document.hidden || m();
    }, 4e3);
    return () => clearInterval(k);
  }, [m]), { view: c, setView: h, err: d, load: m, ver: x };
}
function pd({ strokes: o, draw: a, label: c }) {
  const h = z.useRef(null), d = z.useRef(null), f = z.useCallback(() => {
    h.current && sp(h.current, o, d.current);
  }, [o]);
  z.useEffect(() => {
    f();
    const m = new ResizeObserver(f);
    return h.current && m.observe(h.current), () => m.disconnect();
  }, [f]);
  const x = (m) => op(h.current, m.clientX, m.clientY), v = a ? {
    onPointerDown: (m) => {
      m.currentTarget.setPointerCapture(m.pointerId), d.current = { c: a.pen, w: a.pen === "erase" ? a.size * 3 : a.size, p: x(m) }, f();
    },
    onPointerMove: (m) => {
      const k = d.current;
      if (!k) return;
      const [N, w] = x(m), M = k.p.length;
      Math.abs(N - k.p[M - 2]) + Math.abs(w - k.p[M - 1]) < 3 || M >= 8e3 || (k.p.push(N, w), f());
    },
    onPointerUp: () => {
      const m = d.current;
      d.current = null, m && a.onLine(m);
    },
    onPointerCancel: () => {
      d.current = null, f();
    }
  } : {};
  return /* @__PURE__ */ l.jsx("canvas", { ref: h, className: `wb-canvas ${a ? "draw" : ""}`, role: "img", "aria-label": c, ...v });
}
function md({ api: o, small: a }) {
  var k;
  const [c, h] = z.useState(!1), [d, f] = z.useState(), x = hp(o, d);
  if (x.err && !x.view) return null;
  const v = (k = x.view) == null ? void 0 : k.board, m = (v == null ? void 0 : v.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${a ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          x.view && x.view.boards.length > 1 ? `Whiteboard: ${v == null ? void 0 : v.name}` : "Whiteboard"
        ] }),
        !a && /* @__PURE__ */ l.jsxs("button", { onClick: () => h(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => h(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(pd, { strokes: m, label: m.length ? `The whiteboard, ${m.length} lines` : "The whiteboard, empty" }) })
    ] }),
    c && /* @__PURE__ */ l.jsx(pp, { api: o, b: x, pick: d, setPick: f, onClose: () => h(!1) })
  ] });
}
function pp({ api: o, b: a, pick: c, setPick: h, onClose: d }) {
  var F;
  const [f, x] = z.useState(qu[0][0]), [v, m] = z.useState(4), [k, N] = z.useState(""), w = (F = a.view) == null ? void 0 : F.board, M = (w == null ? void 0 : w.strokes) ?? [], y = async (L, Y) => {
    if (w)
      try {
        await o.call(`/api/ha/whiteboard/${L}`, { board: w.id }), N(Y), await a.load(!0);
      } catch (J) {
        N(Ye(J.message));
      }
  }, P = async (L) => {
    if (w) {
      a.setView((Y) => Y && { ...Y, board: { ...Y.board, strokes: [...Y.board.strokes ?? [], L] } });
      try {
        const Y = await o.call("/api/ha/whiteboard/strokes", { board: w.id, stroke: L });
        a.ver.current = Y.version;
      } catch (Y) {
        N(Ye(Y.message)), await a.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      a.view && a.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: c ?? (w == null ? void 0 : w.id), onChange: (L) => h(L.target.value), children: a.view.boards.map((L) => /* @__PURE__ */ l.jsx("option", { value: L.id, children: L.name }, L.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        qu.map(([L, Y]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === L, "aria-label": Y, className: `pen ${f === L ? "on" : ""}`, onClick: () => x(L), children: /* @__PURE__ */ l.jsx("span", { style: { background: L } }) }, L)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => x("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([L, Y]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": v === L, className: v === L ? "on" : "", onClick: () => m(L), children: Y }, L)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-right", children: [
        /* @__PURE__ */ l.jsxs("button", { onClick: () => y("undo", "Took off the last line."), disabled: !M.length, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:undo" }),
          "Undo"
        ] }),
        w != null && w.can_restore && !M.length ? /* @__PURE__ */ l.jsxs("button", { onClick: () => y("restore", "Brought it back."), children: [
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
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: w && /* @__PURE__ */ l.jsx(pd, { strokes: M, draw: { pen: f, size: v, onLine: P }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const mp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, gp = (o) => o.split(/\s+/).map((a) => a[0]).join("").slice(0, 2).toUpperCase(), mt = ({ p: o, size: a = 40, ring: c }) => {
  const h = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: a, height: a, fontSize: a * 0.36, background: o.color || "var(--fc-accent)", color: Co(o.color) }, children: gp(o.name) });
  return c ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: h }) : h;
};
function Co(o) {
  const a = /^#?([0-9a-f]{6})$/i.exec(o || "");
  if (!a) return;
  const c = (d) => {
    const f = parseInt(a[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, h = 0.2126 * c(0) + 0.7152 * c(2) + 0.0722 * c(4);
  return (h + 0.05) / 0.0625 > 1.05 / (h + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ye = (o) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(o) ? "FAITH isn't answering. Check that its container is running." : o;
function rr(o) {
  if (!o) return "";
  if (/^\d{2}:\d{2}$/.test(o)) {
    const [a, c] = o.split(":").map(Number);
    return new Date(2e3, 0, 1, a, c).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(o)) {
    const a = /* @__PURE__ */ new Date(`${o}T12:00:00`), c = Math.round((new Date(a.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return c === 0 ? "Today" : c === 1 ? "Tomorrow" : a.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return o;
}
function Xr({ text: o }) {
  const a = (f) => f.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((x, v) => /^(\*\*|__).+\1$/.test(x) ? /* @__PURE__ */ l.jsx("b", { children: x.slice(2, -2) }, v) : /^\*.+\*$/.test(x) ? /* @__PURE__ */ l.jsx("i", { children: x.slice(1, -1) }, v) : /^`.+`$/.test(x) ? /* @__PURE__ */ l.jsx("code", { children: x.slice(1, -1) }, v) : x), c = [];
  let h = [];
  const d = () => {
    h.length && c.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: h }, `l${c.length}`)), h = [];
  };
  return o.split(`
`).forEach((f, x) => {
    const v = f.replace(/^#{1,6}\s+/, ""), m = v.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) {
      h.push(/* @__PURE__ */ l.jsx("li", { children: a(m[1]) }, x));
      return;
    }
    d(), c.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      a(v),
      `
`
    ] }, x));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: c });
}
const gd = (o, a = /* @__PURE__ */ new Date()) => {
  if (!o || !/^\d{2}:\d{2}$/.test(o)) return !0;
  const [c, h] = o.split(":").map(Number);
  return c * 60 + h >= a.getHours() * 60 + a.getMinutes();
};
function or(o, a, c = {}, h = 6e4) {
  const [d, f] = z.useState(null), [x, v] = z.useState(""), m = z.useCallback(() => o.call(a, c).then((k) => {
    f(k), v("");
  }).catch((k) => v(k.message)), [o, a, JSON.stringify(c)]);
  return z.useEffect(() => {
    m();
    const k = setInterval(m, h), N = (w) => {
      var y;
      const M = (y = w.detail) == null ? void 0 : y.screen;
      (!M || M === o.screen) && m();
    };
    return window.addEventListener("faith-hub-changed", N), window.addEventListener(wo, m), () => {
      clearInterval(k), window.removeEventListener("faith-hub-changed", N), window.removeEventListener(wo, m);
    };
  }, [m, h]), { data: d, err: x, load: m };
}
function vp({ api: o, items: a, can: c, onDone: h, say: d }) {
  const f = (x, v) => o.call(`/api/ha/approvals/${x}`, { approve: v }).then((m) => {
    d(m.text), h();
  }).catch((m) => d(Ye(m.message)));
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("ul", { children: a.map((x) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ l.jsx("div", { children: x.summary }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          "Asked by ",
          x.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      c && /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ l.jsx("button", { className: "primary", "aria-label": `Approve: ${x.summary}`, onClick: () => f(x.id, !0), children: "Approve" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Deny: ${x.summary}`, onClick: () => f(x.id, !1), children: "Deny" })
      ] })
    ] }, x.id)) }),
    !c && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function vd({ c: o, api: a, can: c, reload: h, say: d }) {
  var k;
  const f = (N) => a.call("/api/ha/shopping/done", { args: { item: N } }).then((w) => {
    d(w.approval ? `Asked a grown-up to tick ${N} off.` : `Ticked ${N} off.`), h();
  }).catch((w) => d(Ye(w.message))), x = o.items ?? [];
  let v;
  o.error ? v = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ye(o.error) }) : o.empty ? v = /* @__PURE__ */ l.jsx("div", { className: "empty", children: o.empty }) : o.kind === "schedule" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((N, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsx("span", { className: "time", children: rr(N.time) }),
    /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ l.jsx("div", { children: N.title }),
      N.meta && /* @__PURE__ */ l.jsx("div", { className: "meta", children: N.meta })
    ] })
  ] }, w)) }) : o.kind === "meals" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((N, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsxs("span", { className: "label grow", children: [
      N.label,
      N.time && rr(N.time) !== "Today" ? ` · ${rr(N.time)}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("span", { children: N.title })
  ] }, w)) }) : o.kind === "checklist" || o.kind === "list" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((N, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    o.kind === "checklist" && /* @__PURE__ */ l.jsx("button", { className: "tick", "aria-label": `Tick ${N.title} off the list`, onClick: () => f(N.title), children: /* @__PURE__ */ l.jsx("span", { className: `check ${N.done ? "done" : ""}` }) }),
    /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
      N.label && /* @__PURE__ */ l.jsxs("span", { className: "label", children: [
        N.label,
        " "
      ] }),
      N.title
    ] }),
    (N.meta || N.time) && /* @__PURE__ */ l.jsx("span", { className: "meta", children: N.meta || rr(N.time) })
  ] }, w)) }) : o.kind === "entities" ? v = /* @__PURE__ */ l.jsx("div", { className: "tiles", children: (o.entities ?? []).map((N) => /* @__PURE__ */ l.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ l.jsx("div", { className: "meta", children: N.name }),
    /* @__PURE__ */ l.jsx("div", { className: "v", children: N.state })
  ] }, N.entity_id)) }) : o.kind === "approvals" ? v = /* @__PURE__ */ l.jsx(vp, { api: a, items: o.approvals ?? [], can: c, onDone: h, say: d }) : v = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: o.text });
  const m = o.kind === "checklist" ? x.length : o.kind === "approvals" ? (k = o.approvals) == null ? void 0 : k.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: mp[o.id] || "mdi:note-text-outline" }),
      o.title,
      m ? /* @__PURE__ */ l.jsx("span", { className: "count", children: m }) : null
    ] }),
    v
  ] });
}
function xp({ api: o, layout: a, onDone: c }) {
  const h = a.available, [d, f] = z.useState([...a.order, ...h.map((y) => y.id).filter((y) => !a.order.includes(y))]), [x, v] = z.useState(a.hidden), [m, k] = z.useState(""), N = (y) => {
    var P;
    return ((P = h.find((F) => F.id === y)) == null ? void 0 : P.title) ?? y;
  }, w = (y, P) => f((F) => {
    const L = [...F], Y = y + P;
    return Y < 0 || Y >= L.length ? F : ([L[y], L[Y]] = [L[Y], L[y]], L);
  }), M = (y) => o.call("/api/ha/prefs/cards", y).then(c).catch((P) => k(P.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((y, P) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !x.includes(y), onChange: (F) => v((L) => F.target.checked ? L.filter((Y) => Y !== y) : [...L, y]) }),
        "Show ",
        N(y)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${N(y)} up`, disabled: P === 0, onClick: () => w(P, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${N(y)} down`, disabled: P === d.length - 1, onClick: () => w(P, 1), children: "↓" })
    ] }, y)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => M({ order: d, hidden: x }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: c, children: "Cancel" }),
      a.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => M({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: m })
  ] });
}
function yp({ api: o, config: a }) {
  var N;
  const { data: c, err: h, load: d } = or(o, "/api/ha/view", a.cards ? { cards: a.cards } : {}), [f, x] = z.useState(!1), [v, m] = z.useState("");
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!c) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const k = c.person ? `${c.person.name}'s` : "The family's";
  return f && c.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(xp, { api: o, layout: c.layout, onDone: () => {
    x(!1), d();
  } }) }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    a.title !== "" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((N = c.layout) == null ? void 0 : N.can_arrange) && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => x(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hello", children: a.title ?? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        k,
        " ",
        /* @__PURE__ */ l.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    a.show_apps !== !1 && c.apps.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "section", children: /* @__PURE__ */ l.jsx("div", { className: "apps", children: c.apps.map((w) => /* @__PURE__ */ l.jsxs("a", { href: w.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ l.jsx("span", { children: w.icon || "↗" }),
      w.name
    ] }, w.id)) }) }),
    c.cards.map((w) => /* @__PURE__ */ l.jsx(vd, { c: w, api: o, can: c.can_approve, reload: d, say: m }, w.id)),
    !c.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: v })
  ] });
}
const Lo = (o) => o.call("/api/ha/hub/people");
function Do({ api: o, people: a, pick: c, onBack: h, onDone: d }) {
  const [f, x] = z.useState(""), [v, m] = z.useState(""), k = async (w) => {
    m("");
    try {
      const M = await o.call("/api/ha/hub/signin", w);
      _o(o.screen, M.hub_session), d();
    } catch (M) {
      m(M.message), x("");
    }
  }, N = (w) => x((M) => (M + w).slice(0, 8));
  return z.useEffect(() => {
    const w = (M) => {
      const y = M.composedPath()[0];
      if (!(y && /^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName))) {
        if (/^[0-9]$/.test(M.key)) N(M.key);
        else if (M.key === "Backspace") x((P) => P.slice(0, -1));
        else if (M.key === "Enter")
          f.length >= 4 && k({ person: c.id, pin: f });
        else if (M.key === "Escape") h();
        else return;
        M.preventDefault();
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [f, c.id]), /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${c.name}`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx(mt, { p: c, size: 44 }),
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Hi, ",
        c.name
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: h, children: "Back" })
    ] }),
    (a == null ? void 0 : a.face_unlock) && a.suggested === c.id && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k({ person: c.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ l.jsx("div", { className: "dots", role: "status", "aria-label": `${f.length} digit${f.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, f.length) }, (w, M) => /* @__PURE__ */ l.jsx("span", { className: M < f.length ? "on" : "" }, M)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((w) => /* @__PURE__ */ l.jsx("button", { onClick: () => N(w), children: w }, w)),
      /* @__PURE__ */ l.jsx("button", { onClick: () => x(f.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => N("0"), children: "0" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: f.length < 4, onClick: () => k({ person: c.id, pin: f }), children: "OK" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function Io({ api: o }) {
  const [a, c] = z.useState(""), [h, d] = z.useState(""), [f, x] = z.useState(!1), v = (k) => {
    k.length !== 6 || f || (x(!0), d(""), o.call("/api/ha/hub/pair", { code: k }).then((N) => Ih(o.screen, N.device_token)).catch((N) => {
      d(N.message), c("");
    }).finally(() => x(!1)));
  }, m = (k) => {
    const N = k.replace(/\D/g, "").slice(0, 6);
    c(N), N.length === 6 && v(N);
  };
  return /* @__PURE__ */ l.jsxs("form", { className: "pair", onSubmit: (k) => {
    k.preventDefault(), v(a);
  }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx(sr, { size: 64, tone: o.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ l.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ l.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ l.jsx("b", { children: o.screen }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (k, N) => /* @__PURE__ */ l.jsx("span", { className: N < a.length ? "on" : N === a.length ? "next" : "", children: a[N] ?? "" }, N)),
      /* @__PURE__ */ l.jsx("input", { value: a, onChange: (k) => m(k.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: f })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "primary pair-go", type: "submit", disabled: a.length !== 6 || f, children: f ? "Pairing…" : "Pair" }),
    h ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: h }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function xd(o) {
  const a = z.useRef(null), [c, h] = z.useState("");
  return z.useEffect(() => {
    var v;
    if (!o) return;
    let f = null, x = !1;
    return (v = navigator.mediaDevices) == null || v.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((m) => {
      if (x) {
        m.getTracks().forEach((N) => N.stop());
        return;
      }
      f = m;
      const k = document.createElement("video");
      k.muted = !0, k.playsInline = !0, k.srcObject = m, k.play().catch(() => {
      }), a.current = k, h("");
    }).catch(() => h("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      x = !0, f == null || f.getTracks().forEach((m) => m.stop()), a.current = null;
    };
  }, [o]), { grab: z.useCallback(() => {
    const f = a.current;
    if (!f || !f.videoWidth) return null;
    const x = Math.min(1, 640 / f.videoWidth), v = document.createElement("canvas");
    return v.width = Math.round(f.videoWidth * x), v.height = Math.round(f.videoHeight * x), v.getContext("2d").drawImage(f, 0, 0, v.width, v.height), v.toDataURL("image/jpeg", 0.8);
  }, []), err: c };
}
function yd(o, a, c) {
  const h = xd(a);
  return z.useEffect(() => {
    if (!a) return;
    let d = !1;
    const x = setInterval(async () => {
      if (d || document.hidden) return;
      const v = h.grab();
      if (v) {
        d = !0;
        try {
          const m = await o.call("/api/ha/hub/face", { image: v });
          c(m.suggested ?? null);
        } catch {
        }
        d = !1;
      }
    }, 4e3);
    return () => clearInterval(x);
  }, [a, h.grab]), h.err;
}
function wd({ api: o, teach: a, name: c, onClose: h }) {
  const [d, f] = z.useState(""), [x, v] = z.useState(null), [m, k] = z.useState(!1), N = xd(a.face), w = async () => {
    f("Look at the screen…"), k(!0);
    let y = 0;
    try {
      for (let P = 0; P < 3; P++) {
        await new Promise((L) => setTimeout(L, 900));
        const F = N.grab();
        if (!F) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          y = (await o.call("/api/ha/hub/teach", { kind: "face", image: F })).samples, f(`Got it (${P + 1} of 3). Turn your head a little.`);
        } catch (L) {
          f(L.message);
          return;
        }
      }
      f(`Thanks, ${c}. FAITH has ${y} pictures of your face (only numbers, never the photo).`);
    } finally {
      k(!1);
    }
  }, M = async () => {
    if (x) {
      x.stop(), v(null);
      return;
    }
    try {
      const y = await navigator.mediaDevices.getUserMedia({ audio: !0 }), P = new MediaRecorder(y), F = [];
      P.ondataavailable = (L) => L.data.size && F.push(L.data), P.onstop = async () => {
        y.getTracks().forEach((Y) => Y.stop());
        const L = new Blob(F, { type: P.mimeType || "audio/webm" });
        try {
          const Y = await o.call("/api/ha/hub/teach", { kind: "voice", audio: Fo(new Uint8Array(await L.arrayBuffer())), mime: L.type.split(";")[0] });
          f(`Saved. FAITH has ${Y.samples} recording${Y.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (Y) {
          f(Y.message);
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
        x == null || x.stop(), v(null), h();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    a.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: w, disabled: !!x || m, children: m ? "Taking photos…" : "Teach my face" }),
    a.face && N.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: N.err }),
    a.voice && /* @__PURE__ */ l.jsx("button", { onClick: M, disabled: m, children: x ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function Ro(o, a) {
  var h;
  const c = z.useRef(0);
  z.useEffect(() => {
    if (!(a != null && a.hub)) return;
    const d = () => {
      Date.now() - c.current > 15e3 && (c.current = Date.now(), o.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(h = a == null ? void 0 : a.hub) == null ? void 0 : h.person.id]), z.useEffect(() => {
    a && !a.hub && a.household && o.screen && rd(o.screen) && _o(o.screen, null);
  }, [a]);
}
function Ao(o, a, c) {
  var v, m;
  const [h, d] = z.useState(0), [, f] = z.useState(0);
  z.useEffect(() => {
    d(a != null && a.hub ? Date.now() + a.hub.remaining_seconds * 1e3 : 0);
  }, [(v = a == null ? void 0 : a.hub) == null ? void 0 : v.remaining_seconds, (m = a == null ? void 0 : a.hub) == null ? void 0 : m.person.id]), z.useEffect(() => {
    if (!h) return;
    const k = setInterval(() => f((N) => N + 1), 1e3);
    return () => clearInterval(k);
  }, [h]);
  const x = h ? Math.max(0, Math.round((h - Date.now()) / 1e3)) : 1 / 0;
  return { soon: x <= 20, left: x, stay: () => o.call("/api/ha/hub/activity").then(c).catch(() => {
  }) };
}
const hl = async (o) => {
  await o.call("/api/ha/hub/signout").catch(() => {
  }), _o(o.screen, null);
};
function wp({ api: o }) {
  const { data: a, err: c, load: h } = or(o, "/api/ha/view", { cards: [] }, 1e4), [d, f] = z.useState(null), [x, v] = z.useState(null), [m, k] = z.useState("");
  Ro(o, a);
  const N = Ao(o, a, h);
  return o.screen ? c ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(c) }) }) : a ? a.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: a.hub.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: a.hub.person.name }),
      /* @__PURE__ */ l.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        N.soon ? ` · signing out in ${N.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
      N.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: N.stay, children: "Stay" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => hl(o), children: "Sign out" })
    ] })
  ] }) }) : a.person ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: a.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: a.person.name }),
      /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : a.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Io, { api: o }) }) : x ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Do, { api: o, people: d, pick: x, onBack: () => v(null), onDone: () => {
    v(null), f(null);
  } }) }) : d ? /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => f(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "people", children: d.people.map((w) => /* @__PURE__ */ l.jsxs("button", { className: `person ${d.suggested === w.id ? "suggested" : ""}`, onClick: () => v(w), children: [
      /* @__PURE__ */ l.jsx(mt, { p: w, size: 52 }),
      w.name
    ] }, w.id)) })
  ] }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => Lo(o).then((w) => {
        f(w);
        const M = w.people.find((y) => y.id === w.suggested);
        M && v(M);
      }).catch((w) => k(w.message)), children: "Sign in" }) })
    ] }),
    m && /* @__PURE__ */ l.jsx("div", { className: "err", children: m })
  ] }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ l.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const kp = [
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
], kd = (o) => {
  var a;
  return ((a = kp.find(([c]) => c.test(o))) == null ? void 0 : a[1]) ?? o.replace(/_/g, " ");
};
function jd(o) {
  const [a, c] = z.useState(!1), [h, d] = z.useState(1), [f, x] = z.useState(0);
  return z.useEffect(() => {
    let v = !0, m, k, N, w;
    const M = (P) => new Promise((F) => {
      const L = setTimeout(F, P);
      w = () => {
        clearTimeout(L), F();
      };
    }), y = () => {
      document.hidden || w == null || w();
    };
    return document.addEventListener("visibilitychange", y), (async () => {
      for (; v; ) {
        if (document.hidden) {
          m = k = void 0, await M(6e4);
          continue;
        }
        try {
          const P = await o.call("/api/ha/activity", k === void 0 ? {} : { since: k });
          if (!v) return;
          if (!P.version) {
            await M(6e4);
            continue;
          }
          (m === void 0 || P.jobs < m) && (m = P.jobs), k = P.version, c(P.busy), x(P.jobs - m), clearTimeout(N), P.busy ? d(P.level) : N = setTimeout(() => d(1), 4e3);
        } catch (P) {
          if (!v || /can't call|not found/i.test((P == null ? void 0 : P.message) ?? "")) return;
          c(!1), d(1), m = k = void 0, await M(15e3);
        }
      }
    })(), () => {
      v = !1, clearTimeout(N), w == null || w(), document.removeEventListener("visibilitychange", y);
    };
  }, [o]), { busy: a, rings: h, jobs: f };
}
let jp;
const Tn = () => jp ?? (jp = new AudioContext()), Sp = (o) => {
  const a = new Uint8Array(o.fftSize);
  o.getByteTimeDomainData(a);
  let c = 0;
  for (const h of a) c += ((h - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(c / a.length) * 4);
}, Fo = (o) => {
  let a = "";
  for (let c = 0; c < o.length; c += 32768) a += String.fromCharCode(...o.subarray(c, c + 32768));
  return btoa(a);
};
function pl(o, a, c = "") {
  const [h, d] = z.useState([]), [f, x] = z.useState(!1), [v, m] = z.useState(null), [k, N] = z.useState(!1), [w, M] = z.useState(0), y = z.useRef(null), P = z.useRef(null), F = z.useRef(null), L = z.useCallback(() => {
    y.current = null, o.call("/api/ha/chat/history").then((re) => {
      y.current = re.conversation_id, d(re.messages.map((ne) => ({ me: ne.role === "user", text: ne.content })));
    }).catch(() => d([]));
  }, [o]);
  z.useEffect(() => {
    L();
    const re = (ne) => {
      var Q;
      ((Q = ne.detail) == null ? void 0 : Q.screen) === o.screen && L();
    };
    return window.addEventListener("faith-hub-changed", re), () => window.removeEventListener("faith-hub-changed", re);
  }, [L]);
  const [, Y] = z.useState(0);
  z.useEffect(() => {
    if (!w) return;
    const re = setTimeout(() => Y((ne) => ne + 1), 3100);
    return () => clearTimeout(re);
  }, [w]), z.useEffect(() => () => {
    var re;
    (re = F.current) == null || re.pause();
  }, []);
  const J = async (re) => {
    var ne;
    try {
      const Q = await o.call("/api/ha/speak", { text: re });
      (ne = F.current) == null || ne.pause();
      const pe = new Audio(`data:${Q.mime};base64,${Q.audio}`), oe = Tn().createAnalyser();
      oe.fftSize = 512, Tn().createMediaElementSource(pe).connect(oe), oe.connect(Tn().destination), F.current = pe, P.current = oe, N(!0);
      const V = () => {
        F.current === pe && (P.current = null, N(!1));
      };
      pe.onended = V, pe.onerror = V, await Tn().resume(), await pe.play();
    } catch {
      P.current = null, N(!1);
    }
  }, Ne = async (re, ne) => {
    x(!0), d((Q) => [...Q, ...ne ? [{ me: !0, text: ne }] : [], { text: "…" }]);
    try {
      const Q = await o.call("/api/ha/chat", { ...re, ...c ? { lead: c } : {}, conversation_id: y.current });
      y.current = Q.conversation_id, d((pe) => {
        var oe;
        return [
          ...pe.slice(0, -1),
          ...Q.heard ? [{ me: !0, text: Q.heard + (Q.speaker ? ` (${Q.speaker.name}${Q.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...Q.confirms.map((V) => ({ text: "", confirm: V })),
          ...Q.approvals.map((V) => ({ text: "", waiting: V.summary })),
          { text: Q.text, tools: Q.tools, photos: (oe = Q.photos) != null && oe.length ? Q.photos : void 0 }
        ];
      }), M(Date.now()), a && Q.text && J(Q.text);
    } catch (Q) {
      d((pe) => [...pe.slice(0, -1), { text: Ye(Q.message) === Q.message ? `Sorry, that didn't work: ${Q.message}` : Ye(Q.message) }]);
    } finally {
      x(!1);
    }
  }, je = async () => {
    var re;
    if (v) {
      v.stop(), m(null);
      return;
    }
    (re = F.current) == null || re.pause(), P.current = null, N(!1);
    try {
      const ne = await navigator.mediaDevices.getUserMedia({ audio: !0 }), Q = new MediaRecorder(ne), pe = [];
      try {
        const oe = Tn().createAnalyser();
        oe.fftSize = 512, Tn().createMediaStreamSource(ne).connect(oe), P.current = oe, Tn().resume();
      } catch {
      }
      Q.ondataavailable = (oe) => oe.data.size && pe.push(oe.data), Q.onstop = async () => {
        ne.getTracks().forEach((V) => V.stop()), P.current = null;
        const oe = new Blob(pe, { type: Q.mimeType || "audio/webm" });
        Ne({ audio: Fo(new Uint8Array(await oe.arrayBuffer())), mime: oe.type.split(";")[0] }, "");
      }, Q.start(), m(Q);
    } catch {
      d((ne) => [...ne, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, Ee = (re, ne) => o.call(`/api/ha/confirm/${re}`, { approve: ne }).then((Q) => d((pe) => pe.map((oe) => {
    var V;
    return ((V = oe.confirm) == null ? void 0 : V.id) === re ? { ...oe, confirm: { ...oe.confirm, done: Q.text } } : oe;
  }))).catch((Q) => d((pe) => [...pe, { text: Q.message }])), ye = z.useCallback(() => P.current ? Sp(P.current) : void 0, []), ce = jd(o), ue = v ? "listening" : f || ce.busy ? "thinking" : k || !a && Date.now() - w < 3e3 ? "speaking" : "idle", me = `Thinking…${ue === "thinking" && ce.busy ? fd[ce.rings].replace(", ", " ") : ""}`, he = () => {
    y.current = null, d([]);
  };
  return { lines: h, busy: f, rec: v, state: ue, rings: ce.rings, jobs: ce.jobs, out: ce.busy, thinking: me, level: ye, send: Ne, mic: je, answer: Ee, fresh: he };
}
function ml({ api: o, photos: a }) {
  const [c, h] = z.useState({});
  z.useEffect(() => {
    let f = !0;
    for (const x of a) o.call("/api/ha/photo", { source: x.source, id: x.id }).then((v) => f && h((m) => ({ ...m, [x.id]: v.data_url }))).catch(() => {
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
    c[f.id] ? /* @__PURE__ */ l.jsx("img", { src: c[f.id], alt: "" }) : /* @__PURE__ */ l.jsx("span", { className: "ph" }),
    f.kind === "video" && /* @__PURE__ */ l.jsx("span", { className: "vid", children: "Video" })
  ] }, f.id)) });
}
function Zr({ l: o, answer: a }) {
  return o.confirm ? /* @__PURE__ */ l.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ l.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ l.jsx("b", { children: o.confirm.summary })
    ] }),
    o.confirm.done ? /* @__PURE__ */ l.jsx("div", { className: "meta", children: o.confirm.done }) : /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => a(o.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => a(o.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ l.jsx("div", { className: "box wait", children: /* @__PURE__ */ l.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ l.jsx("b", { children: o.waiting })
  ] }) });
}
const Np = 28e6;
async function Ep(o) {
  var d;
  const a = await createImageBitmap(o), c = Math.min(1, 1600 / Math.max(a.width, a.height)), h = document.createElement("canvas");
  return h.width = Math.round(a.width * c), h.height = Math.round(a.height * c), h.getContext("2d").drawImage(a, 0, 0, h.width, h.height), (d = a.close) == null || d.call(a), h.toDataURL("image/jpeg", 0.85);
}
function gl({ c: o, placeholder: a = "Ask FAITH" }) {
  const [c, h] = z.useState(""), [d, f] = z.useState(null), [x, v] = z.useState(""), m = z.useRef(null), k = async (w) => {
    if (v(""), !!w)
      try {
        if (w.type.startsWith("video/")) {
          if (w.size > Np) {
            v("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: Fo(new Uint8Array(await w.arrayBuffer())), mime: w.type, name: w.name });
        } else f({ kind: "photo", data: await Ep(w) });
      } catch {
        v("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, N = () => {
    const w = c.trim();
    if (!w && !d || o.busy) return;
    const M = { text: w };
    (d == null ? void 0 : d.kind) === "photo" && (M.image = d.data), (d == null ? void 0 : d.kind) === "video" && (M.video = d.data, M.video_mime = d.mime), o.send(M, d ? `${d.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${w ? `: ${w}` : ""}` : w), h(""), f(null);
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
    /* @__PURE__ */ l.jsxs("form", { className: "ask", onSubmit: (w) => {
      w.preventDefault(), N();
    }, children: [
      /* @__PURE__ */ l.jsx("button", { type: "button", className: o.rec ? "rec" : "", title: o.rec ? "Stop and send" : "Talk", "aria-label": o.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!o.rec, disabled: o.busy, onClick: o.mic, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: o.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: o.busy || !!o.rec, onClick: () => {
        var w;
        return (w = m.current) == null ? void 0 : w.click();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ l.jsx("input", { ref: m, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (w) => {
        var M;
        k((M = w.target.files) == null ? void 0 : M[0]), w.target.value = "";
      } }),
      /* @__PURE__ */ l.jsx("input", { value: c, onChange: (w) => h(w.target.value), "aria-label": "Message to FAITH", placeholder: o.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : a }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: o.busy || !c.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Cp({ api: o, config: a }) {
  const c = pl(o, a.speak === !0), h = z.useRef(null);
  return z.useEffect(() => {
    var d;
    (d = h.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [c.lines]), /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx(sr, { className: "emblem", size: 56, tone: o.dark ? "dark" : "light", state: c.state, rings: c.rings, jobs: c.jobs, busy: c.out, level: c.level }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Ask FAITH" }),
      c.lines.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: c.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !c.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      c.lines.map((d, f) => {
        var x, v;
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(Zr, { l: d, answer: c.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Xr, { text: d.text }) }),
          !!((x = d.photos) != null && x.length) && /* @__PURE__ */ l.jsx(ml, { api: o, photos: d.photos }),
          !!((v = d.tools) != null && v.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(kd))].map((m) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: m }, m)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: h })
    ] }),
    /* @__PURE__ */ l.jsx(gl, { c })
  ] });
}
const Sd = (o) => o.getHours() < 5 ? "Good night" : o.getHours() < 12 ? "Good morning" : o.getHours() < 18 ? "Good afternoon" : "Good evening";
function Nd({ api: o, config: a }) {
  var ue, me, he, re, ne, Q, pe, oe;
  const { data: c, err: h, load: d } = or(o, "/api/ha/view", { cards: a.cards ?? ["today"] }, 3e4), f = pl(o, a.speak !== !1), [x, v] = z.useState(/* @__PURE__ */ new Date()), [m, k] = z.useState(null), [N, w] = z.useState(null), [M, y] = z.useState(!1);
  z.useEffect(() => {
    const V = setInterval(() => v(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(V);
  }, []), z.useEffect(() => {
    c != null && c.hub || y(!1);
  }, [(ue = c == null ? void 0 : c.hub) == null ? void 0 : ue.person.id]), Ro(o, c);
  const P = Ao(o, c, d), F = !!o.screen && !!c && !c.person;
  z.useEffect(() => {
    F && (c != null && c.can_sign_in) && Lo(o).then(k).catch(() => {
    });
  }, [F, c == null ? void 0 : c.can_sign_in, (me = c == null ? void 0 : c.hub) == null ? void 0 : me.person.id]);
  const L = yd(o, !!(F && (m != null && m.face_scan) && !N && !M), (V) => k((ve) => ve && ve.suggested !== V ? { ...ve, suggested: V } : ve)), Y = ((he = c == null ? void 0 : c.hub) == null ? void 0 : he.person) ?? (c == null ? void 0 : c.person) ?? null, J = [...f.lines].reverse().find((V) => !V.me && !V.confirm && !V.waiting), Ne = [...f.lines].reverse().find((V) => V.me), je = f.lines.filter((V) => V.confirm && !V.confirm.done || V.waiting).slice(-2), Ee = c == null ? void 0 : c.cards.flatMap((V) => V.kind === "schedule" ? V.items ?? [] : []).find((V) => !V.done && gd(V.time, x)), ye = Number(a.size) || 300, ce = f.rec ? "Listening… tap FAITH to send" : f.state === "thinking" ? f.thinking : f.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: x.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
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
        (c == null ? void 0 : c.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => hl(o).then(d), children: [
          "Sign out ",
          c.hub.person.name
        ] })
      ] })
    ] }),
    h && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Sd(x),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: Y ? Y.name : "Everyone" }),
        "."
      ] }),
      (Ee || !!((ne = c == null ? void 0 : c.home) != null && ne.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [Ee ? `Next: ${rr(Ee.time)} ${Ee.title}` : "", (Q = c == null ? void 0 : c.home) != null && Q.length ? `Home now: ${c.home.map((V) => V.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(sr, { size: ye, tone: o.dark ? "dark" : "light", state: f.state, rings: f.rings, jobs: f.jobs, busy: f.out, level: f.level }) }),
      ce && /* @__PURE__ */ l.jsx("div", { className: "hint", children: ce }),
      Ne && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        Ne.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: J && J.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: J.text }),
        !!((pe = J.photos) != null && pe.length) && /* @__PURE__ */ l.jsx(ml, { api: o, photos: J.photos.slice(0, 6) })
      ] }) }),
      je.map((V, ve) => /* @__PURE__ */ l.jsx(Zr, { l: V, answer: f.answer }, ve))
    ] }),
    a.show_input !== !1 && /* @__PURE__ */ l.jsx(gl, { c: f, placeholder: "Or type to FAITH" }),
    F && (c == null ? void 0 : c.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(Io, { api: o }) }),
    F && m && !(c != null && c.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      m.people.map((V) => /* @__PURE__ */ l.jsxs("button", { className: `face ${m.suggested === V.id ? "on" : ""}`, "aria-current": m.suggested === V.id ? "true" : void 0, onClick: () => w(V), children: [
        /* @__PURE__ */ l.jsx(mt, { p: V, size: 56, ring: m.suggested === V.id }),
        V.name,
        m.suggested === V.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, V.id)),
      L && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: L })
    ] }),
    M && ((oe = c == null ? void 0 : c.hub) == null ? void 0 : oe.teach) && /* @__PURE__ */ l.jsx(wd, { api: o, teach: c.hub.teach, name: c.hub.person.name, onClose: () => y(!1) }),
    N && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Do, { api: o, people: m, pick: N, onBack: () => w(null), onDone: () => {
      w(null), d();
    } }) })
  ] });
}
const Ju = (o) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: o.currency || "USD" }).format(o.amount);
  } catch {
    return `${o.amount.toFixed(2)} ${o.currency}`;
  }
};
function bp({ api: o, config: a }) {
  const { data: c, err: h, load: d } = or(o, "/api/ha/rewards"), [f, x] = z.useState(""), v = (k, N, w) => o.call(k, { args: N }).then((M) => {
    x(M.approval ? `${w} A grown-up will approve it.` : w), d();
  }).catch((M) => x(M.message));
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!c) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const m = (k) => `${k} pt${k === 1 ? "" : "s"}`;
  return /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ l.jsx("h2", { children: a.title ?? "Points & rewards" })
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
            /* @__PURE__ */ l.jsx("b", { children: Ju(c.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Jobs" }),
        !c.activities.some((k) => k.kids_can_claim) && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: c.activities.filter((k) => k.kids_can_claim).map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsx("span", { className: "grow", children: k.name }),
          /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
            "+",
            m(k.points)
          ] }),
          /* @__PURE__ */ l.jsx("button", { onClick: () => v("/api/ha/rewards/claim", { activity: k.id }, `Asked for ${m(k.points)} for "${k.name}".`), children: "I did it" })
        ] }, k.id)) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Rewards" }),
        !c.rewards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: c.rewards.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
            k.name,
            k.kind === "money" && k.amount && c.me.card && !/card/i.test(k.name) ? /* @__PURE__ */ l.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "pill", children: m(k.cost) }),
          /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: c.me.points < k.cost, onClick: () => v("/api/ha/rewards/redeem", { reward: k.id }, `Asked for "${k.name}".`), children: "Get it" })
        ] }, k.id)) })
      ] })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      !c.kids.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ l.jsx("ul", { children: c.kids.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ l.jsx(mt, { p: k, size: 34 }),
        /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
          k.name,
          k.card && /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
            " · card ",
            Ju(k.card)
          ] })
        ] }),
        /* @__PURE__ */ l.jsx("span", { className: "pill", children: m(k.points) }),
        c.can_give && /* @__PURE__ */ l.jsx("div", { className: "btns", children: c.allowed_points.map((N) => /* @__PURE__ */ l.jsxs("button", { "aria-label": `Give ${k.name} ${m(N)}`, onClick: () => v("/api/ha/rewards/award", { person: k.id, points: N, reason: "Well done (from the dashboard)" }, `Gave ${k.name} ${m(N)}.`), children: [
          "+",
          N
        ] }, N)) })
      ] }, k.id)) }),
      !c.can_give && c.kids.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: f })
  ] });
}
const ed = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function _p({ api: o, config: a }) {
  const c = a.quote ?? ed[Math.floor(Date.now() / 864e5) % ed.length], h = z.useRef(null), d = jd(o), f = () => {
    var x;
    return (x = h.current) == null ? void 0 : x.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: a.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: h, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: f, onKeyDown: (x) => {
    (x.key === "Enter" || x.key === " ") && f();
  }, children: [
    /* @__PURE__ */ l.jsx(sr, { size: a.size ?? 96, tone: o.dark ? "dark" : "light", state: d.busy ? "thinking" : "idle", rings: d.rings, jobs: d.jobs, busy: d.busy }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: c })
  ] }) });
}
function hn(o, a, c, h, d) {
  if (customElements.get(o)) return;
  class f extends HTMLElement {
    constructor() {
      super(...arguments);
      Fe(this, "_hass");
      Fe(this, "_config");
      Fe(this, "_root");
      Fe(this, "_api");
    }
    setConfig(m) {
      this._config = { ...m }, this._api = void 0, this.render();
    }
    set hass(m) {
      const k = !this._hass;
      this._hass = m, Ah(m), k && this.render();
    }
    getCardSize() {
      return d;
    }
    static getStubConfig() {
      return o === "faith-who-card" || o === "faith-hub-card" || o === "faith-home-card" ? { screen: "kitchen" } : {};
    }
    connectedCallback() {
      this.render();
    }
    render() {
      if (!(!this._config || !this._hass)) {
        if (!this._root) {
          const m = this.shadowRoot ?? this.attachShadow({ mode: "open" }), k = document.createElement("style");
          k.textContent = Lh, m.appendChild(k);
          const N = document.createElement("div");
          m.appendChild(N), this._root = Ph.createRoot(N);
        }
        this._api ?? (this._api = Fh(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(h, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(o, f), (window.customCards ?? (window.customCards = [])).push({ type: o, name: a, description: c, preview: !1 });
}
let td = !1;
function xo() {
  if (!td) {
    td = !0, hn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", yp, 6), hn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", wp, 2), hn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Cp, 6), hn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Nd, 9), hn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", Jh, 12), hn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", _p, 2), hn("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", ap, 12), hn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", bp, 4);
    for (const o of [0, 500, 2e3, 6e3]) setTimeout(Tp, o);
  }
}
const nd = () => !!customElements.get("home-assistant");
if (nd()) xo();
else {
  const o = setInterval(() => {
    nd() && (clearInterval(o), xo());
  }, 50);
  setTimeout(() => {
    clearInterval(o), xo();
  }, 2e4);
}
function Tp() {
  const o = [], a = (c) => c.querySelectorAll("*").forEach((h) => {
    var d;
    if (h.tagName === "HUI-ERROR-CARD") {
      const f = h._config ?? h.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && o.push(h);
    }
    h.shadowRoot && a(h.shadowRoot);
  });
  a(document);
  for (const c of o) c.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return o.length;
}
export {
  gl as AskBar,
  mt as Avatar,
  Zr as Held,
  Nd as HubCard,
  Xr as Md,
  Io as PairForm,
  ml as Photos,
  Do as PinPad,
  vd as Section,
  wd as Teach,
  kd as friendly,
  Sd as greeting,
  Co as inkOn,
  Lo as loadPeople,
  rr as niceTime,
  Ye as plain,
  hl as signOut,
  gd as upcoming,
  pl as useChat,
  jd as useDoing,
  yd as useFaceScan,
  Ro as useHubKeepAlive,
  Ao as useSignOutIn,
  or as useView
};
