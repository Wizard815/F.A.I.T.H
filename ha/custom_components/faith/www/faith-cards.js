var Rf = Object.defineProperty;
var Ff = (a, c, s) => c in a ? Rf(a, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : a[c] = s;
var Ke = (a, c, s) => Ff(a, typeof c != "symbol" ? c + "" : c, s);
var Go = { exports: {} }, Or = {}, Yo = { exports: {} }, ae = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rc;
function Af() {
  if (rc) return ae;
  rc = 1;
  var a = Symbol.for("react.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), m = Symbol.for("react.provider"), w = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), j = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), M = Symbol.iterator;
  function L(f) {
    return f === null || typeof f != "object" ? null : (f = M && f[M] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var g = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, H = {};
  function Q(f, T, U) {
    this.props = f, this.context = T, this.refs = H, this.updater = U || g;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(f, T) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, T, "setState");
  }, Q.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = Q.prototype;
  function Pe(f, T, U) {
    this.props = f, this.context = T, this.refs = H, this.updater = U || g;
  }
  var ke = Pe.prototype = new ge();
  ke.constructor = Pe, b(ke, Q.prototype), ke.isPureReactComponent = !0;
  var we = Array.isArray, De = Object.prototype.hasOwnProperty, he = { current: null }, ue = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ie(f, T, U) {
    var J, re = {}, le = null, ce = null;
    if (T != null) for (J in T.ref !== void 0 && (ce = T.ref), T.key !== void 0 && (le = "" + T.key), T) De.call(T, J) && !ue.hasOwnProperty(J) && (re[J] = T[J]);
    var q = arguments.length - 2;
    if (q === 1) re.children = U;
    else if (1 < q) {
      for (var oe = Array(q), Ne = 0; Ne < q; Ne++) oe[Ne] = arguments[Ne + 2];
      re.children = oe;
    }
    if (f && f.defaultProps) for (J in q = f.defaultProps, q) re[J] === void 0 && (re[J] = q[J]);
    return { $$typeof: a, type: f, key: le, ref: ce, props: re, _owner: he.current };
  }
  function se(f, T) {
    return { $$typeof: a, type: f.type, key: T, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function Z(f) {
    return typeof f == "object" && f !== null && f.$$typeof === a;
  }
  function G(f) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(U) {
      return T[U];
    });
  }
  var W = /\/+/g;
  function ne(f, T) {
    return typeof f == "object" && f !== null && f.key != null ? G("" + f.key) : T.toString(36);
  }
  function ve(f, T, U, J, re) {
    var le = typeof f;
    (le === "undefined" || le === "boolean") && (f = null);
    var ce = !1;
    if (f === null) ce = !0;
    else switch (le) {
      case "string":
      case "number":
        ce = !0;
        break;
      case "object":
        switch (f.$$typeof) {
          case a:
          case c:
            ce = !0;
        }
    }
    if (ce) return ce = f, re = re(ce), f = J === "" ? "." + ne(ce, 0) : J, we(re) ? (U = "", f != null && (U = f.replace(W, "$&/") + "/"), ve(re, T, U, "", function(Ne) {
      return Ne;
    })) : re != null && (Z(re) && (re = se(re, U + (!re.key || ce && ce.key === re.key ? "" : ("" + re.key).replace(W, "$&/") + "/") + f)), T.push(re)), 1;
    if (ce = 0, J = J === "" ? "." : J + ":", we(f)) for (var q = 0; q < f.length; q++) {
      le = f[q];
      var oe = J + ne(le, q);
      ce += ve(le, T, U, oe, re);
    }
    else if (oe = L(f), typeof oe == "function") for (f = oe.call(f), q = 0; !(le = f.next()).done; ) le = le.value, oe = J + ne(le, q++), ce += ve(le, T, U, oe, re);
    else if (le === "object") throw T = String(f), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return ce;
  }
  function $e(f, T, U) {
    if (f == null) return f;
    var J = [], re = 0;
    return ve(f, J, "", "", function(le) {
      return T.call(U, le, re++);
    }), J;
  }
  function ze(f) {
    if (f._status === -1) {
      var T = f._result;
      T = T(), T.then(function(U) {
        (f._status === 0 || f._status === -1) && (f._status = 1, f._result = U);
      }, function(U) {
        (f._status === 0 || f._status === -1) && (f._status = 2, f._result = U);
      }), f._status === -1 && (f._status = 0, f._result = T);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var ye = { current: null }, $ = { transition: null }, C = { ReactCurrentDispatcher: ye, ReactCurrentBatchConfig: $, ReactCurrentOwner: he };
  function P() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ae.Children = { map: $e, forEach: function(f, T, U) {
    $e(f, function() {
      T.apply(this, arguments);
    }, U);
  }, count: function(f) {
    var T = 0;
    return $e(f, function() {
      T++;
    }), T;
  }, toArray: function(f) {
    return $e(f, function(T) {
      return T;
    }) || [];
  }, only: function(f) {
    if (!Z(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, ae.Component = Q, ae.Fragment = s, ae.Profiler = p, ae.PureComponent = Pe, ae.StrictMode = x, ae.Suspense = v, ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = C, ae.act = P, ae.cloneElement = function(f, T, U) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var J = b({}, f.props), re = f.key, le = f.ref, ce = f._owner;
    if (T != null) {
      if (T.ref !== void 0 && (le = T.ref, ce = he.current), T.key !== void 0 && (re = "" + T.key), f.type && f.type.defaultProps) var q = f.type.defaultProps;
      for (oe in T) De.call(T, oe) && !ue.hasOwnProperty(oe) && (J[oe] = T[oe] === void 0 && q !== void 0 ? q[oe] : T[oe]);
    }
    var oe = arguments.length - 2;
    if (oe === 1) J.children = U;
    else if (1 < oe) {
      q = Array(oe);
      for (var Ne = 0; Ne < oe; Ne++) q[Ne] = arguments[Ne + 2];
      J.children = q;
    }
    return { $$typeof: a, type: f.type, key: re, ref: le, props: J, _owner: ce };
  }, ae.createContext = function(f) {
    return f = { $$typeof: w, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: m, _context: f }, f.Consumer = f;
  }, ae.createElement = Ie, ae.createFactory = function(f) {
    var T = Ie.bind(null, f);
    return T.type = f, T;
  }, ae.createRef = function() {
    return { current: null };
  }, ae.forwardRef = function(f) {
    return { $$typeof: k, render: f };
  }, ae.isValidElement = Z, ae.lazy = function(f) {
    return { $$typeof: E, _payload: { _status: -1, _result: f }, _init: ze };
  }, ae.memo = function(f, T) {
    return { $$typeof: j, type: f, compare: T === void 0 ? null : T };
  }, ae.startTransition = function(f) {
    var T = $.transition;
    $.transition = {};
    try {
      f();
    } finally {
      $.transition = T;
    }
  }, ae.unstable_act = P, ae.useCallback = function(f, T) {
    return ye.current.useCallback(f, T);
  }, ae.useContext = function(f) {
    return ye.current.useContext(f);
  }, ae.useDebugValue = function() {
  }, ae.useDeferredValue = function(f) {
    return ye.current.useDeferredValue(f);
  }, ae.useEffect = function(f, T) {
    return ye.current.useEffect(f, T);
  }, ae.useId = function() {
    return ye.current.useId();
  }, ae.useImperativeHandle = function(f, T, U) {
    return ye.current.useImperativeHandle(f, T, U);
  }, ae.useInsertionEffect = function(f, T) {
    return ye.current.useInsertionEffect(f, T);
  }, ae.useLayoutEffect = function(f, T) {
    return ye.current.useLayoutEffect(f, T);
  }, ae.useMemo = function(f, T) {
    return ye.current.useMemo(f, T);
  }, ae.useReducer = function(f, T, U) {
    return ye.current.useReducer(f, T, U);
  }, ae.useRef = function(f) {
    return ye.current.useRef(f);
  }, ae.useState = function(f) {
    return ye.current.useState(f);
  }, ae.useSyncExternalStore = function(f, T, U) {
    return ye.current.useSyncExternalStore(f, T, U);
  }, ae.useTransition = function() {
    return ye.current.useTransition();
  }, ae.version = "18.3.1", ae;
}
var lc;
function is() {
  return lc || (lc = 1, Yo.exports = Af()), Yo.exports;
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
var ic;
function bf() {
  if (ic) return Or;
  ic = 1;
  var a = is(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, p = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, m = { key: !0, ref: !0, __self: !0, __source: !0 };
  function w(k, v, j) {
    var E, M = {}, L = null, g = null;
    j !== void 0 && (L = "" + j), v.key !== void 0 && (L = "" + v.key), v.ref !== void 0 && (g = v.ref);
    for (E in v) x.call(v, E) && !m.hasOwnProperty(E) && (M[E] = v[E]);
    if (k && k.defaultProps) for (E in v = k.defaultProps, v) M[E] === void 0 && (M[E] = v[E]);
    return { $$typeof: c, type: k, key: L, ref: g, props: M, _owner: p.current };
  }
  return Or.Fragment = s, Or.jsx = w, Or.jsxs = w, Or;
}
var oc;
function $f() {
  return oc || (oc = 1, Go.exports = bf()), Go.exports;
}
var o = $f(), D = is(), ei = {}, Xo = { exports: {} }, ot = {}, Zo = { exports: {} }, qo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sc;
function Of() {
  return sc || (sc = 1, (function(a) {
    function c($, C) {
      var P = $.length;
      $.push(C);
      e: for (; 0 < P; ) {
        var f = P - 1 >>> 1, T = $[f];
        if (0 < p(T, C)) $[f] = C, $[P] = T, P = f;
        else break e;
      }
    }
    function s($) {
      return $.length === 0 ? null : $[0];
    }
    function x($) {
      if ($.length === 0) return null;
      var C = $[0], P = $.pop();
      if (P !== C) {
        $[0] = P;
        e: for (var f = 0, T = $.length, U = T >>> 1; f < U; ) {
          var J = 2 * (f + 1) - 1, re = $[J], le = J + 1, ce = $[le];
          if (0 > p(re, P)) le < T && 0 > p(ce, re) ? ($[f] = ce, $[le] = P, f = le) : ($[f] = re, $[J] = P, f = J);
          else if (le < T && 0 > p(ce, P)) $[f] = ce, $[le] = P, f = le;
          else break e;
        }
      }
      return C;
    }
    function p($, C) {
      var P = $.sortIndex - C.sortIndex;
      return P !== 0 ? P : $.id - C.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var m = performance;
      a.unstable_now = function() {
        return m.now();
      };
    } else {
      var w = Date, k = w.now();
      a.unstable_now = function() {
        return w.now() - k;
      };
    }
    var v = [], j = [], E = 1, M = null, L = 3, g = !1, b = !1, H = !1, Q = typeof setTimeout == "function" ? setTimeout : null, ge = typeof clearTimeout == "function" ? clearTimeout : null, Pe = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ke($) {
      for (var C = s(j); C !== null; ) {
        if (C.callback === null) x(j);
        else if (C.startTime <= $) x(j), C.sortIndex = C.expirationTime, c(v, C);
        else break;
        C = s(j);
      }
    }
    function we($) {
      if (H = !1, ke($), !b) if (s(v) !== null) b = !0, ze(De);
      else {
        var C = s(j);
        C !== null && ye(we, C.startTime - $);
      }
    }
    function De($, C) {
      b = !1, H && (H = !1, ge(Ie), Ie = -1), g = !0;
      var P = L;
      try {
        for (ke(C), M = s(v); M !== null && (!(M.expirationTime > C) || $ && !G()); ) {
          var f = M.callback;
          if (typeof f == "function") {
            M.callback = null, L = M.priorityLevel;
            var T = f(M.expirationTime <= C);
            C = a.unstable_now(), typeof T == "function" ? M.callback = T : M === s(v) && x(v), ke(C);
          } else x(v);
          M = s(v);
        }
        if (M !== null) var U = !0;
        else {
          var J = s(j);
          J !== null && ye(we, J.startTime - C), U = !1;
        }
        return U;
      } finally {
        M = null, L = P, g = !1;
      }
    }
    var he = !1, ue = null, Ie = -1, se = 5, Z = -1;
    function G() {
      return !(a.unstable_now() - Z < se);
    }
    function W() {
      if (ue !== null) {
        var $ = a.unstable_now();
        Z = $;
        var C = !0;
        try {
          C = ue(!0, $);
        } finally {
          C ? ne() : (he = !1, ue = null);
        }
      } else he = !1;
    }
    var ne;
    if (typeof Pe == "function") ne = function() {
      Pe(W);
    };
    else if (typeof MessageChannel < "u") {
      var ve = new MessageChannel(), $e = ve.port2;
      ve.port1.onmessage = W, ne = function() {
        $e.postMessage(null);
      };
    } else ne = function() {
      Q(W, 0);
    };
    function ze($) {
      ue = $, he || (he = !0, ne());
    }
    function ye($, C) {
      Ie = Q(function() {
        $(a.unstable_now());
      }, C);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function($) {
      $.callback = null;
    }, a.unstable_continueExecution = function() {
      b || g || (b = !0, ze(De));
    }, a.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : se = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(v);
    }, a.unstable_next = function($) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var C = 3;
          break;
        default:
          C = L;
      }
      var P = L;
      L = C;
      try {
        return $();
      } finally {
        L = P;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function($, C) {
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
      var P = L;
      L = $;
      try {
        return C();
      } finally {
        L = P;
      }
    }, a.unstable_scheduleCallback = function($, C, P) {
      var f = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? f + P : f) : P = f, $) {
        case 1:
          var T = -1;
          break;
        case 2:
          T = 250;
          break;
        case 5:
          T = 1073741823;
          break;
        case 4:
          T = 1e4;
          break;
        default:
          T = 5e3;
      }
      return T = P + T, $ = { id: E++, callback: C, priorityLevel: $, startTime: P, expirationTime: T, sortIndex: -1 }, P > f ? ($.sortIndex = P, c(j, $), s(v) === null && $ === s(j) && (H ? (ge(Ie), Ie = -1) : H = !0, ye(we, P - f))) : ($.sortIndex = T, c(v, $), b || g || (b = !0, ze(De))), $;
    }, a.unstable_shouldYield = G, a.unstable_wrapCallback = function($) {
      var C = L;
      return function() {
        var P = L;
        L = C;
        try {
          return $.apply(this, arguments);
        } finally {
          L = P;
        }
      };
    };
  })(qo)), qo;
}
var ac;
function Hf() {
  return ac || (ac = 1, Zo.exports = Of()), Zo.exports;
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
var uc;
function Uf() {
  if (uc) return ot;
  uc = 1;
  var a = is(), c = Hf();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), p = {};
  function m(e, t) {
    w(e, t), w(e + "Capture", t);
  }
  function w(e, t) {
    for (p[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var k = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), v = Object.prototype.hasOwnProperty, j = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, E = {}, M = {};
  function L(e) {
    return v.call(M, e) ? !0 : v.call(E, e) ? !1 : j.test(e) ? M[e] = !0 : (E[e] = !0, !1);
  }
  function g(e, t, n, r) {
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
  function b(e, t, n, r) {
    if (t === null || typeof t > "u" || g(e, t, n, r)) return !0;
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
  function H(e, t, n, r, l, i, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = u;
  }
  var Q = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Q[e] = new H(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Q[t] = new H(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Q[e] = new H(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Q[e] = new H(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Q[e] = new H(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Q[e] = new H(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    Q[e] = new H(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    Q[e] = new H(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    Q[e] = new H(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ge = /[\-:]([a-z])/g;
  function Pe(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ge,
      Pe
    );
    Q[t] = new H(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ge, Pe);
    Q[t] = new H(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ge, Pe);
    Q[t] = new H(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    Q[e] = new H(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), Q.xlinkHref = new H("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    Q[e] = new H(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function ke(e, t, n, r) {
    var l = Q.hasOwnProperty(t) ? Q[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, r) && (n = null), r || l === null ? L(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var we = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, De = Symbol.for("react.element"), he = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), Ie = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), G = Symbol.for("react.context"), W = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), ve = Symbol.for("react.suspense_list"), $e = Symbol.for("react.memo"), ze = Symbol.for("react.lazy"), ye = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function C(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var P = Object.assign, f;
  function T(e) {
    if (f === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      f = t && t[1] || "";
    }
    return `
` + f + e;
  }
  var U = !1;
  function J(e, t) {
    if (!e || U) return "";
    U = !0;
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
        } catch (_) {
          var r = _;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (_) {
          r = _;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (_) {
          r = _;
        }
        e();
      }
    } catch (_) {
      if (_ && r && typeof _.stack == "string") {
        for (var l = _.stack.split(`
`), i = r.stack.split(`
`), u = l.length - 1, d = i.length - 1; 1 <= u && 0 <= d && l[u] !== i[d]; ) d--;
        for (; 1 <= u && 0 <= d; u--, d--) if (l[u] !== i[d]) {
          if (u !== 1 || d !== 1)
            do
              if (u--, d--, 0 > d || l[u] !== i[d]) {
                var h = `
` + l[u].replace(" at new ", " at ");
                return e.displayName && h.includes("<anonymous>") && (h = h.replace("<anonymous>", e.displayName)), h;
              }
            while (1 <= u && 0 <= d);
          break;
        }
      }
    } finally {
      U = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? T(e) : "";
  }
  function re(e) {
    switch (e.tag) {
      case 5:
        return T(e.type);
      case 16:
        return T("Lazy");
      case 13:
        return T("Suspense");
      case 19:
        return T("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = J(e.type, !1), e;
      case 11:
        return e = J(e.type.render, !1), e;
      case 1:
        return e = J(e.type, !0), e;
      default:
        return "";
    }
  }
  function le(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case he:
        return "Portal";
      case se:
        return "Profiler";
      case Ie:
        return "StrictMode";
      case ne:
        return "Suspense";
      case ve:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case G:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case W:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case $e:
        return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
      case ze:
        t = e._payload, e = e._init;
        try {
          return le(e(t));
        } catch {
        }
    }
    return null;
  }
  function ce(e) {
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
        return t === Ie ? "StrictMode" : "Mode";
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
  function q(e) {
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
  function Ne(e) {
    var t = oe(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, i = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(u) {
        r = "" + u, i.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function et(e) {
    e._valueTracker || (e._valueTracker = Ne(e));
  }
  function Vt(e) {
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
  function O(e, t) {
    var n = t.checked;
    return P({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function de(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = q(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Se(e, t) {
    t = t.checked, t != null && ke(e, "checked", t, !1);
  }
  function fe(e, t) {
    Se(e, t);
    var n = q(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Rt(e, t.type, n) : t.hasOwnProperty("defaultValue") && Rt(e, t.type, q(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function pt(e, t, n) {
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
  var tr = Array.isArray;
  function Pn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + q(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function ri(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return P({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function ps(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if (tr(n)) {
          if (1 < n.length) throw Error(s(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: q(n) };
  }
  function hs(e, t) {
    var n = q(t.value), r = q(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function ms(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function gs(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function li(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? gs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Qr, vs = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Qr = Qr || document.createElement("div"), Qr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Qr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function nr(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var rr = {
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
  }, bc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(rr).forEach(function(e) {
    bc.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), rr[t] = rr[e];
    });
  });
  function ys(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || rr.hasOwnProperty(e) && rr[e] ? ("" + t).trim() : t + "px";
  }
  function xs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = ys(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var $c = P({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ii(e, t) {
    if (t) {
      if ($c[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function oi(e, t) {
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
  var si = null;
  function ai(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ui = null, Mn = null, Ln = null;
  function ws(e) {
    if (e = Er(e)) {
      if (typeof ui != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ml(t), ui(e.stateNode, e.type, t));
    }
  }
  function ks(e) {
    Mn ? Ln ? Ln.push(e) : Ln = [e] : Mn = e;
  }
  function Ss() {
    if (Mn) {
      var e = Mn, t = Ln;
      if (Ln = Mn = null, ws(e), t) for (e = 0; e < t.length; e++) ws(t[e]);
    }
  }
  function js(e, t) {
    return e(t);
  }
  function Ns() {
  }
  var ci = !1;
  function Es(e, t, n) {
    if (ci) return e(t, n);
    ci = !0;
    try {
      return js(e, t, n);
    } finally {
      ci = !1, (Mn !== null || Ln !== null) && (Ns(), Ss());
    }
  }
  function lr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = ml(n);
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
  var di = !1;
  if (k) try {
    var ir = {};
    Object.defineProperty(ir, "passive", { get: function() {
      di = !0;
    } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
  } catch {
    di = !1;
  }
  function Oc(e, t, n, r, l, i, u, d, h) {
    var _ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, _);
    } catch (R) {
      this.onError(R);
    }
  }
  var or = !1, Kr = null, Gr = !1, fi = null, Hc = { onError: function(e) {
    or = !0, Kr = e;
  } };
  function Uc(e, t, n, r, l, i, u, d, h) {
    or = !1, Kr = null, Oc.apply(Hc, arguments);
  }
  function Bc(e, t, n, r, l, i, u, d, h) {
    if (Uc.apply(this, arguments), or) {
      if (or) {
        var _ = Kr;
        or = !1, Kr = null;
      } else throw Error(s(198));
      Gr || (Gr = !0, fi = _);
    }
  }
  function hn(e) {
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
  function Cs(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function _s(e) {
    if (hn(e) !== e) throw Error(s(188));
  }
  function Wc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = hn(e), t === null) throw Error(s(188));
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
          if (i === n) return _s(l), e;
          if (i === r) return _s(l), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var u = !1, d = l.child; d; ) {
          if (d === n) {
            u = !0, n = l, r = i;
            break;
          }
          if (d === r) {
            u = !0, r = l, n = i;
            break;
          }
          d = d.sibling;
        }
        if (!u) {
          for (d = i.child; d; ) {
            if (d === n) {
              u = !0, n = i, r = l;
              break;
            }
            if (d === r) {
              u = !0, r = i, n = l;
              break;
            }
            d = d.sibling;
          }
          if (!u) throw Error(s(189));
        }
      }
      if (n.alternate !== r) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function zs(e) {
    return e = Wc(e), e !== null ? Ts(e) : null;
  }
  function Ts(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ts(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ps = c.unstable_scheduleCallback, Ms = c.unstable_cancelCallback, Vc = c.unstable_shouldYield, Qc = c.unstable_requestPaint, Fe = c.unstable_now, Kc = c.unstable_getCurrentPriorityLevel, pi = c.unstable_ImmediatePriority, Ls = c.unstable_UserBlockingPriority, Yr = c.unstable_NormalPriority, Gc = c.unstable_LowPriority, Ds = c.unstable_IdlePriority, Xr = null, Pt = null;
  function Yc(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Xr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : qc, Xc = Math.log, Zc = Math.LN2;
  function qc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Xc(e) / Zc | 0) | 0;
  }
  var Zr = 64, qr = 4194304;
  function sr(e) {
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
  function Jr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var d = u & ~l;
      d !== 0 ? r = sr(d) : (i &= u, i !== 0 && (r = sr(i)));
    } else u = n & ~l, u !== 0 ? r = sr(u) : i !== 0 && (r = sr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - St(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Jc(e, t) {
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
  function ed(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var u = 31 - St(i), d = 1 << u, h = l[u];
      h === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[u] = Jc(d, t)) : h <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function hi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Is() {
    var e = Zr;
    return Zr <<= 1, (Zr & 4194240) === 0 && (Zr = 64), e;
  }
  function mi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ar(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - St(t), e[t] = n;
  }
  function td(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - St(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function gi(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - St(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var xe = 0;
  function Rs(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Fs, vi, As, bs, $s, yi = !1, el = [], Qt = null, Kt = null, Gt = null, ur = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map(), Yt = [], nd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Os(e, t) {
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
        ur.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cr.delete(t.pointerId);
    }
  }
  function dr(e, t, n, r, l, i) {
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Er(t), t !== null && vi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function rd(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Qt = dr(Qt, e, t, n, r, l), !0;
      case "dragenter":
        return Kt = dr(Kt, e, t, n, r, l), !0;
      case "mouseover":
        return Gt = dr(Gt, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return ur.set(i, dr(ur.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, cr.set(i, dr(cr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Hs(e) {
    var t = mn(e.target);
    if (t !== null) {
      var n = hn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Cs(n), t !== null) {
            e.blockedOn = t, $s(e.priority, function() {
              As(n);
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
  function tl(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = wi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        si = r, n.target.dispatchEvent(r), si = null;
      } else return t = Er(n), t !== null && vi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Us(e, t, n) {
    tl(e) && n.delete(t);
  }
  function ld() {
    yi = !1, Qt !== null && tl(Qt) && (Qt = null), Kt !== null && tl(Kt) && (Kt = null), Gt !== null && tl(Gt) && (Gt = null), ur.forEach(Us), cr.forEach(Us);
  }
  function fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, yi || (yi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, ld)));
  }
  function pr(e) {
    function t(l) {
      return fr(l, e);
    }
    if (0 < el.length) {
      fr(el[0], e);
      for (var n = 1; n < el.length; n++) {
        var r = el[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Qt !== null && fr(Qt, e), Kt !== null && fr(Kt, e), Gt !== null && fr(Gt, e), ur.forEach(t), cr.forEach(t), n = 0; n < Yt.length; n++) r = Yt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) Hs(n), n.blockedOn === null && Yt.shift();
  }
  var Dn = we.ReactCurrentBatchConfig, nl = !0;
  function id(e, t, n, r) {
    var l = xe, i = Dn.transition;
    Dn.transition = null;
    try {
      xe = 1, xi(e, t, n, r);
    } finally {
      xe = l, Dn.transition = i;
    }
  }
  function od(e, t, n, r) {
    var l = xe, i = Dn.transition;
    Dn.transition = null;
    try {
      xe = 4, xi(e, t, n, r);
    } finally {
      xe = l, Dn.transition = i;
    }
  }
  function xi(e, t, n, r) {
    if (nl) {
      var l = wi(e, t, n, r);
      if (l === null) Ai(e, t, r, rl, n), Os(e, r);
      else if (rd(l, e, t, n, r)) r.stopPropagation();
      else if (Os(e, r), t & 4 && -1 < nd.indexOf(e)) {
        for (; l !== null; ) {
          var i = Er(l);
          if (i !== null && Fs(i), i = wi(e, t, n, r), i === null && Ai(e, t, r, rl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Ai(e, t, r, null, n);
    }
  }
  var rl = null;
  function wi(e, t, n, r) {
    if (rl = null, e = ai(r), e = mn(e), e !== null) if (t = hn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Cs(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return rl = e, null;
  }
  function Bs(e) {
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
        switch (Kc()) {
          case pi:
            return 1;
          case Ls:
            return 4;
          case Yr:
          case Gc:
            return 16;
          case Ds:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, ki = null, ll = null;
  function Ws() {
    if (ll) return ll;
    var e, t = ki, n = t.length, r, l = "value" in Xt ? Xt.value : Xt.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === l[i - r]; r++) ;
    return ll = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function il(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ol() {
    return !0;
  }
  function Vs() {
    return !1;
  }
  function st(e) {
    function t(n, r, l, i, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ol : Vs, this.isPropagationStopped = Vs, this;
    }
    return P(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ol);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ol);
    }, persist: function() {
    }, isPersistent: ol }), t;
  }
  var In = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Si = st(In), hr = P({}, In, { view: 0, detail: 0 }), sd = st(hr), ji, Ni, mr, sl = P({}, hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ci, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mr && (mr && e.type === "mousemove" ? (ji = e.screenX - mr.screenX, Ni = e.screenY - mr.screenY) : Ni = ji = 0, mr = e), ji);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ni;
  } }), Qs = st(sl), ad = P({}, sl, { dataTransfer: 0 }), ud = st(ad), cd = P({}, hr, { relatedTarget: 0 }), Ei = st(cd), dd = P({}, In, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), fd = st(dd), pd = P({}, In, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), hd = st(pd), md = P({}, In, { data: 0 }), Ks = st(md), gd = {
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
  }, vd = {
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
  }, yd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = yd[e]) ? !!t[e] : !1;
  }
  function Ci() {
    return xd;
  }
  var wd = P({}, hr, { key: function(e) {
    if (e.key) {
      var t = gd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ci, charCode: function(e) {
    return e.type === "keypress" ? il(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), kd = st(wd), Sd = P({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Gs = st(Sd), jd = P({}, hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ci }), Nd = st(jd), Ed = P({}, In, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Cd = st(Ed), _d = P({}, sl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), zd = st(_d), Td = [9, 13, 27, 32], _i = k && "CompositionEvent" in window, gr = null;
  k && "documentMode" in document && (gr = document.documentMode);
  var Pd = k && "TextEvent" in window && !gr, Ys = k && (!_i || gr && 8 < gr && 11 >= gr), Xs = " ", Zs = !1;
  function qs(e, t) {
    switch (e) {
      case "keyup":
        return Td.indexOf(t.keyCode) !== -1;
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
  function Js(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rn = !1;
  function Md(e, t) {
    switch (e) {
      case "compositionend":
        return Js(t);
      case "keypress":
        return t.which !== 32 ? null : (Zs = !0, Xs);
      case "textInput":
        return e = t.data, e === Xs && Zs ? null : e;
      default:
        return null;
    }
  }
  function Ld(e, t) {
    if (Rn) return e === "compositionend" || !_i && qs(e, t) ? (e = Ws(), ll = ki = Xt = null, Rn = !1, e) : null;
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
        return Ys && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Dd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function ea(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Dd[e.type] : t === "textarea";
  }
  function ta(e, t, n, r) {
    ks(r), t = fl(t, "onChange"), 0 < t.length && (n = new Si("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vr = null, yr = null;
  function Id(e) {
    xa(e, 0);
  }
  function al(e) {
    var t = On(e);
    if (Vt(t)) return e;
  }
  function Rd(e, t) {
    if (e === "change") return t;
  }
  var na = !1;
  if (k) {
    var zi;
    if (k) {
      var Ti = "oninput" in document;
      if (!Ti) {
        var ra = document.createElement("div");
        ra.setAttribute("oninput", "return;"), Ti = typeof ra.oninput == "function";
      }
      zi = Ti;
    } else zi = !1;
    na = zi && (!document.documentMode || 9 < document.documentMode);
  }
  function la() {
    vr && (vr.detachEvent("onpropertychange", ia), yr = vr = null);
  }
  function ia(e) {
    if (e.propertyName === "value" && al(yr)) {
      var t = [];
      ta(t, yr, e, ai(e)), Es(Id, t);
    }
  }
  function Fd(e, t, n) {
    e === "focusin" ? (la(), vr = t, yr = n, vr.attachEvent("onpropertychange", ia)) : e === "focusout" && la();
  }
  function Ad(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(yr);
  }
  function bd(e, t) {
    if (e === "click") return al(t);
  }
  function $d(e, t) {
    if (e === "input" || e === "change") return al(t);
  }
  function Od(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var jt = typeof Object.is == "function" ? Object.is : Od;
  function xr(e, t) {
    if (jt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!v.call(t, l) || !jt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function oa(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function sa(e, t) {
    var n = oa(e);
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
      n = oa(n);
    }
  }
  function aa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? aa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ua() {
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
  function Pi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Hd(e) {
    var t = ua(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && aa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Pi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = sa(n, i);
          var u = sa(
            n,
            r
          );
          l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Ud = k && "documentMode" in document && 11 >= document.documentMode, Fn = null, Mi = null, wr = null, Li = !1;
  function ca(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Li || Fn == null || Fn !== z(r) || (r = Fn, "selectionStart" in r && Pi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && xr(wr, r) || (wr = r, r = fl(Mi, "onSelect"), 0 < r.length && (t = new Si("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Fn)));
  }
  function ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var An = { animationend: ul("Animation", "AnimationEnd"), animationiteration: ul("Animation", "AnimationIteration"), animationstart: ul("Animation", "AnimationStart"), transitionend: ul("Transition", "TransitionEnd") }, Di = {}, da = {};
  k && (da = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function cl(e) {
    if (Di[e]) return Di[e];
    if (!An[e]) return e;
    var t = An[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in da) return Di[e] = t[n];
    return e;
  }
  var fa = cl("animationend"), pa = cl("animationiteration"), ha = cl("animationstart"), ma = cl("transitionend"), ga = /* @__PURE__ */ new Map(), va = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ga.set(e, t), m(t, [e]);
  }
  for (var Ii = 0; Ii < va.length; Ii++) {
    var Ri = va[Ii], Bd = Ri.toLowerCase(), Wd = Ri[0].toUpperCase() + Ri.slice(1);
    Zt(Bd, "on" + Wd);
  }
  Zt(fa, "onAnimationEnd"), Zt(pa, "onAnimationIteration"), Zt(ha, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(ma, "onTransitionEnd"), w("onMouseEnter", ["mouseout", "mouseover"]), w("onMouseLeave", ["mouseout", "mouseover"]), w("onPointerEnter", ["pointerout", "pointerover"]), w("onPointerLeave", ["pointerout", "pointerover"]), m("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), m("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), m("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), m("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), m("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), m("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vd = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
  function ya(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Bc(r, t, void 0, e), e.currentTarget = null;
  }
  function xa(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var d = r[u], h = d.instance, _ = d.currentTarget;
          if (d = d.listener, h !== i && l.isPropagationStopped()) break e;
          ya(l, d, _), i = h;
        }
        else for (u = 0; u < r.length; u++) {
          if (d = r[u], h = d.instance, _ = d.currentTarget, d = d.listener, h !== i && l.isPropagationStopped()) break e;
          ya(l, d, _), i = h;
        }
      }
    }
    if (Gr) throw e = fi, Gr = !1, fi = null, e;
  }
  function Ee(e, t) {
    var n = t[Bi];
    n === void 0 && (n = t[Bi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (wa(t, e, 2, !1), n.add(r));
  }
  function Fi(e, t, n) {
    var r = 0;
    t && (r |= 4), wa(n, e, r, t);
  }
  var dl = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[dl]) {
      e[dl] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (Vd.has(n) || Fi(n, !1, e), Fi(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[dl] || (t[dl] = !0, Fi("selectionchange", !1, t));
    }
  }
  function wa(e, t, n, r) {
    switch (Bs(t)) {
      case 1:
        var l = id;
        break;
      case 4:
        l = od;
        break;
      default:
        l = xi;
    }
    n = l.bind(null, t, n, e), l = void 0, !di || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Ai(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var d = r.stateNode.containerInfo;
        if (d === l || d.nodeType === 8 && d.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var h = u.tag;
          if ((h === 3 || h === 4) && (h = u.stateNode.containerInfo, h === l || h.nodeType === 8 && h.parentNode === l)) return;
          u = u.return;
        }
        for (; d !== null; ) {
          if (u = mn(d), u === null) return;
          if (h = u.tag, h === 5 || h === 6) {
            r = i = u;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    Es(function() {
      var _ = i, R = ai(n), F = [];
      e: {
        var I = ga.get(e);
        if (I !== void 0) {
          var B = Si, K = e;
          switch (e) {
            case "keypress":
              if (il(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = kd;
              break;
            case "focusin":
              K = "focus", B = Ei;
              break;
            case "focusout":
              K = "blur", B = Ei;
              break;
            case "beforeblur":
            case "afterblur":
              B = Ei;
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
              B = Qs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = ud;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Nd;
              break;
            case fa:
            case pa:
            case ha:
              B = fd;
              break;
            case ma:
              B = Cd;
              break;
            case "scroll":
              B = sd;
              break;
            case "wheel":
              B = zd;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = hd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Gs;
          }
          var Y = (t & 4) !== 0, Ae = !Y && e === "scroll", S = Y ? I !== null ? I + "Capture" : null : I;
          Y = [];
          for (var y = _, N; y !== null; ) {
            N = y;
            var A = N.stateNode;
            if (N.tag === 5 && A !== null && (N = A, S !== null && (A = lr(y, S), A != null && Y.push(jr(y, A, N)))), Ae) break;
            y = y.return;
          }
          0 < Y.length && (I = new B(I, K, null, n, R), F.push({ event: I, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", I && n !== si && (K = n.relatedTarget || n.fromElement) && (mn(K) || K[Ft])) break e;
          if ((B || I) && (I = R.window === R ? R : (I = R.ownerDocument) ? I.defaultView || I.parentWindow : window, B ? (K = n.relatedTarget || n.toElement, B = _, K = K ? mn(K) : null, K !== null && (Ae = hn(K), K !== Ae || K.tag !== 5 && K.tag !== 6) && (K = null)) : (B = null, K = _), B !== K)) {
            if (Y = Qs, A = "onMouseLeave", S = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (Y = Gs, A = "onPointerLeave", S = "onPointerEnter", y = "pointer"), Ae = B == null ? I : On(B), N = K == null ? I : On(K), I = new Y(A, y + "leave", B, n, R), I.target = Ae, I.relatedTarget = N, A = null, mn(R) === _ && (Y = new Y(S, y + "enter", K, n, R), Y.target = N, Y.relatedTarget = Ae, A = Y), Ae = A, B && K) t: {
              for (Y = B, S = K, y = 0, N = Y; N; N = bn(N)) y++;
              for (N = 0, A = S; A; A = bn(A)) N++;
              for (; 0 < y - N; ) Y = bn(Y), y--;
              for (; 0 < N - y; ) S = bn(S), N--;
              for (; y--; ) {
                if (Y === S || S !== null && Y === S.alternate) break t;
                Y = bn(Y), S = bn(S);
              }
              Y = null;
            }
            else Y = null;
            B !== null && ka(F, I, B, Y, !1), K !== null && Ae !== null && ka(F, Ae, K, Y, !0);
          }
        }
        e: {
          if (I = _ ? On(_) : window, B = I.nodeName && I.nodeName.toLowerCase(), B === "select" || B === "input" && I.type === "file") var X = Rd;
          else if (ea(I)) if (na) X = $d;
          else {
            X = Ad;
            var ee = Fd;
          }
          else (B = I.nodeName) && B.toLowerCase() === "input" && (I.type === "checkbox" || I.type === "radio") && (X = bd);
          if (X && (X = X(e, _))) {
            ta(F, X, n, R);
            break e;
          }
          ee && ee(e, I, _), e === "focusout" && (ee = I._wrapperState) && ee.controlled && I.type === "number" && Rt(I, "number", I.value);
        }
        switch (ee = _ ? On(_) : window, e) {
          case "focusin":
            (ea(ee) || ee.contentEditable === "true") && (Fn = ee, Mi = _, wr = null);
            break;
          case "focusout":
            wr = Mi = Fn = null;
            break;
          case "mousedown":
            Li = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Li = !1, ca(F, n, R);
            break;
          case "selectionchange":
            if (Ud) break;
          case "keydown":
          case "keyup":
            ca(F, n, R);
        }
        var te;
        if (_i) e: {
          switch (e) {
            case "compositionstart":
              var ie = "onCompositionStart";
              break e;
            case "compositionend":
              ie = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ie = "onCompositionUpdate";
              break e;
          }
          ie = void 0;
        }
        else Rn ? qs(e, n) && (ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ie = "onCompositionStart");
        ie && (Ys && n.locale !== "ko" && (Rn || ie !== "onCompositionStart" ? ie === "onCompositionEnd" && Rn && (te = Ws()) : (Xt = R, ki = "value" in Xt ? Xt.value : Xt.textContent, Rn = !0)), ee = fl(_, ie), 0 < ee.length && (ie = new Ks(ie, e, null, n, R), F.push({ event: ie, listeners: ee }), te ? ie.data = te : (te = Js(n), te !== null && (ie.data = te)))), (te = Pd ? Md(e, n) : Ld(e, n)) && (_ = fl(_, "onBeforeInput"), 0 < _.length && (R = new Ks("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: _ }), R.data = te));
      }
      xa(F, t);
    });
  }
  function jr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function fl(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, i = l.stateNode;
      l.tag === 5 && i !== null && (l = i, i = lr(e, n), i != null && r.unshift(jr(e, i, l)), i = lr(e, t), i != null && r.push(jr(e, i, l))), e = e.return;
    }
    return r;
  }
  function bn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ka(e, t, n, r, l) {
    for (var i = t._reactName, u = []; n !== null && n !== r; ) {
      var d = n, h = d.alternate, _ = d.stateNode;
      if (h !== null && h === r) break;
      d.tag === 5 && _ !== null && (d = _, l ? (h = lr(n, i), h != null && u.unshift(jr(n, h, d))) : l || (h = lr(n, i), h != null && u.push(jr(n, h, d)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Qd = /\r\n?/g, Kd = /\u0000|\uFFFD/g;
  function Sa(e) {
    return (typeof e == "string" ? e : "" + e).replace(Qd, `
`).replace(Kd, "");
  }
  function pl(e, t, n) {
    if (t = Sa(t), Sa(e) !== t && n) throw Error(s(425));
  }
  function hl() {
  }
  var bi = null, $i = null;
  function Oi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hi = typeof setTimeout == "function" ? setTimeout : void 0, Gd = typeof clearTimeout == "function" ? clearTimeout : void 0, ja = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : typeof ja < "u" ? function(e) {
    return ja.resolve(null).then(e).catch(Xd);
  } : Hi;
  function Xd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ui(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), pr(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    pr(t);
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
  function Na(e) {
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
  var $n = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + $n, Nr = "__reactProps$" + $n, Ft = "__reactContainer$" + $n, Bi = "__reactEvents$" + $n, Zd = "__reactListeners$" + $n, qd = "__reactHandles$" + $n;
  function mn(e) {
    var t = e[Mt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Mt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Na(e); e !== null; ) {
          if (n = e[Mt]) return n;
          e = Na(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Er(e) {
    return e = e[Mt] || e[Ft], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function On(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function ml(e) {
    return e[Nr] || null;
  }
  var Wi = [], Hn = -1;
  function Jt(e) {
    return { current: e };
  }
  function Ce(e) {
    0 > Hn || (e.current = Wi[Hn], Wi[Hn] = null, Hn--);
  }
  function je(e, t) {
    Hn++, Wi[Hn] = e.current, e.current = t;
  }
  var en = {}, Ge = Jt(en), tt = Jt(!1), gn = en;
  function Un(e, t) {
    var n = e.type.contextTypes;
    if (!n) return en;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, i;
    for (i in n) l[i] = t[i];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function nt(e) {
    return e = e.childContextTypes, e != null;
  }
  function gl() {
    Ce(tt), Ce(Ge);
  }
  function Ea(e, t, n) {
    if (Ge.current !== en) throw Error(s(168));
    je(Ge, t), je(tt, n);
  }
  function Ca(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ce(e) || "Unknown", l));
    return P({}, n, r);
  }
  function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, gn = Ge.current, je(Ge, e), je(tt, tt.current), !0;
  }
  function _a(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Ca(e, t, gn), r.__reactInternalMemoizedMergedChildContext = e, Ce(tt), Ce(Ge), je(Ge, e)) : Ce(tt), je(tt, n);
  }
  var At = null, yl = !1, Vi = !1;
  function za(e) {
    At === null ? At = [e] : At.push(e);
  }
  function Jd(e) {
    yl = !0, za(e);
  }
  function tn() {
    if (!Vi && At !== null) {
      Vi = !0;
      var e = 0, t = xe;
      try {
        var n = At;
        for (xe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        At = null, yl = !1;
      } catch (l) {
        throw At !== null && (At = At.slice(e + 1)), Ps(pi, tn), l;
      } finally {
        xe = t, Vi = !1;
      }
    }
    return null;
  }
  var Bn = [], Wn = 0, xl = null, wl = 0, ht = [], mt = 0, vn = null, bt = 1, $t = "";
  function yn(e, t) {
    Bn[Wn++] = wl, Bn[Wn++] = xl, xl = e, wl = t;
  }
  function Ta(e, t, n) {
    ht[mt++] = bt, ht[mt++] = $t, ht[mt++] = vn, vn = e;
    var r = bt;
    e = $t;
    var l = 32 - St(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - St(t) + l;
    if (30 < i) {
      var u = l - l % 5;
      i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, bt = 1 << 32 - St(t) + l | n << l | r, $t = i + e;
    } else bt = 1 << i | n << l | r, $t = e;
  }
  function Qi(e) {
    e.return !== null && (yn(e, 1), Ta(e, 1, 0));
  }
  function Ki(e) {
    for (; e === xl; ) xl = Bn[--Wn], Bn[Wn] = null, wl = Bn[--Wn], Bn[Wn] = null;
    for (; e === vn; ) vn = ht[--mt], ht[mt] = null, $t = ht[--mt], ht[mt] = null, bt = ht[--mt], ht[mt] = null;
  }
  var at = null, ut = null, Te = !1, Nt = null;
  function Pa(e, t) {
    var n = xt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ma(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, at = e, ut = qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, at = e, ut = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = vn !== null ? { id: bt, overflow: $t } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = xt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, at = e, ut = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Gi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Yi(e) {
    if (Te) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Ma(e, t)) {
          if (Gi(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = at;
          t && Ma(e, t) ? Pa(r, n) : (e.flags = e.flags & -4097 | 2, Te = !1, at = e);
        }
      } else {
        if (Gi(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Te = !1, at = e;
      }
    }
  }
  function La(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    at = e;
  }
  function kl(e) {
    if (e !== at) return !1;
    if (!Te) return La(e), Te = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Oi(e.type, e.memoizedProps)), t && (t = ut)) {
      if (Gi(e)) throw Da(), Error(s(418));
      for (; t; ) Pa(e, t), t = qt(t.nextSibling);
    }
    if (La(e), e.tag === 13) {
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
    } else ut = at ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Da() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Vn() {
    ut = at = null, Te = !1;
  }
  function Xi(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var ef = we.ReactCurrentBatchConfig;
  function Cr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(u) {
          var d = l.refs;
          u === null ? delete d[i] : d[i] = u;
        }, t._stringRef = i, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function Sl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Ia(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ra(e) {
    function t(S, y) {
      if (e) {
        var N = S.deletions;
        N === null ? (S.deletions = [y], S.flags |= 16) : N.push(y);
      }
    }
    function n(S, y) {
      if (!e) return null;
      for (; y !== null; ) t(S, y), y = y.sibling;
      return null;
    }
    function r(S, y) {
      for (S = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? S.set(y.key, y) : S.set(y.index, y), y = y.sibling;
      return S;
    }
    function l(S, y) {
      return S = cn(S, y), S.index = 0, S.sibling = null, S;
    }
    function i(S, y, N) {
      return S.index = N, e ? (N = S.alternate, N !== null ? (N = N.index, N < y ? (S.flags |= 2, y) : N) : (S.flags |= 2, y)) : (S.flags |= 1048576, y);
    }
    function u(S) {
      return e && S.alternate === null && (S.flags |= 2), S;
    }
    function d(S, y, N, A) {
      return y === null || y.tag !== 6 ? (y = Uo(N, S.mode, A), y.return = S, y) : (y = l(y, N), y.return = S, y);
    }
    function h(S, y, N, A) {
      var X = N.type;
      return X === ue ? R(S, y, N.props.children, A, N.key) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === ze && Ia(X) === y.type) ? (A = l(y, N.props), A.ref = Cr(S, y, N), A.return = S, A) : (A = Ql(N.type, N.key, N.props, null, S.mode, A), A.ref = Cr(S, y, N), A.return = S, A);
    }
    function _(S, y, N, A) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== N.containerInfo || y.stateNode.implementation !== N.implementation ? (y = Bo(N, S.mode, A), y.return = S, y) : (y = l(y, N.children || []), y.return = S, y);
    }
    function R(S, y, N, A, X) {
      return y === null || y.tag !== 7 ? (y = Cn(N, S.mode, A, X), y.return = S, y) : (y = l(y, N), y.return = S, y);
    }
    function F(S, y, N) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = Uo("" + y, S.mode, N), y.return = S, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case De:
            return N = Ql(y.type, y.key, y.props, null, S.mode, N), N.ref = Cr(S, null, y), N.return = S, N;
          case he:
            return y = Bo(y, S.mode, N), y.return = S, y;
          case ze:
            var A = y._init;
            return F(S, A(y._payload), N);
        }
        if (tr(y) || C(y)) return y = Cn(y, S.mode, N, null), y.return = S, y;
        Sl(S, y);
      }
      return null;
    }
    function I(S, y, N, A) {
      var X = y !== null ? y.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number") return X !== null ? null : d(S, y, "" + N, A);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case De:
            return N.key === X ? h(S, y, N, A) : null;
          case he:
            return N.key === X ? _(S, y, N, A) : null;
          case ze:
            return X = N._init, I(
              S,
              y,
              X(N._payload),
              A
            );
        }
        if (tr(N) || C(N)) return X !== null ? null : R(S, y, N, A, null);
        Sl(S, N);
      }
      return null;
    }
    function B(S, y, N, A, X) {
      if (typeof A == "string" && A !== "" || typeof A == "number") return S = S.get(N) || null, d(y, S, "" + A, X);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case De:
            return S = S.get(A.key === null ? N : A.key) || null, h(y, S, A, X);
          case he:
            return S = S.get(A.key === null ? N : A.key) || null, _(y, S, A, X);
          case ze:
            var ee = A._init;
            return B(S, y, N, ee(A._payload), X);
        }
        if (tr(A) || C(A)) return S = S.get(N) || null, R(y, S, A, X, null);
        Sl(y, A);
      }
      return null;
    }
    function K(S, y, N, A) {
      for (var X = null, ee = null, te = y, ie = y = 0, We = null; te !== null && ie < N.length; ie++) {
        te.index > ie ? (We = te, te = null) : We = te.sibling;
        var me = I(S, te, N[ie], A);
        if (me === null) {
          te === null && (te = We);
          break;
        }
        e && te && me.alternate === null && t(S, te), y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me, te = We;
      }
      if (ie === N.length) return n(S, te), Te && yn(S, ie), X;
      if (te === null) {
        for (; ie < N.length; ie++) te = F(S, N[ie], A), te !== null && (y = i(te, y, ie), ee === null ? X = te : ee.sibling = te, ee = te);
        return Te && yn(S, ie), X;
      }
      for (te = r(S, te); ie < N.length; ie++) We = B(te, S, ie, N[ie], A), We !== null && (e && We.alternate !== null && te.delete(We.key === null ? ie : We.key), y = i(We, y, ie), ee === null ? X = We : ee.sibling = We, ee = We);
      return e && te.forEach(function(dn) {
        return t(S, dn);
      }), Te && yn(S, ie), X;
    }
    function Y(S, y, N, A) {
      var X = C(N);
      if (typeof X != "function") throw Error(s(150));
      if (N = X.call(N), N == null) throw Error(s(151));
      for (var ee = X = null, te = y, ie = y = 0, We = null, me = N.next(); te !== null && !me.done; ie++, me = N.next()) {
        te.index > ie ? (We = te, te = null) : We = te.sibling;
        var dn = I(S, te, me.value, A);
        if (dn === null) {
          te === null && (te = We);
          break;
        }
        e && te && dn.alternate === null && t(S, te), y = i(dn, y, ie), ee === null ? X = dn : ee.sibling = dn, ee = dn, te = We;
      }
      if (me.done) return n(
        S,
        te
      ), Te && yn(S, ie), X;
      if (te === null) {
        for (; !me.done; ie++, me = N.next()) me = F(S, me.value, A), me !== null && (y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me);
        return Te && yn(S, ie), X;
      }
      for (te = r(S, te); !me.done; ie++, me = N.next()) me = B(te, S, ie, me.value, A), me !== null && (e && me.alternate !== null && te.delete(me.key === null ? ie : me.key), y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me);
      return e && te.forEach(function(If) {
        return t(S, If);
      }), Te && yn(S, ie), X;
    }
    function Ae(S, y, N, A) {
      if (typeof N == "object" && N !== null && N.type === ue && N.key === null && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case De:
            e: {
              for (var X = N.key, ee = y; ee !== null; ) {
                if (ee.key === X) {
                  if (X = N.type, X === ue) {
                    if (ee.tag === 7) {
                      n(S, ee.sibling), y = l(ee, N.props.children), y.return = S, S = y;
                      break e;
                    }
                  } else if (ee.elementType === X || typeof X == "object" && X !== null && X.$$typeof === ze && Ia(X) === ee.type) {
                    n(S, ee.sibling), y = l(ee, N.props), y.ref = Cr(S, ee, N), y.return = S, S = y;
                    break e;
                  }
                  n(S, ee);
                  break;
                } else t(S, ee);
                ee = ee.sibling;
              }
              N.type === ue ? (y = Cn(N.props.children, S.mode, A, N.key), y.return = S, S = y) : (A = Ql(N.type, N.key, N.props, null, S.mode, A), A.ref = Cr(S, y, N), A.return = S, S = A);
            }
            return u(S);
          case he:
            e: {
              for (ee = N.key; y !== null; ) {
                if (y.key === ee) if (y.tag === 4 && y.stateNode.containerInfo === N.containerInfo && y.stateNode.implementation === N.implementation) {
                  n(S, y.sibling), y = l(y, N.children || []), y.return = S, S = y;
                  break e;
                } else {
                  n(S, y);
                  break;
                }
                else t(S, y);
                y = y.sibling;
              }
              y = Bo(N, S.mode, A), y.return = S, S = y;
            }
            return u(S);
          case ze:
            return ee = N._init, Ae(S, y, ee(N._payload), A);
        }
        if (tr(N)) return K(S, y, N, A);
        if (C(N)) return Y(S, y, N, A);
        Sl(S, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" ? (N = "" + N, y !== null && y.tag === 6 ? (n(S, y.sibling), y = l(y, N), y.return = S, S = y) : (n(S, y), y = Uo(N, S.mode, A), y.return = S, S = y), u(S)) : n(S, y);
    }
    return Ae;
  }
  var Qn = Ra(!0), Fa = Ra(!1), jl = Jt(null), Nl = null, Kn = null, Zi = null;
  function qi() {
    Zi = Kn = Nl = null;
  }
  function Ji(e) {
    var t = jl.current;
    Ce(jl), e._currentValue = t;
  }
  function eo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Gn(e, t) {
    Nl = e, Zi = Kn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (rt = !0), e.firstContext = null);
  }
  function gt(e) {
    var t = e._currentValue;
    if (Zi !== e) if (e = { context: e, memoizedValue: t, next: null }, Kn === null) {
      if (Nl === null) throw Error(s(308));
      Kn = e, Nl.dependencies = { lanes: 0, firstContext: e };
    } else Kn = Kn.next = e;
    return t;
  }
  var xn = null;
  function to(e) {
    xn === null ? xn = [e] : xn.push(e);
  }
  function Aa(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, to(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ot(e, r);
  }
  function Ot(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nn = !1;
  function no(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function ba(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ht(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function rn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (pe & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ot(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, to(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ot(e, n);
  }
  function El(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, gi(e, n);
    }
  }
  function $a(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          i === null ? l = i = u : i = i.next = u, n = n.next;
        } while (n !== null);
        i === null ? l = i = t : i = i.next = t;
      } else l = i = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Cl(e, t, n, r) {
    var l = e.updateQueue;
    nn = !1;
    var i = l.firstBaseUpdate, u = l.lastBaseUpdate, d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var h = d, _ = h.next;
      h.next = null, u === null ? i = _ : u.next = _, u = h;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, d = R.lastBaseUpdate, d !== u && (d === null ? R.firstBaseUpdate = _ : d.next = _, R.lastBaseUpdate = h));
    }
    if (i !== null) {
      var F = l.baseState;
      u = 0, R = _ = h = null, d = i;
      do {
        var I = d.lane, B = d.eventTime;
        if ((r & I) === I) {
          R !== null && (R = R.next = {
            eventTime: B,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var K = e, Y = d;
            switch (I = t, B = n, Y.tag) {
              case 1:
                if (K = Y.payload, typeof K == "function") {
                  F = K.call(B, F, I);
                  break e;
                }
                F = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = Y.payload, I = typeof K == "function" ? K.call(B, F, I) : K, I == null) break e;
                F = P({}, F, I);
                break e;
              case 2:
                nn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, I = l.effects, I === null ? l.effects = [d] : I.push(d));
        } else B = { eventTime: B, lane: I, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, R === null ? (_ = R = B, h = F) : R = R.next = B, u |= I;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          I = d, d = I.next, I.next = null, l.lastBaseUpdate = I, l.shared.pending = null;
        }
      } while (!0);
      if (R === null && (h = F), l.baseState = h, l.firstBaseUpdate = _, l.lastBaseUpdate = R, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          u |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Sn |= u, e.lanes = u, e.memoizedState = F;
    }
  }
  function Oa(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(s(191, l));
        l.call(r);
      }
    }
  }
  var _r = {}, Lt = Jt(_r), zr = Jt(_r), Tr = Jt(_r);
  function wn(e) {
    if (e === _r) throw Error(s(174));
    return e;
  }
  function ro(e, t) {
    switch (je(Tr, t), je(zr, e), je(Lt, _r), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : li(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = li(t, e);
    }
    Ce(Lt), je(Lt, t);
  }
  function Yn() {
    Ce(Lt), Ce(zr), Ce(Tr);
  }
  function Ha(e) {
    wn(Tr.current);
    var t = wn(Lt.current), n = li(t, e.type);
    t !== n && (je(zr, e), je(Lt, n));
  }
  function lo(e) {
    zr.current === e && (Ce(Lt), Ce(zr));
  }
  var Me = Jt(0);
  function _l(e) {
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
  var io = [];
  function oo() {
    for (var e = 0; e < io.length; e++) io[e]._workInProgressVersionPrimary = null;
    io.length = 0;
  }
  var zl = we.ReactCurrentDispatcher, so = we.ReactCurrentBatchConfig, kn = 0, Le = null, Oe = null, Ue = null, Tl = !1, Pr = !1, Mr = 0, tf = 0;
  function Ye() {
    throw Error(s(321));
  }
  function ao(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!jt(e[n], t[n])) return !1;
    return !0;
  }
  function uo(e, t, n, r, l, i) {
    if (kn = i, Le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zl.current = e === null || e.memoizedState === null ? of : sf, e = n(r, l), Pr) {
      i = 0;
      do {
        if (Pr = !1, Mr = 0, 25 <= i) throw Error(s(301));
        i += 1, Ue = Oe = null, t.updateQueue = null, zl.current = af, e = n(r, l);
      } while (Pr);
    }
    if (zl.current = Ll, t = Oe !== null && Oe.next !== null, kn = 0, Ue = Oe = Le = null, Tl = !1, t) throw Error(s(300));
    return e;
  }
  function co() {
    var e = Mr !== 0;
    return Mr = 0, e;
  }
  function Dt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ue === null ? Le.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function vt() {
    if (Oe === null) {
      var e = Le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Oe.next;
    var t = Ue === null ? Le.memoizedState : Ue.next;
    if (t !== null) Ue = t, Oe = e;
    else {
      if (e === null) throw Error(s(310));
      Oe = e, e = { memoizedState: Oe.memoizedState, baseState: Oe.baseState, baseQueue: Oe.baseQueue, queue: Oe.queue, next: null }, Ue === null ? Le.memoizedState = Ue = e : Ue = Ue.next = e;
    }
    return Ue;
  }
  function Lr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function fo(e) {
    var t = vt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = Oe, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = i.next, i.next = u;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var d = u = null, h = null, _ = i;
      do {
        var R = _.lane;
        if ((kn & R) === R) h !== null && (h = h.next = { lane: 0, action: _.action, hasEagerState: _.hasEagerState, eagerState: _.eagerState, next: null }), r = _.hasEagerState ? _.eagerState : e(r, _.action);
        else {
          var F = {
            lane: R,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          };
          h === null ? (d = h = F, u = r) : h = h.next = F, Le.lanes |= R, Sn |= R;
        }
        _ = _.next;
      } while (_ !== null && _ !== i);
      h === null ? u = r : h.next = d, jt(r, t.memoizedState) || (rt = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = h, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Le.lanes |= i, Sn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function po(e) {
    var t = vt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, i = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var u = l = l.next;
      do
        i = e(i, u.action), u = u.next;
      while (u !== l);
      jt(i, t.memoizedState) || (rt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function Ua() {
  }
  function Ba(e, t) {
    var n = Le, r = vt(), l = t(), i = !jt(r.memoizedState, l);
    if (i && (r.memoizedState = l, rt = !0), r = r.queue, ho(Qa.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ue !== null && Ue.memoizedState.tag & 1) {
      if (n.flags |= 2048, Dr(9, Va.bind(null, n, r, l, t), void 0, null), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Wa(n, t, l);
    }
    return l;
  }
  function Wa(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Va(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Ka(t) && Ga(e);
  }
  function Qa(e, t, n) {
    return n(function() {
      Ka(t) && Ga(e);
    });
  }
  function Ka(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !jt(e, n);
    } catch {
      return !0;
    }
  }
  function Ga(e) {
    var t = Ot(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Ya(e) {
    var t = Dt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Lr, lastRenderedState: e }, t.queue = e, e = e.dispatch = lf.bind(null, Le, e), [t.memoizedState, e];
  }
  function Dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Xa() {
    return vt().memoizedState;
  }
  function Pl(e, t, n, r) {
    var l = Dt();
    Le.flags |= e, l.memoizedState = Dr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ml(e, t, n, r) {
    var l = vt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (Oe !== null) {
      var u = Oe.memoizedState;
      if (i = u.destroy, r !== null && ao(r, u.deps)) {
        l.memoizedState = Dr(t, n, i, r);
        return;
      }
    }
    Le.flags |= e, l.memoizedState = Dr(1 | t, n, i, r);
  }
  function Za(e, t) {
    return Pl(8390656, 8, e, t);
  }
  function ho(e, t) {
    return Ml(2048, 8, e, t);
  }
  function qa(e, t) {
    return Ml(4, 2, e, t);
  }
  function Ja(e, t) {
    return Ml(4, 4, e, t);
  }
  function eu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function tu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ml(4, 4, eu.bind(null, t, e), n);
  }
  function mo() {
  }
  function nu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function ru(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function lu(e, t, n) {
    return (kn & 21) === 0 ? (e.baseState && (e.baseState = !1, rt = !0), e.memoizedState = n) : (jt(n, t) || (n = Is(), Le.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function nf(e, t) {
    var n = xe;
    xe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = so.transition;
    so.transition = {};
    try {
      e(!1), t();
    } finally {
      xe = n, so.transition = r;
    }
  }
  function iu() {
    return vt().memoizedState;
  }
  function rf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, ou(e)) su(t, n);
    else if (n = Aa(e, t, n, r), n !== null) {
      var l = Je();
      zt(n, e, r, l), au(n, t, r);
    }
  }
  function lf(e, t, n) {
    var r = an(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (ou(e)) su(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var u = t.lastRenderedState, d = i(u, n);
        if (l.hasEagerState = !0, l.eagerState = d, jt(d, u)) {
          var h = t.interleaved;
          h === null ? (l.next = l, to(t)) : (l.next = h.next, h.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Aa(e, t, l, r), n !== null && (l = Je(), zt(n, e, r, l), au(n, t, r));
    }
  }
  function ou(e) {
    var t = e.alternate;
    return e === Le || t !== null && t === Le;
  }
  function su(e, t) {
    Pr = Tl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function au(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, gi(e, n);
    }
  }
  var Ll = { readContext: gt, useCallback: Ye, useContext: Ye, useEffect: Ye, useImperativeHandle: Ye, useInsertionEffect: Ye, useLayoutEffect: Ye, useMemo: Ye, useReducer: Ye, useRef: Ye, useState: Ye, useDebugValue: Ye, useDeferredValue: Ye, useTransition: Ye, useMutableSource: Ye, useSyncExternalStore: Ye, useId: Ye, unstable_isNewReconciler: !1 }, of = { readContext: gt, useCallback: function(e, t) {
    return Dt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: gt, useEffect: Za, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Pl(
      4194308,
      4,
      eu.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Pl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Pl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Dt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Dt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = rf.bind(null, Le, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Dt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ya, useDebugValue: mo, useDeferredValue: function(e) {
    return Dt().memoizedState = e;
  }, useTransition: function() {
    var e = Ya(!1), t = e[0];
    return e = nf.bind(null, e[1]), Dt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Le, l = Dt();
    if (Te) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Wa(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Za(Qa.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Dr(9, Va.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Dt(), t = Be.identifierPrefix;
    if (Te) {
      var n = $t, r = bt;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Mr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = tf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, sf = {
    readContext: gt,
    useCallback: nu,
    useContext: gt,
    useEffect: ho,
    useImperativeHandle: tu,
    useInsertionEffect: qa,
    useLayoutEffect: Ja,
    useMemo: ru,
    useReducer: fo,
    useRef: Xa,
    useState: function() {
      return fo(Lr);
    },
    useDebugValue: mo,
    useDeferredValue: function(e) {
      var t = vt();
      return lu(t, Oe.memoizedState, e);
    },
    useTransition: function() {
      var e = fo(Lr)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ua,
    useSyncExternalStore: Ba,
    useId: iu,
    unstable_isNewReconciler: !1
  }, af = { readContext: gt, useCallback: nu, useContext: gt, useEffect: ho, useImperativeHandle: tu, useInsertionEffect: qa, useLayoutEffect: Ja, useMemo: ru, useReducer: po, useRef: Xa, useState: function() {
    return po(Lr);
  }, useDebugValue: mo, useDeferredValue: function(e) {
    var t = vt();
    return Oe === null ? t.memoizedState = e : lu(t, Oe.memoizedState, e);
  }, useTransition: function() {
    var e = po(Lr)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: Ua, useSyncExternalStore: Ba, useId: iu, unstable_isNewReconciler: !1 };
  function Et(e, t) {
    if (e && e.defaultProps) {
      t = P({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function go(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : P({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Dl = { isMounted: function(e) {
    return (e = e._reactInternals) ? hn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Je(), l = an(e), i = Ht(r, l);
    i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (zt(t, e, l, r), El(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Je(), l = an(e), i = Ht(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (zt(t, e, l, r), El(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Je(), r = an(e), l = Ht(n, r);
    l.tag = 2, t != null && (l.callback = t), t = rn(e, l, r), t !== null && (zt(t, e, r, n), El(t, e, r));
  } };
  function uu(e, t, n, r, l, i, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(l, i) : !0;
  }
  function cu(e, t, n) {
    var r = !1, l = en, i = t.contextType;
    return typeof i == "object" && i !== null ? i = gt(i) : (l = nt(t) ? gn : Ge.current, r = t.contextTypes, i = (r = r != null) ? Un(e, l) : en), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function du(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Dl.enqueueReplaceState(t, t.state, null);
  }
  function vo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, no(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = gt(i) : (i = nt(t) ? gn : Ge.current, l.context = Un(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (go(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Dl.enqueueReplaceState(l, l.state, null), Cl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xn(e, t) {
    try {
      var n = "", r = t;
      do
        n += re(r), r = r.return;
      while (r);
      var l = n;
    } catch (i) {
      l = `
Error generating stack: ` + i.message + `
` + i.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function yo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function xo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var uf = typeof WeakMap == "function" ? WeakMap : Map;
  function fu(e, t, n) {
    n = Ht(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ol || (Ol = !0, Io = r), xo(e, t);
    }, n;
  }
  function pu(e, t, n) {
    n = Ht(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        xo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      xo(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function hu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new uf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = jf.bind(null, e, t, n), t.then(e, e));
  }
  function mu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function gu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ht(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var cf = we.ReactCurrentOwner, rt = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? Fa(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function vu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Gn(t, l), r = uo(e, t, n, r, i, l), n = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (Te && n && Qi(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function yu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Ho(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, xu(e, t, i, r, l)) : (e = Ql(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var u = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xr, n(u, r) && e.ref === t.ref) return Ut(e, t, l);
    }
    return t.flags |= 1, e = cn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function xu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (xr(i, r) && e.ref === t.ref) if (rt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (rt = !0);
      else return t.lanes = e.lanes, Ut(e, t, l);
    }
    return wo(e, t, n, r, l);
  }
  function wu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, je(qn, ct), ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, je(qn, ct), ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, je(qn, ct), ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, je(qn, ct), ct |= r;
    return qe(e, t, l, n), t.child;
  }
  function ku(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function wo(e, t, n, r, l) {
    var i = nt(n) ? gn : Ge.current;
    return i = Un(t, i), Gn(t, l), n = uo(e, t, n, r, i, l), r = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (Te && r && Qi(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function Su(e, t, n, r, l) {
    if (nt(n)) {
      var i = !0;
      vl(t);
    } else i = !1;
    if (Gn(t, l), t.stateNode === null) Rl(e, t), cu(t, n, r), vo(t, n, r, l), r = !0;
    else if (e === null) {
      var u = t.stateNode, d = t.memoizedProps;
      u.props = d;
      var h = u.context, _ = n.contextType;
      typeof _ == "object" && _ !== null ? _ = gt(_) : (_ = nt(n) ? gn : Ge.current, _ = Un(t, _));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== r || h !== _) && du(t, u, r, _), nn = !1;
      var I = t.memoizedState;
      u.state = I, Cl(t, r, u, l), h = t.memoizedState, d !== r || I !== h || tt.current || nn ? (typeof R == "function" && (go(t, n, R, r), h = t.memoizedState), (d = nn || uu(t, n, d, r, I, h, _)) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = h), u.props = r, u.state = h, u.context = _, r = d) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, ba(e, t), d = t.memoizedProps, _ = t.type === t.elementType ? d : Et(t.type, d), u.props = _, F = t.pendingProps, I = u.context, h = n.contextType, typeof h == "object" && h !== null ? h = gt(h) : (h = nt(n) ? gn : Ge.current, h = Un(t, h));
      var B = n.getDerivedStateFromProps;
      (R = typeof B == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== F || I !== h) && du(t, u, r, h), nn = !1, I = t.memoizedState, u.state = I, Cl(t, r, u, l);
      var K = t.memoizedState;
      d !== F || I !== K || tt.current || nn ? (typeof B == "function" && (go(t, n, B, r), K = t.memoizedState), (_ = nn || uu(t, n, _, r, I, K, h) || !1) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, K, h), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, K, h)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), u.props = r, u.state = K, u.context = h, r = _) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && I === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && I === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ko(e, t, n, r, i, l);
  }
  function ko(e, t, n, r, l, i) {
    ku(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && _a(t, n, !1), Ut(e, t, i);
    r = t.stateNode, cf.current = t;
    var d = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Qn(t, e.child, null, i), t.child = Qn(t, null, d, i)) : qe(e, t, d, i), t.memoizedState = r.state, l && _a(t, n, !0), t.child;
  }
  function ju(e) {
    var t = e.stateNode;
    t.pendingContext ? Ea(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ea(e, t.context, !1), ro(e, t.containerInfo);
  }
  function Nu(e, t, n, r, l) {
    return Vn(), Xi(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var So = { dehydrated: null, treeContext: null, retryLane: 0 };
  function jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Eu(e, t, n) {
    var r = t.pendingProps, l = Me.current, i = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), je(Me, l & 1), e === null)
      return Yi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = Kl(u, r, 0, null), e = Cn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = jo(n), t.memoizedState = So, e) : No(t, u));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return df(e, t, u, r, d, l, n);
    if (i) {
      i = r.fallback, u = t.mode, l = e.child, d = l.sibling;
      var h = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = h, t.deletions = null) : (r = cn(l, h), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = cn(d, i) : (i = Cn(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? jo(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = So, r;
    }
    return i = e.child, e = i.sibling, r = cn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function No(e, t) {
    return t = Kl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Il(e, t, n, r) {
    return r !== null && Xi(r), Qn(t, e.child, null, n), e = No(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function df(e, t, n, r, l, i, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = yo(Error(s(422))), Il(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Kl({ mode: "visible", children: r.children }, l, 0, null), i = Cn(i, l, u, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Qn(t, e.child, null, u), t.child.memoizedState = jo(u), t.memoizedState = So, i);
    if ((t.mode & 1) === 0) return Il(e, t, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(s(419)), r = yo(i, r, void 0), Il(e, t, u, r);
    }
    if (d = (u & e.childLanes) !== 0, rt || d) {
      if (r = Be, r !== null) {
        switch (u & -u) {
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
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Ot(e, l), zt(r, e, l, -1));
      }
      return Oo(), r = yo(Error(s(421))), Il(e, t, u, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Nf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ut = qt(l.nextSibling), at = t, Te = !0, Nt = null, e !== null && (ht[mt++] = bt, ht[mt++] = $t, ht[mt++] = vn, bt = e.id, $t = e.overflow, vn = t), t = No(t, r.children), t.flags |= 4096, t);
  }
  function Cu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), eo(e.return, t, n);
  }
  function Eo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function _u(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (qe(e, t, r.children, n), r = Me.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Cu(e, n, t);
        else if (e.tag === 19) Cu(e, n, t);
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
    if (je(Me, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && _l(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Eo(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && _l(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Eo(t, !0, n, null, i);
        break;
      case "together":
        Eo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Rl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Ut(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = cn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function ff(e, t, n) {
    switch (t.tag) {
      case 3:
        ju(t), Vn();
        break;
      case 5:
        Ha(t);
        break;
      case 1:
        nt(t.type) && vl(t);
        break;
      case 4:
        ro(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        je(jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (je(Me, Me.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Eu(e, t, n) : (je(Me, Me.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
        je(Me, Me.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return _u(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), je(Me, Me.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, wu(e, t, n);
    }
    return Ut(e, t, n);
  }
  var zu, Co, Tu, Pu;
  zu = function(e, t) {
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
  }, Co = function() {
  }, Tu = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, wn(Lt.current);
      var i = null;
      switch (n) {
        case "input":
          l = O(e, l), r = O(e, r), i = [];
          break;
        case "select":
          l = P({}, l, { value: void 0 }), r = P({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = ri(e, l), r = ri(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = hl);
      }
      ii(n, r);
      var u;
      n = null;
      for (_ in l) if (!r.hasOwnProperty(_) && l.hasOwnProperty(_) && l[_] != null) if (_ === "style") {
        var d = l[_];
        for (u in d) d.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else _ !== "dangerouslySetInnerHTML" && _ !== "children" && _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (p.hasOwnProperty(_) ? i || (i = []) : (i = i || []).push(_, null));
      for (_ in r) {
        var h = r[_];
        if (d = l != null ? l[_] : void 0, r.hasOwnProperty(_) && h !== d && (h != null || d != null)) if (_ === "style") if (d) {
          for (u in d) !d.hasOwnProperty(u) || h && h.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in h) h.hasOwnProperty(u) && d[u] !== h[u] && (n || (n = {}), n[u] = h[u]);
        } else n || (i || (i = []), i.push(
          _,
          n
        )), n = h;
        else _ === "dangerouslySetInnerHTML" ? (h = h ? h.__html : void 0, d = d ? d.__html : void 0, h != null && d !== h && (i = i || []).push(_, h)) : _ === "children" ? typeof h != "string" && typeof h != "number" || (i = i || []).push(_, "" + h) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && (p.hasOwnProperty(_) ? (h != null && _ === "onScroll" && Ee("scroll", e), i || d === h || (i = [])) : (i = i || []).push(_, h));
      }
      n && (i = i || []).push("style", n);
      var _ = i;
      (t.updateQueue = _) && (t.flags |= 4);
    }
  }, Pu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Ir(e, t) {
    if (!Te) switch (e.tailMode) {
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
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function pf(e, t, n) {
    var r = t.pendingProps;
    switch (Ki(t), t.tag) {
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
        return Xe(t), null;
      case 1:
        return nt(t.type) && gl(), Xe(t), null;
      case 3:
        return r = t.stateNode, Yn(), Ce(tt), Ce(Ge), oo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Ao(Nt), Nt = null))), Co(e, t), Xe(t), null;
      case 5:
        lo(t);
        var l = wn(Tr.current);
        if (n = t.type, e !== null && t.stateNode != null) Tu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Xe(t), null;
          }
          if (e = wn(Lt.current), kl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Mt] = t, r[Nr] = i, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                Ee("cancel", r), Ee("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ee("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < kr.length; l++) Ee(kr[l], r);
                break;
              case "source":
                Ee("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ee(
                  "error",
                  r
                ), Ee("load", r);
                break;
              case "details":
                Ee("toggle", r);
                break;
              case "input":
                de(r, i), Ee("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Ee("invalid", r);
                break;
              case "textarea":
                ps(r, i), Ee("invalid", r);
            }
            ii(n, i), l = null;
            for (var u in i) if (i.hasOwnProperty(u)) {
              var d = i[u];
              u === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && pl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && pl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : p.hasOwnProperty(u) && d != null && u === "onScroll" && Ee("scroll", r);
            }
            switch (n) {
              case "input":
                et(r), pt(r, i, !0);
                break;
              case "textarea":
                et(r), ms(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = hl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = gs(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Mt] = t, e[Nr] = r, zu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = oi(n, r), n) {
                case "dialog":
                  Ee("cancel", e), Ee("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ee("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < kr.length; l++) Ee(kr[l], e);
                  l = r;
                  break;
                case "source":
                  Ee("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ee(
                    "error",
                    e
                  ), Ee("load", e), l = r;
                  break;
                case "details":
                  Ee("toggle", e), l = r;
                  break;
                case "input":
                  de(e, r), l = O(e, r), Ee("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = P({}, r, { value: void 0 }), Ee("invalid", e);
                  break;
                case "textarea":
                  ps(e, r), l = ri(e, r), Ee("invalid", e);
                  break;
                default:
                  l = r;
              }
              ii(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var h = d[i];
                i === "style" ? xs(e, h) : i === "dangerouslySetInnerHTML" ? (h = h ? h.__html : void 0, h != null && vs(e, h)) : i === "children" ? typeof h == "string" ? (n !== "textarea" || h !== "") && nr(e, h) : typeof h == "number" && nr(e, "" + h) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (p.hasOwnProperty(i) ? h != null && i === "onScroll" && Ee("scroll", e) : h != null && ke(e, i, h, u));
              }
              switch (n) {
                case "input":
                  et(e), pt(e, r, !1);
                  break;
                case "textarea":
                  et(e), ms(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + q(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Pn(e, !!r.multiple, i, !1) : r.defaultValue != null && Pn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = hl);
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
        return Xe(t), null;
      case 6:
        if (e && t.stateNode != null) Pu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = wn(Tr.current), wn(Lt.current), kl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Mt] = t, (i = r.nodeValue !== n) && (e = at, e !== null)) switch (e.tag) {
              case 3:
                pl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && pl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Mt] = t, t.stateNode = r;
        }
        return Xe(t), null;
      case 13:
        if (Ce(Me), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Te && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Da(), Vn(), t.flags |= 98560, i = !1;
          else if (i = kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Mt] = t;
            } else Vn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else Nt !== null && (Ao(Nt), Nt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Me.current & 1) !== 0 ? He === 0 && (He = 3) : Oo())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Yn(), Co(e, t), e === null && Sr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Ji(t.type._context), Xe(t), null;
      case 17:
        return nt(t.type) && gl(), Xe(t), null;
      case 19:
        if (Ce(Me), i = t.memoizedState, i === null) return Xe(t), null;
        if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) Ir(i, !1);
        else {
          if (He !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = _l(e), u !== null) {
              for (t.flags |= 128, Ir(i, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return je(Me, Me.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Fe() > Jn && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = _l(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ir(i, !0), i.tail === null && i.tailMode === "hidden" && !u.alternate && !Te) return Xe(t), null;
          } else 2 * Fe() - i.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
          i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Fe(), t.sibling = null, n = Me.current, je(Me, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return $o(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ct & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function hf(e, t) {
    switch (Ki(t), t.tag) {
      case 1:
        return nt(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(), Ce(tt), Ce(Ge), oo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return lo(t), null;
      case 13:
        if (Ce(Me), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ce(Me), null;
      case 4:
        return Yn(), null;
      case 10:
        return Ji(t.type._context), null;
      case 22:
      case 23:
        return $o(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Fl = !1, Ze = !1, mf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Re(e, t, r);
    }
    else n.current = null;
  }
  function _o(e, t, n) {
    try {
      n();
    } catch (r) {
      Re(e, t, r);
    }
  }
  var Mu = !1;
  function gf(e, t) {
    if (bi = nl, e = ua(), Pi(e)) {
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
          var u = 0, d = -1, h = -1, _ = 0, R = 0, F = e, I = null;
          t: for (; ; ) {
            for (var B; F !== n || l !== 0 && F.nodeType !== 3 || (d = u + l), F !== i || r !== 0 && F.nodeType !== 3 || (h = u + r), F.nodeType === 3 && (u += F.nodeValue.length), (B = F.firstChild) !== null; )
              I = F, F = B;
            for (; ; ) {
              if (F === e) break t;
              if (I === n && ++_ === l && (d = u), I === i && ++R === r && (h = u), (B = F.nextSibling) !== null) break;
              F = I, I = F.parentNode;
            }
            F = B;
          }
          n = d === -1 || h === -1 ? null : { start: d, end: h };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for ($i = { focusedElem: e, selectionRange: n }, nl = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
    else for (; V !== null; ) {
      t = V;
      try {
        var K = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (K !== null) {
              var Y = K.memoizedProps, Ae = K.memoizedState, S = t.stateNode, y = S.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Et(t.type, Y), Ae);
              S.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var N = t.stateNode.containerInfo;
            N.nodeType === 1 ? N.textContent = "" : N.nodeType === 9 && N.documentElement && N.removeChild(N.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (A) {
        Re(t, t.return, A);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return K = Mu, Mu = !1, K;
  }
  function Rr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && _o(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function Al(e, t) {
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
  function zo(e) {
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
  function Lu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Lu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[Nr], delete t[Bi], delete t[Zd], delete t[qd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Du(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Iu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Du(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function To(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = hl));
    else if (r !== 4 && (e = e.child, e !== null)) for (To(e, t, n), e = e.sibling; e !== null; ) To(e, t, n), e = e.sibling;
  }
  function Po(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Po(e, t, n), e = e.sibling; e !== null; ) Po(e, t, n), e = e.sibling;
  }
  var Ve = null, Ct = !1;
  function ln(e, t, n) {
    for (n = n.child; n !== null; ) Ru(e, t, n), n = n.sibling;
  }
  function Ru(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(Xr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ze || Zn(n, t);
      case 6:
        var r = Ve, l = Ct;
        Ve = null, ln(e, t, n), Ve = r, Ct = l, Ve !== null && (Ct ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ve.removeChild(n.stateNode));
        break;
      case 18:
        Ve !== null && (Ct ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? Ui(e.parentNode, n) : e.nodeType === 1 && Ui(e, n), pr(e)) : Ui(Ve, n.stateNode));
        break;
      case 4:
        r = Ve, l = Ct, Ve = n.stateNode.containerInfo, Ct = !0, ln(e, t, n), Ve = r, Ct = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, u = i.destroy;
            i = i.tag, u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && _o(n, t, u), l = l.next;
          } while (l !== r);
        }
        ln(e, t, n);
        break;
      case 1:
        if (!Ze && (Zn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (d) {
          Re(n, t, d);
        }
        ln(e, t, n);
        break;
      case 21:
        ln(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ze = (r = Ze) || n.memoizedState !== null, ln(e, t, n), Ze = r) : ln(e, t, n);
        break;
      default:
        ln(e, t, n);
    }
  }
  function Fu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new mf()), t.forEach(function(r) {
        var l = Ef.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, u = t, d = u;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 5:
              Ve = d.stateNode, Ct = !1;
              break e;
            case 3:
              Ve = d.stateNode.containerInfo, Ct = !0;
              break e;
            case 4:
              Ve = d.stateNode.containerInfo, Ct = !0;
              break e;
          }
          d = d.return;
        }
        if (Ve === null) throw Error(s(160));
        Ru(i, u, l), Ve = null, Ct = !1;
        var h = l.alternate;
        h !== null && (h.return = null), l.return = null;
      } catch (_) {
        Re(l, t, _);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Au(t, e), t = t.sibling;
  }
  function Au(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), It(e), r & 4) {
          try {
            Rr(3, e, e.return), Al(3, e);
          } catch (Y) {
            Re(e, e.return, Y);
          }
          try {
            Rr(5, e, e.return);
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 1:
        _t(t, e), It(e), r & 512 && n !== null && Zn(n, n.return);
        break;
      case 5:
        if (_t(t, e), It(e), r & 512 && n !== null && Zn(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            nr(l, "");
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, d = e.type, h = e.updateQueue;
          if (e.updateQueue = null, h !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Se(l, i), oi(d, u);
            var _ = oi(d, i);
            for (u = 0; u < h.length; u += 2) {
              var R = h[u], F = h[u + 1];
              R === "style" ? xs(l, F) : R === "dangerouslySetInnerHTML" ? vs(l, F) : R === "children" ? nr(l, F) : ke(l, R, F, _);
            }
            switch (d) {
              case "input":
                fe(l, i);
                break;
              case "textarea":
                hs(l, i);
                break;
              case "select":
                var I = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var B = i.value;
                B != null ? Pn(l, !!i.multiple, B, !1) : I !== !!i.multiple && (i.defaultValue != null ? Pn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Pn(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Nr] = i;
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 6:
        if (_t(t, e), It(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (Y) {
            Re(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (_t(t, e), It(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          pr(t.containerInfo);
        } catch (Y) {
          Re(e, e.return, Y);
        }
        break;
      case 4:
        _t(t, e), It(e);
        break;
      case 13:
        _t(t, e), It(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Do = Fe())), r & 4 && Fu(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (_ = Ze) || R, _t(t, e), Ze = _) : _t(t, e), It(e), r & 8192) {
          if (_ = e.memoizedState !== null, (e.stateNode.isHidden = _) && !R && (e.mode & 1) !== 0) for (V = e, R = e.child; R !== null; ) {
            for (F = V = R; V !== null; ) {
              switch (I = V, B = I.child, I.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Rr(4, I, I.return);
                  break;
                case 1:
                  Zn(I, I.return);
                  var K = I.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    r = I, n = I.return;
                    try {
                      t = r, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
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
                    Ou(F);
                    continue;
                  }
              }
              B !== null ? (B.return = I, V = B) : Ou(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  l = F.stateNode, _ ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = F.stateNode, h = F.memoizedProps.style, u = h != null && h.hasOwnProperty("display") ? h.display : null, d.style.display = ys("display", u));
                } catch (Y) {
                  Re(e, e.return, Y);
                }
              }
            } else if (F.tag === 6) {
              if (R === null) try {
                F.stateNode.nodeValue = _ ? "" : F.memoizedProps;
              } catch (Y) {
                Re(e, e.return, Y);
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
        _t(t, e), It(e), r & 4 && Fu(e);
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
            if (Du(n)) {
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
            r.flags & 32 && (nr(l, ""), r.flags &= -33);
            var i = Iu(e);
            Po(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, d = Iu(e);
            To(e, d, u);
            break;
          default:
            throw Error(s(161));
        }
      } catch (h) {
        Re(e, e.return, h);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function vf(e, t, n) {
    V = e, bu(e);
  }
  function bu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var l = V, i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || Fl;
        if (!u) {
          var d = l.alternate, h = d !== null && d.memoizedState !== null || Ze;
          d = Fl;
          var _ = Ze;
          if (Fl = u, (Ze = h) && !_) for (V = l; V !== null; ) u = V, h = u.child, u.tag === 22 && u.memoizedState !== null ? Hu(l) : h !== null ? (h.return = u, V = h) : Hu(l);
          for (; i !== null; ) V = i, bu(i), i = i.sibling;
          V = l, Fl = d, Ze = _;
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
              Ze || Al(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ze) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : Et(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var i = t.updateQueue;
              i !== null && Oa(t, i, r);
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
                Oa(t, u, n);
              }
              break;
            case 5:
              var d = t.stateNode;
              if (n === null && t.flags & 4) {
                n = d;
                var h = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    h.autoFocus && n.focus();
                    break;
                  case "img":
                    h.src && (n.src = h.src);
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
                var _ = t.alternate;
                if (_ !== null) {
                  var R = _.memoizedState;
                  if (R !== null) {
                    var F = R.dehydrated;
                    F !== null && pr(F);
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
          Ze || t.flags & 512 && zo(t);
        } catch (I) {
          Re(t, t.return, I);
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
  function Ou(e) {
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
  function Hu(e) {
    for (; V !== null; ) {
      var t = V;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Al(4, t);
            } catch (h) {
              Re(t, n, h);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (h) {
                Re(t, l, h);
              }
            }
            var i = t.return;
            try {
              zo(t);
            } catch (h) {
              Re(t, i, h);
            }
            break;
          case 5:
            var u = t.return;
            try {
              zo(t);
            } catch (h) {
              Re(t, u, h);
            }
        }
      } catch (h) {
        Re(t, t.return, h);
      }
      if (t === e) {
        V = null;
        break;
      }
      var d = t.sibling;
      if (d !== null) {
        d.return = t.return, V = d;
        break;
      }
      V = t.return;
    }
  }
  var yf = Math.ceil, bl = we.ReactCurrentDispatcher, Mo = we.ReactCurrentOwner, yt = we.ReactCurrentBatchConfig, pe = 0, Be = null, be = null, Qe = 0, ct = 0, qn = Jt(0), He = 0, Fr = null, Sn = 0, $l = 0, Lo = 0, Ar = null, lt = null, Do = 0, Jn = 1 / 0, Bt = null, Ol = !1, Io = null, on = null, Hl = !1, sn = null, Ul = 0, br = 0, Ro = null, Bl = -1, Wl = 0;
  function Je() {
    return (pe & 6) !== 0 ? Fe() : Bl !== -1 ? Bl : Bl = Fe();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && Qe !== 0 ? Qe & -Qe : ef.transition !== null ? (Wl === 0 && (Wl = Is()), Wl) : (e = xe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Bs(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < br) throw br = 0, Ro = null, Error(s(185));
    ar(e, n, r), ((pe & 2) === 0 || e !== Be) && (e === Be && ((pe & 2) === 0 && ($l |= n), He === 4 && un(e, Qe)), it(e, r), n === 1 && pe === 0 && (t.mode & 1) === 0 && (Jn = Fe() + 500, yl && tn()));
  }
  function it(e, t) {
    var n = e.callbackNode;
    ed(e, t);
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Ms(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ms(n), t === 1) e.tag === 0 ? Jd(Bu.bind(null, e)) : za(Bu.bind(null, e)), Yd(function() {
        (pe & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Rs(r)) {
          case 1:
            n = pi;
            break;
          case 4:
            n = Ls;
            break;
          case 16:
            n = Yr;
            break;
          case 536870912:
            n = Ds;
            break;
          default:
            n = Yr;
        }
        n = Zu(n, Uu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Uu(e, t) {
    if (Bl = -1, Wl = 0, (pe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Vl(e, r);
    else {
      t = r;
      var l = pe;
      pe |= 2;
      var i = Vu();
      (Be !== e || Qe !== t) && (Bt = null, Jn = Fe() + 500, Nn(e, t));
      do
        try {
          kf();
          break;
        } catch (d) {
          Wu(e, d);
        }
      while (!0);
      qi(), bl.current = i, pe = l, be !== null ? t = 0 : (Be = null, Qe = 0, t = He);
    }
    if (t !== 0) {
      if (t === 2 && (l = hi(e), l !== 0 && (r = l, t = Fo(e, l))), t === 1) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
      if (t === 6) un(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !xf(l) && (t = Vl(e, r), t === 2 && (i = hi(e), i !== 0 && (r = i, t = Fo(e, i))), t === 1)) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            En(e, lt, Bt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Do + 500 - Fe(), 10 < t)) {
              if (Jr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Je(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Hi(En.bind(null, e, lt, Bt), t);
              break;
            }
            En(e, lt, Bt);
            break;
          case 4:
            if (un(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - St(r);
              i = 1 << u, u = t[u], u > l && (l = u), r &= ~i;
            }
            if (r = l, r = Fe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * yf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Hi(En.bind(null, e, lt, Bt), r);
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
    return it(e, Fe()), e.callbackNode === n ? Uu.bind(null, e) : null;
  }
  function Fo(e, t) {
    var n = Ar;
    return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Vl(e, t), e !== 2 && (t = lt, lt = n, t !== null && Ao(t)), e;
  }
  function Ao(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function xf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], i = l.getSnapshot;
          l = l.value;
          try {
            if (!jt(i(), l)) return !1;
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
    for (t &= ~Lo, t &= ~$l, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - St(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Bu(e) {
    if ((pe & 6) !== 0) throw Error(s(327));
    er();
    var t = Jr(e, 0);
    if ((t & 1) === 0) return it(e, Fe()), null;
    var n = Vl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = hi(e);
      r !== 0 && (t = r, n = Fo(e, r));
    }
    if (n === 1) throw n = Fr, Nn(e, 0), un(e, t), it(e, Fe()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), it(e, Fe()), null;
  }
  function bo(e, t) {
    var n = pe;
    pe |= 1;
    try {
      return e(t);
    } finally {
      pe = n, pe === 0 && (Jn = Fe() + 500, yl && tn());
    }
  }
  function jn(e) {
    sn !== null && sn.tag === 0 && (pe & 6) === 0 && er();
    var t = pe;
    pe |= 1;
    var n = yt.transition, r = xe;
    try {
      if (yt.transition = null, xe = 1, e) return e();
    } finally {
      xe = r, yt.transition = n, pe = t, (pe & 6) === 0 && tn();
    }
  }
  function $o() {
    ct = qn.current, Ce(qn);
  }
  function Nn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Gd(n)), be !== null) for (n = be.return; n !== null; ) {
      var r = n;
      switch (Ki(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && gl();
          break;
        case 3:
          Yn(), Ce(tt), Ce(Ge), oo();
          break;
        case 5:
          lo(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          Ce(Me);
          break;
        case 19:
          Ce(Me);
          break;
        case 10:
          Ji(r.type._context);
          break;
        case 22:
        case 23:
          $o();
      }
      n = n.return;
    }
    if (Be = e, be = e = cn(e.current, null), Qe = ct = t, He = 0, Fr = null, Lo = $l = Sn = 0, lt = Ar = null, xn !== null) {
      for (t = 0; t < xn.length; t++) if (n = xn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var u = i.next;
          i.next = l, r.next = u;
        }
        n.pending = r;
      }
      xn = null;
    }
    return e;
  }
  function Wu(e, t) {
    do {
      var n = be;
      try {
        if (qi(), zl.current = Ll, Tl) {
          for (var r = Le.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Tl = !1;
        }
        if (kn = 0, Ue = Oe = Le = null, Pr = !1, Mr = 0, Mo.current = null, n === null || n.return === null) {
          He = 1, Fr = t, be = null;
          break;
        }
        e: {
          var i = e, u = n.return, d = n, h = t;
          if (t = Qe, d.flags |= 32768, h !== null && typeof h == "object" && typeof h.then == "function") {
            var _ = h, R = d, F = R.tag;
            if ((R.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var I = R.alternate;
              I ? (R.updateQueue = I.updateQueue, R.memoizedState = I.memoizedState, R.lanes = I.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var B = mu(u);
            if (B !== null) {
              B.flags &= -257, gu(B, u, d, i, t), B.mode & 1 && hu(i, _, t), t = B, h = _;
              var K = t.updateQueue;
              if (K === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(h), t.updateQueue = Y;
              } else K.add(h);
              break e;
            } else {
              if ((t & 1) === 0) {
                hu(i, _, t), Oo();
                break e;
              }
              h = Error(s(426));
            }
          } else if (Te && d.mode & 1) {
            var Ae = mu(u);
            if (Ae !== null) {
              (Ae.flags & 65536) === 0 && (Ae.flags |= 256), gu(Ae, u, d, i, t), Xi(Xn(h, d));
              break e;
            }
          }
          i = h = Xn(h, d), He !== 4 && (He = 2), Ar === null ? Ar = [i] : Ar.push(i), i = u;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var S = fu(i, h, t);
                $a(i, S);
                break e;
              case 1:
                d = h;
                var y = i.type, N = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || N !== null && typeof N.componentDidCatch == "function" && (on === null || !on.has(N)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var A = pu(i, d, t);
                  $a(i, A);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Ku(n);
      } catch (X) {
        t = X, be === n && n !== null && (be = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Vu() {
    var e = bl.current;
    return bl.current = Ll, e === null ? Ll : e;
  }
  function Oo() {
    (He === 0 || He === 3 || He === 2) && (He = 4), Be === null || (Sn & 268435455) === 0 && ($l & 268435455) === 0 || un(Be, Qe);
  }
  function Vl(e, t) {
    var n = pe;
    pe |= 2;
    var r = Vu();
    (Be !== e || Qe !== t) && (Bt = null, Nn(e, t));
    do
      try {
        wf();
        break;
      } catch (l) {
        Wu(e, l);
      }
    while (!0);
    if (qi(), pe = n, bl.current = r, be !== null) throw Error(s(261));
    return Be = null, Qe = 0, He;
  }
  function wf() {
    for (; be !== null; ) Qu(be);
  }
  function kf() {
    for (; be !== null && !Vc(); ) Qu(be);
  }
  function Qu(e) {
    var t = Xu(e.alternate, e, ct);
    e.memoizedProps = e.pendingProps, t === null ? Ku(e) : be = t, Mo.current = null;
  }
  function Ku(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = pf(n, t, ct), n !== null) {
          be = n;
          return;
        }
      } else {
        if (n = hf(n, t), n !== null) {
          n.flags &= 32767, be = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          He = 6, be = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        be = t;
        return;
      }
      be = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function En(e, t, n) {
    var r = xe, l = yt.transition;
    try {
      yt.transition = null, xe = 1, Sf(e, t, n, r);
    } finally {
      yt.transition = l, xe = r;
    }
    return null;
  }
  function Sf(e, t, n, r) {
    do
      er();
    while (sn !== null);
    if ((pe & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (td(e, i), e === Be && (be = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Hl || (Hl = !0, Zu(Yr, function() {
      return er(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = yt.transition, yt.transition = null;
      var u = xe;
      xe = 1;
      var d = pe;
      pe |= 4, Mo.current = null, gf(e, n), Au(n, e), Hd($i), nl = !!bi, $i = bi = null, e.current = n, vf(n), Qc(), pe = d, xe = u, yt.transition = i;
    } else e.current = n;
    if (Hl && (Hl = !1, sn = e, Ul = l), i = e.pendingLanes, i === 0 && (on = null), Yc(n.stateNode), it(e, Fe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Ol) throw Ol = !1, e = Io, Io = null, e;
    return (Ul & 1) !== 0 && e.tag !== 0 && er(), i = e.pendingLanes, (i & 1) !== 0 ? e === Ro ? br++ : (br = 0, Ro = e) : br = 0, tn(), null;
  }
  function er() {
    if (sn !== null) {
      var e = Rs(Ul), t = yt.transition, n = xe;
      try {
        if (yt.transition = null, xe = 16 > e ? 16 : e, sn === null) var r = !1;
        else {
          if (e = sn, sn = null, Ul = 0, (pe & 6) !== 0) throw Error(s(331));
          var l = pe;
          for (pe |= 4, V = e.current; V !== null; ) {
            var i = V, u = i.child;
            if ((V.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var h = 0; h < d.length; h++) {
                  var _ = d[h];
                  for (V = _; V !== null; ) {
                    var R = V;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Rr(8, R, i);
                    }
                    var F = R.child;
                    if (F !== null) F.return = R, V = F;
                    else for (; V !== null; ) {
                      R = V;
                      var I = R.sibling, B = R.return;
                      if (Lu(R), R === _) {
                        V = null;
                        break;
                      }
                      if (I !== null) {
                        I.return = B, V = I;
                        break;
                      }
                      V = B;
                    }
                  }
                }
                var K = i.alternate;
                if (K !== null) {
                  var Y = K.child;
                  if (Y !== null) {
                    K.child = null;
                    do {
                      var Ae = Y.sibling;
                      Y.sibling = null, Y = Ae;
                    } while (Y !== null);
                  }
                }
                V = i;
              }
            }
            if ((i.subtreeFlags & 2064) !== 0 && u !== null) u.return = i, V = u;
            else e: for (; V !== null; ) {
              if (i = V, (i.flags & 2048) !== 0) switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  Rr(9, i, i.return);
              }
              var S = i.sibling;
              if (S !== null) {
                S.return = i.return, V = S;
                break e;
              }
              V = i.return;
            }
          }
          var y = e.current;
          for (V = y; V !== null; ) {
            u = V;
            var N = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && N !== null) N.return = u, V = N;
            else e: for (u = y; V !== null; ) {
              if (d = V, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Al(9, d);
                }
              } catch (X) {
                Re(d, d.return, X);
              }
              if (d === u) {
                V = null;
                break e;
              }
              var A = d.sibling;
              if (A !== null) {
                A.return = d.return, V = A;
                break e;
              }
              V = d.return;
            }
          }
          if (pe = l, tn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(Xr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        xe = n, yt.transition = t;
      }
    }
    return !1;
  }
  function Gu(e, t, n) {
    t = Xn(n, t), t = fu(e, t, 1), e = rn(e, t, 1), t = Je(), e !== null && (ar(e, 1, t), it(e, t));
  }
  function Re(e, t, n) {
    if (e.tag === 3) Gu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Gu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Xn(n, e), e = pu(t, e, 1), t = rn(t, e, 1), e = Je(), t !== null && (ar(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function jf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (He === 4 || He === 3 && (Qe & 130023424) === Qe && 500 > Fe() - Do ? Nn(e, 0) : Lo |= n), it(e, t);
  }
  function Yu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qr, qr <<= 1, (qr & 130023424) === 0 && (qr = 4194304)));
    var n = Je();
    e = Ot(e, t), e !== null && (ar(e, t, n), it(e, n));
  }
  function Nf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Yu(e, n);
  }
  function Ef(e, t) {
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
    r !== null && r.delete(t), Yu(e, n);
  }
  var Xu;
  Xu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || tt.current) rt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return rt = !1, ff(e, t, n);
      rt = (e.flags & 131072) !== 0;
    }
    else rt = !1, Te && (t.flags & 1048576) !== 0 && Ta(t, wl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Rl(e, t), e = t.pendingProps;
        var l = Un(t, Ge.current);
        Gn(t, n), l = uo(null, t, r, e, l, n);
        var i = co();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, nt(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, no(t), l.updater = Dl, t.stateNode = l, l._reactInternals = t, vo(t, r, e, n), t = ko(null, t, r, !0, i, n)) : (t.tag = 0, Te && i && Qi(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Rl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = _f(r), e = Et(r, e), l) {
            case 0:
              t = wo(null, t, r, e, n);
              break e;
            case 1:
              t = Su(null, t, r, e, n);
              break e;
            case 11:
              t = vu(null, t, r, e, n);
              break e;
            case 14:
              t = yu(null, t, r, Et(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), wo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Su(e, t, r, l, n);
      case 3:
        e: {
          if (ju(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, ba(e, t), Cl(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Xn(Error(s(423)), t), t = Nu(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Xn(Error(s(424)), t), t = Nu(e, t, r, n, l);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), at = t, Te = !0, Nt = null, n = Fa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Vn(), r === l) {
              t = Ut(e, t, n);
              break e;
            }
            qe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ha(t), e === null && Yi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, Oi(r, l) ? u = null : i !== null && Oi(r, i) && (t.flags |= 32), ku(e, t), qe(e, t, u, n), t.child;
      case 6:
        return e === null && Yi(t), null;
      case 13:
        return Eu(e, t, n);
      case 4:
        return ro(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : qe(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), vu(e, t, r, l, n);
      case 7:
        return qe(e, t, t.pendingProps, n), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, u = l.value, je(jl, r._currentValue), r._currentValue = u, i !== null) if (jt(i.value, u)) {
            if (i.children === l.children && !tt.current) {
              t = Ut(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var d = i.dependencies;
            if (d !== null) {
              u = i.child;
              for (var h = d.firstContext; h !== null; ) {
                if (h.context === r) {
                  if (i.tag === 1) {
                    h = Ht(-1, n & -n), h.tag = 2;
                    var _ = i.updateQueue;
                    if (_ !== null) {
                      _ = _.shared;
                      var R = _.pending;
                      R === null ? h.next = h : (h.next = R.next, R.next = h), _.pending = h;
                    }
                  }
                  i.lanes |= n, h = i.alternate, h !== null && (h.lanes |= n), eo(
                    i.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                h = h.next;
              }
            } else if (i.tag === 10) u = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (u = i.return, u === null) throw Error(s(341));
              u.lanes |= n, d = u.alternate, d !== null && (d.lanes |= n), eo(u, n, t), u = i.sibling;
            } else u = i.child;
            if (u !== null) u.return = i;
            else for (u = i; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (i = u.sibling, i !== null) {
                i.return = u.return, u = i;
                break;
              }
              u = u.return;
            }
            i = u;
          }
          qe(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Gn(t, n), l = gt(l), r = r(l), t.flags |= 1, qe(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Et(r, t.pendingProps), l = Et(r.type, l), yu(e, t, r, l, n);
      case 15:
        return xu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Rl(e, t), t.tag = 1, nt(r) ? (e = !0, vl(t)) : e = !1, Gn(t, n), cu(t, r, l), vo(t, r, l, n), ko(null, t, r, !0, e, n);
      case 19:
        return _u(e, t, n);
      case 22:
        return wu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Zu(e, t) {
    return Ps(e, t);
  }
  function Cf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, n, r) {
    return new Cf(e, t, n, r);
  }
  function Ho(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function _f(e) {
    if (typeof e == "function") return Ho(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === W) return 11;
      if (e === $e) return 14;
    }
    return 2;
  }
  function cn(e, t) {
    var n = e.alternate;
    return n === null ? (n = xt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ql(e, t, n, r, l, i) {
    var u = 2;
    if (r = e, typeof e == "function") Ho(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ue:
        return Cn(n.children, l, i, t);
      case Ie:
        u = 8, l |= 8;
        break;
      case se:
        return e = xt(12, n, t, l | 2), e.elementType = se, e.lanes = i, e;
      case ne:
        return e = xt(13, n, t, l), e.elementType = ne, e.lanes = i, e;
      case ve:
        return e = xt(19, n, t, l), e.elementType = ve, e.lanes = i, e;
      case ye:
        return Kl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            u = 10;
            break e;
          case G:
            u = 9;
            break e;
          case W:
            u = 11;
            break e;
          case $e:
            u = 14;
            break e;
          case ze:
            u = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = xt(u, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
  }
  function Cn(e, t, n, r) {
    return e = xt(7, e, r, t), e.lanes = n, e;
  }
  function Kl(e, t, n, r) {
    return e = xt(22, e, r, t), e.elementType = ye, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Uo(e, t, n) {
    return e = xt(6, e, null, t), e.lanes = n, e;
  }
  function Bo(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function zf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mi(0), this.expirationTimes = mi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Wo(e, t, n, r, l, i, u, d, h) {
    return e = new zf(e, t, n, d, h), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = xt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, no(i), e;
  }
  function Tf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: he, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function qu(e) {
    if (!e) return en;
    e = e._reactInternals;
    e: {
      if (hn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (nt(t.type)) {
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
      if (nt(n)) return Ca(e, n, t);
    }
    return t;
  }
  function Ju(e, t, n, r, l, i, u, d, h) {
    return e = Wo(n, r, !0, e, l, i, u, d, h), e.context = qu(null), n = e.current, r = Je(), l = an(n), i = Ht(r, l), i.callback = t ?? null, rn(n, i, l), e.current.lanes = l, ar(e, l, r), it(e, r), e;
  }
  function Gl(e, t, n, r) {
    var l = t.current, i = Je(), u = an(l);
    return n = qu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ht(i, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, u), e !== null && (zt(e, l, u, i), El(e, l, u)), u;
  }
  function Yl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function ec(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Vo(e, t) {
    ec(e, t), (e = e.alternate) && ec(e, t);
  }
  function Pf() {
    return null;
  }
  var tc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Qo(e) {
    this._internalRoot = e;
  }
  Xl.prototype.render = Qo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Gl(e, t, null, null);
  }, Xl.prototype.unmount = Qo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      jn(function() {
        Gl(null, e, null, null);
      }), t[Ft] = null;
    }
  };
  function Xl(e) {
    this._internalRoot = e;
  }
  Xl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = bs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
      Yt.splice(n, 0, e), n === 0 && Hs(e);
    }
  };
  function Ko(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function nc() {
  }
  function Mf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var _ = Yl(u);
          i.call(_);
        };
      }
      var u = Ju(t, r, e, 0, null, !1, !1, "", nc);
      return e._reactRootContainer = u, e[Ft] = u.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var _ = Yl(h);
        d.call(_);
      };
    }
    var h = Wo(e, 0, !1, null, null, !1, !1, "", nc);
    return e._reactRootContainer = h, e[Ft] = h.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(function() {
      Gl(t, h, n, r);
    }), h;
  }
  function ql(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var h = Yl(u);
          d.call(h);
        };
      }
      Gl(t, u, e, l);
    } else u = Mf(n, t, e, l, r);
    return Yl(u);
  }
  Fs = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = sr(t.pendingLanes);
          n !== 0 && (gi(t, n | 1), it(t, Fe()), (pe & 6) === 0 && (Jn = Fe() + 500, tn()));
        }
        break;
      case 13:
        jn(function() {
          var r = Ot(e, 1);
          if (r !== null) {
            var l = Je();
            zt(r, e, 1, l);
          }
        }), Vo(e, 1);
    }
  }, vi = function(e) {
    if (e.tag === 13) {
      var t = Ot(e, 134217728);
      if (t !== null) {
        var n = Je();
        zt(t, e, 134217728, n);
      }
      Vo(e, 134217728);
    }
  }, As = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = Ot(e, t);
      if (n !== null) {
        var r = Je();
        zt(n, e, t, r);
      }
      Vo(e, t);
    }
  }, bs = function() {
    return xe;
  }, $s = function(e, t) {
    var n = xe;
    try {
      return xe = e, t();
    } finally {
      xe = n;
    }
  }, ui = function(e, t, n) {
    switch (t) {
      case "input":
        if (fe(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = ml(r);
              if (!l) throw Error(s(90));
              Vt(r), fe(r, l);
            }
          }
        }
        break;
      case "textarea":
        hs(e, n);
        break;
      case "select":
        t = n.value, t != null && Pn(e, !!n.multiple, t, !1);
    }
  }, js = bo, Ns = jn;
  var Lf = { usingClientEntryPoint: !1, Events: [Er, On, ml, ks, Ss, bo] }, $r = { findFiberByHostInstance: mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Df = { bundleType: $r.bundleType, version: $r.version, rendererPackageName: $r.rendererPackageName, rendererConfig: $r.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: we.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = zs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: $r.findFiberByHostInstance || Pf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Jl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jl.isDisabled && Jl.supportsFiber) try {
      Xr = Jl.inject(Df), Pt = Jl;
    } catch {
    }
  }
  return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lf, ot.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ko(t)) throw Error(s(200));
    return Tf(e, t, null, n);
  }, ot.createRoot = function(e, t) {
    if (!Ko(e)) throw Error(s(299));
    var n = !1, r = "", l = tc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Wo(e, 1, !1, null, null, n, !1, r, l), e[Ft] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Qo(t);
  }, ot.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = zs(t), e = e === null ? null : e.stateNode, e;
  }, ot.flushSync = function(e) {
    return jn(e);
  }, ot.hydrate = function(e, t, n) {
    if (!Zl(t)) throw Error(s(200));
    return ql(null, e, t, !0, n);
  }, ot.hydrateRoot = function(e, t, n) {
    if (!Ko(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", u = tc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = Ju(t, null, e, 1, n ?? null, l, !1, i, u), e[Ft] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Xl(t);
  }, ot.render = function(e, t, n) {
    if (!Zl(t)) throw Error(s(200));
    return ql(null, e, t, !1, n);
  }, ot.unmountComponentAtNode = function(e) {
    if (!Zl(e)) throw Error(s(40));
    return e._reactRootContainer ? (jn(function() {
      ql(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ft] = null;
      });
    }), !0) : !1;
  }, ot.unstable_batchedUpdates = bo, ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Zl(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return ql(e, t, n, !1, r);
  }, ot.version = "18.3.1-next-f1338f8080-20240426", ot;
}
var cc;
function Bf() {
  if (cc) return Xo.exports;
  cc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (c) {
        console.error(c);
      }
  }
  return a(), Xo.exports = Uf(), Xo.exports;
}
var dc;
function Wf() {
  if (dc) return ei;
  dc = 1;
  var a = Bf();
  return ei.createRoot = a.createRoot, ei.hydrateRoot = a.hydrateRoot, ei;
}
var Vf = Wf();
const Qf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}', ns = (a) => `faith.hub.${a}`, Cc = (a) => {
  if (a)
    try {
      return localStorage.getItem(ns(a)) || void 0;
    } catch {
      return;
    }
};
function os(a, c) {
  try {
    c ? localStorage.setItem(ns(a), c) : localStorage.removeItem(ns(a));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const _c = (a) => `faith.device.${a}`, Kf = (a) => {
  if (a)
    try {
      return localStorage.getItem(_c(a)) || void 0;
    } catch {
      return;
    }
};
function Gf(a, c) {
  try {
    localStorage.setItem(_c(a), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
function Yf(a, c) {
  return {
    screen: c.screen,
    get user() {
      var s;
      return (s = a()) == null ? void 0 : s.user;
    },
    get dark() {
      var s, x;
      return !!((x = (s = a()) == null ? void 0 : s.themes) != null && x.darkMode);
    },
    call: async (s, x = {}) => {
      const p = a();
      if (!p) throw new Error("Home Assistant isn't ready yet.");
      const m = Cc(c.screen), w = Kf(c.screen);
      try {
        return await p.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...m ? { hub_session: m } : {}, ...w ? { device_token: w } : {} } });
      } catch (k) {
        throw new Error((k == null ? void 0 : k.message) || (k == null ? void 0 : k.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Ur = (1 + Math.sqrt(5)) / 2, dt = Math.PI * 2, rs = (() => {
  const a = Math.hypot(1, Ur), c = [];
  for (const s of [-1, 1]) for (const x of [-Ur, Ur]) c.push([0, s / a, x / a], [s / a, x / a, 0], [x / a, 0, s / a]);
  return c;
})(), Xf = (a, c) => (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2 + (a[2] - c[2]) ** 2, Zf = 4 / (1 + Ur * Ur), ss = [];
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) Math.abs(Xf(rs[a], rs[c]) - Zf) < 0.01 && ss.push([a, c]);
const zc = [], Jo = (a, c) => ss.some(([s, x]) => s === a && x === c || s === c && x === a);
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) Jo(a, c) && Jo(c, s) && Jo(a, s) && zc.push([a, c, s]);
const Br = 7, fn = (a) => {
  const c = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, fc = Array.from({ length: Br }, (a, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * fn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * fn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => dt * fn(c * 9 + s + 6)),
  flap: dt * fn(c * 3 + 100)
})), Tc = -1, Wr = [];
for (let a = 0; a < Br; a++) Wr.push({ a: Tc, b: a, kind: "core", seed: fn(a + 40) });
for (let a = 0; a < Br; a++) Wr.push({ a, b: (a + 1) % Br, kind: "bee", seed: fn(a + 60) });
for (const [a, c] of [[0, 3], [2, 5], [4, 6]]) Wr.push({ a, b: c, kind: "bee", seed: fn(a * 7 + c) });
for (const [a, c] of [[1, 0], [3, 7], [5, 10]]) Wr.push({ a, b: c, kind: "shell", seed: fn(a + c * 3) });
const qf = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], pc = ([a, c, s], x) => {
  const p = Math.cos(x), m = Math.sin(x);
  return [a, c * p - s * m, c * m + s * p];
}, hc = ([a, c, s], x) => {
  const p = Math.cos(x), m = Math.sin(x);
  return [a * p + s * m, c, -a * m + s * p];
}, mc = ([a, c, s], x) => {
  const p = Math.cos(x), m = Math.sin(x);
  return [a * p - c * m, a * m + c * p, s];
}, Jf = {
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
}, _e = (a, c) => `rgba(${a[0]},${a[1]},${a[2]},${Math.max(0, Math.min(1, c))})`, ti = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class ep {
  constructor(c, s = {}) {
    Ke(this, "ctx");
    Ke(this, "opts");
    Ke(this, "raf", 0);
    Ke(this, "last", 0);
    Ke(this, "t", 0);
    Ke(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Ke(this, "cur", { ...ti.idle });
    Ke(this, "ro");
    Ke(this, "heading", new Array(Br).fill(0));
    Ke(this, "w", 0);
    Ke(this, "h", 0);
    Ke(this, "dpr", 1);
    this.canvas = c, this.ctx = c.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, ...s }, this.cur = { ...ti[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(c)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(c) {
    const s = this.opts.still;
    this.opts = { ...this.opts, ...c }, this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...ti[this.opts.state] }, this.frame(0)) : (s || !this.raf) && this.loop();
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
    const s = ti[this.opts.state], x = Math.min(1, c * 2.5);
    for (const p of Object.keys(s)) this.cur[p] += (s[p] - this.cur[p]) * x;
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
    const { ctx: c, w: s, h: x } = this, p = Jf[this.opts.tone], m = s / 2, w = x / 2, k = Math.min(s, x) / 2 / 1.86, v = 5, j = this.level(), E = this.acc.spin, M = 0.38 + 0.12 * Math.sin(this.t * 0.31), L = 0.08 * Math.sin(this.t * 0.23), g = (C) => pc(mc(hc(C, E), L), M), b = (C) => {
      const P = v / (v - C[2]);
      return { x: m + C[0] * k * P, y: w - C[1] * k * P, z: C[2], s: P };
    }, H = (C) => (C + 1) / 2;
    c.clearRect(0, 0, s, x);
    const Q = this.cur.glow + j * 0.5, ge = c.createRadialGradient(m, w, 0, m, w, k * 1.6);
    ge.addColorStop(0, _e(p.glow, 0.26 * Q)), ge.addColorStop(0.45, _e(p.glow, 0.1 * Q)), ge.addColorStop(1, _e(p.glow, 0)), c.fillStyle = ge, c.fillRect(0, 0, s, x);
    const Pe = [], ke = [], we = [];
    qf.forEach((C, P) => {
      const f = C.phase + this.acc.rings * C.precess, T = (q, oe = C.r) => hc(mc(pc([Math.cos(q) * oe, 0, Math.sin(q) * oe], C.tiltX), C.tiltZ), f), U = 96, J = [];
      let re = b(T(0));
      for (let q = 1; q <= U; q++) {
        const oe = T(q / U * dt), Ne = b(oe);
        J.push({ a: re, b: Ne, z: (re.z + Ne.z) / 2, wd: C.width }), re = Ne;
      }
      Pe.push(J);
      const le = [], ce = this.acc.rings * 0.35 * (P ? -1 : 1);
      for (let q = 0; q < C.ticks; q++) {
        const oe = q / C.ticks * dt + ce, Ne = q % 3 === 0 ? 0.07 : 0.035, et = b(T(oe, C.r - Ne)), Vt = b(T(oe, C.r + Ne));
        le.push({ a: et, b: Vt, z: (et.z + Vt.z) / 2 });
      }
      if (ke.push(le), P === 0) for (const q of [0, Math.PI]) we.push(b(T(ce * 1.6 + q)));
      else we.push(b(T(-ce * 1.2 + 1)));
    });
    const De = (C) => {
      c.lineCap = "round", Pe.forEach((P) => {
        for (const f of P) {
          if (f.z >= 0 !== C) continue;
          const T = H(f.z);
          c.strokeStyle = `rgb(${p.ringLo.map((U, J) => Math.round(U + (p.ringHi[J] - U) * T)).join(",")})`, c.globalAlpha = C ? 1 : 0.55, c.lineWidth = Math.max(this.dpr * 1.2, k * f.wd * f.a.s), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke();
        }
      }), c.lineWidth = k * 8e-3;
      for (const P of ke) for (const f of P)
        f.z >= 0 === C && (c.strokeStyle = _e(p.ringHi, (C ? 0.9 : 0.35) * (0.4 + 0.6 * H(f.z))), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke());
      for (const P of we) {
        if (P.z >= 0 !== C) continue;
        c.globalAlpha = C ? 1 : 0.5;
        const f = k * 0.034 * P.s, T = c.createRadialGradient(P.x - f * 0.3, P.y - f * 0.3, f * 0.1, P.x, P.y, f);
        T.addColorStop(0, _e(p.spark, 1)), T.addColorStop(1, _e(p.ringLo, 1)), c.fillStyle = T, c.beginPath(), c.arc(P.x, P.y, f, 0, dt), c.fill();
      }
      c.globalAlpha = 1;
    };
    De(!1);
    const he = rs.map(g), ue = he.map(b), Ie = (C) => {
      for (const [P, f] of ss) {
        const T = (he[P][2] + he[f][2]) / 2;
        T >= -0.05 === C && (c.strokeStyle = C ? _e(p.edge, 0.55 + 0.45 * H(T)) : _e(p.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (C ? 1 : 0.6), k * (C ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(ue[P].x, ue[P].y), c.lineTo(ue[f].x, ue[f].y), c.stroke());
      }
    };
    Ie(!1);
    const se = 1 - this.cur.gather, Z = fc.map((C) => {
      const P = (U) => [C.a[0] * Math.sin(C.w[0] * U + C.p[0]) * se, C.a[1] * Math.sin(C.w[1] * U + C.p[1]) * se, C.a[2] * Math.cos(C.w[2] * U + C.p[2]) * se], f = g(P(this.acc.bees)), T = b(g(P(this.acc.bees + 0.05)));
      return { v: f, p: b(f), next: T };
    }), G = b([0, 0, 0]), W = (C, P, f) => f === "a" && C === Tc ? G : P === "shell" && f === "b" ? ue[C] : Z[C].p, ne = Wr.map((C) => ({ l: C, A: W(C.a, C.kind, "a"), B: W(C.b, C.kind, "b") })), ve = (C, P) => {
      const f = Math.hypot(P.x - C.x, P.y - C.y);
      return { mx: (C.x + P.x) / 2, my: (C.y + P.y) / 2 + f * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: C, A: P, B: f } of ne) {
      const { mx: T, my: U } = ve(P, f), J = (P.z + f.z) / 2;
      c.strokeStyle = _e(p.thread, (C.kind === "core" ? 0.6 : C.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * H(J))), c.lineWidth = Math.max(this.dpr * 0.6, k * (C.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(P.x, P.y), c.quadraticCurveTo(T, U, f.x, f.y), c.stroke();
    }
    for (const { l: C, A: P, B: f } of ne) {
      if (C.kind === "shell") continue;
      const T = this.cur.sparks;
      if (C.seed > T + 0.15) continue;
      const U = (this.acc.sparks * (0.6 + C.seed) + C.seed * 7) % 1, { mx: J, my: re } = ve(P, f), le = 1 - U, ce = le * le * P.x + 2 * le * U * J + U * U * f.x, q = le * le * P.y + 2 * le * U * re + U * U * f.y, oe = k * 0.018 * (0.6 + T * 0.6), Ne = Math.sin(U * Math.PI), et = c.createRadialGradient(ce, q, 0, ce, q, oe * 2.4);
      et.addColorStop(0, _e(p.spark, 0.95 * Ne)), et.addColorStop(1, _e(p.spark, 0)), c.fillStyle = et, c.beginPath(), c.arc(ce, q, oe * 2.4, 0, dt), c.fill();
    }
    const $e = k * (0.085 + 0.035 * j + 0.01 * Math.sin(this.t * 2)), ze = c.createRadialGradient(G.x, G.y, 0, G.x, G.y, $e * 3.2);
    ze.addColorStop(0, _e(p.core, 0.55 * Q)), ze.addColorStop(1, _e(p.core, 0)), c.fillStyle = ze, c.beginPath(), c.arc(G.x, G.y, $e * 3.2, 0, dt), c.fill(), this.hex(G.x, G.y, $e, this.acc.spin * 0.5, p);
    const ye = Z.map((C, P) => P).sort((C, P) => Z[C].v[2] - Z[P].v[2]);
    for (const C of ye) {
      const P = Z[C];
      let T = Math.atan2(P.next.y - P.p.y, P.next.x - P.p.x) - this.heading[C];
      T = ((T + Math.PI) % dt + dt) % dt - Math.PI, this.heading[C] += this.opts.still ? T : T * 0.15;
      const U = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + fc[C].flap));
      this.bee(P.p.x, P.p.y, k * 0.15 * P.p.s, this.heading[C], U, 0.55 + 0.45 * H(P.v[2]), p);
    }
    const $ = [-0.4, 0.6, 0.7];
    for (const [C, P, f] of zc) {
      const T = he[C], U = he[P], J = he[f], re = [(T[0] + U[0] + J[0]) / 3, (T[1] + U[1] + J[1]) / 3, (T[2] + U[2] + J[2]) / 3];
      if (re[2] <= 0) continue;
      const le = Math.max(0, (re[0] * $[0] + re[1] * $[1] + re[2] * $[2]) / Math.hypot(...re));
      c.fillStyle = _e(p.face, 0.03 + 0.07 * le * le), c.beginPath(), c.moveTo(ue[C].x, ue[C].y), c.lineTo(ue[P].x, ue[P].y), c.lineTo(ue[f].x, ue[f].y), c.closePath(), c.fill();
    }
    Ie(!0);
    for (let C = 0; C < 12; C++)
      he[C][2] < -0.05 || (c.fillStyle = _e(p.edge, 0.6 + 0.4 * H(he[C][2])), c.beginPath(), c.arc(ue[C].x, ue[C].y, k * 0.02 * ue[C].s, 0, dt), c.fill());
    De(!0);
  }
  hex(c, s, x, p, m) {
    const { ctx: w } = this, k = Array.from({ length: 6 }, (v, j) => [c + x * Math.cos(p + j * dt / 6), s + x * Math.sin(p + j * dt / 6)]);
    for (let v = 0; v < 6; v++) {
      const [j, E] = k[v], [M, L] = k[(v + 1) % 6];
      w.fillStyle = _e(m.bee[v % 3], 1), w.beginPath(), w.moveTo(c, s), w.lineTo(j, E), w.lineTo(M, L), w.closePath(), w.fill();
    }
    w.strokeStyle = _e(m.spark, 0.9), w.lineWidth = x * 0.12, w.beginPath(), k.forEach(([v, j], E) => E ? w.lineTo(v, j) : w.moveTo(v, j)), w.closePath(), w.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(c, s, x, p, m, w, k) {
    const { ctx: v } = this;
    v.save(), v.translate(c, s), v.rotate(p), v.scale(x, x), v.globalAlpha = w;
    const j = (L) => {
      v.beginPath(), L.forEach(([g, b], H) => H ? v.lineTo(g, b) : v.moveTo(g, b)), v.closePath();
    };
    v.fillStyle = _e(k.head, 1), j([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), v.fill();
    const E = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], M = [-0.3, 0];
    for (let L = 0; L < E.length; L++)
      v.fillStyle = _e(k.bee[L % 3], 1), j([M, E[L], E[(L + 1) % E.length]]), v.fill();
    v.save(), j(E), v.clip(), v.fillStyle = _e(k.stripe, 0.92), j([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), v.fill(), j([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), v.fill(), v.restore(), v.fillStyle = _e(k.head, 1), j([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), v.fill(), v.fillStyle = _e(k.bee[1], 0.9), j([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), v.fill(), j([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), v.fill(), v.strokeStyle = _e(k.head, 1), v.lineWidth = 0.06, v.lineCap = "round", v.beginPath(), v.moveTo(0.9, -0.1), v.lineTo(1.08, -0.2), v.lineTo(1.2, -0.4), v.moveTo(0.9, 0.1), v.lineTo(1.08, 0.2), v.lineTo(1.2, 0.4), v.stroke();
    for (const L of [-1, 1]) {
      const g = L * m, b = [[0.22, 0.16 * L], [0.05, 1.08 * g], [-0.5, 0.92 * g], [-0.22, 0.24 * L]];
      v.fillStyle = _e(k.wing, 0.38), j(b), v.fill(), v.strokeStyle = _e(k.bee[1], 0.85), v.lineWidth = 0.04, v.stroke(), v.beginPath(), v.moveTo(0.05, 0.2 * L), v.lineTo(-0.22, 0.95 * g), v.stroke();
    }
    v.restore();
  }
}
const gc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function ni({ size: a = 160, state: c = "idle", level: s, tone: x = "dark", still: p, className: m }) {
  const w = D.useRef(null), k = D.useRef();
  return D.useEffect(() => (k.current = new ep(w.current, { state: c, level: s, tone: x, still: p ?? gc() }), () => {
    var v;
    return (v = k.current) == null ? void 0 : v.destroy();
  }), []), D.useEffect(() => {
    var v;
    (v = k.current) == null || v.set({ state: c, level: s, tone: x, still: p ?? gc() });
  }, [c, s, x, p]), /* @__PURE__ */ o.jsx("canvas", { ref: w, className: m, style: { width: a, height: a, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const vc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], yc = (a) => String(a).padStart(2, "0"), Tt = (a) => `${a.getFullYear()}-${yc(a.getMonth() + 1)}-${yc(a.getDate())}`, Wt = (a) => /* @__PURE__ */ new Date(`${a}T00:00:00`), pn = (a, c) => {
  const s = new Date(a);
  return s.setDate(s.getDate() + c), s;
}, wt = (a) => /^\d{4}-\d{2}-\d{2}$/.test(a) ? Wt(a) : new Date(a), Tn = (a) => a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), xc = (a, c) => pn(a, -((a.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function tp(a, c, s) {
  const x = Wt(c);
  return a === "day" ? { start: c, days: 1 } : a === "week" ? { start: Tt(xc(x, s)), days: 7 } : { start: Tt(xc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function es(a, c) {
  const s = wt(a.start), x = wt(a.end), p = pn(c, 1);
  return a.all_day ? s < p && x > c : s < p && (x > c || s >= c);
}
const wc = (a, c, s, x) => {
  const p = Wt(c), m = pn(p, s - 1);
  if (a === "day") return p.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (a === "month") return Wt(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const w = p.getMonth() === m.getMonth();
  return `${p.toLocaleDateString([], { month: "short", day: "numeric" })} – ${m.toLocaleDateString([], w ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, np = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, rp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function lp({ api: a, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, p] = D.useState(/* @__PURE__ */ new Date()), m = Tt(x), [w, k] = D.useState(s), [v, j] = D.useState(m), [E, M] = D.useState(c.week_starts === "monday" ? "monday" : "sunday"), L = tp(w, v, E), { data: g, err: b, load: H } = Vr(a, "/api/ha/wall", L, 6e4), [Q, ge] = D.useState([]), [Pe, ke] = D.useState(null), [we, De] = D.useState(!1), [he, ue] = D.useState(!1), [Ie, se] = D.useState(!1), [Z, G] = D.useState(null), [W, ne] = D.useState(!1), [ve, $e] = D.useState(""), ze = D.useRef(Date.now());
  D.useEffect(() => {
    const z = setInterval(() => p(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(z);
  }, []), D.useEffect(() => {
    g && g.week_starts !== E && M(g.week_starts);
  }, [g == null ? void 0 : g.week_starts]), D.useEffect(() => {
    if (we || Pe || he || Ie || Z) {
      ze.current = Date.now();
      return;
    }
    const z = Date.now() - ze.current;
    z > 12e4 && (w !== s || v !== m || Q.length) && (k(s), j(m), ge([])), g != null && g.photos.enabled && !W && z > g.photos.after_minutes * 6e4 && ne(!0);
  }, [x]);
  const ye = (z, O) => a.call("/api/ha/wall/zone", { phase: z, chore: O.chore, minutes: O.minutes, ...O.person ? { person: O.person.id } : {} }).then((de) => {
    de != null && de.note && $e(de.note);
  }).catch((de) => $e(ft(de.message)));
  D.useEffect(() => {
    if (!Z || Z.over) return;
    const z = setInterval(() => {
      Date.now() >= Z.ends && (G((O) => O && { ...O, over: !0 }), ye("end", Z));
    }, 500);
    return () => clearInterval(z);
  }, [Z]);
  const $ = (z) => a.call("/api/ha/wall/note", z).then(() => (H(), "")).catch((O) => ft(O.message)), C = D.useMemo(() => {
    const z = /* @__PURE__ */ new Map();
    return ((g == null ? void 0 : g.people) ?? []).forEach((O, de) => z.set(O.id, O.color || vc[de % vc.length])), z;
  }, [g == null ? void 0 : g.people]), P = (z) => g == null ? void 0 : g.people.find((O) => O.id === z), f = (z) => {
    var O;
    return (z.people.length ? C.get(z.people[0]) : (O = g == null ? void 0 : g.calendars.find((de) => de.entity === z.calendar)) == null ? void 0 : O.color) || "var(--fc-accent)";
  }, T = (z) => !Q.length || z.people.some((O) => Q.includes(O)) || Q.includes("") && !z.people.length, U = ((g == null ? void 0 : g.events) ?? []).filter(T), J = (z) => {
    const O = Wt(v);
    j(Tt(w === "day" ? pn(O, z) : w === "week" ? pn(O, 7 * z) : new Date(O.getFullYear(), O.getMonth() + z, 1)));
  }, re = Array.from({ length: L.days }, (z, O) => pn(Wt(L.start), O)), le = (z) => (g == null ? void 0 : g.meals.find((O) => O.date === z && /dinner|supper/i.test(O.meal))) ?? (g == null ? void 0 : g.meals.find((O) => O.date === z)), ce = ({ e: z, compact: O }) => /* @__PURE__ */ o.jsxs(
    "button",
    {
      className: `ev ${z.all_day ? "allday" : ""} ${O ? "compact" : ""}`,
      style: { "--c": f(z), ...z.all_day && ls(f(z)) ? { color: ls(f(z)), textShadow: "none" } : {} },
      onClick: () => ke(z),
      "aria-label": `${z.title}, ${z.all_day ? "all day" : Tn(wt(z.start))}${z.people.length ? `, ${z.people.map((de) => {
        var Se;
        return ((Se = P(de)) == null ? void 0 : Se.name) ?? de;
      }).join(" and ")}` : ""}`,
      children: [
        !z.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: Tn(wt(z.start)) }),
        /* @__PURE__ */ o.jsx("span", { className: "n", children: z.title }),
        !O && z.people.length > 1 && /* @__PURE__ */ o.jsx("span", { className: "who", children: z.people.slice(0, 3).map((de) => P(de) && /* @__PURE__ */ o.jsx(kt, { p: { ...P(de), color: C.get(de) }, size: 18 }, de)) })
      ]
    }
  );
  let q;
  if (!g) q = /* @__PURE__ */ o.jsx("div", { className: "empty", role: "status", children: b ? "" : "Loading the calendar…" });
  else if (!g.calendars.length) q = /* @__PURE__ */ o.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ o.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (w === "month") {
    const z = Wt(v).getMonth();
    q = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": wc(w, L.start, L.days, v), children: [
      re.slice(0, 7).map((O) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: O.toLocaleDateString([], { weekday: "short" }) }, `h${O.getDay()}`)),
      re.map((O) => {
        const de = Tt(O), Se = U.filter((fe) => es(fe, O));
        return /* @__PURE__ */ o.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${de === m ? "today" : ""} ${O.getMonth() !== z ? "other" : ""}`,
            onClick: () => {
              j(de), k("day");
            },
            "aria-label": `${O.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${Se.length ? `${Se.length} event${Se.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ o.jsx("span", { className: "num", children: O.getDate() }),
              Se.slice(0, 3).map((fe) => /* @__PURE__ */ o.jsxs("span", { className: "mev", style: { "--c": f(fe) }, children: [
                !fe.all_day && /* @__PURE__ */ o.jsx("b", { children: Tn(wt(fe.start)) }),
                " ",
                fe.title
              ] }, fe.id)),
              Se.length > 3 && /* @__PURE__ */ o.jsxs("span", { className: "more", children: [
                "+",
                Se.length - 3,
                " more"
              ] })
            ]
          },
          de
        );
      })
    ] });
  } else if (w === "day") {
    const z = re[0], O = U.filter((fe) => es(fe, z)), de = [...g.people.filter((fe) => O.some((pt) => pt.people.includes(fe.id))).map((fe) => ({ id: fe.id, p: fe })), ...O.some((fe) => !fe.people.length) ? [{ id: "", p: null }] : []], Se = le(Tt(z));
    q = /* @__PURE__ */ o.jsxs("div", { className: "dayview", children: [
      !O.length && /* @__PURE__ */ o.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Tt(z) === m ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ o.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "dcols", style: { "--n": Math.max(1, de.length) }, children: de.map(({ id: fe, p: pt }) => /* @__PURE__ */ o.jsxs("section", { className: "dcol", "aria-label": pt ? pt.name : "Everyone", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          pt ? /* @__PURE__ */ o.jsx(kt, { p: { ...pt, color: C.get(pt.id) }, size: 30 }) : /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }),
          pt ? pt.name : "Everyone"
        ] }),
        O.filter((Rt) => fe ? Rt.people.includes(fe) : !Rt.people.length).map((Rt) => /* @__PURE__ */ o.jsx(ce, { e: Rt }, Rt.id))
      ] }, fe || "family")) }),
      Se && /* @__PURE__ */ o.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ o.jsx("span", { className: "label", children: Se.meal }),
        /* @__PURE__ */ o.jsx("span", { className: "what", children: Se.what })
      ] })
    ] });
  } else
    q = /* @__PURE__ */ o.jsx("div", { className: "week", children: re.map((z) => {
      const O = Tt(z), de = U.filter((fe) => es(fe, z)), Se = le(O);
      return /* @__PURE__ */ o.jsxs("section", { className: `col ${O === m ? "today" : ""} ${O < m ? "past" : ""}`, "aria-label": z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ o.jsxs("button", { className: "dhead", onClick: () => {
          j(O), k("day");
        }, "aria-label": `Open ${z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ o.jsx("span", { className: "wd", children: z.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ o.jsx("span", { className: "dn", children: z.getDate() })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "evs", children: [
          de.map((fe) => /* @__PURE__ */ o.jsx(ce, { e: fe }, fe.id)),
          !de.length && /* @__PURE__ */ o.jsx("span", { className: "free", children: "Free" })
        ] }),
        Se && /* @__PURE__ */ o.jsxs("div", { className: "meal", title: `${Se.meal}: ${Se.what}`, children: [
          /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ o.jsx("span", { children: Se.what })
        ] })
      ] }, O);
    }) });
  const oe = ((g == null ? void 0 : g.events) ?? []).filter(T).filter((z) => !z.all_day && wt(z.start) > x && Tt(wt(z.start)) === m)[0], Ne = le(m), et = g != null && g.chores ? [
    ...g.people.filter((z) => g.chores.some((O) => O.people.includes(z.id)) || z.points !== void 0).map((z) => ({ p: z, list: g.chores.filter((O) => O.people.includes(z.id)) })),
    ...g.chores.some((z) => !z.people.length) ? [{ p: null, list: g.chores.filter((z) => !z.people.length) }] : []
  ] : [], Vt = oe ? Math.round((wt(oe.start).getTime() - x.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    ze.current = Date.now();
  }, onKeyDown: () => {
    ze.current = Date.now();
  }, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: c.title ?? `${(g == null ? void 0 : g.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ o.jsxs("div", { className: "today-big", children: [
          x.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ o.jsx("em", { children: x.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (g == null ? void 0 : g.weather) && /* @__PURE__ */ o.jsxs("div", { className: "weather", "aria-label": `Weather: ${g.weather.condition}, ${g.weather.temperature}${g.weather.unit}`, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: rp[g.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ o.jsxs("span", { className: "deg", children: [
          g.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "cond", children: [
          np[g.weather.condition] ?? g.weather.condition,
          g.weather.high != null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("br", {}),
            g.weather.high,
            "° / ",
            g.weather.low,
            "°"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "clock", "aria-live": "off", children: x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-bar", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "nav", children: [
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Previous ${w}`, onClick: () => J(-1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ o.jsx("button", { onClick: () => {
          j(m);
        }, disabled: v === m && w !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${w}`, onClick: () => J(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: wc(w, L.start, L.days, v) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((z) => /* @__PURE__ */ o.jsx("button", { "aria-pressed": w === z, onClick: () => k(z), children: z[0].toUpperCase() + z.slice(1) }, z)) }),
      g && g.people.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !Q.length, onClick: () => ge([]), children: "Everyone" }),
        g.people.map((z) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": Q.includes(z.id), onClick: () => ge((O) => O.includes(z.id) ? O.filter((de) => de !== z.id) : [...O, z.id]), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: C.get(z.id) }, size: 26 }),
          z.name
        ] }, z.id))
      ] }),
      (g == null ? void 0 : g.can_add) && /* @__PURE__ */ o.jsxs("button", { className: "primary add", onClick: () => De(!0), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (b || !!(g != null && g.errors.length)) && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: b ? ft(b) : `Some of the calendar didn't load: ${g.errors.join("; ")}` }),
    (g == null ? void 0 : g.hub) && /* @__PURE__ */ o.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
        g.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => us(a).then(H), children: "Sign out" })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ o.jsx("main", { className: "cal", children: q }),
      /* @__PURE__ */ o.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        Ne && /* @__PURE__ */ o.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ o.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            Ne.what
          ] })
        ] }),
        oe && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Vt < 60 ? `in ${Vt} min` : `at ${Tn(wt(oe.start))}`
          ] }),
          /* @__PURE__ */ o.jsx("button", { className: "next", onClick: () => ke(oe), style: { "--c": f(oe) }, children: oe.title })
        ] }),
        et.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => se(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ o.jsx("ul", { className: "chores", children: et.map(({ p: z, list: O }) => {
            const de = O.filter((fe) => fe.done).length, Se = O.filter((fe) => !fe.done);
            return /* @__PURE__ */ o.jsxs("li", { children: [
              z ? /* @__PURE__ */ o.jsx(kc, { c: C.get(z.id), done: de, total: O.length, children: /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: C.get(z.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(kc, { c: "var(--fc-accent)", done: de, total: O.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "nm", children: [
                  z ? z.name : "Anyone",
                  " ",
                  /* @__PURE__ */ o.jsx("span", { className: "meta", children: O.length ? `${de} of ${O.length}` : "no chores" })
                ] }),
                Se.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "meta left", children: [
                  Se.slice(0, 2).map((fe) => fe.title).join(" · "),
                  Se.length > 2 ? ` +${Se.length - 2}` : ""
                ] })
              ] }),
              (z == null ? void 0 : z.points) !== void 0 && /* @__PURE__ */ o.jsxs("span", { className: "coin", "aria-label": `${z.points} points`, children: [
                z.points,
                /* @__PURE__ */ o.jsx("small", { children: "pts" })
              ] })
            ] }, (z == null ? void 0 : z.id) ?? "anyone");
          }) })
        ] }),
        (g == null ? void 0 : g.notes) && /* @__PURE__ */ o.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => ue(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !g.notes.length && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ o.jsx("ul", { className: "stickies", children: g.notes.map((z) => /* @__PURE__ */ o.jsxs("li", { style: { "--c": z.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              z.text,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                z.by
              ] })
            ] }),
            /* @__PURE__ */ o.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${z.text}`, onClick: () => $({ done: z.id }).then($e), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, z.id)) })
        ] }),
        !!(g != null && g.countdowns.length) && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ o.jsx("ul", { className: "counts", children: g.countdowns.slice(0, 4).map((z) => /* @__PURE__ */ o.jsxs("li", { children: [
            /* @__PURE__ */ o.jsxs("span", { className: "days", style: { "--c": z.people[0] ? C.get(z.people[0]) : "var(--fc-accent)" }, children: [
              z.days === 0 ? "Today" : z.days,
              z.days > 0 && /* @__PURE__ */ o.jsx("small", { children: z.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              z.title,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                Wt(z.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, z.title + z.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: ve }),
    ve && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", onClick: () => $e(""), children: ve }),
    he && /* @__PURE__ */ o.jsx(sp, { onSave: (z) => $({ text: z }), onClose: () => ue(!1) }),
    Ie && g && /* @__PURE__ */ o.jsx(ap, { data: g, color: C, onStart: (z) => {
      se(!1), G(z), ye("start", z);
    }, onClose: () => se(!1) }),
    Z && /* @__PURE__ */ o.jsx(
      up,
      {
        z: Z,
        c: Z.person ? C.get(Z.person.id) : "var(--fc-accent)",
        now: x,
        onDone: () => {
          Z.over || ye("end", Z), G(null);
        },
        onStop: () => {
          ye("stop", Z), G(null);
        }
      }
    ),
    W && g && !Z && /* @__PURE__ */ o.jsx(cp, { api: a, seconds: g.photos.seconds, now: x, next: oe, onWake: () => {
      ze.current = Date.now(), ne(!1);
    } }),
    Pe && /* @__PURE__ */ o.jsx(ip, { e: Pe, color: f(Pe), who: Pe.people.map((z) => P(z)).filter(Boolean).map((z) => ({ ...z, color: C.get(z.id) })), onClose: () => ke(null) }),
    we && /* @__PURE__ */ o.jsx(op, { api: a, onClose: () => {
      De(!1), H();
    } })
  ] });
}
function kc({ c: a, done: c, total: s, children: x }) {
  const p = s ? c / s : 0, m = 25, w = 2 * Math.PI * m;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: m, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: m, style: { stroke: a }, strokeDasharray: `${w * p} ${w}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function ip({ e: a, color: c, who: s, onClose: x }) {
  const p = wt(a.start), m = wt(a.end), w = a.all_day ? Tt(pn(m, -1)) === Tt(p) ? p.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${p.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(m, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${p.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(p)} – ${Tn(m)}`;
  return D.useEffect(() => {
    const k = (v) => v.key === "Escape" && x();
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": a.title, onClick: (k) => k.target === k.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "bar" }),
    /* @__PURE__ */ o.jsx("h2", { children: a.title }),
    /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:clock-outline" }),
      w
    ] }),
    a.location && /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:map-marker-outline" }),
      a.location
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "row", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:calendar-blank-outline" }),
      a.calendar_name
    ] }),
    s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "row", children: s.map((k) => /* @__PURE__ */ o.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ o.jsx(kt, { p: k, size: 26 }),
      k.name
    ] }, k.id)) }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", autoFocus: !0, onClick: x, children: "Done" })
  ] }) });
}
function op({ api: a, onClose: c }) {
  const s = ds(a, !1, "Add this to the family calendar:"), [x, p] = D.useState(""), [m, w] = D.useState(!1), k = m ? [...s.lines].reverse().find((E) => !E.me && !E.confirm && !E.waiting && E.text !== "…") : void 0, v = m ? s.lines.filter((E) => E.confirm && !E.confirm.done || E.waiting).slice(-2) : [], j = () => {
    const E = x.trim();
    !E || s.busy || (w(!0), s.send({ text: E }, E), p(""));
  };
  return D.useEffect(() => {
    const E = (M) => M.key === "Escape" && c();
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (E) => E.target === E.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (E) => {
      E.preventDefault(), j();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        w(!0), s.mic();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, value: x, onChange: (E) => p(E.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !x.trim(), "aria-label": "Add", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ o.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      k && !s.busy && /* @__PURE__ */ o.jsx(as, { text: k.text })
    ] }),
    v.map((E, M) => /* @__PURE__ */ o.jsx(fs, { l: E, answer: s.answer }, M)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function sp({ onSave: a, onClose: c }) {
  const [s, x] = D.useState(""), [p, m] = D.useState(""), [w, k] = D.useState(!1);
  D.useEffect(() => {
    const j = (E) => E.key === "Escape" && c();
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, []);
  const v = async () => {
    if (!s.trim() || w) return;
    k(!0);
    const j = await a(s.trim());
    k(!1), j ? m(j) : c();
  };
  return /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (j) => j.target === j.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Leave a note" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Everyone at home sees it: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Out of milk”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin: practice at 5”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (j) => {
      j.preventDefault(), v();
    }, children: [
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (j) => x(j.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: w || !s.trim(), children: "Put it up" })
    ] }),
    p && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: p }),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Cancel" }) })
  ] }) });
}
function ap({ data: a, color: c, onStart: s, onClose: x }) {
  var M, L;
  const p = (a.chores ?? []).filter((g) => !g.done), [m, w] = D.useState(((M = p[0]) == null ? void 0 : M.title) ?? ""), [k, v] = D.useState(((L = p[0]) == null ? void 0 : L.people[0]) ?? ""), [j, E] = D.useState(a.zone.minutes[0]);
  return D.useEffect(() => {
    const g = (b) => b.key === "Escape" && x();
    return window.addEventListener("keydown", g), () => window.removeEventListener("keydown", g);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (g) => g.target === g.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      a.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ o.jsx("input", { list: "faith-zone-chores", value: m, onChange: (g) => {
        w(g.target.value);
        const b = p.find((H) => H.title === g.target.value);
        b != null && b.people[0] && v(b.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ o.jsx("datalist", { id: "faith-zone-chores", children: p.map((g) => /* @__PURE__ */ o.jsx("option", { value: g.title }, g.title)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ o.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !k, onClick: () => v(""), children: "Everyone" }),
        a.people.map((g) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": k === g.id, onClick: () => v(g.id), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...g, color: c.get(g.id) }, size: 26 }),
          g.name
        ] }, g.id))
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ o.jsx("div", { className: "seg", children: a.zone.minutes.map((g) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": j === g, onClick: () => E(g), children: [
        g,
        " min"
      ] }, g)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ o.jsx("button", { onClick: x, children: "Cancel" }),
      /* @__PURE__ */ o.jsxs("button", { className: "primary", disabled: !m.trim(), onClick: () => s({ chore: m.trim(), person: a.people.find((g) => g.id === k), minutes: j, ends: Date.now() + j * 6e4 }), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function up({ z: a, c, onDone: s, onStop: x }) {
  const [, p] = D.useState(0);
  D.useEffect(() => {
    const L = setInterval(() => p((g) => g + 1), 1e3);
    return () => clearInterval(L);
  }, []);
  const m = Math.max(0, a.ends - Date.now()), w = a.minutes * 6e4, k = 1 - m / w, v = 120, j = 2 * Math.PI * v, E = Math.floor(m / 6e4), M = Math.floor(m % 6e4 / 1e3);
  return /* @__PURE__ */ o.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${a.chore}`, style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      a.person ? ` · ${a.person.name}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("h2", { children: a.chore }),
    /* @__PURE__ */ o.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: v, className: "track" }),
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: v, style: { stroke: c }, strokeDasharray: `${j * k} ${j}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: a.over ? "Time!" : `${E}:${String(M).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: a.over ? `Time's up for ${a.chore}.` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "primary big", onClick: s, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check-bold" }),
        a.over ? "Finished" : "Done!"
      ] }),
      !a.over && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: x, children: "Stop the timer" })
    ] })
  ] });
}
function cp({ api: a, seconds: c, now: s, next: x, onWake: p }) {
  const [m, w] = D.useState(null), [k, v] = D.useState(0), [j, E] = D.useState(""), [M, L] = D.useState("");
  D.useEffect(() => {
    a.call("/api/ha/wall/photos", {}).then((b) => {
      w(b.photos || []), b.error && L(b.error);
    }).catch((b) => {
      w([]), L(ft(b.message));
    });
  }, []), D.useEffect(() => {
    if (!(m != null && m.length)) return;
    const b = setInterval(() => v((H) => (H + 1) % m.length), c * 1e3);
    return () => clearInterval(b);
  }, [m]), D.useEffect(() => {
    const b = m == null ? void 0 : m[k];
    b && a.call("/api/ha/wall/photo", { id: b.id }).then((H) => E(H.data)).catch(() => v((H) => (H + 1) % (m.length || 1)));
  }, [k, m]), D.useEffect(() => {
    m && !m.length && !M && p();
  }, [m]);
  const g = m == null ? void 0 : m[k];
  return /* @__PURE__ */ o.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: p, onKeyDown: p, tabIndex: -1, children: [
    j && /* @__PURE__ */ o.jsx("img", { src: j, alt: g ? `A family photo${g.place ? ` in ${g.place}` : ""}${g.taken ? `, ${g.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ o.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ o.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      x && /* @__PURE__ */ o.jsxs("div", { className: "nextline", children: [
        "Next: ",
        x.title,
        " at ",
        Tn(wt(x.start))
      ] }),
      g && (g.place || g.taken) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [g.place, g.taken ? Wt(g.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      M && /* @__PURE__ */ o.jsx("div", { className: "meta", children: M })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "ghost wake", onClick: p, children: "Back to the calendar" })
  ] });
}
const dp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, fp = (a) => a.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), kt = ({ p: a, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: a.color || "var(--fc-accent)", color: ls(a.color) }, children: fp(a.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function ls(a) {
  const c = /^#?([0-9a-f]{6})$/i.exec(a || "");
  if (!c) return;
  const s = (p) => {
    const m = parseInt(c[1].slice(p, p + 2), 16) / 255;
    return m <= 0.03928 ? m / 12.92 : ((m + 0.055) / 1.055) ** 2.4;
  }, x = 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4);
  return (x + 0.05) / 0.0625 > 1.05 / (x + 0.05) ? "#2b1e15" : "#fffaf0";
}
const ft = (a) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(a) ? "FAITH isn't answering. Check that its container is running." : a;
function Hr(a) {
  if (!a) return "";
  if (/^\d{2}:\d{2}$/.test(a)) {
    const [c, s] = a.split(":").map(Number);
    return new Date(2e3, 0, 1, c, s).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(a)) {
    const c = /* @__PURE__ */ new Date(`${a}T12:00:00`), s = Math.round((new Date(c.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return s === 0 ? "Today" : s === 1 ? "Tomorrow" : c.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return a;
}
function as({ text: a }) {
  const c = (m) => m.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((w, k) => /^(\*\*|__).+\1$/.test(w) ? /* @__PURE__ */ o.jsx("b", { children: w.slice(2, -2) }, k) : /^\*.+\*$/.test(w) ? /* @__PURE__ */ o.jsx("i", { children: w.slice(1, -1) }, k) : /^`.+`$/.test(w) ? /* @__PURE__ */ o.jsx("code", { children: w.slice(1, -1) }, k) : w), s = [];
  let x = [];
  const p = () => {
    x.length && s.push(/* @__PURE__ */ o.jsx("ul", { className: "md-list", children: x }, `l${s.length}`)), x = [];
  };
  return a.split(`
`).forEach((m, w) => {
    const k = m.replace(/^#{1,6}\s+/, ""), v = k.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (v) {
      x.push(/* @__PURE__ */ o.jsx("li", { children: c(v[1]) }, w));
      return;
    }
    p(), s.push(/* @__PURE__ */ o.jsxs("span", { className: "md-line", children: [
      c(k),
      `
`
    ] }, w));
  }), p(), /* @__PURE__ */ o.jsx(o.Fragment, { children: s });
}
const pp = (a, c = /* @__PURE__ */ new Date()) => {
  if (!a || !/^\d{2}:\d{2}$/.test(a)) return !0;
  const [s, x] = a.split(":").map(Number);
  return s * 60 + x >= c.getHours() * 60 + c.getMinutes();
};
function Vr(a, c, s = {}, x = 6e4) {
  const [p, m] = D.useState(null), [w, k] = D.useState(""), v = D.useCallback(() => a.call(c, s).then((j) => {
    m(j), k("");
  }).catch((j) => k(j.message)), [a, c, JSON.stringify(s)]);
  return D.useEffect(() => {
    v();
    const j = setInterval(v, x), E = (M) => {
      var g;
      const L = (g = M.detail) == null ? void 0 : g.screen;
      (!L || L === a.screen) && v();
    };
    return window.addEventListener("faith-hub-changed", E), () => {
      clearInterval(j), window.removeEventListener("faith-hub-changed", E);
    };
  }, [v, x]), { data: p, err: w, load: v };
}
function hp({ api: a, items: c, can: s, onDone: x, say: p }) {
  const m = (w, k) => a.call(`/api/ha/approvals/${w}`, { approve: k }).then((v) => {
    p(v.text), x();
  }).catch((v) => p(ft(v.message)));
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    /* @__PURE__ */ o.jsx("ul", { children: c.map((w) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ o.jsx("div", { children: w.summary }),
        /* @__PURE__ */ o.jsxs("div", { className: "meta", children: [
          "Asked by ",
          w.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      s && /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ o.jsx("button", { className: "primary", "aria-label": `Approve: ${w.summary}`, onClick: () => m(w.id, !0), children: "Approve" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Deny: ${w.summary}`, onClick: () => m(w.id, !1), children: "Deny" })
      ] })
    ] }, w.id)) }),
    !s && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function mp({ c: a, api: c, can: s, reload: x, say: p }) {
  var j;
  const m = (E) => c.call("/api/ha/shopping/done", { args: { item: E } }).then((M) => {
    p(M.approval ? `Asked a grown-up to tick ${E} off.` : `Ticked ${E} off.`), x();
  }).catch((M) => p(ft(M.message))), w = a.items ?? [];
  let k;
  a.error ? k = /* @__PURE__ */ o.jsx("div", { className: "err", children: ft(a.error) }) : a.empty ? k = /* @__PURE__ */ o.jsx("div", { className: "empty", children: a.empty }) : a.kind === "schedule" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((E, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsx("span", { className: "time", children: Hr(E.time) }),
    /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ o.jsx("div", { children: E.title }),
      E.meta && /* @__PURE__ */ o.jsx("div", { className: "meta", children: E.meta })
    ] })
  ] }, M)) }) : a.kind === "meals" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((E, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsxs("span", { className: "label grow", children: [
      E.label,
      E.time && Hr(E.time) !== "Today" ? ` · ${Hr(E.time)}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("span", { children: E.title })
  ] }, M)) }) : a.kind === "checklist" || a.kind === "list" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((E, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    a.kind === "checklist" && /* @__PURE__ */ o.jsx("button", { className: "tick", "aria-label": `Tick ${E.title} off the list`, onClick: () => m(E.title), children: /* @__PURE__ */ o.jsx("span", { className: `check ${E.done ? "done" : ""}` }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
      E.label && /* @__PURE__ */ o.jsxs("span", { className: "label", children: [
        E.label,
        " "
      ] }),
      E.title
    ] }),
    (E.meta || E.time) && /* @__PURE__ */ o.jsx("span", { className: "meta", children: E.meta || Hr(E.time) })
  ] }, M)) }) : a.kind === "entities" ? k = /* @__PURE__ */ o.jsx("div", { className: "tiles", children: (a.entities ?? []).map((E) => /* @__PURE__ */ o.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ o.jsx("div", { className: "meta", children: E.name }),
    /* @__PURE__ */ o.jsx("div", { className: "v", children: E.state })
  ] }, E.entity_id)) }) : a.kind === "approvals" ? k = /* @__PURE__ */ o.jsx(hp, { api: c, items: a.approvals ?? [], can: s, onDone: x, say: p }) : k = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: a.text });
  const v = a.kind === "checklist" ? w.length : a.kind === "approvals" ? (j = a.approvals) == null ? void 0 : j.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: dp[a.id] || "mdi:note-text-outline" }),
      a.title,
      v ? /* @__PURE__ */ o.jsx("span", { className: "count", children: v }) : null
    ] }),
    k
  ] });
}
function gp({ api: a, layout: c, onDone: s }) {
  const x = c.available, [p, m] = D.useState([...c.order, ...x.map((g) => g.id).filter((g) => !c.order.includes(g))]), [w, k] = D.useState(c.hidden), [v, j] = D.useState(""), E = (g) => {
    var b;
    return ((b = x.find((H) => H.id === g)) == null ? void 0 : b.title) ?? g;
  }, M = (g, b) => m((H) => {
    const Q = [...H], ge = g + b;
    return ge < 0 || ge >= Q.length ? H : ([Q[g], Q[ge]] = [Q[ge], Q[g]], Q);
  }), L = (g) => a.call("/api/ha/prefs/cards", g).then(s).catch((b) => j(b.message));
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ o.jsx("ul", { "aria-label": "Sections, in order", children: p.map((g, b) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: !w.includes(g), onChange: (H) => k((Q) => H.target.checked ? Q.filter((ge) => ge !== g) : [...Q, g]) }),
        "Show ",
        E(g)
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${E(g)} up`, disabled: b === 0, onClick: () => M(b, -1), children: "↑" }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${E(g)} down`, disabled: b === p.length - 1, onClick: () => M(b, 1), children: "↓" })
    ] }, g)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => L({ order: p, hidden: w }), children: "Save" }),
      /* @__PURE__ */ o.jsx("button", { onClick: s, children: "Cancel" }),
      c.saved && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => L({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function vp({ api: a, config: c }) {
  var E;
  const { data: s, err: x, load: p } = Vr(a, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [m, w] = D.useState(!1), [k, v] = D.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const j = s.person ? `${s.person.name}'s` : "The family's";
  return m && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(gp, { api: a, layout: s.layout, onDone: () => {
    w(!1), p();
  } }) }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((E = s.layout) == null ? void 0 : E.can_arrange) && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => w(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hello", children: c.title ?? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        j,
        " ",
        /* @__PURE__ */ o.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    c.show_apps !== !1 && s.apps.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "section", children: /* @__PURE__ */ o.jsx("div", { className: "apps", children: s.apps.map((M) => /* @__PURE__ */ o.jsxs("a", { href: M.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ o.jsx("span", { children: M.icon || "↗" }),
      M.name
    ] }, M.id)) }) }),
    s.cards.map((M) => /* @__PURE__ */ o.jsx(mp, { c: M, api: a, can: s.can_approve, reload: p, say: v }, M.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: k })
  ] });
}
const Pc = (a) => a.call("/api/ha/hub/people");
function Mc({ api: a, people: c, pick: s, onBack: x, onDone: p }) {
  const [m, w] = D.useState(""), [k, v] = D.useState(""), j = async (M) => {
    v("");
    try {
      const L = await a.call("/api/ha/hub/signin", M);
      os(a.screen, L.hub_session), p();
    } catch (L) {
      v(L.message), w("");
    }
  }, E = (M) => w((L) => (L + M).slice(0, 8));
  return D.useEffect(() => {
    const M = (L) => {
      const g = L.composedPath()[0];
      if (!(g && /^(INPUT|TEXTAREA|SELECT)$/.test(g.tagName))) {
        if (/^[0-9]$/.test(L.key)) E(L.key);
        else if (L.key === "Backspace") w((b) => b.slice(0, -1));
        else if (L.key === "Enter")
          m.length >= 4 && j({ person: s.id, pin: m });
        else if (L.key === "Escape") x();
        else return;
        L.preventDefault();
      }
    };
    return window.addEventListener("keydown", M), () => window.removeEventListener("keydown", M);
  }, [m, s.id]), /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsx(kt, { p: s, size: 44 }),
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: x, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === s.id && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => j({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ o.jsx("div", { className: "dots", role: "status", "aria-label": `${m.length} digit${m.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, m.length) }, (M, L) => /* @__PURE__ */ o.jsx("span", { className: L < m.length ? "on" : "" }, L)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((M) => /* @__PURE__ */ o.jsx("button", { onClick: () => E(M), children: M }, M)),
      /* @__PURE__ */ o.jsx("button", { onClick: () => w(m.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => E("0"), children: "0" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: m.length < 4, onClick: () => j({ person: s.id, pin: m }), children: "OK" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: k })
  ] });
}
function Lc({ api: a }) {
  const [c, s] = D.useState(""), [x, p] = D.useState(""), [m, w] = D.useState(!1), k = (j) => {
    j.length !== 6 || m || (w(!0), p(""), a.call("/api/ha/hub/pair", { code: j }).then((E) => Gf(a.screen, E.device_token)).catch((E) => {
      p(E.message), s("");
    }).finally(() => w(!1)));
  }, v = (j) => {
    const E = j.replace(/\D/g, "").slice(0, 6);
    s(E), E.length === 6 && k(E);
  };
  return /* @__PURE__ */ o.jsxs("form", { className: "pair", onSubmit: (j) => {
    j.preventDefault(), k(c);
  }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(ni, { size: 64, tone: a.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ o.jsx("b", { children: a.screen }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (j, E) => /* @__PURE__ */ o.jsx("span", { className: E < c.length ? "on" : E === c.length ? "next" : "", children: c[E] ?? "" }, E)),
      /* @__PURE__ */ o.jsx("input", { value: c, onChange: (j) => v(j.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: m })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "primary pair-go", type: "submit", disabled: c.length !== 6 || m, children: m ? "Pairing…" : "Pair" }),
    x ? /* @__PURE__ */ o.jsx("div", { className: "pair-err", role: "alert", children: x }) : /* @__PURE__ */ o.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Dc(a) {
  const c = D.useRef(null), [s, x] = D.useState("");
  return D.useEffect(() => {
    var k;
    if (!a) return;
    let m = null, w = !1;
    return (k = navigator.mediaDevices) == null || k.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((v) => {
      if (w) {
        v.getTracks().forEach((E) => E.stop());
        return;
      }
      m = v;
      const j = document.createElement("video");
      j.muted = !0, j.playsInline = !0, j.srcObject = v, j.play().catch(() => {
      }), c.current = j, x("");
    }).catch(() => x("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      w = !0, m == null || m.getTracks().forEach((v) => v.stop()), c.current = null;
    };
  }, [a]), { grab: D.useCallback(() => {
    const m = c.current;
    if (!m || !m.videoWidth) return null;
    const w = Math.min(1, 640 / m.videoWidth), k = document.createElement("canvas");
    return k.width = Math.round(m.videoWidth * w), k.height = Math.round(m.videoHeight * w), k.getContext("2d").drawImage(m, 0, 0, k.width, k.height), k.toDataURL("image/jpeg", 0.8);
  }, []), err: s };
}
function yp(a, c, s) {
  const x = Dc(c);
  return D.useEffect(() => {
    if (!c) return;
    let p = !1;
    const w = setInterval(async () => {
      if (p || document.hidden) return;
      const k = x.grab();
      if (k) {
        p = !0;
        try {
          const v = await a.call("/api/ha/hub/face", { image: k });
          s(v.suggested ?? null);
        } catch {
        }
        p = !1;
      }
    }, 4e3);
    return () => clearInterval(w);
  }, [c, x.grab]), x.err;
}
function xp({ api: a, teach: c, name: s }) {
  const [x, p] = D.useState(!1), [m, w] = D.useState(""), [k, v] = D.useState(null), j = Dc(x && c.face), E = async () => {
    w("Look at the screen…");
    let L = 0;
    for (let g = 0; g < 3; g++) {
      await new Promise((H) => setTimeout(H, 900));
      const b = j.grab();
      if (!b) {
        w("The camera isn't ready yet. Try again in a moment.");
        return;
      }
      try {
        L = (await a.call("/api/ha/hub/teach", { kind: "face", image: b })).samples, w(`Got it (${g + 1} of 3). Turn your head a little.`);
      } catch (H) {
        w(H.message);
        return;
      }
    }
    w(`Thanks, ${s}. FAITH has ${L} pictures of your face (only numbers, never the photo).`);
  }, M = async () => {
    if (k) {
      k.stop(), v(null);
      return;
    }
    try {
      const L = await navigator.mediaDevices.getUserMedia({ audio: !0 }), g = new MediaRecorder(L), b = [];
      g.ondataavailable = (H) => H.data.size && b.push(H.data), g.onstop = async () => {
        L.getTracks().forEach((Q) => Q.stop());
        const H = new Blob(b, { type: g.mimeType || "audio/webm" });
        try {
          const Q = await a.call("/api/ha/hub/teach", { kind: "voice", audio: cs(new Uint8Array(await H.arrayBuffer())), mime: H.type.split(";")[0] });
          w(`Saved. FAITH has ${Q.samples} recording${Q.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (Q) {
          w(Q.message);
        }
      }, g.start(), v(g), w("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      w("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return !c.face && !c.voice ? null : x ? /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Teach FAITH ",
        s
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        k == null || k.stop(), v(null), p(!1), w("");
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    c.face && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: E, disabled: !!k, children: "Teach my face" }),
    c.face && j.err && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: j.err }),
    c.voice && /* @__PURE__ */ o.jsx("button", { onClick: M, children: k ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: m })
  ] }) }) : /* @__PURE__ */ o.jsx("button", { onClick: () => p(!0), children: "Teach FAITH me" });
}
function Ic(a, c) {
  var x;
  const s = D.useRef(0);
  D.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const p = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), a.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", p, !0), () => window.removeEventListener("pointerdown", p, !0);
  }, [(x = c == null ? void 0 : c.hub) == null ? void 0 : x.person.id]), D.useEffect(() => {
    c && !c.hub && c.household && a.screen && Cc(a.screen) && os(a.screen, null);
  }, [c]);
}
function Rc(a, c, s) {
  var k, v;
  const [x, p] = D.useState(0), [, m] = D.useState(0);
  D.useEffect(() => {
    p(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(k = c == null ? void 0 : c.hub) == null ? void 0 : k.remaining_seconds, (v = c == null ? void 0 : c.hub) == null ? void 0 : v.person.id]), D.useEffect(() => {
    if (!x) return;
    const j = setInterval(() => m((E) => E + 1), 1e3);
    return () => clearInterval(j);
  }, [x]);
  const w = x ? Math.max(0, Math.round((x - Date.now()) / 1e3)) : 1 / 0;
  return { soon: w <= 20, left: w, stay: () => a.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const us = async (a) => {
  await a.call("/api/ha/hub/signout").catch(() => {
  }), os(a.screen, null);
};
function wp({ api: a }) {
  const { data: c, err: s, load: x } = Vr(a, "/api/ha/view", { cards: [] }, 1e4), [p, m] = D.useState(null), [w, k] = D.useState(null), [v, j] = D.useState("");
  Ic(a, c);
  const E = Rc(a, c, x);
  return a.screen ? s ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(s) }) }) : c ? c.hub ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ o.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        E.soon ? ` · signing out in ${E.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
      E.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: E.stay, children: "Stay" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => us(a), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Lc, { api: a }) }) : w ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Mc, { api: a, people: p, pick: w, onBack: () => k(null), onDone: () => {
    k(null), m(null);
  } }) }) : p ? /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => m(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "people", children: p.people.map((M) => /* @__PURE__ */ o.jsxs("button", { className: `person ${p.suggested === M.id ? "suggested" : ""}`, onClick: () => k(M), children: [
      /* @__PURE__ */ o.jsx(kt, { p: M, size: 52 }),
      M.name
    ] }, M.id)) })
  ] }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => Pc(a).then((M) => {
        m(M);
        const L = M.people.find((g) => g.id === M.suggested);
        L && k(L);
      }).catch((M) => j(M.message)), children: "Sign in" }) })
    ] }),
    v && /* @__PURE__ */ o.jsx("div", { className: "err", children: v })
  ] }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ o.jsx("code", { children: "screen: kitchen" })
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
], Sp = (a) => {
  var c;
  return ((c = kp.find(([s]) => s.test(a))) == null ? void 0 : c[1]) ?? a.replace(/_/g, " ");
};
let jp;
const _n = () => jp ?? (jp = new AudioContext()), Np = (a) => {
  const c = new Uint8Array(a.fftSize);
  a.getByteTimeDomainData(c);
  let s = 0;
  for (const x of c) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / c.length) * 4);
}, cs = (a) => {
  let c = "";
  for (let s = 0; s < a.length; s += 32768) c += String.fromCharCode(...a.subarray(s, s + 32768));
  return btoa(c);
};
function ds(a, c, s = "") {
  const [x, p] = D.useState([]), [m, w] = D.useState(!1), [k, v] = D.useState(null), [j, E] = D.useState(!1), [M, L] = D.useState(0), g = D.useRef(null), b = D.useRef(null), H = D.useRef(null), Q = D.useCallback(() => {
    g.current = null, a.call("/api/ha/chat/history").then((se) => {
      g.current = se.conversation_id, p(se.messages.map((Z) => ({ me: Z.role === "user", text: Z.content })));
    }).catch(() => p([]));
  }, [a]);
  D.useEffect(() => {
    Q();
    const se = (Z) => {
      var G;
      ((G = Z.detail) == null ? void 0 : G.screen) === a.screen && Q();
    };
    return window.addEventListener("faith-hub-changed", se), () => window.removeEventListener("faith-hub-changed", se);
  }, [Q]);
  const [, ge] = D.useState(0);
  D.useEffect(() => {
    if (!M) return;
    const se = setTimeout(() => ge((Z) => Z + 1), 3100);
    return () => clearTimeout(se);
  }, [M]), D.useEffect(() => () => {
    var se;
    (se = H.current) == null || se.pause();
  }, []);
  const Pe = async (se) => {
    var Z;
    try {
      const G = await a.call("/api/ha/speak", { text: se });
      (Z = H.current) == null || Z.pause();
      const W = new Audio(`data:${G.mime};base64,${G.audio}`), ne = _n().createAnalyser();
      ne.fftSize = 512, _n().createMediaElementSource(W).connect(ne), ne.connect(_n().destination), H.current = W, b.current = ne, E(!0);
      const ve = () => {
        H.current === W && (b.current = null, E(!1));
      };
      W.onended = ve, W.onerror = ve, await _n().resume(), await W.play();
    } catch {
      b.current = null, E(!1);
    }
  }, ke = async (se, Z) => {
    w(!0), p((G) => [...G, ...Z ? [{ me: !0, text: Z }] : [], { text: "…" }]);
    try {
      const G = await a.call("/api/ha/chat", { ...se, ...s ? { lead: s } : {}, conversation_id: g.current });
      g.current = G.conversation_id, p((W) => {
        var ne;
        return [
          ...W.slice(0, -1),
          ...G.heard ? [{ me: !0, text: G.heard + (G.speaker ? ` (${G.speaker.name}${G.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...G.confirms.map((ve) => ({ text: "", confirm: ve })),
          ...G.approvals.map((ve) => ({ text: "", waiting: ve.summary })),
          { text: G.text, tools: G.tools, photos: (ne = G.photos) != null && ne.length ? G.photos : void 0 }
        ];
      }), L(Date.now()), c && G.text && Pe(G.text);
    } catch (G) {
      p((W) => [...W.slice(0, -1), { text: ft(G.message) === G.message ? `Sorry, that didn't work: ${G.message}` : ft(G.message) }]);
    } finally {
      w(!1);
    }
  }, we = async () => {
    var se;
    if (k) {
      k.stop(), v(null);
      return;
    }
    (se = H.current) == null || se.pause(), b.current = null, E(!1);
    try {
      const Z = await navigator.mediaDevices.getUserMedia({ audio: !0 }), G = new MediaRecorder(Z), W = [];
      try {
        const ne = _n().createAnalyser();
        ne.fftSize = 512, _n().createMediaStreamSource(Z).connect(ne), b.current = ne, _n().resume();
      } catch {
      }
      G.ondataavailable = (ne) => ne.data.size && W.push(ne.data), G.onstop = async () => {
        Z.getTracks().forEach((ve) => ve.stop()), b.current = null;
        const ne = new Blob(W, { type: G.mimeType || "audio/webm" });
        ke({ audio: cs(new Uint8Array(await ne.arrayBuffer())), mime: ne.type.split(";")[0] }, "");
      }, G.start(), v(G);
    } catch {
      p((Z) => [...Z, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, De = (se, Z) => a.call(`/api/ha/confirm/${se}`, { approve: Z }).then((G) => p((W) => W.map((ne) => {
    var ve;
    return ((ve = ne.confirm) == null ? void 0 : ve.id) === se ? { ...ne, confirm: { ...ne.confirm, done: G.text } } : ne;
  }))).catch((G) => p((W) => [...W, { text: G.message }])), he = D.useCallback(() => b.current ? Np(b.current) : void 0, []), ue = k ? "listening" : m ? "thinking" : j || !c && Date.now() - M < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: m, rec: k, state: ue, level: he, send: ke, mic: we, answer: De, fresh: () => {
    g.current = null, p([]);
  } };
}
function Fc({ api: a, photos: c }) {
  const [s, x] = D.useState({});
  D.useEffect(() => {
    let m = !0;
    for (const w of c) a.call("/api/ha/photo", { source: w.source, id: w.id }).then((k) => m && x((v) => ({ ...v, [w.id]: k.data_url }))).catch(() => {
    });
    return () => {
      m = !1;
    };
  }, [c.map((m) => m.id).join()]);
  const p = (m) => {
    var w;
    return [m.kind === "video" ? "Video" : "Photo", m.taken && `from ${m.taken.slice(0, 10)}`, m.place && `in ${m.place}`, ((w = m.people) == null ? void 0 : w.length) && `with ${m.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ o.jsx("div", { className: "photos", children: c.map((m) => /* @__PURE__ */ o.jsxs("a", { href: m.link, target: "_blank", rel: "noreferrer", "aria-label": `${p(m)}. Opens in Immich.`, title: p(m), children: [
    s[m.id] ? /* @__PURE__ */ o.jsx("img", { src: s[m.id], alt: "" }) : /* @__PURE__ */ o.jsx("span", { className: "ph" }),
    m.kind === "video" && /* @__PURE__ */ o.jsx("span", { className: "vid", children: "Video" })
  ] }, m.id)) });
}
function fs({ l: a, answer: c }) {
  return a.confirm ? /* @__PURE__ */ o.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ o.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ o.jsx("b", { children: a.confirm.summary })
    ] }),
    a.confirm.done ? /* @__PURE__ */ o.jsx("div", { className: "meta", children: a.confirm.done }) : /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => c(a.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => c(a.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ o.jsx("div", { className: "box wait", children: /* @__PURE__ */ o.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ o.jsx("b", { children: a.waiting })
  ] }) });
}
const Ep = 28e6;
async function Cp(a) {
  var p;
  const c = await createImageBitmap(a), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (p = c.close) == null || p.call(c), x.toDataURL("image/jpeg", 0.85);
}
function Ac({ c: a, placeholder: c = "Ask FAITH" }) {
  const [s, x] = D.useState(""), [p, m] = D.useState(null), [w, k] = D.useState(""), v = D.useRef(null), j = async (M) => {
    if (k(""), !!M)
      try {
        if (M.type.startsWith("video/")) {
          if (M.size > Ep) {
            k("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          m({ kind: "video", data: cs(new Uint8Array(await M.arrayBuffer())), mime: M.type, name: M.name });
        } else m({ kind: "photo", data: await Cp(M) });
      } catch {
        k("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, E = () => {
    const M = s.trim();
    if (!M && !p || a.busy) return;
    const L = { text: M };
    (p == null ? void 0 : p.kind) === "photo" && (L.image = p.data), (p == null ? void 0 : p.kind) === "video" && (L.video = p.data, L.video_mime = p.mime), a.send(L, p ? `${p.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${M ? `: ${M}` : ""}` : M), x(""), m(null);
  };
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    (p || w) && /* @__PURE__ */ o.jsxs("div", { className: "attached", role: "status", children: [
      (p == null ? void 0 : p.kind) === "photo" && /* @__PURE__ */ o.jsx("img", { src: p.data, alt: "The photo you're sending" }),
      (p == null ? void 0 : p.kind) === "video" && /* @__PURE__ */ o.jsxs("span", { children: [
        "🎞️ ",
        p.name
      ] }),
      w && /* @__PURE__ */ o.jsx("span", { children: w }),
      p && /* @__PURE__ */ o.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => m(null), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (M) => {
      M.preventDefault(), E();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: a.rec ? "rec" : "", title: a.rec ? "Stop and send" : "Talk", "aria-label": a.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!a.rec, disabled: a.busy, onClick: a.mic, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: a.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: a.busy || !!a.rec, onClick: () => {
        var M;
        return (M = v.current) == null ? void 0 : M.click();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ o.jsx("input", { ref: v, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (M) => {
        var L;
        j((L = M.target.files) == null ? void 0 : L[0]), M.target.value = "";
      } }),
      /* @__PURE__ */ o.jsx("input", { value: s, onChange: (M) => x(M.target.value), "aria-label": "Message to FAITH", placeholder: a.rec ? "Listening… tap stop when done" : p ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: a.busy || !s.trim() && !p, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function _p({ api: a, config: c }) {
  const s = ds(a, c.speak === !0), x = D.useRef(null);
  return D.useEffect(() => {
    var p;
    (p = x.current) == null || p.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(ni, { className: "emblem", size: 56, tone: a.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((p, m) => {
        var w, k;
        return p.confirm || p.waiting ? /* @__PURE__ */ o.jsx(fs, { l: p, answer: s.answer }, m) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: p.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${p.me ? "me" : "faith"}`, children: p.me ? p.text : /* @__PURE__ */ o.jsx(as, { text: p.text }) }),
          !!((w = p.photos) != null && w.length) && /* @__PURE__ */ o.jsx(Fc, { api: a, photos: p.photos }),
          !!((k = p.tools) != null && k.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(p.tools.map(Sp))].map((v) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: v }, v)) })
        ] }, m);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx(Ac, { c: s })
  ] });
}
const zp = (a) => a.getHours() < 5 ? "Good night" : a.getHours() < 12 ? "Good morning" : a.getHours() < 18 ? "Good afternoon" : "Good evening";
function Tp({ api: a, config: c }) {
  var he, ue, Ie, se, Z, G;
  const { data: s, err: x, load: p } = Vr(a, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), m = ds(a, c.speak !== !1), [w, k] = D.useState(/* @__PURE__ */ new Date()), [v, j] = D.useState(null), [E, M] = D.useState(null);
  D.useEffect(() => {
    const W = setInterval(() => k(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(W);
  }, []), Ic(a, s);
  const L = Rc(a, s, p), g = !!a.screen && !!s && !s.person;
  D.useEffect(() => {
    g && (s != null && s.can_sign_in) && Pc(a).then(j).catch(() => {
    });
  }, [g, s == null ? void 0 : s.can_sign_in, (he = s == null ? void 0 : s.hub) == null ? void 0 : he.person.id]);
  const b = yp(a, !!(g && (v != null && v.face_scan) && !(s != null && s.hub) && !E), (W) => j((ne) => ne && ne.suggested !== W ? { ...ne, suggested: W } : ne)), H = ((ue = s == null ? void 0 : s.hub) == null ? void 0 : ue.person) ?? (s == null ? void 0 : s.person) ?? null, Q = [...m.lines].reverse().find((W) => !W.me && !W.confirm && !W.waiting), ge = [...m.lines].reverse().find((W) => W.me), Pe = m.lines.filter((W) => W.confirm && !W.confirm.done || W.waiting).slice(-2), ke = s == null ? void 0 : s.cards.flatMap((W) => W.kind === "schedule" ? W.items ?? [] : []).find((W) => !W.done && pp(W.time, w)), we = Number(c.size) || 300, De = m.rec ? "Listening… tap FAITH to send" : m.busy ? "Thinking…" : m.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("div", { className: "clock", children: w.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: w.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
        !!(s != null && s.pending_approvals) && /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
          s.pending_approvals,
          " waiting for approval"
        ] }),
        (s == null ? void 0 : s.hub) && L.soon && /* @__PURE__ */ o.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          s.hub.person.name,
          " in ",
          L.left,
          "s"
        ] }),
        (s == null ? void 0 : s.hub) && L.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: L.stay, children: "Stay" }),
        ((Ie = s == null ? void 0 : s.hub) == null ? void 0 : Ie.teach) && /* @__PURE__ */ o.jsx(xp, { api: a, teach: s.hub.teach, name: s.hub.person.name }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => us(a).then(p), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        zp(w),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: H ? H.name : "Everyone" }),
        "."
      ] }),
      (ke || !!((se = s == null ? void 0 : s.home) != null && se.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [ke ? `Next: ${Hr(ke.time)} ${ke.title}` : "", (Z = s == null ? void 0 : s.home) != null && Z.length ? `Home now: ${s.home.map((W) => W.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: m.mic, disabled: m.busy, "aria-label": m.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(ni, { size: we, tone: a.dark ? "dark" : "light", state: m.state, level: m.level }) }),
      De && /* @__PURE__ */ o.jsx("div", { className: "hint", children: De }),
      ge && !m.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        ge.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: Q && Q.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(as, { text: Q.text }),
        !!((G = Q.photos) != null && G.length) && /* @__PURE__ */ o.jsx(Fc, { api: a, photos: Q.photos.slice(0, 6) })
      ] }) }),
      Pe.map((W, ne) => /* @__PURE__ */ o.jsx(fs, { l: W, answer: m.answer }, ne))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx(Ac, { c: m, placeholder: "Or type to FAITH" }),
    g && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Lc, { api: a }) }),
    g && v && !(s != null && s.hub) && /* @__PURE__ */ o.jsxs("div", { className: "faces", children: [
      v.people.map((W) => /* @__PURE__ */ o.jsxs("button", { className: `face ${v.suggested === W.id ? "on" : ""}`, "aria-current": v.suggested === W.id ? "true" : void 0, onClick: () => M(W), children: [
        /* @__PURE__ */ o.jsx(kt, { p: W, size: 56, ring: v.suggested === W.id }),
        W.name,
        v.suggested === W.id && /* @__PURE__ */ o.jsx("span", { className: "pill", children: "I see you" })
      ] }, W.id)),
      b && /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", children: b })
    ] }),
    E && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Mc, { api: a, people: v, pick: E, onBack: () => M(null), onDone: () => {
      M(null), p();
    } }) })
  ] });
}
const Sc = (a) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: a.currency || "USD" }).format(a.amount);
  } catch {
    return `${a.amount.toFixed(2)} ${a.currency}`;
  }
};
function Pp({ api: a, config: c }) {
  const { data: s, err: x, load: p } = Vr(a, "/api/ha/rewards"), [m, w] = D.useState(""), k = (j, E, M) => a.call(j, { args: E }).then((L) => {
    w(L.approval ? `${M} A grown-up will approve it.` : M), p();
  }).catch((L) => w(L.message));
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const v = (j) => `${j} pt${j === 1 ? "" : "s"}`;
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
            /* @__PURE__ */ o.jsx("b", { children: Sc(s.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Jobs" }),
        !s.activities.some((j) => j.kids_can_claim) && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.activities.filter((j) => j.kids_can_claim).map((j) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsx("span", { className: "grow", children: j.name }),
          /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
            "+",
            v(j.points)
          ] }),
          /* @__PURE__ */ o.jsx("button", { onClick: () => k("/api/ha/rewards/claim", { activity: j.id }, `Asked for ${v(j.points)} for "${j.name}".`), children: "I did it" })
        ] }, j.id)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Rewards" }),
        !s.rewards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.rewards.map((j) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
            j.name,
            j.kind === "money" && j.amount && s.me.card && !/card/i.test(j.name) ? /* @__PURE__ */ o.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(j.cost) }),
          /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: s.me.points < j.cost, onClick: () => k("/api/ha/rewards/redeem", { reward: j.id }, `Asked for "${j.name}".`), children: "Get it" })
        ] }, j.id)) })
      ] })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      !s.kids.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ o.jsx("ul", { children: s.kids.map((j) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ o.jsx(kt, { p: j, size: 34 }),
        /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
          j.name,
          j.card && /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
            " · card ",
            Sc(j.card)
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(j.points) }),
        s.can_give && /* @__PURE__ */ o.jsx("div", { className: "btns", children: s.allowed_points.map((E) => /* @__PURE__ */ o.jsxs("button", { "aria-label": `Give ${j.name} ${v(E)}`, onClick: () => k("/api/ha/rewards/award", { person: j.id, points: E, reason: "Well done (from the dashboard)" }, `Gave ${j.name} ${v(E)}.`), children: [
          "+",
          E
        ] }, E)) })
      ] }, j.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: m })
  ] });
}
const jc = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Mp({ api: a, config: c }) {
  const s = c.quote ?? jc[Math.floor(Date.now() / 864e5) % jc.length], x = D.useRef(null), p = () => {
    var m;
    return (m = x.current) == null ? void 0 : m.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: c.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { ref: x, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: p, onKeyDown: (m) => {
    (m.key === "Enter" || m.key === " ") && p();
  }, children: [
    /* @__PURE__ */ o.jsx(ni, { size: c.size ?? 72, tone: a.dark ? "dark" : "light", state: "idle" }),
    /* @__PURE__ */ o.jsx("div", { className: "talk-quote", children: s })
  ] }) });
}
function zn(a, c, s, x, p) {
  if (customElements.get(a)) return;
  class m extends HTMLElement {
    constructor() {
      super(...arguments);
      Ke(this, "_hass");
      Ke(this, "_config");
      Ke(this, "_root");
      Ke(this, "_api");
    }
    setConfig(v) {
      this._config = { ...v }, this._api = void 0, this.render();
    }
    set hass(v) {
      const j = !this._hass;
      this._hass = v, j && this.render();
    }
    getCardSize() {
      return p;
    }
    static getStubConfig() {
      return a === "faith-who-card" || a === "faith-hub-card" ? { screen: "kitchen" } : {};
    }
    connectedCallback() {
      this.render();
    }
    render() {
      if (!(!this._config || !this._hass)) {
        if (!this._root) {
          const v = this.shadowRoot ?? this.attachShadow({ mode: "open" }), j = document.createElement("style");
          j.textContent = Qf, v.appendChild(j);
          const E = document.createElement("div");
          v.appendChild(E), this._root = Vf.createRoot(E);
        }
        this._api ?? (this._api = Yf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(a, m), (window.customCards ?? (window.customCards = [])).push({ type: a, name: c, description: s, preview: !1 });
}
let Nc = !1;
function ts() {
  if (!Nc) {
    Nc = !0, zn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", vp, 6), zn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", wp, 2), zn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", _p, 6), zn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Tp, 9), zn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", lp, 12), zn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Mp, 2), zn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Pp, 4);
    for (const a of [0, 500, 2e3, 6e3]) setTimeout(Lp, a);
  }
}
const Ec = () => !!customElements.get("home-assistant");
if (Ec()) ts();
else {
  const a = setInterval(() => {
    Ec() && (clearInterval(a), ts());
  }, 50);
  setTimeout(() => {
    clearInterval(a), ts();
  }, 2e4);
}
function Lp() {
  const a = [], c = (s) => s.querySelectorAll("*").forEach((x) => {
    var p;
    if (x.tagName === "HUI-ERROR-CARD") {
      const m = x._config ?? x.config ?? {};
      /faith-[a-z-]*card/.test(`${((p = m.origConfig) == null ? void 0 : p.type) ?? ""} ${m.message ?? ""} ${m.error ?? ""}`) && a.push(x);
    }
    x.shadowRoot && c(x.shadowRoot);
  });
  c(document);
  for (const s of a) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return a.length;
}
export {
  kt as Avatar,
  fs as Held,
  as as Md,
  ls as inkOn,
  ft as plain,
  us as signOut,
  ds as useChat,
  Vr as useView
};
