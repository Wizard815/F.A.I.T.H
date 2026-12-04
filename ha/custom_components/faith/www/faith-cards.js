var Rf = Object.defineProperty;
var Df = (u, c, s) => c in u ? Rf(u, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : u[c] = s;
var Be = (u, c, s) => Df(u, typeof c != "symbol" ? c + "" : c, s);
var Wo = { exports: {} }, Rr = {}, Qo = { exports: {} }, oe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var tc;
function If() {
  if (tc) return oe;
  tc = 1;
  var u = Symbol.for("react.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), w = Symbol.for("react.provider"), j = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), P = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), T = Symbol.iterator;
  function D(d) {
    return d === null || typeof d != "object" ? null : (d = T && d[T] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var N = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, Y = Object.assign, G = {};
  function X(d, h, I) {
    this.props = d, this.context = h, this.refs = G, this.updater = I || N;
  }
  X.prototype.isReactComponent = {}, X.prototype.setState = function(d, h) {
    if (typeof d != "object" && typeof d != "function" && d != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, d, h, "setState");
  }, X.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function he() {
  }
  he.prototype = X.prototype;
  function ve(d, h, I) {
    this.props = d, this.context = h, this.refs = G, this.updater = I || N;
  }
  var Ee = ve.prototype = new he();
  Ee.constructor = ve, Y(Ee, X.prototype), Ee.isPureReactComponent = !0;
  var ge = Array.isArray, ze = Object.prototype.hasOwnProperty, ue = { current: null }, re = { key: !0, ref: !0, __self: !0, __source: !0 };
  function je(d, h, I) {
    var O, A = {}, Z = null, ie = null;
    if (h != null) for (O in h.ref !== void 0 && (ie = h.ref), h.key !== void 0 && (Z = "" + h.key), h) ze.call(h, O) && !re.hasOwnProperty(O) && (A[O] = h[O]);
    var ee = arguments.length - 2;
    if (ee === 1) A.children = I;
    else if (1 < ee) {
      for (var se = Array(ee), Te = 0; Te < ee; Te++) se[Te] = arguments[Te + 2];
      A.children = se;
    }
    if (d && d.defaultProps) for (O in ee = d.defaultProps, ee) A[O] === void 0 && (A[O] = ee[O]);
    return { $$typeof: u, type: d, key: Z, ref: ie, props: A, _owner: ue.current };
  }
  function le(d, h) {
    return { $$typeof: u, type: d.type, key: h, ref: d.ref, props: d.props, _owner: d._owner };
  }
  function B(d) {
    return typeof d == "object" && d !== null && d.$$typeof === u;
  }
  function b(d) {
    var h = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(I) {
      return h[I];
    });
  }
  var ae = /\/+/g;
  function ne(d, h) {
    return typeof d == "object" && d !== null && d.key != null ? b("" + d.key) : h.toString(36);
  }
  function pe(d, h, I, O, A) {
    var Z = typeof d;
    (Z === "undefined" || Z === "boolean") && (d = null);
    var ie = !1;
    if (d === null) ie = !0;
    else switch (Z) {
      case "string":
      case "number":
        ie = !0;
        break;
      case "object":
        switch (d.$$typeof) {
          case u:
          case c:
            ie = !0;
        }
    }
    if (ie) return ie = d, A = A(ie), d = O === "" ? "." + ne(ie, 0) : O, ge(A) ? (I = "", d != null && (I = d.replace(ae, "$&/") + "/"), pe(A, h, I, "", function(Te) {
      return Te;
    })) : A != null && (B(A) && (A = le(A, I + (!A.key || ie && ie.key === A.key ? "" : ("" + A.key).replace(ae, "$&/") + "/") + d)), h.push(A)), 1;
    if (ie = 0, O = O === "" ? "." : O + ":", ge(d)) for (var ee = 0; ee < d.length; ee++) {
      Z = d[ee];
      var se = O + ne(Z, ee);
      ie += pe(Z, h, I, se, A);
    }
    else if (se = D(d), typeof se == "function") for (d = se.call(d), ee = 0; !(Z = d.next()).done; ) Z = Z.value, se = O + ne(Z, ee++), ie += pe(Z, h, I, se, A);
    else if (Z === "object") throw h = String(d), Error("Objects are not valid as a React child (found: " + (h === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : h) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function Oe(d, h, I) {
    if (d == null) return d;
    var O = [], A = 0;
    return pe(d, O, "", "", function(Z) {
      return h.call(I, Z, A++);
    }), O;
  }
  function xe(d) {
    if (d._status === -1) {
      var h = d._result;
      h = h(), h.then(function(I) {
        (d._status === 0 || d._status === -1) && (d._status = 1, d._result = I);
      }, function(I) {
        (d._status === 0 || d._status === -1) && (d._status = 2, d._result = I);
      }), d._status === -1 && (d._status = 0, d._result = h);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var de = { current: null }, $ = { transition: null }, E = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: $, ReactCurrentOwner: ue };
  function z() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return oe.Children = { map: Oe, forEach: function(d, h, I) {
    Oe(d, function() {
      h.apply(this, arguments);
    }, I);
  }, count: function(d) {
    var h = 0;
    return Oe(d, function() {
      h++;
    }), h;
  }, toArray: function(d) {
    return Oe(d, function(h) {
      return h;
    }) || [];
  }, only: function(d) {
    if (!B(d)) throw Error("React.Children.only expected to receive a single React element child.");
    return d;
  } }, oe.Component = X, oe.Fragment = s, oe.Profiler = g, oe.PureComponent = ve, oe.StrictMode = x, oe.Suspense = v, oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = E, oe.act = z, oe.cloneElement = function(d, h, I) {
    if (d == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + d + ".");
    var O = Y({}, d.props), A = d.key, Z = d.ref, ie = d._owner;
    if (h != null) {
      if (h.ref !== void 0 && (Z = h.ref, ie = ue.current), h.key !== void 0 && (A = "" + h.key), d.type && d.type.defaultProps) var ee = d.type.defaultProps;
      for (se in h) ze.call(h, se) && !re.hasOwnProperty(se) && (O[se] = h[se] === void 0 && ee !== void 0 ? ee[se] : h[se]);
    }
    var se = arguments.length - 2;
    if (se === 1) O.children = I;
    else if (1 < se) {
      ee = Array(se);
      for (var Te = 0; Te < se; Te++) ee[Te] = arguments[Te + 2];
      O.children = ee;
    }
    return { $$typeof: u, type: d.type, key: A, ref: Z, props: O, _owner: ie };
  }, oe.createContext = function(d) {
    return d = { $$typeof: j, _currentValue: d, _currentValue2: d, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, d.Provider = { $$typeof: w, _context: d }, d.Consumer = d;
  }, oe.createElement = je, oe.createFactory = function(d) {
    var h = je.bind(null, d);
    return h.type = d, h;
  }, oe.createRef = function() {
    return { current: null };
  }, oe.forwardRef = function(d) {
    return { $$typeof: C, render: d };
  }, oe.isValidElement = B, oe.lazy = function(d) {
    return { $$typeof: _, _payload: { _status: -1, _result: d }, _init: xe };
  }, oe.memo = function(d, h) {
    return { $$typeof: P, type: d, compare: h === void 0 ? null : h };
  }, oe.startTransition = function(d) {
    var h = $.transition;
    $.transition = {};
    try {
      d();
    } finally {
      $.transition = h;
    }
  }, oe.unstable_act = z, oe.useCallback = function(d, h) {
    return de.current.useCallback(d, h);
  }, oe.useContext = function(d) {
    return de.current.useContext(d);
  }, oe.useDebugValue = function() {
  }, oe.useDeferredValue = function(d) {
    return de.current.useDeferredValue(d);
  }, oe.useEffect = function(d, h) {
    return de.current.useEffect(d, h);
  }, oe.useId = function() {
    return de.current.useId();
  }, oe.useImperativeHandle = function(d, h, I) {
    return de.current.useImperativeHandle(d, h, I);
  }, oe.useInsertionEffect = function(d, h) {
    return de.current.useInsertionEffect(d, h);
  }, oe.useLayoutEffect = function(d, h) {
    return de.current.useLayoutEffect(d, h);
  }, oe.useMemo = function(d, h) {
    return de.current.useMemo(d, h);
  }, oe.useReducer = function(d, h, I) {
    return de.current.useReducer(d, h, I);
  }, oe.useRef = function(d) {
    return de.current.useRef(d);
  }, oe.useState = function(d) {
    return de.current.useState(d);
  }, oe.useSyncExternalStore = function(d, h, I) {
    return de.current.useSyncExternalStore(d, h, I);
  }, oe.useTransition = function() {
    return de.current.useTransition();
  }, oe.version = "18.3.1", oe;
}
var nc;
function ts() {
  return nc || (nc = 1, Qo.exports = If()), Qo.exports;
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
var rc;
function Ff() {
  if (rc) return Rr;
  rc = 1;
  var u = ts(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, g = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, w = { key: !0, ref: !0, __self: !0, __source: !0 };
  function j(C, v, P) {
    var _, T = {}, D = null, N = null;
    P !== void 0 && (D = "" + P), v.key !== void 0 && (D = "" + v.key), v.ref !== void 0 && (N = v.ref);
    for (_ in v) x.call(v, _) && !w.hasOwnProperty(_) && (T[_] = v[_]);
    if (C && C.defaultProps) for (_ in v = C.defaultProps, v) T[_] === void 0 && (T[_] = v[_]);
    return { $$typeof: c, type: C, key: D, ref: N, props: T, _owner: g.current };
  }
  return Rr.Fragment = s, Rr.jsx = j, Rr.jsxs = j, Rr;
}
var lc;
function $f() {
  return lc || (lc = 1, Wo.exports = Ff()), Wo.exports;
}
var o = $f(), U = ts(), Yl = {}, bo = { exports: {} }, et = {}, Ko = { exports: {} }, Yo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ic;
function Af() {
  return ic || (ic = 1, (function(u) {
    function c($, E) {
      var z = $.length;
      $.push(E);
      e: for (; 0 < z; ) {
        var d = z - 1 >>> 1, h = $[d];
        if (0 < g(h, E)) $[d] = E, $[z] = h, z = d;
        else break e;
      }
    }
    function s($) {
      return $.length === 0 ? null : $[0];
    }
    function x($) {
      if ($.length === 0) return null;
      var E = $[0], z = $.pop();
      if (z !== E) {
        $[0] = z;
        e: for (var d = 0, h = $.length, I = h >>> 1; d < I; ) {
          var O = 2 * (d + 1) - 1, A = $[O], Z = O + 1, ie = $[Z];
          if (0 > g(A, z)) Z < h && 0 > g(ie, A) ? ($[d] = ie, $[Z] = z, d = Z) : ($[d] = A, $[O] = z, d = O);
          else if (Z < h && 0 > g(ie, z)) $[d] = ie, $[Z] = z, d = Z;
          else break e;
        }
      }
      return E;
    }
    function g($, E) {
      var z = $.sortIndex - E.sortIndex;
      return z !== 0 ? z : $.id - E.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var w = performance;
      u.unstable_now = function() {
        return w.now();
      };
    } else {
      var j = Date, C = j.now();
      u.unstable_now = function() {
        return j.now() - C;
      };
    }
    var v = [], P = [], _ = 1, T = null, D = 3, N = !1, Y = !1, G = !1, X = typeof setTimeout == "function" ? setTimeout : null, he = typeof clearTimeout == "function" ? clearTimeout : null, ve = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Ee($) {
      for (var E = s(P); E !== null; ) {
        if (E.callback === null) x(P);
        else if (E.startTime <= $) x(P), E.sortIndex = E.expirationTime, c(v, E);
        else break;
        E = s(P);
      }
    }
    function ge($) {
      if (G = !1, Ee($), !Y) if (s(v) !== null) Y = !0, xe(ze);
      else {
        var E = s(P);
        E !== null && de(ge, E.startTime - $);
      }
    }
    function ze($, E) {
      Y = !1, G && (G = !1, he(je), je = -1), N = !0;
      var z = D;
      try {
        for (Ee(E), T = s(v); T !== null && (!(T.expirationTime > E) || $ && !b()); ) {
          var d = T.callback;
          if (typeof d == "function") {
            T.callback = null, D = T.priorityLevel;
            var h = d(T.expirationTime <= E);
            E = u.unstable_now(), typeof h == "function" ? T.callback = h : T === s(v) && x(v), Ee(E);
          } else x(v);
          T = s(v);
        }
        if (T !== null) var I = !0;
        else {
          var O = s(P);
          O !== null && de(ge, O.startTime - E), I = !1;
        }
        return I;
      } finally {
        T = null, D = z, N = !1;
      }
    }
    var ue = !1, re = null, je = -1, le = 5, B = -1;
    function b() {
      return !(u.unstable_now() - B < le);
    }
    function ae() {
      if (re !== null) {
        var $ = u.unstable_now();
        B = $;
        var E = !0;
        try {
          E = re(!0, $);
        } finally {
          E ? ne() : (ue = !1, re = null);
        }
      } else ue = !1;
    }
    var ne;
    if (typeof ve == "function") ne = function() {
      ve(ae);
    };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), Oe = pe.port2;
      pe.port1.onmessage = ae, ne = function() {
        Oe.postMessage(null);
      };
    } else ne = function() {
      X(ae, 0);
    };
    function xe($) {
      re = $, ue || (ue = !0, ne());
    }
    function de($, E) {
      je = X(function() {
        $(u.unstable_now());
      }, E);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function($) {
      $.callback = null;
    }, u.unstable_continueExecution = function() {
      Y || N || (Y = !0, xe(ze));
    }, u.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : le = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, u.unstable_getFirstCallbackNode = function() {
      return s(v);
    }, u.unstable_next = function($) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var E = 3;
          break;
        default:
          E = D;
      }
      var z = D;
      D = E;
      try {
        return $();
      } finally {
        D = z;
      }
    }, u.unstable_pauseExecution = function() {
    }, u.unstable_requestPaint = function() {
    }, u.unstable_runWithPriority = function($, E) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var z = D;
      D = $;
      try {
        return E();
      } finally {
        D = z;
      }
    }, u.unstable_scheduleCallback = function($, E, z) {
      var d = u.unstable_now();
      switch (typeof z == "object" && z !== null ? (z = z.delay, z = typeof z == "number" && 0 < z ? d + z : d) : z = d, $) {
        case 1:
          var h = -1;
          break;
        case 2:
          h = 250;
          break;
        case 5:
          h = 1073741823;
          break;
        case 4:
          h = 1e4;
          break;
        default:
          h = 5e3;
      }
      return h = z + h, $ = { id: _++, callback: E, priorityLevel: $, startTime: z, expirationTime: h, sortIndex: -1 }, z > d ? ($.sortIndex = z, c(P, $), s(v) === null && $ === s(P) && (G ? (he(je), je = -1) : G = !0, de(ge, z - d))) : ($.sortIndex = h, c(v, $), Y || N || (Y = !0, xe(ze))), $;
    }, u.unstable_shouldYield = b, u.unstable_wrapCallback = function($) {
      var E = D;
      return function() {
        var z = D;
        D = E;
        try {
          return $.apply(this, arguments);
        } finally {
          D = z;
        }
      };
    };
  })(Yo)), Yo;
}
var oc;
function Of() {
  return oc || (oc = 1, Ko.exports = Af()), Ko.exports;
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
var sc;
function Uf() {
  if (sc) return et;
  sc = 1;
  var u = ts(), c = Of();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), g = {};
  function w(e, t) {
    j(e, t), j(e + "Capture", t);
  }
  function j(e, t) {
    for (g[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var C = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), v = Object.prototype.hasOwnProperty, P = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _ = {}, T = {};
  function D(e) {
    return v.call(T, e) ? !0 : v.call(_, e) ? !1 : P.test(e) ? T[e] = !0 : (_[e] = !0, !1);
  }
  function N(e, t, n, r) {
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
  function Y(e, t, n, r) {
    if (t === null || typeof t > "u" || N(e, t, n, r)) return !0;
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
  function G(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a;
  }
  var X = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    X[e] = new G(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    X[t] = new G(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    X[e] = new G(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    X[e] = new G(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    X[e] = new G(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    X[e] = new G(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    X[e] = new G(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    X[e] = new G(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    X[e] = new G(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var he = /[\-:]([a-z])/g;
  function ve(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      he,
      ve
    );
    X[t] = new G(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(he, ve);
    X[t] = new G(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(he, ve);
    X[t] = new G(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    X[e] = new G(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), X.xlinkHref = new G("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    X[e] = new G(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ee(e, t, n, r) {
    var l = X.hasOwnProperty(t) ? X[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Y(t, n, l, r) && (n = null), r || l === null ? D(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ge = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ze = Symbol.for("react.element"), ue = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), je = Symbol.for("react.strict_mode"), le = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), b = Symbol.for("react.context"), ae = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), pe = Symbol.for("react.suspense_list"), Oe = Symbol.for("react.memo"), xe = Symbol.for("react.lazy"), de = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function E(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var z = Object.assign, d;
  function h(e) {
    if (d === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      d = t && t[1] || "";
    }
    return `
` + d + e;
  }
  var I = !1;
  function O(e, t) {
    if (!e || I) return "";
    I = !0;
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
        } catch (S) {
          var r = S;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (S) {
          r = S;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (S) {
          r = S;
        }
        e();
      }
    } catch (S) {
      if (S && r && typeof S.stack == "string") {
        for (var l = S.stack.split(`
`), i = r.stack.split(`
`), a = l.length - 1, f = i.length - 1; 1 <= a && 0 <= f && l[a] !== i[f]; ) f--;
        for (; 1 <= a && 0 <= f; a--, f--) if (l[a] !== i[f]) {
          if (a !== 1 || f !== 1)
            do
              if (a--, f--, 0 > f || l[a] !== i[f]) {
                var p = `
` + l[a].replace(" at new ", " at ");
                return e.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", e.displayName)), p;
              }
            while (1 <= a && 0 <= f);
          break;
        }
      }
    } finally {
      I = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? h(e) : "";
  }
  function A(e) {
    switch (e.tag) {
      case 5:
        return h(e.type);
      case 16:
        return h("Lazy");
      case 13:
        return h("Suspense");
      case 19:
        return h("SuspenseList");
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
  function Z(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case ue:
        return "Portal";
      case le:
        return "Profiler";
      case je:
        return "StrictMode";
      case ne:
        return "Suspense";
      case pe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case b:
        return (e.displayName || "Context") + ".Consumer";
      case B:
        return (e._context.displayName || "Context") + ".Provider";
      case ae:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Oe:
        return t = e.displayName || null, t !== null ? t : Z(e.type) || "Memo";
      case xe:
        t = e._payload, e = e._init;
        try {
          return Z(e(t));
        } catch {
        }
    }
    return null;
  }
  function ie(e) {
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
        return Z(t);
      case 8:
        return t === je ? "StrictMode" : "Mode";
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
  function Te(e) {
    var t = se(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(a) {
        r = "" + a, i.call(this, a);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(a) {
        r = "" + a;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ft(e) {
    e._valueTracker || (e._valueTracker = Te(e));
  }
  function Kn(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = se(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Or(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Xl(e, t) {
    var n = t.checked;
    return z({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function as(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ee(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function us(e, t) {
    t = t.checked, t != null && Ee(e, "checked", t, !1);
  }
  function Zl(e, t) {
    us(e, t);
    var n = ee(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Jl(e, t.type, n) : t.hasOwnProperty("defaultValue") && Jl(e, t.type, ee(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function cs(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Jl(e, t, n) {
    (t !== "number" || Or(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Yn = Array.isArray;
  function wn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + ee(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ql(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return z({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ds(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (Yn(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ee(n) };
  }
  function fs(e, t) {
    var n = ee(t.value), r = ee(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function ps(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function hs(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ei(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? hs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Ur, ms = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Ur = Ur || document.createElement("div"), Ur.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Ur.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Gn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Xn = {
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
  }, Fc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Xn).forEach(function(e) {
    Fc.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Xn[t] = Xn[e];
    });
  });
  function gs(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Xn.hasOwnProperty(e) && Xn[e] ? ("" + t).trim() : t + "px";
  }
  function vs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = gs(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var $c = z({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ti(e, t) {
    if (t) {
      if ($c[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ni(e, t) {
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
  var ri = null;
  function li(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ii = null, kn = null, Sn = null;
  function ys(e) {
    if (e = yr(e)) {
      if (typeof ii != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ul(t), ii(e.stateNode, e.type, t));
    }
  }
  function xs(e) {
    kn ? Sn ? Sn.push(e) : Sn = [e] : kn = e;
  }
  function ws() {
    if (kn) {
      var e = kn, t = Sn;
      if (Sn = kn = null, ys(e), t) for (e = 0; e < t.length; e++) ys(t[e]);
    }
  }
  function ks(e, t) {
    return e(t);
  }
  function Ss() {
  }
  var oi = !1;
  function js(e, t, n) {
    if (oi) return e(t, n);
    oi = !0;
    try {
      return ks(e, t, n);
    } finally {
      oi = !1, (kn !== null || Sn !== null) && (Ss(), ws());
    }
  }
  function Zn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ul(n);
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
  var si = !1;
  if (C) try {
    var Jn = {};
    Object.defineProperty(Jn, "passive", { get: function() {
      si = !0;
    } }), window.addEventListener("test", Jn, Jn), window.removeEventListener("test", Jn, Jn);
  } catch {
    si = !1;
  }
  function Ac(e, t, n, r, l, i, a, f, p) {
    var S = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, S);
    } catch (L) {
      this.onError(L);
    }
  }
  var qn = !1, Hr = null, Br = !1, ai = null, Oc = { onError: function(e) {
    qn = !0, Hr = e;
  } };
  function Uc(e, t, n, r, l, i, a, f, p) {
    qn = !1, Hr = null, Ac.apply(Oc, arguments);
  }
  function Hc(e, t, n, r, l, i, a, f, p) {
    if (Uc.apply(this, arguments), qn) {
      if (qn) {
        var S = Hr;
        qn = !1, Hr = null;
      } else throw Error(s(198));
      Br || (Br = !0, ai = S);
    }
  }
  function on(e) {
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
  function Ns(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Es(e) {
    if (on(e) !== e) throw Error(s(188));
  }
  function Bc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = on(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return Es(l), e;
          if (i === r) return Es(l), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var a = !1, f = l.child; f; ) {
          if (f === n) {
            a = !0, n = l, r = i;
            break;
          }
          if (f === r) {
            a = !0, r = l, n = i;
            break;
          }
          f = f.sibling;
        }
        if (!a) {
          for (f = i.child; f; ) {
            if (f === n) {
              a = !0, n = i, r = l;
              break;
            }
            if (f === r) {
              a = !0, r = i, n = l;
              break;
            }
            f = f.sibling;
          }
          if (!a) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function Cs(e) {
    return e = Bc(e), e !== null ? _s(e) : null;
  }
  function _s(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = _s(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var zs = c.unstable_scheduleCallback, Ts = c.unstable_cancelCallback, Vc = c.unstable_shouldYield, Wc = c.unstable_requestPaint, Me = c.unstable_now, Qc = c.unstable_getCurrentPriorityLevel, ui = c.unstable_ImmediatePriority, Ps = c.unstable_UserBlockingPriority, Vr = c.unstable_NormalPriority, bc = c.unstable_LowPriority, Ms = c.unstable_IdlePriority, Wr = null, jt = null;
  function Kc(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Wr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var pt = Math.clz32 ? Math.clz32 : Xc, Yc = Math.log, Gc = Math.LN2;
  function Xc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Yc(e) / Gc | 0) | 0;
  }
  var Qr = 64, br = 4194304;
  function er(e) {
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
  function Kr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var f = a & ~l;
      f !== 0 ? r = er(f) : (i &= a, i !== 0 && (r = er(i)));
    } else a = n & ~l, a !== 0 ? r = er(a) : i !== 0 && (r = er(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - pt(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Zc(e, t) {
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
  function Jc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var a = 31 - pt(i), f = 1 << a, p = l[a];
      p === -1 ? ((f & n) === 0 || (f & r) !== 0) && (l[a] = Zc(f, t)) : p <= t && (e.expiredLanes |= f), i &= ~f;
    }
  }
  function ci(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ls() {
    var e = Qr;
    return Qr <<= 1, (Qr & 4194240) === 0 && (Qr = 64), e;
  }
  function di(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function tr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - pt(t), e[t] = n;
  }
  function qc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - pt(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function fi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - pt(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var me = 0;
  function Rs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Ds, pi, Is, Fs, $s, hi = !1, Yr = [], $t = null, At = null, Ot = null, nr = /* @__PURE__ */ new Map(), rr = /* @__PURE__ */ new Map(), Ut = [], ed = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function As(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        $t = null;
        break;
      case "dragenter":
      case "dragleave":
        At = null;
        break;
      case "mouseover":
      case "mouseout":
        Ot = null;
        break;
      case "pointerover":
      case "pointerout":
        nr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        rr.delete(t.pointerId);
    }
  }
  function lr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = yr(t), t !== null && pi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function td(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return $t = lr($t, e, t, n, r, l), !0;
      case "dragenter":
        return At = lr(At, e, t, n, r, l), !0;
      case "mouseover":
        return Ot = lr(Ot, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return nr.set(i, lr(nr.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, rr.set(i, lr(rr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Os(e) {
    var t = sn(e.target);
    if (t !== null) {
      var n = on(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Ns(n), t !== null) {
            e.blockedOn = t, $s(e.priority, function() {
              Is(n);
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
  function Gr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = gi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        ri = r, n.target.dispatchEvent(r), ri = null;
      } else return t = yr(n), t !== null && pi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Us(e, t, n) {
    Gr(e) && n.delete(t);
  }
  function nd() {
    hi = !1, $t !== null && Gr($t) && ($t = null), At !== null && Gr(At) && (At = null), Ot !== null && Gr(Ot) && (Ot = null), nr.forEach(Us), rr.forEach(Us);
  }
  function ir(e, t) {
    e.blockedOn === t && (e.blockedOn = null, hi || (hi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, nd)));
  }
  function or(e) {
    function t(l) {
      return ir(l, e);
    }
    if (0 < Yr.length) {
      ir(Yr[0], e);
      for (var n = 1; n < Yr.length; n++) {
        var r = Yr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for ($t !== null && ir($t, e), At !== null && ir(At, e), Ot !== null && ir(Ot, e), nr.forEach(t), rr.forEach(t), n = 0; n < Ut.length; n++) r = Ut[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ut.length && (n = Ut[0], n.blockedOn === null); ) Os(n), n.blockedOn === null && Ut.shift();
  }
  var jn = ge.ReactCurrentBatchConfig, Xr = !0;
  function rd(e, t, n, r) {
    var l = me, i = jn.transition;
    jn.transition = null;
    try {
      me = 1, mi(e, t, n, r);
    } finally {
      me = l, jn.transition = i;
    }
  }
  function ld(e, t, n, r) {
    var l = me, i = jn.transition;
    jn.transition = null;
    try {
      me = 4, mi(e, t, n, r);
    } finally {
      me = l, jn.transition = i;
    }
  }
  function mi(e, t, n, r) {
    if (Xr) {
      var l = gi(e, t, n, r);
      if (l === null) Ri(e, t, r, Zr, n), As(e, r);
      else if (td(l, e, t, n, r)) r.stopPropagation();
      else if (As(e, r), t & 4 && -1 < ed.indexOf(e)) {
        for (; l !== null; ) {
          var i = yr(l);
          if (i !== null && Ds(i), i = gi(e, t, n, r), i === null && Ri(e, t, r, Zr, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Ri(e, t, r, null, n);
    }
  }
  var Zr = null;
  function gi(e, t, n, r) {
    if (Zr = null, e = li(r), e = sn(e), e !== null) if (t = on(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Ns(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Zr = e, null;
  }
  function Hs(e) {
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
        switch (Qc()) {
          case ui:
            return 1;
          case Ps:
            return 4;
          case Vr:
          case bc:
            return 16;
          case Ms:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ht = null, vi = null, Jr = null;
  function Bs() {
    if (Jr) return Jr;
    var e, t = vi, n = t.length, r, l = "value" in Ht ? Ht.value : Ht.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++) ;
    return Jr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function qr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function el() {
    return !0;
  }
  function Vs() {
    return !1;
  }
  function tt(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
      for (var f in e) e.hasOwnProperty(f) && (n = e[f], this[f] = n ? n(i) : i[f]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? el : Vs, this.isPropagationStopped = Vs, this;
    }
    return z(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = el);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = el);
    }, persist: function() {
    }, isPersistent: el }), t;
  }
  var Nn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, yi = tt(Nn), sr = z({}, Nn, { view: 0, detail: 0 }), id = tt(sr), xi, wi, ar, tl = z({}, sr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Si, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== ar && (ar && e.type === "mousemove" ? (xi = e.screenX - ar.screenX, wi = e.screenY - ar.screenY) : wi = xi = 0, ar = e), xi);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : wi;
  } }), Ws = tt(tl), od = z({}, tl, { dataTransfer: 0 }), sd = tt(od), ad = z({}, sr, { relatedTarget: 0 }), ki = tt(ad), ud = z({}, Nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), cd = tt(ud), dd = z({}, Nn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), fd = tt(dd), pd = z({}, Nn, { data: 0 }), Qs = tt(pd), hd = {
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
  }, md = {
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
  }, gd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function vd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = gd[e]) ? !!t[e] : !1;
  }
  function Si() {
    return vd;
  }
  var yd = z({}, sr, { key: function(e) {
    if (e.key) {
      var t = hd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = qr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? md[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Si, charCode: function(e) {
    return e.type === "keypress" ? qr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? qr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), xd = tt(yd), wd = z({}, tl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), bs = tt(wd), kd = z({}, sr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Si }), Sd = tt(kd), jd = z({}, Nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Nd = tt(jd), Ed = z({}, tl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Cd = tt(Ed), _d = [9, 13, 27, 32], ji = C && "CompositionEvent" in window, ur = null;
  C && "documentMode" in document && (ur = document.documentMode);
  var zd = C && "TextEvent" in window && !ur, Ks = C && (!ji || ur && 8 < ur && 11 >= ur), Ys = " ", Gs = !1;
  function Xs(e, t) {
    switch (e) {
      case "keyup":
        return _d.indexOf(t.keyCode) !== -1;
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
  function Zs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var En = !1;
  function Td(e, t) {
    switch (e) {
      case "compositionend":
        return Zs(t);
      case "keypress":
        return t.which !== 32 ? null : (Gs = !0, Ys);
      case "textInput":
        return e = t.data, e === Ys && Gs ? null : e;
      default:
        return null;
    }
  }
  function Pd(e, t) {
    if (En) return e === "compositionend" || !ji && Xs(e, t) ? (e = Bs(), Jr = vi = Ht = null, En = !1, e) : null;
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
        return Ks && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Md = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Md[e.type] : t === "textarea";
  }
  function qs(e, t, n, r) {
    xs(r), t = ol(t, "onChange"), 0 < t.length && (n = new yi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var cr = null, dr = null;
  function Ld(e) {
    va(e, 0);
  }
  function nl(e) {
    var t = Pn(e);
    if (Kn(t)) return e;
  }
  function Rd(e, t) {
    if (e === "change") return t;
  }
  var ea = !1;
  if (C) {
    var Ni;
    if (C) {
      var Ei = "oninput" in document;
      if (!Ei) {
        var ta = document.createElement("div");
        ta.setAttribute("oninput", "return;"), Ei = typeof ta.oninput == "function";
      }
      Ni = Ei;
    } else Ni = !1;
    ea = Ni && (!document.documentMode || 9 < document.documentMode);
  }
  function na() {
    cr && (cr.detachEvent("onpropertychange", ra), dr = cr = null);
  }
  function ra(e) {
    if (e.propertyName === "value" && nl(dr)) {
      var t = [];
      qs(t, dr, e, li(e)), js(Ld, t);
    }
  }
  function Dd(e, t, n) {
    e === "focusin" ? (na(), cr = t, dr = n, cr.attachEvent("onpropertychange", ra)) : e === "focusout" && na();
  }
  function Id(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return nl(dr);
  }
  function Fd(e, t) {
    if (e === "click") return nl(t);
  }
  function $d(e, t) {
    if (e === "input" || e === "change") return nl(t);
  }
  function Ad(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ht = typeof Object.is == "function" ? Object.is : Ad;
  function fr(e, t) {
    if (ht(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!v.call(t, l) || !ht(e[l], t[l])) return !1;
    }
    return !0;
  }
  function la(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ia(e, t) {
    var n = la(e);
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
      n = la(n);
    }
  }
  function oa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? oa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function sa() {
    for (var e = window, t = Or(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Or(e.document);
    }
    return t;
  }
  function Ci(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Od(e) {
    var t = sa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && oa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ci(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ia(n, i);
          var a = ia(
            n,
            r
          );
          l && a && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== a.node || e.focusOffset !== a.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(a.node, a.offset)) : (t.setEnd(a.node, a.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Ud = C && "documentMode" in document && 11 >= document.documentMode, Cn = null, _i = null, pr = null, zi = !1;
  function aa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    zi || Cn == null || Cn !== Or(r) || (r = Cn, "selectionStart" in r && Ci(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), pr && fr(pr, r) || (pr = r, r = ol(_i, "onSelect"), 0 < r.length && (t = new yi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Cn)));
  }
  function rl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var _n = { animationend: rl("Animation", "AnimationEnd"), animationiteration: rl("Animation", "AnimationIteration"), animationstart: rl("Animation", "AnimationStart"), transitionend: rl("Transition", "TransitionEnd") }, Ti = {}, ua = {};
  C && (ua = document.createElement("div").style, "AnimationEvent" in window || (delete _n.animationend.animation, delete _n.animationiteration.animation, delete _n.animationstart.animation), "TransitionEvent" in window || delete _n.transitionend.transition);
  function ll(e) {
    if (Ti[e]) return Ti[e];
    if (!_n[e]) return e;
    var t = _n[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ua) return Ti[e] = t[n];
    return e;
  }
  var ca = ll("animationend"), da = ll("animationiteration"), fa = ll("animationstart"), pa = ll("transitionend"), ha = /* @__PURE__ */ new Map(), ma = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Bt(e, t) {
    ha.set(e, t), w(t, [e]);
  }
  for (var Pi = 0; Pi < ma.length; Pi++) {
    var Mi = ma[Pi], Hd = Mi.toLowerCase(), Bd = Mi[0].toUpperCase() + Mi.slice(1);
    Bt(Hd, "on" + Bd);
  }
  Bt(ca, "onAnimationEnd"), Bt(da, "onAnimationIteration"), Bt(fa, "onAnimationStart"), Bt("dblclick", "onDoubleClick"), Bt("focusin", "onFocus"), Bt("focusout", "onBlur"), Bt(pa, "onTransitionEnd"), j("onMouseEnter", ["mouseout", "mouseover"]), j("onMouseLeave", ["mouseout", "mouseover"]), j("onPointerEnter", ["pointerout", "pointerover"]), j("onPointerLeave", ["pointerout", "pointerover"]), w("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), w("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), w("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), w("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), w("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), w("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var hr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vd = new Set("cancel close invalid load scroll toggle".split(" ").concat(hr));
  function ga(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Hc(r, t, void 0, e), e.currentTarget = null;
  }
  function va(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var f = r[a], p = f.instance, S = f.currentTarget;
          if (f = f.listener, p !== i && l.isPropagationStopped()) break e;
          ga(l, f, S), i = p;
        }
        else for (a = 0; a < r.length; a++) {
          if (f = r[a], p = f.instance, S = f.currentTarget, f = f.listener, p !== i && l.isPropagationStopped()) break e;
          ga(l, f, S), i = p;
        }
      }
    }
    if (Br) throw e = ai, Br = !1, ai = null, e;
  }
  function we(e, t) {
    var n = t[Oi];
    n === void 0 && (n = t[Oi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ya(t, e, 2, !1), n.add(r));
  }
  function Li(e, t, n) {
    var r = 0;
    t && (r |= 4), ya(n, e, r, t);
  }
  var il = "_reactListening" + Math.random().toString(36).slice(2);
  function mr(e) {
    if (!e[il]) {
      e[il] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (Vd.has(n) || Li(n, !1, e), Li(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[il] || (t[il] = !0, Li("selectionchange", !1, t));
    }
  }
  function ya(e, t, n, r) {
    switch (Hs(t)) {
      case 1:
        var l = rd;
        break;
      case 4:
        l = ld;
        break;
      default:
        l = mi;
    }
    n = l.bind(null, t, n, e), l = void 0, !si || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Ri(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var f = r.stateNode.containerInfo;
        if (f === l || f.nodeType === 8 && f.parentNode === l) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var p = a.tag;
          if ((p === 3 || p === 4) && (p = a.stateNode.containerInfo, p === l || p.nodeType === 8 && p.parentNode === l)) return;
          a = a.return;
        }
        for (; f !== null; ) {
          if (a = sn(f), a === null) return;
          if (p = a.tag, p === 5 || p === 6) {
            r = i = a;
            continue e;
          }
          f = f.parentNode;
        }
      }
      r = r.return;
    }
    js(function() {
      var S = i, L = li(n), R = [];
      e: {
        var M = ha.get(e);
        if (M !== void 0) {
          var H = yi, W = e;
          switch (e) {
            case "keypress":
              if (qr(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = xd;
              break;
            case "focusin":
              W = "focus", H = ki;
              break;
            case "focusout":
              W = "blur", H = ki;
              break;
            case "beforeblur":
            case "afterblur":
              H = ki;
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
              H = Ws;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = sd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = Sd;
              break;
            case ca:
            case da:
            case fa:
              H = cd;
              break;
            case pa:
              H = Nd;
              break;
            case "scroll":
              H = id;
              break;
            case "wheel":
              H = Cd;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = fd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = bs;
          }
          var Q = (t & 4) !== 0, Le = !Q && e === "scroll", y = Q ? M !== null ? M + "Capture" : null : M;
          Q = [];
          for (var m = S, k; m !== null; ) {
            k = m;
            var F = k.stateNode;
            if (k.tag === 5 && F !== null && (k = F, y !== null && (F = Zn(m, y), F != null && Q.push(gr(m, F, k)))), Le) break;
            m = m.return;
          }
          0 < Q.length && (M = new H(M, W, null, n, L), R.push({ event: M, listeners: Q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", H = e === "mouseout" || e === "pointerout", M && n !== ri && (W = n.relatedTarget || n.fromElement) && (sn(W) || W[Tt])) break e;
          if ((H || M) && (M = L.window === L ? L : (M = L.ownerDocument) ? M.defaultView || M.parentWindow : window, H ? (W = n.relatedTarget || n.toElement, H = S, W = W ? sn(W) : null, W !== null && (Le = on(W), W !== Le || W.tag !== 5 && W.tag !== 6) && (W = null)) : (H = null, W = S), H !== W)) {
            if (Q = Ws, F = "onMouseLeave", y = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (Q = bs, F = "onPointerLeave", y = "onPointerEnter", m = "pointer"), Le = H == null ? M : Pn(H), k = W == null ? M : Pn(W), M = new Q(F, m + "leave", H, n, L), M.target = Le, M.relatedTarget = k, F = null, sn(L) === S && (Q = new Q(y, m + "enter", W, n, L), Q.target = k, Q.relatedTarget = Le, F = Q), Le = F, H && W) t: {
              for (Q = H, y = W, m = 0, k = Q; k; k = zn(k)) m++;
              for (k = 0, F = y; F; F = zn(F)) k++;
              for (; 0 < m - k; ) Q = zn(Q), m--;
              for (; 0 < k - m; ) y = zn(y), k--;
              for (; m--; ) {
                if (Q === y || y !== null && Q === y.alternate) break t;
                Q = zn(Q), y = zn(y);
              }
              Q = null;
            }
            else Q = null;
            H !== null && xa(R, M, H, Q, !1), W !== null && Le !== null && xa(R, Le, W, Q, !0);
          }
        }
        e: {
          if (M = S ? Pn(S) : window, H = M.nodeName && M.nodeName.toLowerCase(), H === "select" || H === "input" && M.type === "file") var K = Rd;
          else if (Js(M)) if (ea) K = $d;
          else {
            K = Id;
            var J = Dd;
          }
          else (H = M.nodeName) && H.toLowerCase() === "input" && (M.type === "checkbox" || M.type === "radio") && (K = Fd);
          if (K && (K = K(e, S))) {
            qs(R, K, n, L);
            break e;
          }
          J && J(e, M, S), e === "focusout" && (J = M._wrapperState) && J.controlled && M.type === "number" && Jl(M, "number", M.value);
        }
        switch (J = S ? Pn(S) : window, e) {
          case "focusin":
            (Js(J) || J.contentEditable === "true") && (Cn = J, _i = S, pr = null);
            break;
          case "focusout":
            pr = _i = Cn = null;
            break;
          case "mousedown":
            zi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            zi = !1, aa(R, n, L);
            break;
          case "selectionchange":
            if (Ud) break;
          case "keydown":
          case "keyup":
            aa(R, n, L);
        }
        var q;
        if (ji) e: {
          switch (e) {
            case "compositionstart":
              var te = "onCompositionStart";
              break e;
            case "compositionend":
              te = "onCompositionEnd";
              break e;
            case "compositionupdate":
              te = "onCompositionUpdate";
              break e;
          }
          te = void 0;
        }
        else En ? Xs(e, n) && (te = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (te = "onCompositionStart");
        te && (Ks && n.locale !== "ko" && (En || te !== "onCompositionStart" ? te === "onCompositionEnd" && En && (q = Bs()) : (Ht = L, vi = "value" in Ht ? Ht.value : Ht.textContent, En = !0)), J = ol(S, te), 0 < J.length && (te = new Qs(te, e, null, n, L), R.push({ event: te, listeners: J }), q ? te.data = q : (q = Zs(n), q !== null && (te.data = q)))), (q = zd ? Td(e, n) : Pd(e, n)) && (S = ol(S, "onBeforeInput"), 0 < S.length && (L = new Qs("onBeforeInput", "beforeinput", null, n, L), R.push({ event: L, listeners: S }), L.data = q));
      }
      va(R, t);
    });
  }
  function gr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function ol(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = Zn(e, n), i != null && r.unshift(gr(e, i, l)), i = Zn(e, t), i != null && r.push(gr(e, i, l))), e = e.return;
    }
    return r;
  }
  function zn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function xa(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r; ) {
      var f = n, p = f.alternate, S = f.stateNode;
      if (p !== null && p === r) break;
      f.tag === 5 && S !== null && (f = S, l ? (p = Zn(n, i), p != null && a.unshift(gr(n, p, f))) : l || (p = Zn(n, i), p != null && a.push(gr(n, p, f)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Wd = /\r\n?/g, Qd = /\u0000|\uFFFD/g;
  function wa(e) {
    return (typeof e == "string" ? e : "" + e).replace(Wd, `
`).replace(Qd, "");
  }
  function sl(e, t, n) {
    if (t = wa(t), wa(e) !== t && n) throw Error(s(425));
  }
  function al() {
  }
  var Di = null, Ii = null;
  function Fi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var $i = typeof setTimeout == "function" ? setTimeout : void 0, bd = typeof clearTimeout == "function" ? clearTimeout : void 0, ka = typeof Promise == "function" ? Promise : void 0, Kd = typeof queueMicrotask == "function" ? queueMicrotask : typeof ka < "u" ? function(e) {
    return ka.resolve(null).then(e).catch(Yd);
  } : $i;
  function Yd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ai(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), or(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    or(t);
  }
  function Vt(e) {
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
  function Sa(e) {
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
  var Tn = Math.random().toString(36).slice(2), Nt = "__reactFiber$" + Tn, vr = "__reactProps$" + Tn, Tt = "__reactContainer$" + Tn, Oi = "__reactEvents$" + Tn, Gd = "__reactListeners$" + Tn, Xd = "__reactHandles$" + Tn;
  function sn(e) {
    var t = e[Nt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Tt] || n[Nt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Sa(e); e !== null; ) {
          if (n = e[Nt]) return n;
          e = Sa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function yr(e) {
    return e = e[Nt] || e[Tt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Pn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function ul(e) {
    return e[vr] || null;
  }
  var Ui = [], Mn = -1;
  function Wt(e) {
    return { current: e };
  }
  function ke(e) {
    0 > Mn || (e.current = Ui[Mn], Ui[Mn] = null, Mn--);
  }
  function ye(e, t) {
    Mn++, Ui[Mn] = e.current, e.current = t;
  }
  var Qt = {}, Ve = Wt(Qt), Ge = Wt(!1), an = Qt;
  function Ln(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Qt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Xe(e) {
    return e = e.childContextTypes, e != null;
  }
  function cl() {
    ke(Ge), ke(Ve);
  }
  function ja(e, t, n) {
    if (Ve.current !== Qt) throw Error(s(168));
    ye(Ve, t), ye(Ge, n);
  }
  function Na(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ie(e) || "Unknown", l));
    return z({}, n, r);
  }
  function dl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Qt, an = Ve.current, ye(Ve, e), ye(Ge, Ge.current), !0;
  }
  function Ea(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Na(e, t, an), r.__reactInternalMemoizedMergedChildContext = e, ke(Ge), ke(Ve), ye(Ve, e)) : ke(Ge), ye(Ge, n);
  }
  var Pt = null, fl = !1, Hi = !1;
  function Ca(e) {
    Pt === null ? Pt = [e] : Pt.push(e);
  }
  function Zd(e) {
    fl = !0, Ca(e);
  }
  function bt() {
    if (!Hi && Pt !== null) {
      Hi = !0;
      var e = 0, t = me;
      try {
        var n = Pt;
        for (me = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Pt = null, fl = !1;
      } catch (l) {
        throw Pt !== null && (Pt = Pt.slice(e + 1)), zs(ui, bt), l;
      } finally {
        me = t, Hi = !1;
      }
    }
    return null;
  }
  var Rn = [], Dn = 0, pl = null, hl = 0, ot = [], st = 0, un = null, Mt = 1, Lt = "";
  function cn(e, t) {
    Rn[Dn++] = hl, Rn[Dn++] = pl, pl = e, hl = t;
  }
  function _a(e, t, n) {
    ot[st++] = Mt, ot[st++] = Lt, ot[st++] = un, un = e;
    var r = Mt;
    e = Lt;
    var l = 32 - pt(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - pt(t) + l;
    if (30 < i) {
      var a = l - l % 5;
      i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, Mt = 1 << 32 - pt(t) + l | n << l | r, Lt = i + e;
    } else Mt = 1 << i | n << l | r, Lt = e;
  }
  function Bi(e) {
    e.return !== null && (cn(e, 1), _a(e, 1, 0));
  }
  function Vi(e) {
    for (; e === pl; ) pl = Rn[--Dn], Rn[Dn] = null, hl = Rn[--Dn], Rn[Dn] = null;
    for (; e === un; ) un = ot[--st], ot[st] = null, Lt = ot[--st], ot[st] = null, Mt = ot[--st], ot[st] = null;
  }
  var nt = null, rt = null, Ne = !1, mt = null;
  function za(e, t) {
    var n = dt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ta(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = Vt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = un !== null ? { id: Mt, overflow: Lt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = dt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, nt = e, rt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Wi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Qi(e) {
    if (Ne) {
      var t = rt;
      if (t) {
        var n = t;
        if (!Ta(e, t)) {
          if (Wi(e)) throw Error(s(418));
          t = Vt(n.nextSibling);
          var r = nt;
          t && Ta(e, t) ? za(r, n) : (e.flags = e.flags & -4097 | 2, Ne = !1, nt = e);
        }
      } else {
        if (Wi(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Ne = !1, nt = e;
      }
    }
  }
  function Pa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    nt = e;
  }
  function ml(e) {
    if (e !== nt) return !1;
    if (!Ne) return Pa(e), Ne = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Fi(e.type, e.memoizedProps)), t && (t = rt)) {
      if (Wi(e)) throw Ma(), Error(s(418));
      for (; t; ) za(e, t), t = Vt(t.nextSibling);
    }
    if (Pa(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                rt = Vt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        rt = null;
      }
    } else rt = nt ? Vt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ma() {
    for (var e = rt; e; ) e = Vt(e.nextSibling);
  }
  function In() {
    rt = nt = null, Ne = !1;
  }
  function bi(e) {
    mt === null ? mt = [e] : mt.push(e);
  }
  var Jd = ge.ReactCurrentBatchConfig;
  function xr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(a) {
          var f = l.refs;
          a === null ? delete f[i] : f[i] = a;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function gl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function La(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ra(e) {
    function t(y, m) {
      if (e) {
        var k = y.deletions;
        k === null ? (y.deletions = [m], y.flags |= 16) : k.push(m);
      }
    }
    function n(y, m) {
      if (!e) return null;
      for (; m !== null; ) t(y, m), m = m.sibling;
      return null;
    }
    function r(y, m) {
      for (y = /* @__PURE__ */ new Map(); m !== null; ) m.key !== null ? y.set(m.key, m) : y.set(m.index, m), m = m.sibling;
      return y;
    }
    function l(y, m) {
      return y = en(y, m), y.index = 0, y.sibling = null, y;
    }
    function i(y, m, k) {
      return y.index = k, e ? (k = y.alternate, k !== null ? (k = k.index, k < m ? (y.flags |= 2, m) : k) : (y.flags |= 2, m)) : (y.flags |= 1048576, m);
    }
    function a(y) {
      return e && y.alternate === null && (y.flags |= 2), y;
    }
    function f(y, m, k, F) {
      return m === null || m.tag !== 6 ? (m = Ao(k, y.mode, F), m.return = y, m) : (m = l(m, k), m.return = y, m);
    }
    function p(y, m, k, F) {
      var K = k.type;
      return K === re ? L(y, m, k.props.children, F, k.key) : m !== null && (m.elementType === K || typeof K == "object" && K !== null && K.$$typeof === xe && La(K) === m.type) ? (F = l(m, k.props), F.ref = xr(y, m, k), F.return = y, F) : (F = Ul(k.type, k.key, k.props, null, y.mode, F), F.ref = xr(y, m, k), F.return = y, F);
    }
    function S(y, m, k, F) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== k.containerInfo || m.stateNode.implementation !== k.implementation ? (m = Oo(k, y.mode, F), m.return = y, m) : (m = l(m, k.children || []), m.return = y, m);
    }
    function L(y, m, k, F, K) {
      return m === null || m.tag !== 7 ? (m = yn(k, y.mode, F, K), m.return = y, m) : (m = l(m, k), m.return = y, m);
    }
    function R(y, m, k) {
      if (typeof m == "string" && m !== "" || typeof m == "number") return m = Ao("" + m, y.mode, k), m.return = y, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case ze:
            return k = Ul(m.type, m.key, m.props, null, y.mode, k), k.ref = xr(y, null, m), k.return = y, k;
          case ue:
            return m = Oo(m, y.mode, k), m.return = y, m;
          case xe:
            var F = m._init;
            return R(y, F(m._payload), k);
        }
        if (Yn(m) || E(m)) return m = yn(m, y.mode, k, null), m.return = y, m;
        gl(y, m);
      }
      return null;
    }
    function M(y, m, k, F) {
      var K = m !== null ? m.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number") return K !== null ? null : f(y, m, "" + k, F);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ze:
            return k.key === K ? p(y, m, k, F) : null;
          case ue:
            return k.key === K ? S(y, m, k, F) : null;
          case xe:
            return K = k._init, M(
              y,
              m,
              K(k._payload),
              F
            );
        }
        if (Yn(k) || E(k)) return K !== null ? null : L(y, m, k, F, null);
        gl(y, k);
      }
      return null;
    }
    function H(y, m, k, F, K) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return y = y.get(k) || null, f(m, y, "" + F, K);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case ze:
            return y = y.get(F.key === null ? k : F.key) || null, p(m, y, F, K);
          case ue:
            return y = y.get(F.key === null ? k : F.key) || null, S(m, y, F, K);
          case xe:
            var J = F._init;
            return H(y, m, k, J(F._payload), K);
        }
        if (Yn(F) || E(F)) return y = y.get(k) || null, L(m, y, F, K, null);
        gl(m, F);
      }
      return null;
    }
    function W(y, m, k, F) {
      for (var K = null, J = null, q = m, te = m = 0, Ae = null; q !== null && te < k.length; te++) {
        q.index > te ? (Ae = q, q = null) : Ae = q.sibling;
        var fe = M(y, q, k[te], F);
        if (fe === null) {
          q === null && (q = Ae);
          break;
        }
        e && q && fe.alternate === null && t(y, q), m = i(fe, m, te), J === null ? K = fe : J.sibling = fe, J = fe, q = Ae;
      }
      if (te === k.length) return n(y, q), Ne && cn(y, te), K;
      if (q === null) {
        for (; te < k.length; te++) q = R(y, k[te], F), q !== null && (m = i(q, m, te), J === null ? K = q : J.sibling = q, J = q);
        return Ne && cn(y, te), K;
      }
      for (q = r(y, q); te < k.length; te++) Ae = H(q, y, te, k[te], F), Ae !== null && (e && Ae.alternate !== null && q.delete(Ae.key === null ? te : Ae.key), m = i(Ae, m, te), J === null ? K = Ae : J.sibling = Ae, J = Ae);
      return e && q.forEach(function(tn) {
        return t(y, tn);
      }), Ne && cn(y, te), K;
    }
    function Q(y, m, k, F) {
      var K = E(k);
      if (typeof K != "function") throw Error(s(150));
      if (k = K.call(k), k == null) throw Error(s(151));
      for (var J = K = null, q = m, te = m = 0, Ae = null, fe = k.next(); q !== null && !fe.done; te++, fe = k.next()) {
        q.index > te ? (Ae = q, q = null) : Ae = q.sibling;
        var tn = M(y, q, fe.value, F);
        if (tn === null) {
          q === null && (q = Ae);
          break;
        }
        e && q && tn.alternate === null && t(y, q), m = i(tn, m, te), J === null ? K = tn : J.sibling = tn, J = tn, q = Ae;
      }
      if (fe.done) return n(
        y,
        q
      ), Ne && cn(y, te), K;
      if (q === null) {
        for (; !fe.done; te++, fe = k.next()) fe = R(y, fe.value, F), fe !== null && (m = i(fe, m, te), J === null ? K = fe : J.sibling = fe, J = fe);
        return Ne && cn(y, te), K;
      }
      for (q = r(y, q); !fe.done; te++, fe = k.next()) fe = H(q, y, te, fe.value, F), fe !== null && (e && fe.alternate !== null && q.delete(fe.key === null ? te : fe.key), m = i(fe, m, te), J === null ? K = fe : J.sibling = fe, J = fe);
      return e && q.forEach(function(Lf) {
        return t(y, Lf);
      }), Ne && cn(y, te), K;
    }
    function Le(y, m, k, F) {
      if (typeof k == "object" && k !== null && k.type === re && k.key === null && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ze:
            e: {
              for (var K = k.key, J = m; J !== null; ) {
                if (J.key === K) {
                  if (K = k.type, K === re) {
                    if (J.tag === 7) {
                      n(y, J.sibling), m = l(J, k.props.children), m.return = y, y = m;
                      break e;
                    }
                  } else if (J.elementType === K || typeof K == "object" && K !== null && K.$$typeof === xe && La(K) === J.type) {
                    n(y, J.sibling), m = l(J, k.props), m.ref = xr(y, J, k), m.return = y, y = m;
                    break e;
                  }
                  n(y, J);
                  break;
                } else t(y, J);
                J = J.sibling;
              }
              k.type === re ? (m = yn(k.props.children, y.mode, F, k.key), m.return = y, y = m) : (F = Ul(k.type, k.key, k.props, null, y.mode, F), F.ref = xr(y, m, k), F.return = y, y = F);
            }
            return a(y);
          case ue:
            e: {
              for (J = k.key; m !== null; ) {
                if (m.key === J) if (m.tag === 4 && m.stateNode.containerInfo === k.containerInfo && m.stateNode.implementation === k.implementation) {
                  n(y, m.sibling), m = l(m, k.children || []), m.return = y, y = m;
                  break e;
                } else {
                  n(y, m);
                  break;
                }
                else t(y, m);
                m = m.sibling;
              }
              m = Oo(k, y.mode, F), m.return = y, y = m;
            }
            return a(y);
          case xe:
            return J = k._init, Le(y, m, J(k._payload), F);
        }
        if (Yn(k)) return W(y, m, k, F);
        if (E(k)) return Q(y, m, k, F);
        gl(y, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" ? (k = "" + k, m !== null && m.tag === 6 ? (n(y, m.sibling), m = l(m, k), m.return = y, y = m) : (n(y, m), m = Ao(k, y.mode, F), m.return = y, y = m), a(y)) : n(y, m);
    }
    return Le;
  }
  var Fn = Ra(!0), Da = Ra(!1), vl = Wt(null), yl = null, $n = null, Ki = null;
  function Yi() {
    Ki = $n = yl = null;
  }
  function Gi(e) {
    var t = vl.current;
    ke(vl), e._currentValue = t;
  }
  function Xi(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function An(e, t) {
    yl = e, Ki = $n = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ze = !0), e.firstContext = null);
  }
  function at(e) {
    var t = e._currentValue;
    if (Ki !== e) if (e = { context: e, memoizedValue: t, next: null }, $n === null) {
      if (yl === null) throw Error(s(308));
      $n = e, yl.dependencies = { lanes: 0, firstContext: e };
    } else $n = $n.next = e;
    return t;
  }
  var dn = null;
  function Zi(e) {
    dn === null ? dn = [e] : dn.push(e);
  }
  function Ia(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Zi(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rt(e, r);
  }
  function Rt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Kt = !1;
  function Ji(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Fa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Dt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Yt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ce & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Rt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Zi(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Rt(e, n);
  }
  function xl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, fi(e, n);
    }
  }
  function $a(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var a = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = a : i = i.next = a, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function wl(e, t, n, r) {
    var l = e.updateQueue;
    Kt = !1;
    var i = l.firstBaseUpdate, a = l.lastBaseUpdate, f = l.shared.pending;
    if (f !== null) {
      l.shared.pending = null;
      var p = f, S = p.next;
      p.next = null, a === null ? i = S : a.next = S, a = p;
      var L = e.alternate;
      L !== null && (L = L.updateQueue, f = L.lastBaseUpdate, f !== a && (f === null ? L.firstBaseUpdate = S : f.next = S, L.lastBaseUpdate = p));
    }
    if (i !== null) {
      var R = l.baseState;
      a = 0, L = S = p = null, f = i;
      do {
        var M = f.lane, H = f.eventTime;
        if ((r & M) === M) {
          L !== null && (L = L.next = {
            eventTime: H,
            lane: 0,
            tag: f.tag,
            payload: f.payload,
            callback: f.callback,
            next: null
          });
          e: {
            var W = e, Q = f;
            switch (M = t, H = n, Q.tag) {
              case 1:
                if (W = Q.payload, typeof W == "function") {
                  R = W.call(H, R, M);
                  break e;
                }
                R = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = Q.payload, M = typeof W == "function" ? W.call(H, R, M) : W, M == null) break e;
                R = z({}, R, M);
                break e;
              case 2:
                Kt = !0;
            }
          }
          f.callback !== null && f.lane !== 0 && (e.flags |= 64, M = l.effects, M === null ? l.effects = [f] : M.push(f));
        } else H = { eventTime: H, lane: M, tag: f.tag, payload: f.payload, callback: f.callback, next: null }, L === null ? (S = L = H, p = R) : L = L.next = H, a |= M;
        if (f = f.next, f === null) {
          if (f = l.shared.pending, f === null) break;
          M = f, f = M.next, M.next = null, l.lastBaseUpdate = M, l.shared.pending = null;
        }
      } while (!0);
      if (L === null && (p = R), l.baseState = p, l.firstBaseUpdate = S, l.lastBaseUpdate = L, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      hn |= a, e.lanes = a, e.memoizedState = R;
    }
  }
  function Aa(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var wr = {}, Et = Wt(wr), kr = Wt(wr), Sr = Wt(wr);
  function fn(e) {
    if (e === wr) throw Error(s(174));
    return e;
  }
  function qi(e, t) {
    switch (ye(Sr, t), ye(kr, e), ye(Et, wr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ei(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ei(t, e);
    }
    ke(Et), ye(Et, t);
  }
  function On() {
    ke(Et), ke(kr), ke(Sr);
  }
  function Oa(e) {
    fn(Sr.current);
    var t = fn(Et.current), n = ei(t, e.type);
    t !== n && (ye(kr, e), ye(Et, n));
  }
  function eo(e) {
    kr.current === e && (ke(Et), ke(kr));
  }
  var Ce = Wt(0);
  function kl(e) {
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
  var to = [];
  function no() {
    for (var e = 0; e < to.length; e++) to[e]._workInProgressVersionPrimary = null;
    to.length = 0;
  }
  var Sl = ge.ReactCurrentDispatcher, ro = ge.ReactCurrentBatchConfig, pn = 0, _e = null, De = null, Fe = null, jl = !1, jr = !1, Nr = 0, qd = 0;
  function We() {
    throw Error(s(321));
  }
  function lo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ht(e[n], t[n])) return !1;
    return !0;
  }
  function io(e, t, n, r, l, i) {
    if (pn = i, _e = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Sl.current = e === null || e.memoizedState === null ? rf : lf, e = n(r, l), jr) {
      i = 0;
      do {
        if (jr = !1, Nr = 0, 25 <= i) throw Error(s(301));
        i += 1, Fe = De = null, t.updateQueue = null, Sl.current = of, e = n(r, l);
      } while (jr);
    }
    if (Sl.current = Cl, t = De !== null && De.next !== null, pn = 0, Fe = De = _e = null, jl = !1, t) throw Error(s(300));
    return e;
  }
  function oo() {
    var e = Nr !== 0;
    return Nr = 0, e;
  }
  function Ct() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Fe === null ? _e.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
  }
  function ut() {
    if (De === null) {
      var e = _e.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = Fe === null ? _e.memoizedState : Fe.next;
    if (t !== null) Fe = t, De = e;
    else {
      if (e === null) throw Error(s(310));
      De = e, e = { memoizedState: De.memoizedState, baseState: De.baseState, baseQueue: De.baseQueue, queue: De.queue, next: null }, Fe === null ? _e.memoizedState = Fe = e : Fe = Fe.next = e;
    }
    return Fe;
  }
  function Er(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function so(e) {
    var t = ut(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = De, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var a = l.next;
        l.next = i.next, i.next = a;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var f = a = null, p = null, S = i;
      do {
        var L = S.lane;
        if ((pn & L) === L) p !== null && (p = p.next = { lane: 0, action: S.action, hasEagerState: S.hasEagerState, eagerState: S.eagerState, next: null }), r = S.hasEagerState ? S.eagerState : e(r, S.action);
        else {
          var R = {
            lane: L,
            action: S.action,
            hasEagerState: S.hasEagerState,
            eagerState: S.eagerState,
            next: null
          };
          p === null ? (f = p = R, a = r) : p = p.next = R, _e.lanes |= L, hn |= L;
        }
        S = S.next;
      } while (S !== null && S !== i);
      p === null ? a = r : p.next = f, ht(r, t.memoizedState) || (Ze = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = p, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, _e.lanes |= i, hn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function ao(e) {
    var t = ut(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var a = l = l.next;
      do
        i = e(i, a.action), a = a.next;
      while (a !== l);
      ht(i, t.memoizedState) || (Ze = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ua() {
  }
  function Ha(e, t) {
    var n = _e, r = ut(), l = t(), i = !ht(r.memoizedState, l);
    if (i && (r.memoizedState = l, Ze = !0), r = r.queue, uo(Wa.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Fe !== null && Fe.memoizedState.tag & 1) {
      if (n.flags |= 2048, Cr(9, Va.bind(null, n, r, l, t), void 0, null), $e === null) throw Error(s(349));
      (pn & 30) !== 0 || Ba(n, t, l);
    }
    return l;
  }
  function Ba(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = _e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, _e.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Va(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Qa(t) && ba(e);
  }
  function Wa(e, t, n) {
    return n(function() {
      Qa(t) && ba(e);
    });
  }
  function Qa(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ht(e, n);
    } catch {
      return !0;
    }
  }
  function ba(e) {
    var t = Rt(e, 1);
    t !== null && xt(t, e, 1, -1);
  }
  function Ka(e) {
    var t = Ct();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Er, lastRenderedState: e }, t.queue = e, e = e.dispatch = nf.bind(null, _e, e), [t.memoizedState, e];
  }
  function Cr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = _e.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, _e.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ya() {
    return ut().memoizedState;
  }
  function Nl(e, t, n, r) {
    var l = Ct();
    _e.flags |= e, l.memoizedState = Cr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function El(e, t, n, r) {
    var l = ut();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (De !== null) {
      var a = De.memoizedState;
      if (i = a.destroy, r !== null && lo(r, a.deps)) {
        l.memoizedState = Cr(t, n, i, r);
        return;
      }
    }
    _e.flags |= e, l.memoizedState = Cr(1 | t, n, i, r);
  }
  function Ga(e, t) {
    return Nl(8390656, 8, e, t);
  }
  function uo(e, t) {
    return El(2048, 8, e, t);
  }
  function Xa(e, t) {
    return El(4, 2, e, t);
  }
  function Za(e, t) {
    return El(4, 4, e, t);
  }
  function Ja(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function qa(e, t, n) {
    return n = n != null ? n.concat([e]) : null, El(4, 4, Ja.bind(null, t, e), n);
  }
  function co() {
  }
  function eu(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && lo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function tu(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && lo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function nu(e, t, n) {
    return (pn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ze = !0), e.memoizedState = n) : (ht(n, t) || (n = Ls(), _e.lanes |= n, hn |= n, e.baseState = !0), t);
  }
  function ef(e, t) {
    var n = me;
    me = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = ro.transition;
    ro.transition = {};
    try {
      e(!1), t();
    } finally {
      me = n, ro.transition = r;
    }
  }
  function ru() {
    return ut().memoizedState;
  }
  function tf(e, t, n) {
    var r = Jt(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, lu(e)) iu(t, n);
    else if (n = Ia(e, t, n, r), n !== null) {
      var l = Ye();
      xt(n, e, r, l), ou(n, t, r);
    }
  }
  function nf(e, t, n) {
    var r = Jt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (lu(e)) iu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, f = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = f, ht(f, a)) {
          var p = t.interleaved;
          p === null ? (l.next = l, Zi(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Ia(e, t, l, r), n !== null && (l = Ye(), xt(n, e, r, l), ou(n, t, r));
    }
  }
  function lu(e) {
    var t = e.alternate;
    return e === _e || t !== null && t === _e;
  }
  function iu(e, t) {
    jr = jl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function ou(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, fi(e, n);
    }
  }
  var Cl = { readContext: at, useCallback: We, useContext: We, useEffect: We, useImperativeHandle: We, useInsertionEffect: We, useLayoutEffect: We, useMemo: We, useReducer: We, useRef: We, useState: We, useDebugValue: We, useDeferredValue: We, useTransition: We, useMutableSource: We, useSyncExternalStore: We, useId: We, unstable_isNewReconciler: !1 }, rf = { readContext: at, useCallback: function(e, t) {
    return Ct().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: at, useEffect: Ga, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Nl(
      4194308,
      4,
      Ja.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Nl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Nl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Ct();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Ct();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = tf.bind(null, _e, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ct();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ka, useDebugValue: co, useDeferredValue: function(e) {
    return Ct().memoizedState = e;
  }, useTransition: function() {
    var e = Ka(!1), t = e[0];
    return e = ef.bind(null, e[1]), Ct().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = _e, l = Ct();
    if (Ne) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), $e === null) throw Error(s(349));
      (pn & 30) !== 0 || Ba(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Ga(Wa.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Cr(9, Va.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Ct(), t = $e.identifierPrefix;
    if (Ne) {
      var n = Lt, r = Mt;
      n = (r & ~(1 << 32 - pt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Nr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = qd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, lf = {
    readContext: at,
    useCallback: eu,
    useContext: at,
    useEffect: uo,
    useImperativeHandle: qa,
    useInsertionEffect: Xa,
    useLayoutEffect: Za,
    useMemo: tu,
    useReducer: so,
    useRef: Ya,
    useState: function() {
      return so(Er);
    },
    useDebugValue: co,
    useDeferredValue: function(e) {
      var t = ut();
      return nu(t, De.memoizedState, e);
    },
    useTransition: function() {
      var e = so(Er)[0], t = ut().memoizedState;
      return [e, t];
    },
    useMutableSource: Ua,
    useSyncExternalStore: Ha,
    useId: ru,
    unstable_isNewReconciler: !1
  }, of = { readContext: at, useCallback: eu, useContext: at, useEffect: uo, useImperativeHandle: qa, useInsertionEffect: Xa, useLayoutEffect: Za, useMemo: tu, useReducer: ao, useRef: Ya, useState: function() {
    return ao(Er);
  }, useDebugValue: co, useDeferredValue: function(e) {
    var t = ut();
    return De === null ? t.memoizedState = e : nu(t, De.memoizedState, e);
  }, useTransition: function() {
    var e = ao(Er)[0], t = ut().memoizedState;
    return [e, t];
  }, useMutableSource: Ua, useSyncExternalStore: Ha, useId: ru, unstable_isNewReconciler: !1 };
  function gt(e, t) {
    if (e && e.defaultProps) {
      t = z({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function fo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : z({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var _l = { isMounted: function(e) {
    return (e = e._reactInternals) ? on(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ye(), l = Jt(e), i = Dt(r, l);
    i.payload = t, n != null && (i.callback = n), t = Yt(e, i, l), t !== null && (xt(t, e, l, r), xl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ye(), l = Jt(e), i = Dt(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Yt(e, i, l), t !== null && (xt(t, e, l, r), xl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ye(), r = Jt(e), l = Dt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Yt(e, l, r), t !== null && (xt(t, e, r, n), xl(t, e, r));
  } };
  function su(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !fr(n, r) || !fr(l, i) : !0;
  }
  function au(e, t, n) {
    var r = !1, l = Qt, i = t.contextType;
    return typeof i == "object" && i !== null ? i = at(i) : (l = Xe(t) ? an : Ve.current, r = t.contextTypes, i = (r = r != null) ? Ln(e, l) : Qt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = _l, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function uu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && _l.enqueueReplaceState(t, t.state, null);
  }
  function po(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ji(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = at(i) : (i = Xe(t) ? an : Ve.current, l.context = Ln(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (fo(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && _l.enqueueReplaceState(l, l.state, null), wl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Un(e, t) {
    try {
      var n = "", r = t;
      do
        n += A(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ho(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function mo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var sf = typeof WeakMap == "function" ? WeakMap : Map;
  function cu(e, t, n) {
    n = Dt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Dl || (Dl = !0, Po = r), mo(e, t);
    }, n;
  }
  function du(e, t, n) {
    n = Dt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        mo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      mo(e, t), typeof r != "function" && (Xt === null ? Xt = /* @__PURE__ */ new Set([this]) : Xt.add(this));
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
    }), n;
  }
  function fu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new sf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = kf.bind(null, e, t, n), t.then(e, e));
  }
  function pu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function hu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Dt(-1, 1), t.tag = 2, Yt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var af = ge.ReactCurrentOwner, Ze = !1;
  function Ke(e, t, n, r) {
    t.child = e === null ? Da(t, null, n, r) : Fn(t, e.child, n, r);
  }
  function mu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return An(t, l), r = io(e, t, n, r, i, l), n = oo(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, It(e, t, l)) : (Ne && n && Bi(t), t.flags |= 1, Ke(e, t, r, l), t.child);
  }
  function gu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !$o(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, vu(e, t, i, r, l)) : (e = Ul(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var a = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : fr, n(a, r) && e.ref === t.ref) return It(e, t, l);
    }
    return t.flags |= 1, e = en(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function vu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (fr(i, r) && e.ref === t.ref) if (Ze = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Ze = !0);
      else return t.lanes = e.lanes, It(e, t, l);
    }
    return go(e, t, n, r, l);
  }
  function yu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ye(Bn, lt), lt |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ye(Bn, lt), lt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, ye(Bn, lt), lt |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, ye(Bn, lt), lt |= r;
    return Ke(e, t, l, n), t.child;
  }
  function xu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function go(e, t, n, r, l) {
    var i = Xe(n) ? an : Ve.current;
    return i = Ln(t, i), An(t, l), n = io(e, t, n, r, i, l), r = oo(), e !== null && !Ze ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, It(e, t, l)) : (Ne && r && Bi(t), t.flags |= 1, Ke(e, t, n, l), t.child);
  }
  function wu(e, t, n, r, l) {
    if (Xe(n)) {
      var i = !0;
      dl(t);
    } else i = !1;
    if (An(t, l), t.stateNode === null) Tl(e, t), au(t, n, r), po(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, f = t.memoizedProps;
      a.props = f;
      var p = a.context, S = n.contextType;
      typeof S == "object" && S !== null ? S = at(S) : (S = Xe(n) ? an : Ve.current, S = Ln(t, S));
      var L = n.getDerivedStateFromProps, R = typeof L == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      R || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (f !== r || p !== S) && uu(t, a, r, S), Kt = !1;
      var M = t.memoizedState;
      a.state = M, wl(t, r, a, l), p = t.memoizedState, f !== r || M !== p || Ge.current || Kt ? (typeof L == "function" && (fo(t, n, L, r), p = t.memoizedState), (f = Kt || su(t, n, f, r, M, p, S)) ? (R || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = S, r = f) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Fa(e, t), f = t.memoizedProps, S = t.type === t.elementType ? f : gt(t.type, f), a.props = S, R = t.pendingProps, M = a.context, p = n.contextType, typeof p == "object" && p !== null ? p = at(p) : (p = Xe(n) ? an : Ve.current, p = Ln(t, p));
      var H = n.getDerivedStateFromProps;
      (L = typeof H == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (f !== R || M !== p) && uu(t, a, r, p), Kt = !1, M = t.memoizedState, a.state = M, wl(t, r, a, l);
      var W = t.memoizedState;
      f !== R || M !== W || Ge.current || Kt ? (typeof H == "function" && (fo(t, n, H, r), W = t.memoizedState), (S = Kt || su(t, n, S, r, M, W, p) || !1) ? (L || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, W, p), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, W, p)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = W), a.props = r, a.state = W, a.context = p, r = S) : (typeof a.componentDidUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return vo(e, t, n, r, i, l);
  }
  function vo(e, t, n, r, l, i) {
    xu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && Ea(t, n, !1), It(e, t, i);
    r = t.stateNode, af.current = t;
    var f = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = Fn(t, e.child, null, i), t.child = Fn(t, null, f, i)) : Ke(e, t, f, i), t.memoizedState = r.state, l && Ea(t, n, !0), t.child;
  }
  function ku(e) {
    var t = e.stateNode;
    t.pendingContext ? ja(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ja(e, t.context, !1), qi(e, t.containerInfo);
  }
  function Su(e, t, n, r, l) {
    return In(), bi(l), t.flags |= 256, Ke(e, t, n, r), t.child;
  }
  var yo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function xo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ju(e, t, n) {
    var r = t.pendingProps, l = Ce.current, i = !1, a = (t.flags & 128) !== 0, f;
    if ((f = a) || (f = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), f ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ye(Ce, l & 1), e === null)
      return Qi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Hl(a, r, 0, null), e = yn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = xo(n), t.memoizedState = yo, e) : wo(t, a));
    if (l = e.memoizedState, l !== null && (f = l.dehydrated, f !== null)) return uf(e, t, a, r, f, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, f = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = en(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), f !== null ? i = en(f, i) : (i = yn(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? xo(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = yo, r;
    }
    return i = e.child, e = i.sibling, r = en(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function wo(e, t) {
    return t = Hl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function zl(e, t, n, r) {
    return r !== null && bi(r), Fn(t, e.child, null, n), e = wo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function uf(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ho(Error(s(422))), zl(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Hl({ mode: "visible", children: r.children }, l, 0, null), i = yn(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Fn(t, e.child, null, a), t.child.memoizedState = xo(a), t.memoizedState = yo, i);
    if ((t.mode & 1) === 0) return zl(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var f = r.dgst;
      return r = f, i = Error(s(419)), r = ho(i, r, void 0), zl(e, t, a, r);
    }
    if (f = (a & e.childLanes) !== 0, Ze || f) {
      if (r = $e, r !== null) {
        switch (a & -a) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Rt(e, l), xt(r, e, l, -1));
      }
      return Fo(), r = ho(Error(s(421))), zl(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Sf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, rt = Vt(l.nextSibling), nt = t, Ne = !0, mt = null, e !== null && (ot[st++] = Mt, ot[st++] = Lt, ot[st++] = un, Mt = e.id, Lt = e.overflow, un = t), t = wo(t, r.children), t.flags |= 4096, t);
  }
  function Nu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Xi(e.return, t, n);
  }
  function ko(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Eu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (Ke(e, t, r.children, n), r = Ce.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Nu(e, n, t);
        else if (e.tag === 19) Nu(e, n, t);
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
    if (ye(Ce, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && kl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ko(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && kl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        ko(t, !0, n, null, i);
        break;
      case "together":
        ko(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Tl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function It(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), hn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = en(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = en(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function cf(e, t, n) {
    switch (t.tag) {
      case 3:
        ku(t), In();
        break;
      case 5:
        Oa(t);
        break;
      case 1:
        Xe(t.type) && dl(t);
        break;
      case 4:
        qi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ye(vl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ye(Ce, Ce.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ju(e, t, n) : (ye(Ce, Ce.current & 1), e = It(e, t, n), e !== null ? e.sibling : null);
        ye(Ce, Ce.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Eu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ye(Ce, Ce.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, yu(e, t, n);
    }
    return It(e, t, n);
  }
  var Cu, So, _u, zu;
  Cu = function(e, t) {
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
  }, So = function() {
  }, _u = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, fn(Et.current);
      var i = null;
      switch (n) {
        case "input":
          l = Xl(e, l), r = Xl(e, r), i = [];
          break;
        case "select":
          l = z({}, l, { value: void 0 }), r = z({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = ql(e, l), r = ql(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = al);
      }
      ti(n, r);
      var a;
      n = null;
      for (S in l) if (!r.hasOwnProperty(S) && l.hasOwnProperty(S) && l[S] != null) if (S === "style") {
        var f = l[S];
        for (a in f) f.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else S !== "dangerouslySetInnerHTML" && S !== "children" && S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (g.hasOwnProperty(S) ? i || (i = []) : (i = i || []).push(S, null));
      for (S in r) {
        var p = r[S];
        if (f = l != null ? l[S] : void 0, r.hasOwnProperty(S) && p !== f && (p != null || f != null)) if (S === "style") if (f) {
          for (a in f) !f.hasOwnProperty(a) || p && p.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in p) p.hasOwnProperty(a) && f[a] !== p[a] && (n || (n = {}), n[a] = p[a]);
        } else n || (i || (i = []), i.push(
          S,
          n
        )), n = p;
        else S === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, f = f ? f.__html : void 0, p != null && f !== p && (i = i || []).push(S, p)) : S === "children" ? typeof p != "string" && typeof p != "number" || (i = i || []).push(S, "" + p) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && (g.hasOwnProperty(S) ? (p != null && S === "onScroll" && we("scroll", e), i || f === p || (i = [])) : (i = i || []).push(S, p));
      }
      n && (i = i || []).push("style", n);
      var S = i;
      (t.updateQueue = S) && (t.flags |= 4);
    }
  }, zu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function _r(e, t) {
    if (!Ne) switch (e.tailMode) {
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
  function Qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function df(e, t, n) {
    var r = t.pendingProps;
    switch (Vi(t), t.tag) {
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
        return Qe(t), null;
      case 1:
        return Xe(t.type) && cl(), Qe(t), null;
      case 3:
        return r = t.stateNode, On(), ke(Ge), ke(Ve), no(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ml(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mt !== null && (Ro(mt), mt = null))), So(e, t), Qe(t), null;
      case 5:
        eo(t);
        var l = fn(Sr.current);
        if (n = t.type, e !== null && t.stateNode != null) _u(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Qe(t), null;
          }
          if (e = fn(Et.current), ml(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Nt] = t, r[vr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                we("cancel", r), we("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                we("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < hr.length; l++) we(hr[l], r);
                break;
              case "source":
                we("error", r);
                break;
              case "img":
              case "image":
              case "link":
                we(
                  "error",
                  r
                ), we("load", r);
                break;
              case "details":
                we("toggle", r);
                break;
              case "input":
                as(r, i), we("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, we("invalid", r);
                break;
              case "textarea":
                ds(r, i), we("invalid", r);
            }
            ti(n, i), l = null;
            for (var a in i) if (i.hasOwnProperty(a)) {
              var f = i[a];
              a === "children" ? typeof f == "string" ? r.textContent !== f && (i.suppressHydrationWarning !== !0 && sl(r.textContent, f, e), l = ["children", f]) : typeof f == "number" && r.textContent !== "" + f && (i.suppressHydrationWarning !== !0 && sl(
                r.textContent,
                f,
                e
              ), l = ["children", "" + f]) : g.hasOwnProperty(a) && f != null && a === "onScroll" && we("scroll", r);
            }
            switch (n) {
              case "input":
                ft(r), cs(r, i, !0);
                break;
              case "textarea":
                ft(r), ps(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = al);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = hs(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Nt] = t, e[vr] = r, Cu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = ni(n, r), n) {
                case "dialog":
                  we("cancel", e), we("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  we("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < hr.length; l++) we(hr[l], e);
                  l = r;
                  break;
                case "source":
                  we("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  we(
                    "error",
                    e
                  ), we("load", e), l = r;
                  break;
                case "details":
                  we("toggle", e), l = r;
                  break;
                case "input":
                  as(e, r), l = Xl(e, r), we("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = z({}, r, { value: void 0 }), we("invalid", e);
                  break;
                case "textarea":
                  ds(e, r), l = ql(e, r), we("invalid", e);
                  break;
                default:
                  l = r;
              }
              ti(n, l), f = l;
              for (i in f) if (f.hasOwnProperty(i)) {
                var p = f[i];
                i === "style" ? vs(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && ms(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && Gn(e, p) : typeof p == "number" && Gn(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (g.hasOwnProperty(i) ? p != null && i === "onScroll" && we("scroll", e) : p != null && Ee(e, i, p, a));
              }
              switch (n) {
                case "input":
                  ft(e), cs(e, r, !1);
                  break;
                case "textarea":
                  ft(e), ps(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ee(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? wn(e, !!r.multiple, i, !1) : r.defaultValue != null && wn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = al);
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
        return Qe(t), null;
      case 6:
        if (e && t.stateNode != null) zu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = fn(Sr.current), fn(Et.current), ml(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Nt] = t, (i = r.nodeValue !== n) && (e = nt, e !== null)) switch (e.tag) {
              case 3:
                sl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && sl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Nt] = t, t.stateNode = r;
        }
        return Qe(t), null;
      case 13:
        if (ke(Ce), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ne && rt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ma(), In(), t.flags |= 98560, i = !1;
          else if (i = ml(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Nt] = t;
            } else In(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Qe(t), i = !1;
          } else mt !== null && (Ro(mt), mt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ce.current & 1) !== 0 ? Ie === 0 && (Ie = 3) : Fo())), t.updateQueue !== null && (t.flags |= 4), Qe(t), null);
      case 4:
        return On(), So(e, t), e === null && mr(t.stateNode.containerInfo), Qe(t), null;
      case 10:
        return Gi(t.type._context), Qe(t), null;
      case 17:
        return Xe(t.type) && cl(), Qe(t), null;
      case 19:
        if (ke(Ce), i = t.memoizedState, i === null) return Qe(t), null;
        if (r = (t.flags & 128) !== 0, a = i.rendering, a === null) if (r) _r(i, !1);
        else {
          if (Ie !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = kl(e), a !== null) {
              for (t.flags |= 128, _r(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ye(Ce, Ce.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Me() > Vn && (t.flags |= 128, r = !0, _r(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = kl(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), _r(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Ne) return Qe(t), null;
          } else 2 * Me() - i.renderingStartTime > Vn && n !== 1073741824 && (t.flags |= 128, r = !0, _r(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Me(), t.sibling = null, n = Ce.current, ye(Ce, r ? n & 1 | 2 : n & 1), t) : (Qe(t), null);
      case 22:
      case 23:
        return Io(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (lt & 1073741824) !== 0 && (Qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Qe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function ff(e, t) {
    switch (Vi(t), t.tag) {
      case 1:
        return Xe(t.type) && cl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return On(), ke(Ge), ke(Ve), no(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return eo(t), null;
      case 13:
        if (ke(Ce), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          In();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ke(Ce), null;
      case 4:
        return On(), null;
      case 10:
        return Gi(t.type._context), null;
      case 22:
      case 23:
        return Io(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Pl = !1, be = !1, pf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Hn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Pe(e, t, r);
    }
    else n.current = null;
  }
  function jo(e, t, n) {
    try {
      n();
    } catch (r) {
      Pe(e, t, r);
    }
  }
  var Tu = !1;
  function hf(e, t) {
    if (Di = Xr, e = sa(), Ci(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, i = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, i.nodeType;
          } catch {
            n = null;
            break e;
          }
          var a = 0, f = -1, p = -1, S = 0, L = 0, R = e, M = null;
          t: for (; ; ) {
            for (var H; R !== n || l !== 0 && R.nodeType !== 3 || (f = a + l), R !== i || r !== 0 && R.nodeType !== 3 || (p = a + r), R.nodeType === 3 && (a += R.nodeValue.length), (H = R.firstChild) !== null; )
              M = R, R = H;
            for (; ; ) {
              if (R === e) break t;
              if (M === n && ++S === l && (f = a), M === i && ++L === r && (p = a), (H = R.nextSibling) !== null) break;
              R = M, M = R.parentNode;
            }
            R = H;
          }
          n = f === -1 || p === -1 ? null : { start: f, end: p };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ii = { focusedElem: e, selectionRange: n }, Xr = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
    else for (; V !== null; ) {
      t = V;
      try {
        var W = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (W !== null) {
              var Q = W.memoizedProps, Le = W.memoizedState, y = t.stateNode, m = y.getSnapshotBeforeUpdate(t.elementType === t.type ? Q : gt(t.type, Q), Le);
              y.__reactInternalSnapshotBeforeUpdate = m;
            }
            break;
          case 3:
            var k = t.stateNode.containerInfo;
            k.nodeType === 1 ? k.textContent = "" : k.nodeType === 9 && k.documentElement && k.removeChild(k.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (F) {
        Pe(t, t.return, F);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return W = Tu, Tu = !1, W;
  }
  function zr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && jo(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Ml(e, t) {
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
  function No(e) {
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
  function Pu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Nt], delete t[vr], delete t[Oi], delete t[Gd], delete t[Xd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Mu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Lu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Mu(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Eo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = al));
    else if (r !== 4 && (e = e.child, e !== null)) for (Eo(e, t, n), e = e.sibling; e !== null; ) Eo(e, t, n), e = e.sibling;
  }
  function Co(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Co(e, t, n), e = e.sibling; e !== null; ) Co(e, t, n), e = e.sibling;
  }
  var Ue = null, vt = !1;
  function Gt(e, t, n) {
    for (n = n.child; n !== null; ) Ru(e, t, n), n = n.sibling;
  }
  function Ru(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Wr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        be || Hn(n, t);
      case 6:
        var r = Ue, l = vt;
        Ue = null, Gt(e, t, n), Ue = r, vt = l, Ue !== null && (vt ? (e = Ue, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ue.removeChild(n.stateNode));
        break;
      case 18:
        Ue !== null && (vt ? (e = Ue, n = n.stateNode, e.nodeType === 8 ? Ai(e.parentNode, n) : e.nodeType === 1 && Ai(e, n), or(e)) : Ai(Ue, n.stateNode));
        break;
      case 4:
        r = Ue, l = vt, Ue = n.stateNode.containerInfo, vt = !0, Gt(e, t, n), Ue = r, vt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!be && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, a = i.destroy;
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && jo(n, t, a), l = l.next;
          } while (l !== r);
        }
        Gt(e, t, n);
        break;
      case 1:
        if (!be && (Hn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (f) {
          Pe(n, t, f);
        }
        Gt(e, t, n);
        break;
      case 21:
        Gt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (be = (r = be) || n.memoizedState !== null, Gt(e, t, n), be = r) : Gt(e, t, n);
        break;
      default:
        Gt(e, t, n);
    }
  }
  function Du(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new pf()), t.forEach(function(r) {
        var l = jf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function yt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, a = t, f = a;
        e: for (; f !== null; ) {
          switch (f.tag) {
            case 5:
              Ue = f.stateNode, vt = !1;
              break e;
            case 3:
              Ue = f.stateNode.containerInfo, vt = !0;
              break e;
            case 4:
              Ue = f.stateNode.containerInfo, vt = !0;
              break e;
          }
          f = f.return;
        }
        if (Ue === null) throw Error(s(160));
        Ru(i, a, l), Ue = null, vt = !1;
        var p = l.alternate;
        p !== null && (p.return = null), l.return = null;
      } catch (S) {
        Pe(l, t, S);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Iu(t, e), t = t.sibling;
  }
  function Iu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yt(t, e), _t(e), r & 4) {
          try {
            zr(3, e, e.return), Ml(3, e);
          } catch (Q) {
            Pe(e, e.return, Q);
          }
          try {
            zr(5, e, e.return);
          } catch (Q) {
            Pe(e, e.return, Q);
          }
        }
        break;
      case 1:
        yt(t, e), _t(e), r & 512 && n !== null && Hn(n, n.return);
        break;
      case 5:
        if (yt(t, e), _t(e), r & 512 && n !== null && Hn(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gn(l, "");
          } catch (Q) {
            Pe(e, e.return, Q);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, a = n !== null ? n.memoizedProps : i, f = e.type, p = e.updateQueue;
          if (e.updateQueue = null, p !== null) try {
            f === "input" && i.type === "radio" && i.name != null && us(l, i), ni(f, a);
            var S = ni(f, i);
            for (a = 0; a < p.length; a += 2) {
              var L = p[a], R = p[a + 1];
              L === "style" ? vs(l, R) : L === "dangerouslySetInnerHTML" ? ms(l, R) : L === "children" ? Gn(l, R) : Ee(l, L, R, S);
            }
            switch (f) {
              case "input":
                Zl(l, i);
                break;
              case "textarea":
                fs(l, i);
                break;
              case "select":
                var M = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var H = i.value;
                H != null ? wn(l, !!i.multiple, H, !1) : M !== !!i.multiple && (i.defaultValue != null ? wn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : wn(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[vr] = i;
          } catch (Q) {
            Pe(e, e.return, Q);
          }
        }
        break;
      case 6:
        if (yt(t, e), _t(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (Q) {
            Pe(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (yt(t, e), _t(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          or(t.containerInfo);
        } catch (Q) {
          Pe(e, e.return, Q);
        }
        break;
      case 4:
        yt(t, e), _t(e);
        break;
      case 13:
        yt(t, e), _t(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (To = Me())), r & 4 && Du(e);
        break;
      case 22:
        if (L = n !== null && n.memoizedState !== null, e.mode & 1 ? (be = (S = be) || L, yt(t, e), be = S) : yt(t, e), _t(e), r & 8192) {
          if (S = e.memoizedState !== null, (e.stateNode.isHidden = S) && !L && (e.mode & 1) !== 0) for (V = e, L = e.child; L !== null; ) {
            for (R = V = L; V !== null; ) {
              switch (M = V, H = M.child, M.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  zr(4, M, M.return);
                  break;
                case 1:
                  Hn(M, M.return);
                  var W = M.stateNode;
                  if (typeof W.componentWillUnmount == "function") {
                    r = M, n = M.return;
                    try {
                      t = r, W.props = t.memoizedProps, W.state = t.memoizedState, W.componentWillUnmount();
                    } catch (Q) {
                      Pe(r, n, Q);
                    }
                  }
                  break;
                case 5:
                  Hn(M, M.return);
                  break;
                case 22:
                  if (M.memoizedState !== null) {
                    Au(R);
                    continue;
                  }
              }
              H !== null ? (H.return = M, V = H) : Au(R);
            }
            L = L.sibling;
          }
          e: for (L = null, R = e; ; ) {
            if (R.tag === 5) {
              if (L === null) {
                L = R;
                try {
                  l = R.stateNode, S ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (f = R.stateNode, p = R.memoizedProps.style, a = p != null && p.hasOwnProperty("display") ? p.display : null, f.style.display = gs("display", a));
                } catch (Q) {
                  Pe(e, e.return, Q);
                }
              }
            } else if (R.tag === 6) {
              if (L === null) try {
                R.stateNode.nodeValue = S ? "" : R.memoizedProps;
              } catch (Q) {
                Pe(e, e.return, Q);
              }
            } else if ((R.tag !== 22 && R.tag !== 23 || R.memoizedState === null || R === e) && R.child !== null) {
              R.child.return = R, R = R.child;
              continue;
            }
            if (R === e) break e;
            for (; R.sibling === null; ) {
              if (R.return === null || R.return === e) break e;
              L === R && (L = null), R = R.return;
            }
            L === R && (L = null), R.sibling.return = R.return, R = R.sibling;
          }
        }
        break;
      case 19:
        yt(t, e), _t(e), r & 4 && Du(e);
        break;
      case 21:
        break;
      default:
        yt(
          t,
          e
        ), _t(e);
    }
  }
  function _t(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Mu(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Gn(l, ""), r.flags &= -33);
            var i = Lu(e);
            Co(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, f = Lu(e);
            Eo(e, f, a);
            break;
          default:
            throw Error(s(161));
        }
      } catch (p) {
        Pe(e, e.return, p);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function mf(e, t, n) {
    V = e, Fu(e);
  }
  function Fu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var l = V, i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || Pl;
        if (!a) {
          var f = l.alternate, p = f !== null && f.memoizedState !== null || be;
          f = Pl;
          var S = be;
          if (Pl = a, (be = p) && !S) for (V = l; V !== null; ) a = V, p = a.child, a.tag === 22 && a.memoizedState !== null ? Ou(l) : p !== null ? (p.return = a, V = p) : Ou(l);
          for (; i !== null; ) V = i, Fu(i), i = i.sibling;
          V = l, Pl = f, be = S;
        }
        $u(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, V = i) : $u(e);
    }
  }
  function $u(e) {
    for (; V !== null; ) {
      var t = V;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              be || Ml(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !be) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : gt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Aa(t, i, r);
              break;
            case 3:
              var a = t.updateQueue;
              if (a !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Aa(t, a, n);
              }
              break;
            case 5:
              var f = t.stateNode;
              if (n === null && t.flags & 4) {
                n = f;
                var p = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    p.autoFocus && n.focus();
                    break;
                  case "img":
                    p.src && (n.src = p.src);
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
                var S = t.alternate;
                if (S !== null) {
                  var L = S.memoizedState;
                  if (L !== null) {
                    var R = L.dehydrated;
                    R !== null && or(R);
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
          be || t.flags & 512 && No(t);
        } catch (M) {
          Pe(t, t.return, M);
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
  function Au(e) {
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
  function Ou(e) {
    for (; V !== null; ) {
      var t = V;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Ml(4, t);
            } catch (p) {
              Pe(t, n, p);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (p) {
                Pe(t, l, p);
              }
            }
            var i = t.return;
            try {
              No(t);
            } catch (p) {
              Pe(t, i, p);
            }
            break;
          case 5:
            var a = t.return;
            try {
              No(t);
            } catch (p) {
              Pe(t, a, p);
            }
        }
      } catch (p) {
        Pe(t, t.return, p);
      }
      if (t === e) {
        V = null;
        break;
      }
      var f = t.sibling;
      if (f !== null) {
        f.return = t.return, V = f;
        break;
      }
      V = t.return;
    }
  }
  var gf = Math.ceil, Ll = ge.ReactCurrentDispatcher, _o = ge.ReactCurrentOwner, ct = ge.ReactCurrentBatchConfig, ce = 0, $e = null, Re = null, He = 0, lt = 0, Bn = Wt(0), Ie = 0, Tr = null, hn = 0, Rl = 0, zo = 0, Pr = null, Je = null, To = 0, Vn = 1 / 0, Ft = null, Dl = !1, Po = null, Xt = null, Il = !1, Zt = null, Fl = 0, Mr = 0, Mo = null, $l = -1, Al = 0;
  function Ye() {
    return (ce & 6) !== 0 ? Me() : $l !== -1 ? $l : $l = Me();
  }
  function Jt(e) {
    return (e.mode & 1) === 0 ? 1 : (ce & 2) !== 0 && He !== 0 ? He & -He : Jd.transition !== null ? (Al === 0 && (Al = Ls()), Al) : (e = me, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Hs(e.type)), e);
  }
  function xt(e, t, n, r) {
    if (50 < Mr) throw Mr = 0, Mo = null, Error(s(185));
    tr(e, n, r), ((ce & 2) === 0 || e !== $e) && (e === $e && ((ce & 2) === 0 && (Rl |= n), Ie === 4 && qt(e, He)), qe(e, r), n === 1 && ce === 0 && (t.mode & 1) === 0 && (Vn = Me() + 500, fl && bt()));
  }
  function qe(e, t) {
    var n = e.callbackNode;
    Jc(e, t);
    var r = Kr(e, e === $e ? He : 0);
    if (r === 0) n !== null && Ts(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ts(n), t === 1) e.tag === 0 ? Zd(Hu.bind(null, e)) : Ca(Hu.bind(null, e)), Kd(function() {
        (ce & 6) === 0 && bt();
      }), n = null;
      else {
        switch (Rs(r)) {
          case 1:
            n = ui;
            break;
          case 4:
            n = Ps;
            break;
          case 16:
            n = Vr;
            break;
          case 536870912:
            n = Ms;
            break;
          default:
            n = Vr;
        }
        n = Gu(n, Uu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Uu(e, t) {
    if ($l = -1, Al = 0, (ce & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Wn() && e.callbackNode !== n) return null;
    var r = Kr(e, e === $e ? He : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Ol(e, r);
    else {
      t = r;
      var l = ce;
      ce |= 2;
      var i = Vu();
      ($e !== e || He !== t) && (Ft = null, Vn = Me() + 500, gn(e, t));
      do
        try {
          xf();
          break;
        } catch (f) {
          Bu(e, f);
        }
      while (!0);
      Yi(), Ll.current = i, ce = l, Re !== null ? t = 0 : ($e = null, He = 0, t = Ie);
    }
    if (t !== 0) {
      if (t === 2 && (l = ci(e), l !== 0 && (r = l, t = Lo(e, l))), t === 1) throw n = Tr, gn(e, 0), qt(e, r), qe(e, Me()), n;
      if (t === 6) qt(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !vf(l) && (t = Ol(e, r), t === 2 && (i = ci(e), i !== 0 && (r = i, t = Lo(e, i))), t === 1)) throw n = Tr, gn(e, 0), qt(e, r), qe(e, Me()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            vn(e, Je, Ft);
            break;
          case 3:
            if (qt(e, r), (r & 130023424) === r && (t = To + 500 - Me(), 10 < t)) {
              if (Kr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Ye(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = $i(vn.bind(null, e, Je, Ft), t);
              break;
            }
            vn(e, Je, Ft);
            break;
          case 4:
            if (qt(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var a = 31 - pt(r);
              i = 1 << a, a = t[a], a > l && (l = a), r &= ~i;
            }
            if (r = l, r = Me() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * gf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = $i(vn.bind(null, e, Je, Ft), r);
              break;
            }
            vn(e, Je, Ft);
            break;
          case 5:
            vn(e, Je, Ft);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return qe(e, Me()), e.callbackNode === n ? Uu.bind(null, e) : null;
  }
  function Lo(e, t) {
    var n = Pr;
    return e.current.memoizedState.isDehydrated && (gn(e, t).flags |= 256), e = Ol(e, t), e !== 2 && (t = Je, Je = n, t !== null && Ro(t)), e;
  }
  function Ro(e) {
    Je === null ? Je = e : Je.push.apply(Je, e);
  }
  function vf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!ht(i(), l)) return !1;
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
  function qt(e, t) {
    for (t &= ~zo, t &= ~Rl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - pt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Hu(e) {
    if ((ce & 6) !== 0) throw Error(s(327));
    Wn();
    var t = Kr(e, 0);
    if ((t & 1) === 0) return qe(e, Me()), null;
    var n = Ol(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ci(e);
      r !== 0 && (t = r, n = Lo(e, r));
    }
    if (n === 1) throw n = Tr, gn(e, 0), qt(e, t), qe(e, Me()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, vn(e, Je, Ft), qe(e, Me()), null;
  }
  function Do(e, t) {
    var n = ce;
    ce |= 1;
    try {
      return e(t);
    } finally {
      ce = n, ce === 0 && (Vn = Me() + 500, fl && bt());
    }
  }
  function mn(e) {
    Zt !== null && Zt.tag === 0 && (ce & 6) === 0 && Wn();
    var t = ce;
    ce |= 1;
    var n = ct.transition, r = me;
    try {
      if (ct.transition = null, me = 1, e) return e();
    } finally {
      me = r, ct.transition = n, ce = t, (ce & 6) === 0 && bt();
    }
  }
  function Io() {
    lt = Bn.current, ke(Bn);
  }
  function gn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, bd(n)), Re !== null) for (n = Re.return; n !== null; ) {
      var r = n;
      switch (Vi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && cl();
          break;
        case 3:
          On(), ke(Ge), ke(Ve), no();
          break;
        case 5:
          eo(r);
          break;
        case 4:
          On();
          break;
        case 13:
          ke(Ce);
          break;
        case 19:
          ke(Ce);
          break;
        case 10:
          Gi(r.type._context);
          break;
        case 22:
        case 23:
          Io();
      }
      n = n.return;
    }
    if ($e = e, Re = e = en(e.current, null), He = lt = t, Ie = 0, Tr = null, zo = Rl = hn = 0, Je = Pr = null, dn !== null) {
      for (t = 0; t < dn.length; t++) if (n = dn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var a = i.next;
          i.next = l, r.next = a;
        }
        n.pending = r;
      }
      dn = null;
    }
    return e;
  }
  function Bu(e, t) {
    do {
      var n = Re;
      try {
        if (Yi(), Sl.current = Cl, jl) {
          for (var r = _e.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          jl = !1;
        }
        if (pn = 0, Fe = De = _e = null, jr = !1, Nr = 0, _o.current = null, n === null || n.return === null) {
          Ie = 1, Tr = t, Re = null;
          break;
        }
        e: {
          var i = e, a = n.return, f = n, p = t;
          if (t = He, f.flags |= 32768, p !== null && typeof p == "object" && typeof p.then == "function") {
            var S = p, L = f, R = L.tag;
            if ((L.mode & 1) === 0 && (R === 0 || R === 11 || R === 15)) {
              var M = L.alternate;
              M ? (L.updateQueue = M.updateQueue, L.memoizedState = M.memoizedState, L.lanes = M.lanes) : (L.updateQueue = null, L.memoizedState = null);
            }
            var H = pu(a);
            if (H !== null) {
              H.flags &= -257, hu(H, a, f, i, t), H.mode & 1 && fu(i, S, t), t = H, p = S;
              var W = t.updateQueue;
              if (W === null) {
                var Q = /* @__PURE__ */ new Set();
                Q.add(p), t.updateQueue = Q;
              } else W.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                fu(i, S, t), Fo();
                break e;
              }
              p = Error(s(426));
            }
          } else if (Ne && f.mode & 1) {
            var Le = pu(a);
            if (Le !== null) {
              (Le.flags & 65536) === 0 && (Le.flags |= 256), hu(Le, a, f, i, t), bi(Un(p, f));
              break e;
            }
          }
          i = p = Un(p, f), Ie !== 4 && (Ie = 2), Pr === null ? Pr = [i] : Pr.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var y = cu(i, p, t);
                $a(i, y);
                break e;
              case 1:
                f = p;
                var m = i.type, k = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof m.getDerivedStateFromError == "function" || k !== null && typeof k.componentDidCatch == "function" && (Xt === null || !Xt.has(k)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var F = du(i, f, t);
                  $a(i, F);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Qu(n);
      } catch (K) {
        t = K, Re === n && n !== null && (Re = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Vu() {
    var e = Ll.current;
    return Ll.current = Cl, e === null ? Cl : e;
  }
  function Fo() {
    (Ie === 0 || Ie === 3 || Ie === 2) && (Ie = 4), $e === null || (hn & 268435455) === 0 && (Rl & 268435455) === 0 || qt($e, He);
  }
  function Ol(e, t) {
    var n = ce;
    ce |= 2;
    var r = Vu();
    ($e !== e || He !== t) && (Ft = null, gn(e, t));
    do
      try {
        yf();
        break;
      } catch (l) {
        Bu(e, l);
      }
    while (!0);
    if (Yi(), ce = n, Ll.current = r, Re !== null) throw Error(s(261));
    return $e = null, He = 0, Ie;
  }
  function yf() {
    for (; Re !== null; ) Wu(Re);
  }
  function xf() {
    for (; Re !== null && !Vc(); ) Wu(Re);
  }
  function Wu(e) {
    var t = Yu(e.alternate, e, lt);
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : Re = t, _o.current = null;
  }
  function Qu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = df(n, t, lt), n !== null) {
          Re = n;
          return;
        }
      } else {
        if (n = ff(n, t), n !== null) {
          n.flags &= 32767, Re = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ie = 6, Re = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Re = t;
        return;
      }
      Re = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function vn(e, t, n) {
    var r = me, l = ct.transition;
    try {
      ct.transition = null, me = 1, wf(e, t, n, r);
    } finally {
      ct.transition = l, me = r;
    }
    return null;
  }
  function wf(e, t, n, r) {
    do
      Wn();
    while (Zt !== null);
    if ((ce & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (qc(e, i), e === $e && (Re = $e = null, He = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Il || (Il = !0, Gu(Vr, function() {
      return Wn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = ct.transition, ct.transition = null;
      var a = me;
      me = 1;
      var f = ce;
      ce |= 4, _o.current = null, hf(e, n), Iu(n, e), Od(Ii), Xr = !!Di, Ii = Di = null, e.current = n, mf(n), Wc(), ce = f, me = a, ct.transition = i;
    } else e.current = n;
    if (Il && (Il = !1, Zt = e, Fl = l), i = e.pendingLanes, i === 0 && (Xt = null), Kc(n.stateNode), qe(e, Me()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Dl) throw Dl = !1, e = Po, Po = null, e;
    return (Fl & 1) !== 0 && e.tag !== 0 && Wn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Mo ? Mr++ : (Mr = 0, Mo = e) : Mr = 0, bt(), null;
  }
  function Wn() {
    if (Zt !== null) {
      var e = Rs(Fl), t = ct.transition, n = me;
      try {
        if (ct.transition = null, me = 16 > e ? 16 : e, Zt === null) var r = !1;
        else {
          if (e = Zt, Zt = null, Fl = 0, (ce & 6) !== 0) throw Error(s(331));
          var l = ce;
          for (ce |= 4, V = e.current; V !== null; ) {
            var i = V, a = i.child;
            if ((V.flags & 16) !== 0) {
              var f = i.deletions;
              if (f !== null) {
                for (var p = 0; p < f.length; p++) {
                  var S = f[p];
                  for (V = S; V !== null; ) {
                    var L = V;
                    switch (L.tag) {
                      case 0:
                      case 11:
                      case 15:
                        zr(8, L, i);
                    }
                    var R = L.child;
                    if (R !== null) R.return = L, V = R;
                    else for (; V !== null; ) {
                      L = V;
                      var M = L.sibling, H = L.return;
                      if (Pu(L), L === S) {
                        V = null;
                        break;
                      }
                      if (M !== null) {
                        M.return = H, V = M;
                        break;
                      }
                      V = H;
                    }
                  }
                }
                var W = i.alternate;
                if (W !== null) {
                  var Q = W.child;
                  if (Q !== null) {
                    W.child = null;
                    do {
                      var Le = Q.sibling;
                      Q.sibling = null, Q = Le;
                    } while (Q !== null);
                  }
                }
                V = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && a !== null) a.return = i, V = a;
            else e: for (; V !== null; ) {
              if (i = V, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  zr(9, i, i.return);
              }
              var y = i.sibling;
              if (y !== null) {
                y.return = i.return, V = y;
                break e;
              }
              V = i.return;
            }
          }
          var m = e.current;
          for (V = m; V !== null; ) {
            a = V;
            var k = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && k !== null) k.return = a, V = k;
            else e: for (a = m; V !== null; ) {
              if (f = V, (f.flags & 2048) !== 0) try {
                switch (f.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ml(9, f);
                }
              } catch (K) {
                Pe(f, f.return, K);
              }
              if (f === a) {
                V = null;
                break e;
              }
              var F = f.sibling;
              if (F !== null) {
                F.return = f.return, V = F;
                break e;
              }
              V = f.return;
            }
          }
          if (ce = l, bt(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
            jt.onPostCommitFiberRoot(Wr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        me = n, ct.transition = t;
      }
    }
    return !1;
  }
  function bu(e, t, n) {
    t = Un(n, t), t = cu(e, t, 1), e = Yt(e, t, 1), t = Ye(), e !== null && (tr(e, 1, t), qe(e, t));
  }
  function Pe(e, t, n) {
    if (e.tag === 3) bu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        bu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Xt === null || !Xt.has(r))) {
          e = Un(n, e), e = du(t, e, 1), t = Yt(t, e, 1), e = Ye(), t !== null && (tr(t, 1, e), qe(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function kf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ye(), e.pingedLanes |= e.suspendedLanes & n, $e === e && (He & n) === n && (Ie === 4 || Ie === 3 && (He & 130023424) === He && 500 > Me() - To ? gn(e, 0) : zo |= n), qe(e, t);
  }
  function Ku(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = br, br <<= 1, (br & 130023424) === 0 && (br = 4194304)));
    var n = Ye();
    e = Rt(e, t), e !== null && (tr(e, t, n), qe(e, n));
  }
  function Sf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ku(e, n);
  }
  function jf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(s(314));
    }
    r !== null && r.delete(t), Ku(e, n);
  }
  var Yu;
  Yu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ge.current) Ze = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ze = !1, cf(e, t, n);
      Ze = (e.flags & 131072) !== 0;
    }
    else Ze = !1, Ne && (t.flags & 1048576) !== 0 && _a(t, hl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Tl(e, t), e = t.pendingProps;
        var l = Ln(t, Ve.current);
        An(t, n), l = io(null, t, r, e, l, n);
        var i = oo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Xe(r) ? (i = !0, dl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ji(t), l.updater = _l, t.stateNode = l, l._reactInternals = t, po(t, r, e, n), t = vo(null, t, r, !0, i, n)) : (t.tag = 0, Ne && i && Bi(t), Ke(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Tl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Ef(r), e = gt(r, e), l) {
            case 0:
              t = go(null, t, r, e, n);
              break e;
            case 1:
              t = wu(null, t, r, e, n);
              break e;
            case 11:
              t = mu(null, t, r, e, n);
              break e;
            case 14:
              t = gu(null, t, r, gt(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), go(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), wu(e, t, r, l, n);
      case 3:
        e: {
          if (ku(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Fa(e, t), wl(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Un(Error(s(423)), t), t = Su(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Un(Error(s(424)), t), t = Su(e, t, r, n, l);
            break e;
          } else for (rt = Vt(t.stateNode.containerInfo.firstChild), nt = t, Ne = !0, mt = null, n = Da(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (In(), r === l) {
              t = It(e, t, n);
              break e;
            }
            Ke(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Oa(t), e === null && Qi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, Fi(r, l) ? a = null : i !== null && Fi(r, i) && (t.flags |= 32), xu(e, t), Ke(e, t, a, n), t.child;
      case 6:
        return e === null && Qi(t), null;
      case 13:
        return ju(e, t, n);
      case 4:
        return qi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Fn(t, null, r, n) : Ke(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), mu(e, t, r, l, n);
      case 7:
        return Ke(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ke(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ke(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, ye(vl, r._currentValue), r._currentValue = a, i !== null) if (ht(i.value, a)) {
            if (i.children === l.children && !Ge.current) {
              t = It(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var f = i.dependencies;
            if (f !== null) {
              a = i.child;
              for (var p = f.firstContext; p !== null; ) {
                if (p.context === r) {
                  if (i.tag === 1) {
                    p = Dt(-1, n & -n), p.tag = 2;
                    var S = i.updateQueue;
                    if (S !== null) {
                      S = S.shared;
                      var L = S.pending;
                      L === null ? p.next = p : (p.next = L.next, L.next = p), S.pending = p;
                    }
                  }
                  i.lanes |= n, p = i.alternate, p !== null && (p.lanes |= n), Xi(
                    i.return,
                    n,
                    t
                  ), f.lanes |= n;
                  break;
                }
                p = p.next;
              }
            } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (a = i.return, a === null) throw Error(s(341));
              a.lanes |= n, f = a.alternate, f !== null && (f.lanes |= n), Xi(a, n, t), a = i.sibling;
            } else a = i.child;
            if (a !== null) a.return = i;
            else for (a = i; a !== null; ) {
              if (a === t) {
                a = null;
                break;
              }
              if (i = a.sibling, i !== null) {
                i.return = a.return, a = i;
                break;
              }
              a = a.return;
            }
            i = a;
          }
          Ke(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, An(t, n), l = at(l), r = r(l), t.flags |= 1, Ke(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = gt(r, t.pendingProps), l = gt(r.type, l), gu(e, t, r, l, n);
      case 15:
        return vu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : gt(r, l), Tl(e, t), t.tag = 1, Xe(r) ? (e = !0, dl(t)) : e = !1, An(t, n), au(t, r, l), po(t, r, l, n), vo(null, t, r, !0, e, n);
      case 19:
        return Eu(e, t, n);
      case 22:
        return yu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Gu(e, t) {
    return zs(e, t);
  }
  function Nf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(e, t, n, r) {
    return new Nf(e, t, n, r);
  }
  function $o(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ef(e) {
    if (typeof e == "function") return $o(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ae) return 11;
      if (e === Oe) return 14;
    }
    return 2;
  }
  function en(e, t) {
    var n = e.alternate;
    return n === null ? (n = dt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ul(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") $o(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case re:
        return yn(n.children, l, i, t);
      case je:
        a = 8, l |= 8;
        break;
      case le:
        return e = dt(12, n, t, l | 2), e.elementType = le, e.lanes = i, e;
      case ne:
        return e = dt(13, n, t, l), e.elementType = ne, e.lanes = i, e;
      case pe:
        return e = dt(19, n, t, l), e.elementType = pe, e.lanes = i, e;
      case de:
        return Hl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case B:
            a = 10;
            break e;
          case b:
            a = 9;
            break e;
          case ae:
            a = 11;
            break e;
          case Oe:
            a = 14;
            break e;
          case xe:
            a = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = dt(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function yn(e, t, n, r) {
    return e = dt(7, e, r, t), e.lanes = n, e;
  }
  function Hl(e, t, n, r) {
    return e = dt(22, e, r, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ao(e, t, n) {
    return e = dt(6, e, null, t), e.lanes = n, e;
  }
  function Oo(e, t, n) {
    return t = dt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Cf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = di(0), this.expirationTimes = di(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = di(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Uo(e, t, n, r, l, i, a, f, p) {
    return e = new Cf(e, t, n, f, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = dt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ji(i), e;
  }
  function _f(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ue, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Xu(e) {
    if (!e) return Qt;
    e = e._reactInternals;
    e: {
      if (on(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Xe(t.type)) {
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
      if (Xe(n)) return Na(e, n, t);
    }
    return t;
  }
  function Zu(e, t, n, r, l, i, a, f, p) {
    return e = Uo(n, r, !0, e, l, i, a, f, p), e.context = Xu(null), n = e.current, r = Ye(), l = Jt(n), i = Dt(r, l), i.callback = t ?? null, Yt(n, i, l), e.current.lanes = l, tr(e, l, r), qe(e, r), e;
  }
  function Bl(e, t, n, r) {
    var l = t.current, i = Ye(), a = Jt(l);
    return n = Xu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Dt(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Yt(l, t, a), e !== null && (xt(e, l, a, i), xl(e, l, a)), a;
  }
  function Vl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Ju(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ho(e, t) {
    Ju(e, t), (e = e.alternate) && Ju(e, t);
  }
  function zf() {
    return null;
  }
  var qu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Bo(e) {
    this._internalRoot = e;
  }
  Wl.prototype.render = Bo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Bl(e, t, null, null);
  }, Wl.prototype.unmount = Bo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      mn(function() {
        Bl(null, e, null, null);
      }), t[Tt] = null;
    }
  };
  function Wl(e) {
    this._internalRoot = e;
  }
  Wl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Fs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Ut.length && t !== 0 && t < Ut[n].priority; n++) ;
      Ut.splice(n, 0, e), n === 0 && Os(e);
    }
  };
  function Vo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ql(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function ec() {
  }
  function Tf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var S = Vl(a);
          i.call(S);
        };
      }
      var a = Zu(t, r, e, 0, null, !1, !1, "", ec);
      return e._reactRootContainer = a, e[Tt] = a.current, mr(e.nodeType === 8 ? e.parentNode : e), mn(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var f = r;
      r = function() {
        var S = Vl(p);
        f.call(S);
      };
    }
    var p = Uo(e, 0, !1, null, null, !1, !1, "", ec);
    return e._reactRootContainer = p, e[Tt] = p.current, mr(e.nodeType === 8 ? e.parentNode : e), mn(function() {
      Bl(t, p, n, r);
    }), p;
  }
  function bl(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var f = l;
        l = function() {
          var p = Vl(a);
          f.call(p);
        };
      }
      Bl(t, a, e, l);
    } else a = Tf(n, t, e, l, r);
    return Vl(a);
  }
  Ds = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = er(t.pendingLanes);
          n !== 0 && (fi(t, n | 1), qe(t, Me()), (ce & 6) === 0 && (Vn = Me() + 500, bt()));
        }
        break;
      case 13:
        mn(function() {
          var r = Rt(e, 1);
          if (r !== null) {
            var l = Ye();
            xt(r, e, 1, l);
          }
        }), Ho(e, 1);
    }
  }, pi = function(e) {
    if (e.tag === 13) {
      var t = Rt(e, 134217728);
      if (t !== null) {
        var n = Ye();
        xt(t, e, 134217728, n);
      }
      Ho(e, 134217728);
    }
  }, Is = function(e) {
    if (e.tag === 13) {
      var t = Jt(e), n = Rt(e, t);
      if (n !== null) {
        var r = Ye();
        xt(n, e, t, r);
      }
      Ho(e, t);
    }
  }, Fs = function() {
    return me;
  }, $s = function(e, t) {
    var n = me;
    try {
      return me = e, t();
    } finally {
      me = n;
    }
  }, ii = function(e, t, n) {
    switch (t) {
      case "input":
        if (Zl(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = ul(r);
              if (!l) throw Error(s(90));
              Kn(r), Zl(r, l);
            }
          }
        }
        break;
      case "textarea":
        fs(e, n);
        break;
      case "select":
        t = n.value, t != null && wn(e, !!n.multiple, t, !1);
    }
  }, ks = Do, Ss = mn;
  var Pf = { usingClientEntryPoint: !1, Events: [yr, Pn, ul, xs, ws, Do] }, Lr = { findFiberByHostInstance: sn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Mf = { bundleType: Lr.bundleType, version: Lr.version, rendererPackageName: Lr.rendererPackageName, rendererConfig: Lr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ge.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Cs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Lr.findFiberByHostInstance || zf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Kl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Kl.isDisabled && Kl.supportsFiber) try {
      Wr = Kl.inject(Mf), jt = Kl;
    } catch {
    }
  }
  return et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pf, et.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Vo(t)) throw Error(s(200));
    return _f(e, t, null, n);
  }, et.createRoot = function(e, t) {
    if (!Vo(e)) throw Error(s(299));
    var n = !1, r = "", l = qu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Uo(e, 1, !1, null, null, n, !1, r, l), e[Tt] = t.current, mr(e.nodeType === 8 ? e.parentNode : e), new Bo(t);
  }, et.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Cs(t), e = e === null ? null : e.stateNode, e;
  }, et.flushSync = function(e) {
    return mn(e);
  }, et.hydrate = function(e, t, n) {
    if (!Ql(t)) throw Error(s(200));
    return bl(null, e, t, !0, n);
  }, et.hydrateRoot = function(e, t, n) {
    if (!Vo(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = qu;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = Zu(t, null, e, 1, n ?? null, l, !1, i, a), e[Tt] = t.current, mr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Wl(t);
  }, et.render = function(e, t, n) {
    if (!Ql(t)) throw Error(s(200));
    return bl(null, e, t, !1, n);
  }, et.unmountComponentAtNode = function(e) {
    if (!Ql(e)) throw Error(s(40));
    return e._reactRootContainer ? (mn(function() {
      bl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Tt] = null;
      });
    }), !0) : !1;
  }, et.unstable_batchedUpdates = Do, et.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ql(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return bl(e, t, n, !1, r);
  }, et.version = "18.3.1-next-f1338f8080-20240426", et;
}
var ac;
function Hf() {
  if (ac) return bo.exports;
  ac = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), bo.exports = Uf(), bo.exports;
}
var uc;
function Bf() {
  if (uc) return Yl;
  uc = 1;
  var u = Hf();
  return Yl.createRoot = u.createRoot, Yl.hydrateRoot = u.hydrateRoot, Yl;
}
var Vf = Bf();
const Wf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}@media(prefers-reduced-motion:reduce){.ring circle{transition:none}}', Jo = (u) => `faith.hub.${u}`, jc = (u) => {
  if (u)
    try {
      return localStorage.getItem(Jo(u)) || void 0;
    } catch {
      return;
    }
};
function ns(u, c) {
  try {
    c ? localStorage.setItem(Jo(u), c) : localStorage.removeItem(Jo(u));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: u } }));
}
const Nc = (u) => `faith.device.${u}`, Qf = (u) => {
  if (u)
    try {
      return localStorage.getItem(Nc(u)) || void 0;
    } catch {
      return;
    }
};
function bf(u, c) {
  try {
    localStorage.setItem(Nc(u), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: u } }));
}
function Kf(u, c) {
  return {
    screen: c.screen,
    get user() {
      var s;
      return (s = u()) == null ? void 0 : s.user;
    },
    get dark() {
      var s, x;
      return !!((x = (s = u()) == null ? void 0 : s.themes) != null && x.darkMode);
    },
    call: async (s, x = {}) => {
      const g = u();
      if (!g) throw new Error("Home Assistant isn't ready yet.");
      const w = jc(c.screen), j = Qf(c.screen);
      try {
        return await g.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...w ? { hub_session: w } : {}, ...j ? { device_token: j } : {} } });
      } catch (C) {
        throw new Error((C == null ? void 0 : C.message) || (C == null ? void 0 : C.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Ir = (1 + Math.sqrt(5)) / 2, it = Math.PI * 2, qo = (() => {
  const u = Math.hypot(1, Ir), c = [];
  for (const s of [-1, 1]) for (const x of [-Ir, Ir]) c.push([0, s / u, x / u], [s / u, x / u, 0], [x / u, 0, s / u]);
  return c;
})(), Yf = (u, c) => (u[0] - c[0]) ** 2 + (u[1] - c[1]) ** 2 + (u[2] - c[2]) ** 2, Gf = 4 / (1 + Ir * Ir), rs = [];
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) Math.abs(Yf(qo[u], qo[c]) - Gf) < 0.01 && rs.push([u, c]);
const Ec = [], Go = (u, c) => rs.some(([s, x]) => s === u && x === c || s === c && x === u);
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) Go(u, c) && Go(c, s) && Go(u, s) && Ec.push([u, c, s]);
const Fr = 7, nn = (u) => {
  const c = Math.sin(u * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, cc = Array.from({ length: Fr }, (u, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * nn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * nn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => it * nn(c * 9 + s + 6)),
  flap: it * nn(c * 3 + 100)
})), Cc = -1, $r = [];
for (let u = 0; u < Fr; u++) $r.push({ a: Cc, b: u, kind: "core", seed: nn(u + 40) });
for (let u = 0; u < Fr; u++) $r.push({ a: u, b: (u + 1) % Fr, kind: "bee", seed: nn(u + 60) });
for (const [u, c] of [[0, 3], [2, 5], [4, 6]]) $r.push({ a: u, b: c, kind: "bee", seed: nn(u * 7 + c) });
for (const [u, c] of [[1, 0], [3, 7], [5, 10]]) $r.push({ a: u, b: c, kind: "shell", seed: nn(u + c * 3) });
const Xf = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], dc = ([u, c, s], x) => {
  const g = Math.cos(x), w = Math.sin(x);
  return [u, c * g - s * w, c * w + s * g];
}, fc = ([u, c, s], x) => {
  const g = Math.cos(x), w = Math.sin(x);
  return [u * g + s * w, c, -u * w + s * g];
}, pc = ([u, c, s], x) => {
  const g = Math.cos(x), w = Math.sin(x);
  return [u * g - c * w, u * w + c * g, s];
}, Zf = {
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
}, Se = (u, c) => `rgba(${u[0]},${u[1]},${u[2]},${Math.max(0, Math.min(1, c))})`, Gl = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class Jf {
  constructor(c, s = {}) {
    Be(this, "ctx");
    Be(this, "opts");
    Be(this, "raf", 0);
    Be(this, "last", 0);
    Be(this, "t", 0);
    Be(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Be(this, "cur", { ...Gl.idle });
    Be(this, "ro");
    Be(this, "heading", new Array(Fr).fill(0));
    Be(this, "w", 0);
    Be(this, "h", 0);
    Be(this, "dpr", 1);
    this.canvas = c, this.ctx = c.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, ...s }, this.cur = { ...Gl[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(c)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(c) {
    const s = this.opts.still;
    this.opts = { ...this.opts, ...c }, this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...Gl[this.opts.state] }, this.frame(0)) : (s || !this.raf) && this.loop();
  }
  destroy() {
    var c;
    cancelAnimationFrame(this.raf), this.raf = 0, (c = this.ro) == null || c.disconnect();
  }
  resize() {
    this.dpr = Math.min(2, typeof devicePixelRatio == "number" && devicePixelRatio || 1);
    const c = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round((c.width || this.canvas.width) * this.dpr)), this.h = Math.max(1, Math.round((c.height || this.canvas.height) * this.dpr)), this.canvas.width !== this.w && (this.canvas.width = this.w), this.canvas.height !== this.h && (this.canvas.height = this.h);
  }
  loop() {
    this.last = performance.now();
    const c = (s) => {
      const x = Math.min(0.05, (s - this.last) / 1e3);
      this.last = s, this.frame(x), this.raf = requestAnimationFrame(c);
    };
    this.raf = requestAnimationFrame(c);
  }
  frame(c) {
    const s = Gl[this.opts.state], x = Math.min(1, c * 2.5);
    for (const g of Object.keys(s)) this.cur[g] += (s[g] - this.cur[g]) * x;
    this.t += c, this.acc.spin += this.cur.spin * c, this.acc.bees += this.cur.bees * c, this.acc.rings += this.cur.rings * c, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * c, this.draw();
  }
  level() {
    const c = this.opts.state;
    if (c !== "listening" && c !== "speaking") return 0;
    const s = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof s == "number") return Math.max(0, Math.min(1, s));
    const x = this.t;
    return c === "speaking" ? 0.5 + 0.5 * Math.sin(x * 9) * Math.sin(x * 2.3) : 0.3 + 0.2 * Math.sin(x * 3);
  }
  draw() {
    const { ctx: c, w: s, h: x } = this, g = Zf[this.opts.tone], w = s / 2, j = x / 2, C = Math.min(s, x) / 2 / 1.86, v = 5, P = this.level(), _ = this.acc.spin, T = 0.38 + 0.12 * Math.sin(this.t * 0.31), D = 0.08 * Math.sin(this.t * 0.23), N = (E) => dc(pc(fc(E, _), D), T), Y = (E) => {
      const z = v / (v - E[2]);
      return { x: w + E[0] * C * z, y: j - E[1] * C * z, z: E[2], s: z };
    }, G = (E) => (E + 1) / 2;
    c.clearRect(0, 0, s, x);
    const X = this.cur.glow + P * 0.5, he = c.createRadialGradient(w, j, 0, w, j, C * 1.6);
    he.addColorStop(0, Se(g.glow, 0.26 * X)), he.addColorStop(0.45, Se(g.glow, 0.1 * X)), he.addColorStop(1, Se(g.glow, 0)), c.fillStyle = he, c.fillRect(0, 0, s, x);
    const ve = [], Ee = [], ge = [];
    Xf.forEach((E, z) => {
      const d = E.phase + this.acc.rings * E.precess, h = (ee, se = E.r) => fc(pc(dc([Math.cos(ee) * se, 0, Math.sin(ee) * se], E.tiltX), E.tiltZ), d), I = 96, O = [];
      let A = Y(h(0));
      for (let ee = 1; ee <= I; ee++) {
        const se = h(ee / I * it), Te = Y(se);
        O.push({ a: A, b: Te, z: (A.z + Te.z) / 2, wd: E.width }), A = Te;
      }
      ve.push(O);
      const Z = [], ie = this.acc.rings * 0.35 * (z ? -1 : 1);
      for (let ee = 0; ee < E.ticks; ee++) {
        const se = ee / E.ticks * it + ie, Te = ee % 3 === 0 ? 0.07 : 0.035, ft = Y(h(se, E.r - Te)), Kn = Y(h(se, E.r + Te));
        Z.push({ a: ft, b: Kn, z: (ft.z + Kn.z) / 2 });
      }
      if (Ee.push(Z), z === 0) for (const ee of [0, Math.PI]) ge.push(Y(h(ie * 1.6 + ee)));
      else ge.push(Y(h(-ie * 1.2 + 1)));
    });
    const ze = (E) => {
      c.lineCap = "round", ve.forEach((z) => {
        for (const d of z) {
          if (d.z >= 0 !== E) continue;
          const h = G(d.z);
          c.strokeStyle = `rgb(${g.ringLo.map((I, O) => Math.round(I + (g.ringHi[O] - I) * h)).join(",")})`, c.globalAlpha = E ? 1 : 0.55, c.lineWidth = Math.max(this.dpr * 1.2, C * d.wd * d.a.s), c.beginPath(), c.moveTo(d.a.x, d.a.y), c.lineTo(d.b.x, d.b.y), c.stroke();
        }
      }), c.lineWidth = C * 8e-3;
      for (const z of Ee) for (const d of z)
        d.z >= 0 === E && (c.strokeStyle = Se(g.ringHi, (E ? 0.9 : 0.35) * (0.4 + 0.6 * G(d.z))), c.beginPath(), c.moveTo(d.a.x, d.a.y), c.lineTo(d.b.x, d.b.y), c.stroke());
      for (const z of ge) {
        if (z.z >= 0 !== E) continue;
        c.globalAlpha = E ? 1 : 0.5;
        const d = C * 0.034 * z.s, h = c.createRadialGradient(z.x - d * 0.3, z.y - d * 0.3, d * 0.1, z.x, z.y, d);
        h.addColorStop(0, Se(g.spark, 1)), h.addColorStop(1, Se(g.ringLo, 1)), c.fillStyle = h, c.beginPath(), c.arc(z.x, z.y, d, 0, it), c.fill();
      }
      c.globalAlpha = 1;
    };
    ze(!1);
    const ue = qo.map(N), re = ue.map(Y), je = (E) => {
      for (const [z, d] of rs) {
        const h = (ue[z][2] + ue[d][2]) / 2;
        h >= -0.05 === E && (c.strokeStyle = E ? Se(g.edge, 0.55 + 0.45 * G(h)) : Se(g.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (E ? 1 : 0.6), C * (E ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(re[z].x, re[z].y), c.lineTo(re[d].x, re[d].y), c.stroke());
      }
    };
    je(!1);
    const le = 1 - this.cur.gather, B = cc.map((E) => {
      const z = (I) => [E.a[0] * Math.sin(E.w[0] * I + E.p[0]) * le, E.a[1] * Math.sin(E.w[1] * I + E.p[1]) * le, E.a[2] * Math.cos(E.w[2] * I + E.p[2]) * le], d = N(z(this.acc.bees)), h = Y(N(z(this.acc.bees + 0.05)));
      return { v: d, p: Y(d), next: h };
    }), b = Y([0, 0, 0]), ae = (E, z, d) => d === "a" && E === Cc ? b : z === "shell" && d === "b" ? re[E] : B[E].p, ne = $r.map((E) => ({ l: E, A: ae(E.a, E.kind, "a"), B: ae(E.b, E.kind, "b") })), pe = (E, z) => {
      const d = Math.hypot(z.x - E.x, z.y - E.y);
      return { mx: (E.x + z.x) / 2, my: (E.y + z.y) / 2 + d * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: E, A: z, B: d } of ne) {
      const { mx: h, my: I } = pe(z, d), O = (z.z + d.z) / 2;
      c.strokeStyle = Se(g.thread, (E.kind === "core" ? 0.6 : E.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * G(O))), c.lineWidth = Math.max(this.dpr * 0.6, C * (E.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(z.x, z.y), c.quadraticCurveTo(h, I, d.x, d.y), c.stroke();
    }
    for (const { l: E, A: z, B: d } of ne) {
      if (E.kind === "shell") continue;
      const h = this.cur.sparks;
      if (E.seed > h + 0.15) continue;
      const I = (this.acc.sparks * (0.6 + E.seed) + E.seed * 7) % 1, { mx: O, my: A } = pe(z, d), Z = 1 - I, ie = Z * Z * z.x + 2 * Z * I * O + I * I * d.x, ee = Z * Z * z.y + 2 * Z * I * A + I * I * d.y, se = C * 0.018 * (0.6 + h * 0.6), Te = Math.sin(I * Math.PI), ft = c.createRadialGradient(ie, ee, 0, ie, ee, se * 2.4);
      ft.addColorStop(0, Se(g.spark, 0.95 * Te)), ft.addColorStop(1, Se(g.spark, 0)), c.fillStyle = ft, c.beginPath(), c.arc(ie, ee, se * 2.4, 0, it), c.fill();
    }
    const Oe = C * (0.085 + 0.035 * P + 0.01 * Math.sin(this.t * 2)), xe = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, Oe * 3.2);
    xe.addColorStop(0, Se(g.core, 0.55 * X)), xe.addColorStop(1, Se(g.core, 0)), c.fillStyle = xe, c.beginPath(), c.arc(b.x, b.y, Oe * 3.2, 0, it), c.fill(), this.hex(b.x, b.y, Oe, this.acc.spin * 0.5, g);
    const de = B.map((E, z) => z).sort((E, z) => B[E].v[2] - B[z].v[2]);
    for (const E of de) {
      const z = B[E];
      let h = Math.atan2(z.next.y - z.p.y, z.next.x - z.p.x) - this.heading[E];
      h = ((h + Math.PI) % it + it) % it - Math.PI, this.heading[E] += this.opts.still ? h : h * 0.15;
      const I = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + cc[E].flap));
      this.bee(z.p.x, z.p.y, C * 0.15 * z.p.s, this.heading[E], I, 0.55 + 0.45 * G(z.v[2]), g);
    }
    const $ = [-0.4, 0.6, 0.7];
    for (const [E, z, d] of Ec) {
      const h = ue[E], I = ue[z], O = ue[d], A = [(h[0] + I[0] + O[0]) / 3, (h[1] + I[1] + O[1]) / 3, (h[2] + I[2] + O[2]) / 3];
      if (A[2] <= 0) continue;
      const Z = Math.max(0, (A[0] * $[0] + A[1] * $[1] + A[2] * $[2]) / Math.hypot(...A));
      c.fillStyle = Se(g.face, 0.03 + 0.07 * Z * Z), c.beginPath(), c.moveTo(re[E].x, re[E].y), c.lineTo(re[z].x, re[z].y), c.lineTo(re[d].x, re[d].y), c.closePath(), c.fill();
    }
    je(!0);
    for (let E = 0; E < 12; E++)
      ue[E][2] < -0.05 || (c.fillStyle = Se(g.edge, 0.6 + 0.4 * G(ue[E][2])), c.beginPath(), c.arc(re[E].x, re[E].y, C * 0.02 * re[E].s, 0, it), c.fill());
    ze(!0);
  }
  hex(c, s, x, g, w) {
    const { ctx: j } = this, C = Array.from({ length: 6 }, (v, P) => [c + x * Math.cos(g + P * it / 6), s + x * Math.sin(g + P * it / 6)]);
    for (let v = 0; v < 6; v++) {
      const [P, _] = C[v], [T, D] = C[(v + 1) % 6];
      j.fillStyle = Se(w.bee[v % 3], 1), j.beginPath(), j.moveTo(c, s), j.lineTo(P, _), j.lineTo(T, D), j.closePath(), j.fill();
    }
    j.strokeStyle = Se(w.spark, 0.9), j.lineWidth = x * 0.12, j.beginPath(), C.forEach(([v, P], _) => _ ? j.lineTo(v, P) : j.moveTo(v, P)), j.closePath(), j.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(c, s, x, g, w, j, C) {
    const { ctx: v } = this;
    v.save(), v.translate(c, s), v.rotate(g), v.scale(x, x), v.globalAlpha = j;
    const P = (D) => {
      v.beginPath(), D.forEach(([N, Y], G) => G ? v.lineTo(N, Y) : v.moveTo(N, Y)), v.closePath();
    };
    v.fillStyle = Se(C.head, 1), P([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), v.fill();
    const _ = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], T = [-0.3, 0];
    for (let D = 0; D < _.length; D++)
      v.fillStyle = Se(C.bee[D % 3], 1), P([T, _[D], _[(D + 1) % _.length]]), v.fill();
    v.save(), P(_), v.clip(), v.fillStyle = Se(C.stripe, 0.92), P([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), v.fill(), P([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), v.fill(), v.restore(), v.fillStyle = Se(C.head, 1), P([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), v.fill(), v.fillStyle = Se(C.bee[1], 0.9), P([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), v.fill(), P([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), v.fill(), v.strokeStyle = Se(C.head, 1), v.lineWidth = 0.06, v.lineCap = "round", v.beginPath(), v.moveTo(0.9, -0.1), v.lineTo(1.08, -0.2), v.lineTo(1.2, -0.4), v.moveTo(0.9, 0.1), v.lineTo(1.08, 0.2), v.lineTo(1.2, 0.4), v.stroke();
    for (const D of [-1, 1]) {
      const N = D * w, Y = [[0.22, 0.16 * D], [0.05, 1.08 * N], [-0.5, 0.92 * N], [-0.22, 0.24 * D]];
      v.fillStyle = Se(C.wing, 0.38), P(Y), v.fill(), v.strokeStyle = Se(C.bee[1], 0.85), v.lineWidth = 0.04, v.stroke(), v.beginPath(), v.moveTo(0.05, 0.2 * D), v.lineTo(-0.22, 0.95 * N), v.stroke();
    }
    v.restore();
  }
}
const hc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function _c({ size: u = 160, state: c = "idle", level: s, tone: x = "dark", still: g, className: w }) {
  const j = U.useRef(null), C = U.useRef();
  return U.useEffect(() => (C.current = new Jf(j.current, { state: c, level: s, tone: x, still: g ?? hc() }), () => {
    var v;
    return (v = C.current) == null ? void 0 : v.destroy();
  }), []), U.useEffect(() => {
    var v;
    (v = C.current) == null || v.set({ state: c, level: s, tone: x, still: g ?? hc() });
  }, [c, s, x, g]), /* @__PURE__ */ o.jsx("canvas", { ref: j, className: w, style: { width: u, height: u, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const mc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], gc = (u) => String(u).padStart(2, "0"), wt = (u) => `${u.getFullYear()}-${gc(u.getMonth() + 1)}-${gc(u.getDate())}`, rn = (u) => /* @__PURE__ */ new Date(`${u}T00:00:00`), ln = (u, c) => {
  const s = new Date(u);
  return s.setDate(s.getDate() + c), s;
}, kt = (u) => /^\d{4}-\d{2}-\d{2}$/.test(u) ? rn(u) : new Date(u), bn = (u) => u.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), vc = (u, c) => ln(u, -((u.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function qf(u, c, s) {
  const x = rn(c);
  return u === "day" ? { start: c, days: 1 } : u === "week" ? { start: wt(vc(x, s)), days: 7 } : { start: wt(vc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function Xo(u, c) {
  const s = kt(u.start), x = kt(u.end), g = ln(c, 1);
  return u.all_day ? s < g && x > c : s < g && (x > c || s >= c);
}
const yc = (u, c, s, x) => {
  const g = rn(c), w = ln(g, s - 1);
  if (u === "day") return g.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (u === "month") return rn(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const j = g.getMonth() === w.getMonth();
  return `${g.toLocaleDateString([], { month: "short", day: "numeric" })} – ${w.toLocaleDateString([], j ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, ep = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, tp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function np({ api: u, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, g] = U.useState(/* @__PURE__ */ new Date()), w = wt(x), [j, C] = U.useState(s), [v, P] = U.useState(w), [_, T] = U.useState(c.week_starts === "monday" ? "monday" : "sunday"), D = qf(j, v, _), { data: N, err: Y, load: G } = Ar(u, "/api/ha/wall", D, 6e4), [X, he] = U.useState([]), [ve, Ee] = U.useState(null), [ge, ze] = U.useState(!1), ue = U.useRef(Date.now());
  U.useEffect(() => {
    const d = setInterval(() => g(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(d);
  }, []), U.useEffect(() => {
    N && N.week_starts !== _ && T(N.week_starts);
  }, [N == null ? void 0 : N.week_starts]), U.useEffect(() => {
    if (ge || ve) {
      ue.current = Date.now();
      return;
    }
    Date.now() - ue.current > 12e4 && (j !== s || v !== w || X.length) && (C(s), P(w), he([]));
  }, [x]);
  const re = U.useMemo(() => {
    const d = /* @__PURE__ */ new Map();
    return ((N == null ? void 0 : N.people) ?? []).forEach((h, I) => d.set(h.id, h.color || mc[I % mc.length])), d;
  }, [N == null ? void 0 : N.people]), je = (d) => N == null ? void 0 : N.people.find((h) => h.id === d), le = (d) => {
    var h;
    return (d.people.length ? re.get(d.people[0]) : (h = N == null ? void 0 : N.calendars.find((I) => I.entity === d.calendar)) == null ? void 0 : h.color) || "var(--fc-accent)";
  }, B = (d) => !X.length || d.people.some((h) => X.includes(h)) || X.includes("") && !d.people.length, b = ((N == null ? void 0 : N.events) ?? []).filter(B), ae = (d) => {
    const h = rn(v);
    P(wt(j === "day" ? ln(h, d) : j === "week" ? ln(h, 7 * d) : new Date(h.getFullYear(), h.getMonth() + d, 1)));
  }, ne = Array.from({ length: D.days }, (d, h) => ln(rn(D.start), h)), pe = (d) => (N == null ? void 0 : N.meals.find((h) => h.date === d && /dinner|supper/i.test(h.meal))) ?? (N == null ? void 0 : N.meals.find((h) => h.date === d)), Oe = ({ e: d, compact: h }) => /* @__PURE__ */ o.jsxs(
    "button",
    {
      className: `ev ${d.all_day ? "allday" : ""} ${h ? "compact" : ""}`,
      style: { "--c": le(d), ...d.all_day && es(le(d)) ? { color: es(le(d)), textShadow: "none" } : {} },
      onClick: () => Ee(d),
      "aria-label": `${d.title}, ${d.all_day ? "all day" : bn(kt(d.start))}${d.people.length ? `, ${d.people.map((I) => {
        var O;
        return ((O = je(I)) == null ? void 0 : O.name) ?? I;
      }).join(" and ")}` : ""}`,
      children: [
        !d.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: bn(kt(d.start)) }),
        /* @__PURE__ */ o.jsx("span", { className: "n", children: d.title }),
        !h && d.people.length > 1 && /* @__PURE__ */ o.jsx("span", { className: "who", children: d.people.slice(0, 3).map((I) => je(I) && /* @__PURE__ */ o.jsx(St, { p: { ...je(I), color: re.get(I) }, size: 18 }, I)) })
      ]
    }
  );
  let xe;
  if (!N) xe = /* @__PURE__ */ o.jsx("div", { className: "empty", role: "status", children: Y ? "" : "Loading the calendar…" });
  else if (!N.calendars.length) xe = /* @__PURE__ */ o.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ o.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (j === "month") {
    const d = rn(v).getMonth();
    xe = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": yc(j, D.start, D.days, v), children: [
      ne.slice(0, 7).map((h) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: h.toLocaleDateString([], { weekday: "short" }) }, `h${h.getDay()}`)),
      ne.map((h) => {
        const I = wt(h), O = b.filter((A) => Xo(A, h));
        return /* @__PURE__ */ o.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${I === w ? "today" : ""} ${h.getMonth() !== d ? "other" : ""}`,
            onClick: () => {
              P(I), C("day");
            },
            "aria-label": `${h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${O.length ? `${O.length} event${O.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ o.jsx("span", { className: "num", children: h.getDate() }),
              O.slice(0, 3).map((A) => /* @__PURE__ */ o.jsxs("span", { className: "mev", style: { "--c": le(A) }, children: [
                !A.all_day && /* @__PURE__ */ o.jsx("b", { children: bn(kt(A.start)) }),
                " ",
                A.title
              ] }, A.id)),
              O.length > 3 && /* @__PURE__ */ o.jsxs("span", { className: "more", children: [
                "+",
                O.length - 3,
                " more"
              ] })
            ]
          },
          I
        );
      })
    ] });
  } else if (j === "day") {
    const d = ne[0], h = b.filter((A) => Xo(A, d)), I = [...N.people.filter((A) => h.some((Z) => Z.people.includes(A.id))).map((A) => ({ id: A.id, p: A })), ...h.some((A) => !A.people.length) ? [{ id: "", p: null }] : []], O = pe(wt(d));
    xe = /* @__PURE__ */ o.jsxs("div", { className: "dayview", children: [
      !h.length && /* @__PURE__ */ o.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        wt(d) === w ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ o.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "dcols", style: { "--n": Math.max(1, I.length) }, children: I.map(({ id: A, p: Z }) => /* @__PURE__ */ o.jsxs("section", { className: "dcol", "aria-label": Z ? Z.name : "Everyone", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          Z ? /* @__PURE__ */ o.jsx(St, { p: { ...Z, color: re.get(Z.id) }, size: 30 }) : /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }),
          Z ? Z.name : "Everyone"
        ] }),
        h.filter((ie) => A ? ie.people.includes(A) : !ie.people.length).map((ie) => /* @__PURE__ */ o.jsx(Oe, { e: ie }, ie.id))
      ] }, A || "family")) }),
      O && /* @__PURE__ */ o.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ o.jsx("span", { className: "label", children: O.meal }),
        /* @__PURE__ */ o.jsx("span", { className: "what", children: O.what })
      ] })
    ] });
  } else
    xe = /* @__PURE__ */ o.jsx("div", { className: "week", children: ne.map((d) => {
      const h = wt(d), I = b.filter((A) => Xo(A, d)), O = pe(h);
      return /* @__PURE__ */ o.jsxs("section", { className: `col ${h === w ? "today" : ""} ${h < w ? "past" : ""}`, "aria-label": d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ o.jsxs("button", { className: "dhead", onClick: () => {
          P(h), C("day");
        }, "aria-label": `Open ${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ o.jsx("span", { className: "wd", children: d.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ o.jsx("span", { className: "dn", children: d.getDate() })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "evs", children: [
          I.map((A) => /* @__PURE__ */ o.jsx(Oe, { e: A }, A.id)),
          !I.length && /* @__PURE__ */ o.jsx("span", { className: "free", children: "Free" })
        ] }),
        O && /* @__PURE__ */ o.jsxs("div", { className: "meal", title: `${O.meal}: ${O.what}`, children: [
          /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ o.jsx("span", { children: O.what })
        ] })
      ] }, h);
    }) });
  const de = ((N == null ? void 0 : N.events) ?? []).filter(B).filter((d) => !d.all_day && kt(d.start) > x && wt(kt(d.start)) === w)[0], $ = pe(w), E = N != null && N.chores ? [
    ...N.people.filter((d) => N.chores.some((h) => h.people.includes(d.id)) || d.points !== void 0).map((d) => ({ p: d, list: N.chores.filter((h) => h.people.includes(d.id)) })),
    ...N.chores.some((d) => !d.people.length) ? [{ p: null, list: N.chores.filter((d) => !d.people.length) }] : []
  ] : [], z = de ? Math.round((kt(de.start).getTime() - x.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    ue.current = Date.now();
  }, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: c.title ?? `${(N == null ? void 0 : N.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ o.jsxs("div", { className: "today-big", children: [
          x.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ o.jsx("em", { children: x.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (N == null ? void 0 : N.weather) && /* @__PURE__ */ o.jsxs("div", { className: "weather", "aria-label": `Weather: ${N.weather.condition}, ${N.weather.temperature}${N.weather.unit}`, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: tp[N.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ o.jsxs("span", { className: "deg", children: [
          N.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "cond", children: [
          ep[N.weather.condition] ?? N.weather.condition,
          N.weather.high != null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("br", {}),
            N.weather.high,
            "° / ",
            N.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "clock", "aria-live": "off", children: x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Previous ${j}`, onClick: () => ae(-1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ o.jsx("button", { onClick: () => {
          P(w);
        }, disabled: v === w && j !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${j}`, onClick: () => ae(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: yc(j, D.start, D.days, v) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((d) => /* @__PURE__ */ o.jsx("button", { "aria-pressed": j === d, onClick: () => C(d), children: d[0].toUpperCase() + d.slice(1) }, d)) }),
      N && N.people.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !X.length, onClick: () => he([]), children: "Everyone" }),
        N.people.map((d) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": X.includes(d.id), onClick: () => he((h) => h.includes(d.id) ? h.filter((I) => I !== d.id) : [...h, d.id]), children: [
          /* @__PURE__ */ o.jsx(St, { p: { ...d, color: re.get(d.id) }, size: 26 }),
          d.name
        ] }, d.id))
      ] }),
      (N == null ? void 0 : N.can_add) && /* @__PURE__ */ o.jsxs("button", { className: "primary add", onClick: () => ze(!0), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (Y || !!(N != null && N.errors.length)) && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: Y ? zt(Y) : `Some of the calendar didn't load: ${N.errors.join("; ")}` }),
    (N == null ? void 0 : N.hub) && /* @__PURE__ */ o.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
        N.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => is(u).then(G), children: "Sign out" })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ o.jsx("main", { className: "cal", children: xe }),
      /* @__PURE__ */ o.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        $ && /* @__PURE__ */ o.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ o.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            $.what
          ] })
        ] }),
        de && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            z < 60 ? `in ${z} min` : `at ${bn(kt(de.start))}`
          ] }),
          /* @__PURE__ */ o.jsx("button", { className: "next", onClick: () => Ee(de), style: { "--c": le(de) }, children: de.title })
        ] }),
        E.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Chores today" }),
          /* @__PURE__ */ o.jsx("ul", { className: "chores", children: E.map(({ p: d, list: h }) => {
            const I = h.filter((A) => A.done).length, O = h.filter((A) => !A.done);
            return /* @__PURE__ */ o.jsxs("li", { children: [
              d ? /* @__PURE__ */ o.jsx(xc, { c: re.get(d.id), done: I, total: h.length, children: /* @__PURE__ */ o.jsx(St, { p: { ...d, color: re.get(d.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(xc, { c: "var(--fc-accent)", done: I, total: h.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "nm", children: [
                  d ? d.name : "Anyone",
                  " ",
                  /* @__PURE__ */ o.jsx("span", { className: "meta", children: h.length ? `${I} of ${h.length}` : "no chores" })
                ] }),
                O.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "meta left", children: [
                  O.slice(0, 2).map((A) => A.title).join(" · "),
                  O.length > 2 ? ` +${O.length - 2}` : ""
                ] })
              ] }),
              (d == null ? void 0 : d.points) !== void 0 && /* @__PURE__ */ o.jsxs("span", { className: "coin", "aria-label": `${d.points} points`, children: [
                d.points,
                /* @__PURE__ */ o.jsx("small", { children: "pts" })
              ] })
            ] }, (d == null ? void 0 : d.id) ?? "anyone");
          }) })
        ] }),
        !!(N != null && N.countdowns.length) && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ o.jsx("ul", { className: "counts", children: N.countdowns.slice(0, 4).map((d) => /* @__PURE__ */ o.jsxs("li", { children: [
            /* @__PURE__ */ o.jsxs("span", { className: "days", style: { "--c": d.people[0] ? re.get(d.people[0]) : "var(--fc-accent)" }, children: [
              d.days === 0 ? "Today" : d.days,
              d.days > 0 && /* @__PURE__ */ o.jsx("small", { children: d.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              d.title,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                rn(d.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, d.title + d.date)) })
        ] })
      ] })
    ] }),
    ve && /* @__PURE__ */ o.jsx(rp, { e: ve, color: le(ve), who: ve.people.map((d) => je(d)).filter(Boolean).map((d) => ({ ...d, color: re.get(d.id) })), onClose: () => Ee(null) }),
    ge && /* @__PURE__ */ o.jsx(lp, { api: u, onClose: () => {
      ze(!1), G();
    } })
  ] });
}
function xc({ c: u, done: c, total: s, children: x }) {
  const g = s ? c / s : 0, w = 25, j = 2 * Math.PI * w;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: w, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: w, style: { stroke: u }, strokeDasharray: `${j * g} ${j}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function rp({ e: u, color: c, who: s, onClose: x }) {
  const g = kt(u.start), w = kt(u.end), j = u.all_day ? wt(ln(w, -1)) === wt(g) ? g.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${g.toLocaleDateString([], { month: "short", day: "numeric" })} – ${ln(w, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${g.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${bn(g)} – ${bn(w)}`;
  return U.useEffect(() => {
    const C = (v) => v.key === "Escape" && x();
    return window.addEventListener("keydown", C), () => window.removeEventListener("keydown", C);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": u.title, onClick: (C) => C.target === C.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "bar" }),
    /* @__PURE__ */ o.jsx("h2", { children: u.title }),
    /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      j
    ] }),
    u.location && /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      u.location
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      u.calendar_name
    ] }),
    s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "row", children: s.map((C) => /* @__PURE__ */ o.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ o.jsx(St, { p: C, size: 26 }),
      C.name
    ] }, C.id)) }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", autoFocus: !0, onClick: x, children: "Done" })
  ] }) });
}
function lp({ api: u, onClose: c }) {
  const s = os(u, !1, "Add this to the family calendar:"), [x, g] = U.useState(""), [w, j] = U.useState(!1), C = w ? [...s.lines].reverse().find((_) => !_.me && !_.confirm && !_.waiting && _.text !== "…") : void 0, v = w ? s.lines.filter((_) => _.confirm && !_.confirm.done || _.waiting).slice(-2) : [], P = () => {
    const _ = x.trim();
    !_ || s.busy || (j(!0), s.send({ text: _ }, _), g(""));
  };
  return U.useEffect(() => {
    const _ = (T) => T.key === "Escape" && c();
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (_) => _.target === _.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (_) => {
      _.preventDefault(), P();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        j(!0), s.mic();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, value: x, onChange: (_) => g(_.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !x.trim(), "aria-label": "Add", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ o.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      C && !s.busy && /* @__PURE__ */ o.jsx(ls, { text: C.text })
    ] }),
    v.map((_, T) => /* @__PURE__ */ o.jsx(ss, { l: _, answer: s.answer }, T)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
const ip = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, op = (u) => u.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), St = ({ p: u, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: u.color || "var(--fc-accent)", color: es(u.color) }, children: op(u.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function es(u) {
  const c = /^#?([0-9a-f]{6})$/i.exec(u || "");
  if (!c) return;
  const s = (g) => {
    const w = parseInt(c[1].slice(g, g + 2), 16) / 255;
    return w <= 0.03928 ? w / 12.92 : ((w + 0.055) / 1.055) ** 2.4;
  }, x = 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4);
  return (x + 0.05) / 0.0625 > 1.05 / (x + 0.05) ? "#2b1e15" : "#fffaf0";
}
const zt = (u) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(u) ? "FAITH isn't answering. Check that its container is running." : u;
function Dr(u) {
  if (!u) return "";
  if (/^\d{2}:\d{2}$/.test(u)) {
    const [c, s] = u.split(":").map(Number);
    return new Date(2e3, 0, 1, c, s).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(u)) {
    const c = /* @__PURE__ */ new Date(`${u}T12:00:00`), s = Math.round((new Date(c.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return s === 0 ? "Today" : s === 1 ? "Tomorrow" : c.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return u;
}
function ls({ text: u }) {
  const c = (w) => w.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((j, C) => /^(\*\*|__).+\1$/.test(j) ? /* @__PURE__ */ o.jsx("b", { children: j.slice(2, -2) }, C) : /^\*.+\*$/.test(j) ? /* @__PURE__ */ o.jsx("i", { children: j.slice(1, -1) }, C) : /^`.+`$/.test(j) ? /* @__PURE__ */ o.jsx("code", { children: j.slice(1, -1) }, C) : j), s = [];
  let x = [];
  const g = () => {
    x.length && s.push(/* @__PURE__ */ o.jsx("ul", { className: "md-list", children: x }, `l${s.length}`)), x = [];
  };
  return u.split(`
`).forEach((w, j) => {
    const C = w.replace(/^#{1,6}\s+/, ""), v = C.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (v) {
      x.push(/* @__PURE__ */ o.jsx("li", { children: c(v[1]) }, j));
      return;
    }
    g(), s.push(/* @__PURE__ */ o.jsxs("span", { className: "md-line", children: [
      c(C),
      `
`
    ] }, j));
  }), g(), /* @__PURE__ */ o.jsx(o.Fragment, { children: s });
}
const sp = (u, c = /* @__PURE__ */ new Date()) => {
  if (!u || !/^\d{2}:\d{2}$/.test(u)) return !0;
  const [s, x] = u.split(":").map(Number);
  return s * 60 + x >= c.getHours() * 60 + c.getMinutes();
};
function Ar(u, c, s = {}, x = 6e4) {
  const [g, w] = U.useState(null), [j, C] = U.useState(""), v = U.useCallback(() => u.call(c, s).then((P) => {
    w(P), C("");
  }).catch((P) => C(P.message)), [u, c, JSON.stringify(s)]);
  return U.useEffect(() => {
    v();
    const P = setInterval(v, x), _ = (T) => {
      var N;
      const D = (N = T.detail) == null ? void 0 : N.screen;
      (!D || D === u.screen) && v();
    };
    return window.addEventListener("faith-hub-changed", _), () => {
      clearInterval(P), window.removeEventListener("faith-hub-changed", _);
    };
  }, [v, x]), { data: g, err: j, load: v };
}
function ap({ api: u, items: c, can: s, onDone: x, say: g }) {
  const w = (j, C) => u.call(`/api/ha/approvals/${j}`, { approve: C }).then((v) => {
    g(v.text), x();
  }).catch((v) => g(zt(v.message)));
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    /* @__PURE__ */ o.jsx("ul", { children: c.map((j) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ o.jsx("div", { children: j.summary }),
        /* @__PURE__ */ o.jsxs("div", { className: "meta", children: [
          "Asked by ",
          j.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      s && /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ o.jsx("button", { className: "primary", "aria-label": `Approve: ${j.summary}`, onClick: () => w(j.id, !0), children: "Approve" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Deny: ${j.summary}`, onClick: () => w(j.id, !1), children: "Deny" })
      ] })
    ] }, j.id)) }),
    !s && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function up({ c: u, api: c, can: s, reload: x, say: g }) {
  var P;
  const w = (_) => c.call("/api/ha/shopping/done", { args: { item: _ } }).then((T) => {
    g(T.approval ? `Asked a grown-up to tick ${_} off.` : `Ticked ${_} off.`), x();
  }).catch((T) => g(zt(T.message))), j = u.items ?? [];
  let C;
  u.error ? C = /* @__PURE__ */ o.jsx("div", { className: "err", children: zt(u.error) }) : u.empty ? C = /* @__PURE__ */ o.jsx("div", { className: "empty", children: u.empty }) : u.kind === "schedule" ? C = /* @__PURE__ */ o.jsx("ul", { children: j.map((_, T) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsx("span", { className: "time", children: Dr(_.time) }),
    /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ o.jsx("div", { children: _.title }),
      _.meta && /* @__PURE__ */ o.jsx("div", { className: "meta", children: _.meta })
    ] })
  ] }, T)) }) : u.kind === "meals" ? C = /* @__PURE__ */ o.jsx("ul", { children: j.map((_, T) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsxs("span", { className: "label grow", children: [
      _.label,
      _.time && Dr(_.time) !== "Today" ? ` · ${Dr(_.time)}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("span", { children: _.title })
  ] }, T)) }) : u.kind === "checklist" || u.kind === "list" ? C = /* @__PURE__ */ o.jsx("ul", { children: j.map((_, T) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    u.kind === "checklist" && /* @__PURE__ */ o.jsx("button", { className: "tick", "aria-label": `Tick ${_.title} off the list`, onClick: () => w(_.title), children: /* @__PURE__ */ o.jsx("span", { className: `check ${_.done ? "done" : ""}` }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
      _.label && /* @__PURE__ */ o.jsxs("span", { className: "label", children: [
        _.label,
        " "
      ] }),
      _.title
    ] }),
    (_.meta || _.time) && /* @__PURE__ */ o.jsx("span", { className: "meta", children: _.meta || Dr(_.time) })
  ] }, T)) }) : u.kind === "entities" ? C = /* @__PURE__ */ o.jsx("div", { className: "tiles", children: (u.entities ?? []).map((_) => /* @__PURE__ */ o.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ o.jsx("div", { className: "meta", children: _.name }),
    /* @__PURE__ */ o.jsx("div", { className: "v", children: _.state })
  ] }, _.entity_id)) }) : u.kind === "approvals" ? C = /* @__PURE__ */ o.jsx(ap, { api: c, items: u.approvals ?? [], can: s, onDone: x, say: g }) : C = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: u.text });
  const v = u.kind === "checklist" ? j.length : u.kind === "approvals" ? (P = u.approvals) == null ? void 0 : P.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: ip[u.id] || "mdi:note-text-outline" }),
      u.title,
      v ? /* @__PURE__ */ o.jsx("span", { className: "count", children: v }) : null
    ] }),
    C
  ] });
}
function cp({ api: u, layout: c, onDone: s }) {
  const x = c.available, [g, w] = U.useState([...c.order, ...x.map((N) => N.id).filter((N) => !c.order.includes(N))]), [j, C] = U.useState(c.hidden), [v, P] = U.useState(""), _ = (N) => {
    var Y;
    return ((Y = x.find((G) => G.id === N)) == null ? void 0 : Y.title) ?? N;
  }, T = (N, Y) => w((G) => {
    const X = [...G], he = N + Y;
    return he < 0 || he >= X.length ? G : ([X[N], X[he]] = [X[he], X[N]], X);
  }), D = (N) => u.call("/api/ha/prefs/cards", N).then(s).catch((Y) => P(Y.message));
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ o.jsx("ul", { "aria-label": "Sections, in order", children: g.map((N, Y) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: !j.includes(N), onChange: (G) => C((X) => G.target.checked ? X.filter((he) => he !== N) : [...X, N]) }),
        "Show ",
        _(N)
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${_(N)} up`, disabled: Y === 0, onClick: () => T(Y, -1), children: "↑" }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${_(N)} down`, disabled: Y === g.length - 1, onClick: () => T(Y, 1), children: "↓" })
    ] }, N)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => D({ order: g, hidden: j }), children: "Save" }),
      /* @__PURE__ */ o.jsx("button", { onClick: s, children: "Cancel" }),
      c.saved && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => D({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function dp({ api: u, config: c }) {
  var _;
  const { data: s, err: x, load: g } = Ar(u, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [w, j] = U.useState(!1), [C, v] = U.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: zt(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const P = s.person ? `${s.person.name}'s` : "The family's";
  return w && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(cp, { api: u, layout: s.layout, onDone: () => {
    j(!1), g();
  } }) }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((_ = s.layout) == null ? void 0 : _.can_arrange) && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => j(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hello", children: c.title ?? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        P,
        " ",
        /* @__PURE__ */ o.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    c.show_apps !== !1 && s.apps.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "section", children: /* @__PURE__ */ o.jsx("div", { className: "apps", children: s.apps.map((T) => /* @__PURE__ */ o.jsxs("a", { href: T.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ o.jsx("span", { children: T.icon || "↗" }),
      T.name
    ] }, T.id)) }) }),
    s.cards.map((T) => /* @__PURE__ */ o.jsx(up, { c: T, api: u, can: s.can_approve, reload: g, say: v }, T.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: C })
  ] });
}
const zc = (u) => u.call("/api/ha/hub/people");
function Tc({ api: u, people: c, pick: s, onBack: x, onDone: g }) {
  const [w, j] = U.useState(""), [C, v] = U.useState(""), P = async (T) => {
    v("");
    try {
      const D = await u.call("/api/ha/hub/signin", T);
      ns(u.screen, D.hub_session), g();
    } catch (D) {
      v(D.message), j("");
    }
  }, _ = (T) => j((D) => (D + T).slice(0, 8));
  return U.useEffect(() => {
    const T = (D) => {
      const N = D.composedPath()[0];
      if (!(N && /^(INPUT|TEXTAREA|SELECT)$/.test(N.tagName))) {
        if (/^[0-9]$/.test(D.key)) _(D.key);
        else if (D.key === "Backspace") j((Y) => Y.slice(0, -1));
        else if (D.key === "Enter")
          w.length >= 4 && P({ person: s.id, pin: w });
        else if (D.key === "Escape") x();
        else return;
        D.preventDefault();
      }
    };
    return window.addEventListener("keydown", T), () => window.removeEventListener("keydown", T);
  }, [w, s.id]), /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsx(St, { p: s, size: 44 }),
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: x, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === s.id && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => P({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ o.jsx("div", { className: "dots", role: "status", "aria-label": `${w.length} digit${w.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, w.length) }, (T, D) => /* @__PURE__ */ o.jsx("span", { className: D < w.length ? "on" : "" }, D)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((T) => /* @__PURE__ */ o.jsx("button", { onClick: () => _(T), children: T }, T)),
      /* @__PURE__ */ o.jsx("button", { onClick: () => j(w.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => _("0"), children: "0" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: w.length < 4, onClick: () => P({ person: s.id, pin: w }), children: "OK" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: C })
  ] });
}
function Pc({ api: u }) {
  const [c, s] = U.useState(""), [x, g] = U.useState("");
  return /* @__PURE__ */ o.jsxs("form", { className: "pin", onSubmit: (w) => {
    w.preventDefault(), u.call("/api/ha/hub/pair", { code: c }).then((j) => bf(u.screen, j.device_token)).catch((j) => g(j.message));
  }, children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("div", { className: "meta", style: { textAlign: "center" }, children: [
      "Before people can sign in here, pair this tablet as ",
      /* @__PURE__ */ o.jsx("b", { children: u.screen }),
      ". On the server run ",
      /* @__PURE__ */ o.jsxs("code", { children: [
        "faith pair ",
        u.screen
      ] }),
      ", then type the code."
    ] }),
    /* @__PURE__ */ o.jsx("input", { value: c, onChange: (w) => s(w.target.value), inputMode: "numeric", autoComplete: "one-time-code", "aria-label": "Pairing code", placeholder: "Pairing code", style: { maxWidth: 220, textAlign: "center" } }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: !c.trim(), children: "Pair" }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: x })
  ] });
}
function Mc(u, c) {
  var x;
  const s = U.useRef(0);
  U.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const g = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), u.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", g, !0), () => window.removeEventListener("pointerdown", g, !0);
  }, [(x = c == null ? void 0 : c.hub) == null ? void 0 : x.person.id]), U.useEffect(() => {
    c && !c.hub && c.household && u.screen && jc(u.screen) && ns(u.screen, null);
  }, [c]);
}
function Lc(u, c, s) {
  var C, v;
  const [x, g] = U.useState(0), [, w] = U.useState(0);
  U.useEffect(() => {
    g(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(C = c == null ? void 0 : c.hub) == null ? void 0 : C.remaining_seconds, (v = c == null ? void 0 : c.hub) == null ? void 0 : v.person.id]), U.useEffect(() => {
    if (!x) return;
    const P = setInterval(() => w((_) => _ + 1), 1e3);
    return () => clearInterval(P);
  }, [x]);
  const j = x ? Math.max(0, Math.round((x - Date.now()) / 1e3)) : 1 / 0;
  return { soon: j <= 20, left: j, stay: () => u.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const is = async (u) => {
  await u.call("/api/ha/hub/signout").catch(() => {
  }), ns(u.screen, null);
};
function fp({ api: u }) {
  const { data: c, err: s, load: x } = Ar(u, "/api/ha/view", { cards: [] }, 1e4), [g, w] = U.useState(null), [j, C] = U.useState(null), [v, P] = U.useState("");
  Mc(u, c);
  const _ = Lc(u, c, x);
  return u.screen ? s ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: zt(s) }) }) : c ? c.hub ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(St, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ o.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        _.soon ? ` · signing out in ${_.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
      _.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: _.stay, children: "Stay" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => is(u), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(St, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Pc, { api: u }) }) : j ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Tc, { api: u, people: g, pick: j, onBack: () => C(null), onDone: () => {
    C(null), w(null);
  } }) }) : g ? /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => w(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "people", children: g.people.map((T) => /* @__PURE__ */ o.jsxs("button", { className: `person ${g.suggested === T.id ? "suggested" : ""}`, onClick: () => C(T), children: [
      /* @__PURE__ */ o.jsx(St, { p: T, size: 52 }),
      T.name
    ] }, T.id)) })
  ] }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => zc(u).then((T) => {
        w(T);
        const D = T.people.find((N) => N.id === T.suggested);
        D && C(D);
      }).catch((T) => P(T.message)), children: "Sign in" }) })
    ] }),
    v && /* @__PURE__ */ o.jsx("div", { className: "err", children: v })
  ] }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ o.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const pp = [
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
], hp = (u) => {
  var c;
  return ((c = pp.find(([s]) => s.test(u))) == null ? void 0 : c[1]) ?? u.replace(/_/g, " ");
};
let mp;
const xn = () => mp ?? (mp = new AudioContext()), gp = (u) => {
  const c = new Uint8Array(u.fftSize);
  u.getByteTimeDomainData(c);
  let s = 0;
  for (const x of c) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / c.length) * 4);
}, Rc = (u) => {
  let c = "";
  for (let s = 0; s < u.length; s += 32768) c += String.fromCharCode(...u.subarray(s, s + 32768));
  return btoa(c);
};
function os(u, c, s = "") {
  const [x, g] = U.useState([]), [w, j] = U.useState(!1), [C, v] = U.useState(null), [P, _] = U.useState(!1), [T, D] = U.useState(0), N = U.useRef(null), Y = U.useRef(null), G = U.useRef(null), X = U.useCallback(() => {
    N.current = null, u.call("/api/ha/chat/history").then((le) => {
      N.current = le.conversation_id, g(le.messages.map((B) => ({ me: B.role === "user", text: B.content })));
    }).catch(() => g([]));
  }, [u]);
  U.useEffect(() => {
    X();
    const le = (B) => {
      var b;
      ((b = B.detail) == null ? void 0 : b.screen) === u.screen && X();
    };
    return window.addEventListener("faith-hub-changed", le), () => window.removeEventListener("faith-hub-changed", le);
  }, [X]);
  const [, he] = U.useState(0);
  U.useEffect(() => {
    if (!T) return;
    const le = setTimeout(() => he((B) => B + 1), 3100);
    return () => clearTimeout(le);
  }, [T]), U.useEffect(() => () => {
    var le;
    (le = G.current) == null || le.pause();
  }, []);
  const ve = async (le) => {
    var B;
    try {
      const b = await u.call("/api/ha/speak", { text: le });
      (B = G.current) == null || B.pause();
      const ae = new Audio(`data:${b.mime};base64,${b.audio}`), ne = xn().createAnalyser();
      ne.fftSize = 512, xn().createMediaElementSource(ae).connect(ne), ne.connect(xn().destination), G.current = ae, Y.current = ne, _(!0);
      const pe = () => {
        G.current === ae && (Y.current = null, _(!1));
      };
      ae.onended = pe, ae.onerror = pe, await xn().resume(), await ae.play();
    } catch {
      Y.current = null, _(!1);
    }
  }, Ee = async (le, B) => {
    j(!0), g((b) => [...b, ...B ? [{ me: !0, text: B }] : [], { text: "…" }]);
    try {
      const b = await u.call("/api/ha/chat", { ...le, ...s ? { lead: s } : {}, conversation_id: N.current });
      N.current = b.conversation_id, g((ae) => {
        var ne;
        return [
          ...ae.slice(0, -1),
          ...b.heard ? [{ me: !0, text: b.heard + (b.speaker ? ` (${b.speaker.name}${b.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...b.confirms.map((pe) => ({ text: "", confirm: pe })),
          ...b.approvals.map((pe) => ({ text: "", waiting: pe.summary })),
          { text: b.text, tools: b.tools, photos: (ne = b.photos) != null && ne.length ? b.photos : void 0 }
        ];
      }), D(Date.now()), c && b.text && ve(b.text);
    } catch (b) {
      g((ae) => [...ae.slice(0, -1), { text: zt(b.message) === b.message ? `Sorry, that didn't work: ${b.message}` : zt(b.message) }]);
    } finally {
      j(!1);
    }
  }, ge = async () => {
    var le;
    if (C) {
      C.stop(), v(null);
      return;
    }
    (le = G.current) == null || le.pause(), Y.current = null, _(!1);
    try {
      const B = await navigator.mediaDevices.getUserMedia({ audio: !0 }), b = new MediaRecorder(B), ae = [];
      try {
        const ne = xn().createAnalyser();
        ne.fftSize = 512, xn().createMediaStreamSource(B).connect(ne), Y.current = ne, xn().resume();
      } catch {
      }
      b.ondataavailable = (ne) => ne.data.size && ae.push(ne.data), b.onstop = async () => {
        B.getTracks().forEach((pe) => pe.stop()), Y.current = null;
        const ne = new Blob(ae, { type: b.mimeType || "audio/webm" });
        Ee({ audio: Rc(new Uint8Array(await ne.arrayBuffer())), mime: ne.type.split(";")[0] }, "");
      }, b.start(), v(b);
    } catch {
      g((B) => [...B, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, ze = (le, B) => u.call(`/api/ha/confirm/${le}`, { approve: B }).then((b) => g((ae) => ae.map((ne) => {
    var pe;
    return ((pe = ne.confirm) == null ? void 0 : pe.id) === le ? { ...ne, confirm: { ...ne.confirm, done: b.text } } : ne;
  }))).catch((b) => g((ae) => [...ae, { text: b.message }])), ue = U.useCallback(() => Y.current ? gp(Y.current) : void 0, []), re = C ? "listening" : w ? "thinking" : P || !c && Date.now() - T < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: w, rec: C, state: re, level: ue, send: Ee, mic: ge, answer: ze, fresh: () => {
    N.current = null, g([]);
  } };
}
function Dc({ api: u, photos: c }) {
  const [s, x] = U.useState({});
  U.useEffect(() => {
    let w = !0;
    for (const j of c) u.call("/api/ha/photo", { source: j.source, id: j.id }).then((C) => w && x((v) => ({ ...v, [j.id]: C.data_url }))).catch(() => {
    });
    return () => {
      w = !1;
    };
  }, [c.map((w) => w.id).join()]);
  const g = (w) => {
    var j;
    return [w.kind === "video" ? "Video" : "Photo", w.taken && `from ${w.taken.slice(0, 10)}`, w.place && `in ${w.place}`, ((j = w.people) == null ? void 0 : j.length) && `with ${w.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ o.jsx("div", { className: "photos", children: c.map((w) => /* @__PURE__ */ o.jsxs("a", { href: w.link, target: "_blank", rel: "noreferrer", "aria-label": `${g(w)}. Opens in Immich.`, title: g(w), children: [
    s[w.id] ? /* @__PURE__ */ o.jsx("img", { src: s[w.id], alt: "" }) : /* @__PURE__ */ o.jsx("span", { className: "ph" }),
    w.kind === "video" && /* @__PURE__ */ o.jsx("span", { className: "vid", children: "Video" })
  ] }, w.id)) });
}
function ss({ l: u, answer: c }) {
  return u.confirm ? /* @__PURE__ */ o.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ o.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ o.jsx("b", { children: u.confirm.summary })
    ] }),
    u.confirm.done ? /* @__PURE__ */ o.jsx("div", { className: "meta", children: u.confirm.done }) : /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => c(u.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => c(u.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ o.jsx("div", { className: "box wait", children: /* @__PURE__ */ o.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ o.jsx("b", { children: u.waiting })
  ] }) });
}
const vp = 28e6;
async function yp(u) {
  var g;
  const c = await createImageBitmap(u), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (g = c.close) == null || g.call(c), x.toDataURL("image/jpeg", 0.85);
}
function Ic({ c: u, placeholder: c = "Ask FAITH" }) {
  const [s, x] = U.useState(""), [g, w] = U.useState(null), [j, C] = U.useState(""), v = U.useRef(null), P = async (T) => {
    if (C(""), !!T)
      try {
        if (T.type.startsWith("video/")) {
          if (T.size > vp) {
            C("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          w({ kind: "video", data: Rc(new Uint8Array(await T.arrayBuffer())), mime: T.type, name: T.name });
        } else w({ kind: "photo", data: await yp(T) });
      } catch {
        C("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, _ = () => {
    const T = s.trim();
    if (!T && !g || u.busy) return;
    const D = { text: T };
    (g == null ? void 0 : g.kind) === "photo" && (D.image = g.data), (g == null ? void 0 : g.kind) === "video" && (D.video = g.data, D.video_mime = g.mime), u.send(D, g ? `${g.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${T ? `: ${T}` : ""}` : T), x(""), w(null);
  };
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    (g || j) && /* @__PURE__ */ o.jsxs("div", { className: "attached", role: "status", children: [
      (g == null ? void 0 : g.kind) === "photo" && /* @__PURE__ */ o.jsx("img", { src: g.data, alt: "The photo you're sending" }),
      (g == null ? void 0 : g.kind) === "video" && /* @__PURE__ */ o.jsxs("span", { children: [
        "🎞️ ",
        g.name
      ] }),
      j && /* @__PURE__ */ o.jsx("span", { children: j }),
      g && /* @__PURE__ */ o.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => w(null), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (T) => {
      T.preventDefault(), _();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: u.rec ? "rec" : "", title: u.rec ? "Stop and send" : "Talk", "aria-label": u.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!u.rec, disabled: u.busy, onClick: u.mic, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: u.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: u.busy || !!u.rec, onClick: () => {
        var T;
        return (T = v.current) == null ? void 0 : T.click();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ o.jsx("input", { ref: v, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (T) => {
        var D;
        P((D = T.target.files) == null ? void 0 : D[0]), T.target.value = "";
      } }),
      /* @__PURE__ */ o.jsx("input", { value: s, onChange: (T) => x(T.target.value), "aria-label": "Message to FAITH", placeholder: u.rec ? "Listening… tap stop when done" : g ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: u.busy || !s.trim() && !g, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function xp({ api: u, config: c }) {
  const s = os(u, c.speak === !0), x = U.useRef(null);
  return U.useEffect(() => {
    var g;
    (g = x.current) == null || g.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(_c, { className: "emblem", size: 56, tone: u.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((g, w) => {
        var j, C;
        return g.confirm || g.waiting ? /* @__PURE__ */ o.jsx(ss, { l: g, answer: s.answer }, w) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: g.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${g.me ? "me" : "faith"}`, children: g.me ? g.text : /* @__PURE__ */ o.jsx(ls, { text: g.text }) }),
          !!((j = g.photos) != null && j.length) && /* @__PURE__ */ o.jsx(Dc, { api: u, photos: g.photos }),
          !!((C = g.tools) != null && C.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(g.tools.map(hp))].map((v) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: v }, v)) })
        ] }, w);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx(Ic, { c: s })
  ] });
}
const wp = (u) => u.getHours() < 5 ? "Good night" : u.getHours() < 12 ? "Good morning" : u.getHours() < 18 ? "Good afternoon" : "Good evening";
function kp({ api: u, config: c }) {
  var ze, ue, re, je, le;
  const { data: s, err: x, load: g } = Ar(u, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), w = os(u, c.speak !== !1), [j, C] = U.useState(/* @__PURE__ */ new Date()), [v, P] = U.useState(null), [_, T] = U.useState(null);
  U.useEffect(() => {
    const B = setInterval(() => C(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(B);
  }, []), Mc(u, s);
  const D = Lc(u, s, g), N = !!u.screen && !!s && !s.person;
  U.useEffect(() => {
    N && (s != null && s.can_sign_in) && zc(u).then(P).catch(() => {
    });
  }, [N, s == null ? void 0 : s.can_sign_in, (ze = s == null ? void 0 : s.hub) == null ? void 0 : ze.person.id]);
  const Y = ((ue = s == null ? void 0 : s.hub) == null ? void 0 : ue.person) ?? (s == null ? void 0 : s.person) ?? null, G = [...w.lines].reverse().find((B) => !B.me && !B.confirm && !B.waiting), X = [...w.lines].reverse().find((B) => B.me), he = w.lines.filter((B) => B.confirm && !B.confirm.done || B.waiting).slice(-2), ve = s == null ? void 0 : s.cards.flatMap((B) => B.kind === "schedule" ? B.items ?? [] : []).find((B) => !B.done && sp(B.time, j)), Ee = Number(c.size) || 300, ge = w.rec ? "Listening… tap FAITH to send" : w.busy ? "Thinking…" : w.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("div", { className: "clock", children: j.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: j.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
        !!(s != null && s.pending_approvals) && /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
          s.pending_approvals,
          " waiting for approval"
        ] }),
        (s == null ? void 0 : s.hub) && D.soon && /* @__PURE__ */ o.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          s.hub.person.name,
          " in ",
          D.left,
          "s"
        ] }),
        (s == null ? void 0 : s.hub) && D.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: D.stay, children: "Stay" }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => is(u).then(g), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: zt(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        wp(j),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: Y ? Y.name : "everyone" }),
        "."
      ] }),
      (ve || !!((re = s == null ? void 0 : s.home) != null && re.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [ve ? `Next: ${Dr(ve.time)} ${ve.title}` : "", (je = s == null ? void 0 : s.home) != null && je.length ? `Home now: ${s.home.map((B) => B.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: w.mic, disabled: w.busy, "aria-label": w.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(_c, { size: Ee, tone: u.dark ? "dark" : "light", state: w.state, level: w.level }) }),
      ge && /* @__PURE__ */ o.jsx("div", { className: "hint", children: ge }),
      X && !w.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        X.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: G && G.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(ls, { text: G.text }),
        !!((le = G.photos) != null && le.length) && /* @__PURE__ */ o.jsx(Dc, { api: u, photos: G.photos.slice(0, 6) })
      ] }) }),
      he.map((B, b) => /* @__PURE__ */ o.jsx(ss, { l: B, answer: w.answer }, b))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx(Ic, { c: w, placeholder: "Or type to FAITH" }),
    N && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Pc, { api: u }) }),
    N && v && !(s != null && s.hub) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: v.people.map((B) => /* @__PURE__ */ o.jsxs("button", { className: `face ${v.suggested === B.id ? "on" : ""}`, onClick: () => T(B), children: [
      /* @__PURE__ */ o.jsx(St, { p: B, size: 56, ring: v.suggested === B.id }),
      B.name
    ] }, B.id)) }),
    _ && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Tc, { api: u, people: v, pick: _, onBack: () => T(null), onDone: () => {
      T(null), g();
    } }) })
  ] });
}
const wc = (u) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: u.currency || "USD" }).format(u.amount);
  } catch {
    return `${u.amount.toFixed(2)} ${u.currency}`;
  }
};
function Sp({ api: u, config: c }) {
  const { data: s, err: x, load: g } = Ar(u, "/api/ha/rewards"), [w, j] = U.useState(""), C = (P, _, T) => u.call(P, { args: _ }).then((D) => {
    j(D.approval ? `${T} A grown-up will approve it.` : T), g();
  }).catch((D) => j(D.message));
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: zt(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const v = (P) => `${P} pt${P === 1 ? "" : "s"}`;
  return /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Points & rewards" })
    ] }),
    s.me ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "section mine", children: [
        /* @__PURE__ */ o.jsxs("div", { className: "honey", children: [
          /* @__PURE__ */ o.jsx("span", { className: "big", children: s.me.points }),
          /* @__PURE__ */ o.jsx("span", { className: "label", children: "points" })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
            s.me.name,
            "'s points"
          ] }),
          /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Do jobs, ask a grown-up, and spend them on rewards." }),
          s.me.card && /* @__PURE__ */ o.jsxs("div", { className: "cardbal", children: [
            /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:credit-card-outline" }),
            "My card: ",
            /* @__PURE__ */ o.jsx("b", { children: wc(s.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Jobs" }),
        !s.activities.some((P) => P.kids_can_claim) && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.activities.filter((P) => P.kids_can_claim).map((P) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsx("span", { className: "grow", children: P.name }),
          /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
            "+",
            v(P.points)
          ] }),
          /* @__PURE__ */ o.jsx("button", { onClick: () => C("/api/ha/rewards/claim", { activity: P.id }, `Asked for ${v(P.points)} for "${P.name}".`), children: "I did it" })
        ] }, P.id)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Rewards" }),
        !s.rewards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.rewards.map((P) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
            P.name,
            P.kind === "money" && P.amount && s.me.card && !/card/i.test(P.name) ? /* @__PURE__ */ o.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(P.cost) }),
          /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: s.me.points < P.cost, onClick: () => C("/api/ha/rewards/redeem", { reward: P.id }, `Asked for "${P.name}".`), children: "Get it" })
        ] }, P.id)) })
      ] })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      !s.kids.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ o.jsx("ul", { children: s.kids.map((P) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ o.jsx(St, { p: P, size: 34 }),
        /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
          P.name,
          P.card && /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
            " · card ",
            wc(P.card)
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(P.points) }),
        s.can_give && /* @__PURE__ */ o.jsx("div", { className: "btns", children: s.allowed_points.map((_) => /* @__PURE__ */ o.jsxs("button", { "aria-label": `Give ${P.name} ${v(_)}`, onClick: () => C("/api/ha/rewards/award", { person: P.id, points: _, reason: "Well done (from the dashboard)" }, `Gave ${P.name} ${v(_)}.`), children: [
          "+",
          _
        ] }, _)) })
      ] }, P.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: w })
  ] });
}
function Qn(u, c, s, x, g) {
  if (customElements.get(u)) return;
  class w extends HTMLElement {
    constructor() {
      super(...arguments);
      Be(this, "_hass");
      Be(this, "_config");
      Be(this, "_root");
      Be(this, "_api");
    }
    setConfig(v) {
      this._config = { ...v }, this._api = void 0, this.render();
    }
    set hass(v) {
      const P = !this._hass;
      this._hass = v, P && this.render();
    }
    getCardSize() {
      return g;
    }
    static getStubConfig() {
      return u === "faith-who-card" || u === "faith-hub-card" ? { screen: "kitchen" } : {};
    }
    connectedCallback() {
      this.render();
    }
    render() {
      if (!(!this._config || !this._hass)) {
        if (!this._root) {
          const v = this.shadowRoot ?? this.attachShadow({ mode: "open" }), P = document.createElement("style");
          P.textContent = Wf, v.appendChild(P);
          const _ = document.createElement("div");
          v.appendChild(_), this._root = Vf.createRoot(_);
        }
        this._api ?? (this._api = Kf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(u, w), (window.customCards ?? (window.customCards = [])).push({ type: u, name: c, description: s, preview: !1 });
}
let kc = !1;
function Zo() {
  if (!kc) {
    kc = !0, Qn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", dp, 6), Qn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", fp, 2), Qn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", xp, 6), Qn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", kp, 9), Qn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", np, 12), Qn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Sp, 4);
    for (const u of [0, 500, 2e3, 6e3]) setTimeout(jp, u);
  }
}
const Sc = () => !!customElements.get("home-assistant");
if (Sc()) Zo();
else {
  const u = setInterval(() => {
    Sc() && (clearInterval(u), Zo());
  }, 50);
  setTimeout(() => {
    clearInterval(u), Zo();
  }, 2e4);
}
function jp() {
  const u = [], c = (s) => s.querySelectorAll("*").forEach((x) => {
    var g;
    if (x.tagName === "HUI-ERROR-CARD") {
      const w = x._config ?? x.config ?? {};
      /faith-[a-z-]*card/.test(`${((g = w.origConfig) == null ? void 0 : g.type) ?? ""} ${w.message ?? ""} ${w.error ?? ""}`) && u.push(x);
    }
    x.shadowRoot && c(x.shadowRoot);
  });
  c(document);
  for (const s of u) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return u.length;
}
export {
  St as Avatar,
  ss as Held,
  ls as Md,
  es as inkOn,
  zt as plain,
  is as signOut,
  os as useChat,
  Ar as useView
};
