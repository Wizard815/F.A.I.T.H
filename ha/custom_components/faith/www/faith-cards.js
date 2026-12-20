var Rf = Object.defineProperty;
var If = (a, c, s) => c in a ? Rf(a, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : a[c] = s;
var Ke = (a, c, s) => If(a, typeof c != "symbol" ? c + "" : c, s);
var Ko = { exports: {} }, br = {}, Go = { exports: {} }, ae = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nc;
function Ff() {
  if (nc) return ae;
  nc = 1;
  var a = Symbol.for("react.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), g = Symbol.for("react.provider"), w = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), E = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), M = Symbol.iterator;
  function L(f) {
    return f === null || typeof f != "object" ? null : (f = M && f[M] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var m = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, H = {};
  function Q(f, z, U) {
    this.props = f, this.context = z, this.refs = H, this.updater = U || m;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(f, z) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, z, "setState");
  }, Q.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function ge() {
  }
  ge.prototype = Q.prototype;
  function Pe(f, z, U) {
    this.props = f, this.context = z, this.refs = H, this.updater = U || m;
  }
  var ke = Pe.prototype = new ge();
  ke.constructor = Pe, A(ke, Q.prototype), ke.isPureReactComponent = !0;
  var we = Array.isArray, De = Object.prototype.hasOwnProperty, he = { current: null }, ue = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Re(f, z, U) {
    var J, re = {}, le = null, ce = null;
    if (z != null) for (J in z.ref !== void 0 && (ce = z.ref), z.key !== void 0 && (le = "" + z.key), z) De.call(z, J) && !ue.hasOwnProperty(J) && (re[J] = z[J]);
    var q = arguments.length - 2;
    if (q === 1) re.children = U;
    else if (1 < q) {
      for (var oe = Array(q), Ne = 0; Ne < q; Ne++) oe[Ne] = arguments[Ne + 2];
      re.children = oe;
    }
    if (f && f.defaultProps) for (J in q = f.defaultProps, q) re[J] === void 0 && (re[J] = q[J]);
    return { $$typeof: a, type: f, key: le, ref: ce, props: re, _owner: he.current };
  }
  function se(f, z) {
    return { $$typeof: a, type: f.type, key: z, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function Z(f) {
    return typeof f == "object" && f !== null && f.$$typeof === a;
  }
  function G(f) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(U) {
      return z[U];
    });
  }
  var W = /\/+/g;
  function ne(f, z) {
    return typeof f == "object" && f !== null && f.key != null ? G("" + f.key) : z.toString(36);
  }
  function ve(f, z, U, J, re) {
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
    if (ce) return ce = f, re = re(ce), f = J === "" ? "." + ne(ce, 0) : J, we(re) ? (U = "", f != null && (U = f.replace(W, "$&/") + "/"), ve(re, z, U, "", function(Ne) {
      return Ne;
    })) : re != null && (Z(re) && (re = se(re, U + (!re.key || ce && ce.key === re.key ? "" : ("" + re.key).replace(W, "$&/") + "/") + f)), z.push(re)), 1;
    if (ce = 0, J = J === "" ? "." : J + ":", we(f)) for (var q = 0; q < f.length; q++) {
      le = f[q];
      var oe = J + ne(le, q);
      ce += ve(le, z, U, oe, re);
    }
    else if (oe = L(f), typeof oe == "function") for (f = oe.call(f), q = 0; !(le = f.next()).done; ) le = le.value, oe = J + ne(le, q++), ce += ve(le, z, U, oe, re);
    else if (le === "object") throw z = String(f), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return ce;
  }
  function Oe(f, z, U) {
    if (f == null) return f;
    var J = [], re = 0;
    return ve(f, J, "", "", function(le) {
      return z.call(U, le, re++);
    }), J;
  }
  function Te(f) {
    if (f._status === -1) {
      var z = f._result;
      z = z(), z.then(function(U) {
        (f._status === 0 || f._status === -1) && (f._status = 1, f._result = U);
      }, function(U) {
        (f._status === 0 || f._status === -1) && (f._status = 2, f._result = U);
      }), f._status === -1 && (f._status = 0, f._result = z);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var ye = { current: null }, O = { transition: null }, N = { ReactCurrentDispatcher: ye, ReactCurrentBatchConfig: O, ReactCurrentOwner: he };
  function P() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ae.Children = { map: Oe, forEach: function(f, z, U) {
    Oe(f, function() {
      z.apply(this, arguments);
    }, U);
  }, count: function(f) {
    var z = 0;
    return Oe(f, function() {
      z++;
    }), z;
  }, toArray: function(f) {
    return Oe(f, function(z) {
      return z;
    }) || [];
  }, only: function(f) {
    if (!Z(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, ae.Component = Q, ae.Fragment = s, ae.Profiler = h, ae.PureComponent = Pe, ae.StrictMode = x, ae.Suspense = v, ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = N, ae.act = P, ae.cloneElement = function(f, z, U) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var J = A({}, f.props), re = f.key, le = f.ref, ce = f._owner;
    if (z != null) {
      if (z.ref !== void 0 && (le = z.ref, ce = he.current), z.key !== void 0 && (re = "" + z.key), f.type && f.type.defaultProps) var q = f.type.defaultProps;
      for (oe in z) De.call(z, oe) && !ue.hasOwnProperty(oe) && (J[oe] = z[oe] === void 0 && q !== void 0 ? q[oe] : z[oe]);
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
    return f = { $$typeof: w, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: g, _context: f }, f.Consumer = f;
  }, ae.createElement = Re, ae.createFactory = function(f) {
    var z = Re.bind(null, f);
    return z.type = f, z;
  }, ae.createRef = function() {
    return { current: null };
  }, ae.forwardRef = function(f) {
    return { $$typeof: k, render: f };
  }, ae.isValidElement = Z, ae.lazy = function(f) {
    return { $$typeof: _, _payload: { _status: -1, _result: f }, _init: Te };
  }, ae.memo = function(f, z) {
    return { $$typeof: E, type: f, compare: z === void 0 ? null : z };
  }, ae.startTransition = function(f) {
    var z = O.transition;
    O.transition = {};
    try {
      f();
    } finally {
      O.transition = z;
    }
  }, ae.unstable_act = P, ae.useCallback = function(f, z) {
    return ye.current.useCallback(f, z);
  }, ae.useContext = function(f) {
    return ye.current.useContext(f);
  }, ae.useDebugValue = function() {
  }, ae.useDeferredValue = function(f) {
    return ye.current.useDeferredValue(f);
  }, ae.useEffect = function(f, z) {
    return ye.current.useEffect(f, z);
  }, ae.useId = function() {
    return ye.current.useId();
  }, ae.useImperativeHandle = function(f, z, U) {
    return ye.current.useImperativeHandle(f, z, U);
  }, ae.useInsertionEffect = function(f, z) {
    return ye.current.useInsertionEffect(f, z);
  }, ae.useLayoutEffect = function(f, z) {
    return ye.current.useLayoutEffect(f, z);
  }, ae.useMemo = function(f, z) {
    return ye.current.useMemo(f, z);
  }, ae.useReducer = function(f, z, U) {
    return ye.current.useReducer(f, z, U);
  }, ae.useRef = function(f) {
    return ye.current.useRef(f);
  }, ae.useState = function(f) {
    return ye.current.useState(f);
  }, ae.useSyncExternalStore = function(f, z, U) {
    return ye.current.useSyncExternalStore(f, z, U);
  }, ae.useTransition = function() {
    return ye.current.useTransition();
  }, ae.version = "18.3.1", ae;
}
var rc;
function ls() {
  return rc || (rc = 1, Go.exports = Ff()), Go.exports;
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
var lc;
function $f() {
  if (lc) return br;
  lc = 1;
  var a = ls(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, h = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, g = { key: !0, ref: !0, __self: !0, __source: !0 };
  function w(k, v, E) {
    var _, M = {}, L = null, m = null;
    E !== void 0 && (L = "" + E), v.key !== void 0 && (L = "" + v.key), v.ref !== void 0 && (m = v.ref);
    for (_ in v) x.call(v, _) && !g.hasOwnProperty(_) && (M[_] = v[_]);
    if (k && k.defaultProps) for (_ in v = k.defaultProps, v) M[_] === void 0 && (M[_] = v[_]);
    return { $$typeof: c, type: k, key: L, ref: m, props: M, _owner: h.current };
  }
  return br.Fragment = s, br.jsx = w, br.jsxs = w, br;
}
var ic;
function Af() {
  return ic || (ic = 1, Ko.exports = $f()), Ko.exports;
}
var o = Af(), D = ls(), ei = {}, Yo = { exports: {} }, ot = {}, Xo = { exports: {} }, Zo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oc;
function Of() {
  return oc || (oc = 1, (function(a) {
    function c(O, N) {
      var P = O.length;
      O.push(N);
      e: for (; 0 < P; ) {
        var f = P - 1 >>> 1, z = O[f];
        if (0 < h(z, N)) O[f] = N, O[P] = z, P = f;
        else break e;
      }
    }
    function s(O) {
      return O.length === 0 ? null : O[0];
    }
    function x(O) {
      if (O.length === 0) return null;
      var N = O[0], P = O.pop();
      if (P !== N) {
        O[0] = P;
        e: for (var f = 0, z = O.length, U = z >>> 1; f < U; ) {
          var J = 2 * (f + 1) - 1, re = O[J], le = J + 1, ce = O[le];
          if (0 > h(re, P)) le < z && 0 > h(ce, re) ? (O[f] = ce, O[le] = P, f = le) : (O[f] = re, O[J] = P, f = J);
          else if (le < z && 0 > h(ce, P)) O[f] = ce, O[le] = P, f = le;
          else break e;
        }
      }
      return N;
    }
    function h(O, N) {
      var P = O.sortIndex - N.sortIndex;
      return P !== 0 ? P : O.id - N.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var g = performance;
      a.unstable_now = function() {
        return g.now();
      };
    } else {
      var w = Date, k = w.now();
      a.unstable_now = function() {
        return w.now() - k;
      };
    }
    var v = [], E = [], _ = 1, M = null, L = 3, m = !1, A = !1, H = !1, Q = typeof setTimeout == "function" ? setTimeout : null, ge = typeof clearTimeout == "function" ? clearTimeout : null, Pe = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function ke(O) {
      for (var N = s(E); N !== null; ) {
        if (N.callback === null) x(E);
        else if (N.startTime <= O) x(E), N.sortIndex = N.expirationTime, c(v, N);
        else break;
        N = s(E);
      }
    }
    function we(O) {
      if (H = !1, ke(O), !A) if (s(v) !== null) A = !0, Te(De);
      else {
        var N = s(E);
        N !== null && ye(we, N.startTime - O);
      }
    }
    function De(O, N) {
      A = !1, H && (H = !1, ge(Re), Re = -1), m = !0;
      var P = L;
      try {
        for (ke(N), M = s(v); M !== null && (!(M.expirationTime > N) || O && !G()); ) {
          var f = M.callback;
          if (typeof f == "function") {
            M.callback = null, L = M.priorityLevel;
            var z = f(M.expirationTime <= N);
            N = a.unstable_now(), typeof z == "function" ? M.callback = z : M === s(v) && x(v), ke(N);
          } else x(v);
          M = s(v);
        }
        if (M !== null) var U = !0;
        else {
          var J = s(E);
          J !== null && ye(we, J.startTime - N), U = !1;
        }
        return U;
      } finally {
        M = null, L = P, m = !1;
      }
    }
    var he = !1, ue = null, Re = -1, se = 5, Z = -1;
    function G() {
      return !(a.unstable_now() - Z < se);
    }
    function W() {
      if (ue !== null) {
        var O = a.unstable_now();
        Z = O;
        var N = !0;
        try {
          N = ue(!0, O);
        } finally {
          N ? ne() : (he = !1, ue = null);
        }
      } else he = !1;
    }
    var ne;
    if (typeof Pe == "function") ne = function() {
      Pe(W);
    };
    else if (typeof MessageChannel < "u") {
      var ve = new MessageChannel(), Oe = ve.port2;
      ve.port1.onmessage = W, ne = function() {
        Oe.postMessage(null);
      };
    } else ne = function() {
      Q(W, 0);
    };
    function Te(O) {
      ue = O, he || (he = !0, ne());
    }
    function ye(O, N) {
      Re = Q(function() {
        O(a.unstable_now());
      }, N);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, a.unstable_continueExecution = function() {
      A || m || (A = !0, Te(De));
    }, a.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : se = 0 < O ? Math.floor(1e3 / O) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return L;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(v);
    }, a.unstable_next = function(O) {
      switch (L) {
        case 1:
        case 2:
        case 3:
          var N = 3;
          break;
        default:
          N = L;
      }
      var P = L;
      L = N;
      try {
        return O();
      } finally {
        L = P;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(O, N) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var P = L;
      L = O;
      try {
        return N();
      } finally {
        L = P;
      }
    }, a.unstable_scheduleCallback = function(O, N, P) {
      var f = a.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? f + P : f) : P = f, O) {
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
      return z = P + z, O = { id: _++, callback: N, priorityLevel: O, startTime: P, expirationTime: z, sortIndex: -1 }, P > f ? (O.sortIndex = P, c(E, O), s(v) === null && O === s(E) && (H ? (ge(Re), Re = -1) : H = !0, ye(we, P - f))) : (O.sortIndex = z, c(v, O), A || m || (A = !0, Te(De))), O;
    }, a.unstable_shouldYield = G, a.unstable_wrapCallback = function(O) {
      var N = L;
      return function() {
        var P = L;
        L = N;
        try {
          return O.apply(this, arguments);
        } finally {
          L = P;
        }
      };
    };
  })(Zo)), Zo;
}
var sc;
function bf() {
  return sc || (sc = 1, Xo.exports = Of()), Xo.exports;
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
var ac;
function Hf() {
  if (ac) return ot;
  ac = 1;
  var a = ls(), c = bf();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), h = {};
  function g(e, t) {
    w(e, t), w(e + "Capture", t);
  }
  function w(e, t) {
    for (h[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var k = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), v = Object.prototype.hasOwnProperty, E = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, _ = {}, M = {};
  function L(e) {
    return v.call(M, e) ? !0 : v.call(_, e) ? !1 : E.test(e) ? M[e] = !0 : (_[e] = !0, !1);
  }
  function m(e, t, n, r) {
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
  function A(e, t, n, r) {
    if (t === null || typeof t > "u" || m(e, t, n, r)) return !0;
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
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, l, r) && (n = null), r || l === null ? L(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var we = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, De = Symbol.for("react.element"), he = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), Re = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), G = Symbol.for("react.context"), W = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), ve = Symbol.for("react.suspense_list"), Oe = Symbol.for("react.memo"), Te = Symbol.for("react.lazy"), ye = Symbol.for("react.offscreen"), O = Symbol.iterator;
  function N(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var P = Object.assign, f;
  function z(e) {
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
        } catch (C) {
          var r = C;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (C) {
          r = C;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (C) {
          r = C;
        }
        e();
      }
    } catch (C) {
      if (C && r && typeof C.stack == "string") {
        for (var l = C.stack.split(`
`), i = r.stack.split(`
`), u = l.length - 1, d = i.length - 1; 1 <= u && 0 <= d && l[u] !== i[d]; ) d--;
        for (; 1 <= u && 0 <= d; u--, d--) if (l[u] !== i[d]) {
          if (u !== 1 || d !== 1)
            do
              if (u--, d--, 0 > d || l[u] !== i[d]) {
                var p = `
` + l[u].replace(" at new ", " at ");
                return e.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", e.displayName)), p;
              }
            while (1 <= u && 0 <= d);
          break;
        }
      }
    } finally {
      U = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? z(e) : "";
  }
  function re(e) {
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
      case Re:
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
      case Oe:
        return t = e.displayName || null, t !== null ? t : le(e.type) || "Memo";
      case Te:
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
        return t === Re ? "StrictMode" : "Mode";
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
  function T(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function b(e, t) {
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
    t.hasOwnProperty("value") ? It(e, t.type, n) : t.hasOwnProperty("defaultValue") && It(e, t.type, q(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function pt(e, t, n) {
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
  var tr = Array.isArray;
  function zn(e, t, n, r) {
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
  function ni(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return P({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function fs(e, t) {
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
  function ps(e, t) {
    var n = q(t.value), r = q(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function hs(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function ms(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ri(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ms(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Qr, gs = (function(e) {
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
  }, $c = ["Webkit", "ms", "Moz", "O"];
  Object.keys(rr).forEach(function(e) {
    $c.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), rr[t] = rr[e];
    });
  });
  function vs(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || rr.hasOwnProperty(e) && rr[e] ? ("" + t).trim() : t + "px";
  }
  function ys(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = vs(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Ac = P({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function li(e, t) {
    if (t) {
      if (Ac[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ii(e, t) {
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
  var oi = null;
  function si(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ai = null, Pn = null, Mn = null;
  function xs(e) {
    if (e = Er(e)) {
      if (typeof ai != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ml(t), ai(e.stateNode, e.type, t));
    }
  }
  function ws(e) {
    Pn ? Mn ? Mn.push(e) : Mn = [e] : Pn = e;
  }
  function ks() {
    if (Pn) {
      var e = Pn, t = Mn;
      if (Mn = Pn = null, xs(e), t) for (e = 0; e < t.length; e++) xs(t[e]);
    }
  }
  function Ss(e, t) {
    return e(t);
  }
  function js() {
  }
  var ui = !1;
  function Ns(e, t, n) {
    if (ui) return e(t, n);
    ui = !0;
    try {
      return Ss(e, t, n);
    } finally {
      ui = !1, (Pn !== null || Mn !== null) && (js(), ks());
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
  var ci = !1;
  if (k) try {
    var ir = {};
    Object.defineProperty(ir, "passive", { get: function() {
      ci = !0;
    } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
  } catch {
    ci = !1;
  }
  function Oc(e, t, n, r, l, i, u, d, p) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (I) {
      this.onError(I);
    }
  }
  var or = !1, Kr = null, Gr = !1, di = null, bc = { onError: function(e) {
    or = !0, Kr = e;
  } };
  function Hc(e, t, n, r, l, i, u, d, p) {
    or = !1, Kr = null, Oc.apply(bc, arguments);
  }
  function Uc(e, t, n, r, l, i, u, d, p) {
    if (Hc.apply(this, arguments), or) {
      if (or) {
        var C = Kr;
        or = !1, Kr = null;
      } else throw Error(s(198));
      Gr || (Gr = !0, di = C);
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
  function Es(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Cs(e) {
    if (hn(e) !== e) throw Error(s(188));
  }
  function Bc(e) {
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
          if (i === n) return Cs(l), e;
          if (i === r) return Cs(l), t;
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
  function _s(e) {
    return e = Bc(e), e !== null ? Ts(e) : null;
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
  var zs = c.unstable_scheduleCallback, Ps = c.unstable_cancelCallback, Wc = c.unstable_shouldYield, Vc = c.unstable_requestPaint, Fe = c.unstable_now, Qc = c.unstable_getCurrentPriorityLevel, fi = c.unstable_ImmediatePriority, Ms = c.unstable_UserBlockingPriority, Yr = c.unstable_NormalPriority, Kc = c.unstable_LowPriority, Ls = c.unstable_IdlePriority, Xr = null, Pt = null;
  function Gc(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Xr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : Zc, Yc = Math.log, Xc = Math.LN2;
  function Zc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Yc(e) / Xc | 0) | 0;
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
  function qc(e, t) {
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
      var u = 31 - St(i), d = 1 << u, p = l[u];
      p === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[u] = qc(d, t)) : p <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function pi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ds() {
    var e = Zr;
    return Zr <<= 1, (Zr & 4194240) === 0 && (Zr = 64), e;
  }
  function hi(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function ar(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - St(t), e[t] = n;
  }
  function ed(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - St(n), i = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
    }
  }
  function mi(e, t) {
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
  var Is, gi, Fs, $s, As, vi = !1, el = [], Qt = null, Kt = null, Gt = null, ur = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map(), Yt = [], td = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Er(t), t !== null && gi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function nd(e, t, n, r, l) {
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
  function bs(e) {
    var t = mn(e.target);
    if (t !== null) {
      var n = hn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Es(n), t !== null) {
            e.blockedOn = t, As(e.priority, function() {
              Fs(n);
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
      var n = xi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        oi = r, n.target.dispatchEvent(r), oi = null;
      } else return t = Er(n), t !== null && gi(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Hs(e, t, n) {
    tl(e) && n.delete(t);
  }
  function rd() {
    vi = !1, Qt !== null && tl(Qt) && (Qt = null), Kt !== null && tl(Kt) && (Kt = null), Gt !== null && tl(Gt) && (Gt = null), ur.forEach(Hs), cr.forEach(Hs);
  }
  function fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vi || (vi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, rd)));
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
    for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) bs(n), n.blockedOn === null && Yt.shift();
  }
  var Ln = we.ReactCurrentBatchConfig, nl = !0;
  function ld(e, t, n, r) {
    var l = xe, i = Ln.transition;
    Ln.transition = null;
    try {
      xe = 1, yi(e, t, n, r);
    } finally {
      xe = l, Ln.transition = i;
    }
  }
  function id(e, t, n, r) {
    var l = xe, i = Ln.transition;
    Ln.transition = null;
    try {
      xe = 4, yi(e, t, n, r);
    } finally {
      xe = l, Ln.transition = i;
    }
  }
  function yi(e, t, n, r) {
    if (nl) {
      var l = xi(e, t, n, r);
      if (l === null) Fi(e, t, r, rl, n), Os(e, r);
      else if (nd(l, e, t, n, r)) r.stopPropagation();
      else if (Os(e, r), t & 4 && -1 < td.indexOf(e)) {
        for (; l !== null; ) {
          var i = Er(l);
          if (i !== null && Is(i), i = xi(e, t, n, r), i === null && Fi(e, t, r, rl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else Fi(e, t, r, null, n);
    }
  }
  var rl = null;
  function xi(e, t, n, r) {
    if (rl = null, e = si(r), e = mn(e), e !== null) if (t = hn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Es(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return rl = e, null;
  }
  function Us(e) {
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
          case fi:
            return 1;
          case Ms:
            return 4;
          case Yr:
          case Kc:
            return 16;
          case Ls:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, wi = null, ll = null;
  function Bs() {
    if (ll) return ll;
    var e, t = wi, n = t.length, r, l = "value" in Xt ? Xt.value : Xt.textContent, i = l.length;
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
  function Ws() {
    return !1;
  }
  function st(e) {
    function t(n, r, l, i, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ol : Ws, this.isPropagationStopped = Ws, this;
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
  var Dn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ki = st(Dn), hr = P({}, Dn, { view: 0, detail: 0 }), od = st(hr), Si, ji, mr, sl = P({}, hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ei, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mr && (mr && e.type === "mousemove" ? (Si = e.screenX - mr.screenX, ji = e.screenY - mr.screenY) : ji = Si = 0, mr = e), Si);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ji;
  } }), Vs = st(sl), sd = P({}, sl, { dataTransfer: 0 }), ad = st(sd), ud = P({}, hr, { relatedTarget: 0 }), Ni = st(ud), cd = P({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dd = st(cd), fd = P({}, Dn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), pd = st(fd), hd = P({}, Dn, { data: 0 }), Qs = st(hd), md = {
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
  }, gd = {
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
  }, vd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function yd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = vd[e]) ? !!t[e] : !1;
  }
  function Ei() {
    return yd;
  }
  var xd = P({}, hr, { key: function(e) {
    if (e.key) {
      var t = md[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? gd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ei, charCode: function(e) {
    return e.type === "keypress" ? il(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), wd = st(xd), kd = P({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ks = st(kd), Sd = P({}, hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ei }), jd = st(Sd), Nd = P({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ed = st(Nd), Cd = P({}, sl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _d = st(Cd), Td = [9, 13, 27, 32], Ci = k && "CompositionEvent" in window, gr = null;
  k && "documentMode" in document && (gr = document.documentMode);
  var zd = k && "TextEvent" in window && !gr, Gs = k && (!Ci || gr && 8 < gr && 11 >= gr), Ys = " ", Xs = !1;
  function Zs(e, t) {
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
  function qs(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rn = !1;
  function Pd(e, t) {
    switch (e) {
      case "compositionend":
        return qs(t);
      case "keypress":
        return t.which !== 32 ? null : (Xs = !0, Ys);
      case "textInput":
        return e = t.data, e === Ys && Xs ? null : e;
      default:
        return null;
    }
  }
  function Md(e, t) {
    if (Rn) return e === "compositionend" || !Ci && Zs(e, t) ? (e = Bs(), ll = wi = Xt = null, Rn = !1, e) : null;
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
        return Gs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Ld = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ld[e.type] : t === "textarea";
  }
  function ea(e, t, n, r) {
    ws(r), t = fl(t, "onChange"), 0 < t.length && (n = new ki("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vr = null, yr = null;
  function Dd(e) {
    ya(e, 0);
  }
  function al(e) {
    var t = On(e);
    if (Vt(t)) return e;
  }
  function Rd(e, t) {
    if (e === "change") return t;
  }
  var ta = !1;
  if (k) {
    var _i;
    if (k) {
      var Ti = "oninput" in document;
      if (!Ti) {
        var na = document.createElement("div");
        na.setAttribute("oninput", "return;"), Ti = typeof na.oninput == "function";
      }
      _i = Ti;
    } else _i = !1;
    ta = _i && (!document.documentMode || 9 < document.documentMode);
  }
  function ra() {
    vr && (vr.detachEvent("onpropertychange", la), yr = vr = null);
  }
  function la(e) {
    if (e.propertyName === "value" && al(yr)) {
      var t = [];
      ea(t, yr, e, si(e)), Ns(Dd, t);
    }
  }
  function Id(e, t, n) {
    e === "focusin" ? (ra(), vr = t, yr = n, vr.attachEvent("onpropertychange", la)) : e === "focusout" && ra();
  }
  function Fd(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(yr);
  }
  function $d(e, t) {
    if (e === "click") return al(t);
  }
  function Ad(e, t) {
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
  function ia(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function oa(e, t) {
    var n = ia(e);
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
      n = ia(n);
    }
  }
  function sa(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sa(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function aa() {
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
  function zi(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function bd(e) {
    var t = aa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && sa(n.ownerDocument.documentElement, n)) {
      if (r !== null && zi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = oa(n, i);
          var u = oa(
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
  var Hd = k && "documentMode" in document && 11 >= document.documentMode, In = null, Pi = null, wr = null, Mi = !1;
  function ua(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Mi || In == null || In !== T(r) || (r = In, "selectionStart" in r && zi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && xr(wr, r) || (wr = r, r = fl(Pi, "onSelect"), 0 < r.length && (t = new ki("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = In)));
  }
  function ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fn = { animationend: ul("Animation", "AnimationEnd"), animationiteration: ul("Animation", "AnimationIteration"), animationstart: ul("Animation", "AnimationStart"), transitionend: ul("Transition", "TransitionEnd") }, Li = {}, ca = {};
  k && (ca = document.createElement("div").style, "AnimationEvent" in window || (delete Fn.animationend.animation, delete Fn.animationiteration.animation, delete Fn.animationstart.animation), "TransitionEvent" in window || delete Fn.transitionend.transition);
  function cl(e) {
    if (Li[e]) return Li[e];
    if (!Fn[e]) return e;
    var t = Fn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ca) return Li[e] = t[n];
    return e;
  }
  var da = cl("animationend"), fa = cl("animationiteration"), pa = cl("animationstart"), ha = cl("transitionend"), ma = /* @__PURE__ */ new Map(), ga = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ma.set(e, t), g(t, [e]);
  }
  for (var Di = 0; Di < ga.length; Di++) {
    var Ri = ga[Di], Ud = Ri.toLowerCase(), Bd = Ri[0].toUpperCase() + Ri.slice(1);
    Zt(Ud, "on" + Bd);
  }
  Zt(da, "onAnimationEnd"), Zt(fa, "onAnimationIteration"), Zt(pa, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(ha, "onTransitionEnd"), w("onMouseEnter", ["mouseout", "mouseover"]), w("onMouseLeave", ["mouseout", "mouseover"]), w("onPointerEnter", ["pointerout", "pointerover"]), w("onPointerLeave", ["pointerout", "pointerover"]), g("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), g("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), g("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), g("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), g("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), g("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Wd = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
  function va(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Uc(r, t, void 0, e), e.currentTarget = null;
  }
  function ya(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var d = r[u], p = d.instance, C = d.currentTarget;
          if (d = d.listener, p !== i && l.isPropagationStopped()) break e;
          va(l, d, C), i = p;
        }
        else for (u = 0; u < r.length; u++) {
          if (d = r[u], p = d.instance, C = d.currentTarget, d = d.listener, p !== i && l.isPropagationStopped()) break e;
          va(l, d, C), i = p;
        }
      }
    }
    if (Gr) throw e = di, Gr = !1, di = null, e;
  }
  function Ee(e, t) {
    var n = t[Ui];
    n === void 0 && (n = t[Ui] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (xa(t, e, 2, !1), n.add(r));
  }
  function Ii(e, t, n) {
    var r = 0;
    t && (r |= 4), xa(n, e, r, t);
  }
  var dl = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[dl]) {
      e[dl] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (Wd.has(n) || Ii(n, !1, e), Ii(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[dl] || (t[dl] = !0, Ii("selectionchange", !1, t));
    }
  }
  function xa(e, t, n, r) {
    switch (Us(t)) {
      case 1:
        var l = ld;
        break;
      case 4:
        l = id;
        break;
      default:
        l = yi;
    }
    n = l.bind(null, t, n, e), l = void 0, !ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Fi(e, t, n, r, l) {
    var i = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var d = r.stateNode.containerInfo;
        if (d === l || d.nodeType === 8 && d.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var p = u.tag;
          if ((p === 3 || p === 4) && (p = u.stateNode.containerInfo, p === l || p.nodeType === 8 && p.parentNode === l)) return;
          u = u.return;
        }
        for (; d !== null; ) {
          if (u = mn(d), u === null) return;
          if (p = u.tag, p === 5 || p === 6) {
            r = i = u;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    Ns(function() {
      var C = i, I = si(n), F = [];
      e: {
        var R = ma.get(e);
        if (R !== void 0) {
          var B = ki, K = e;
          switch (e) {
            case "keypress":
              if (il(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = wd;
              break;
            case "focusin":
              K = "focus", B = Ni;
              break;
            case "focusout":
              K = "blur", B = Ni;
              break;
            case "beforeblur":
            case "afterblur":
              B = Ni;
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
              B = Vs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = ad;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = jd;
              break;
            case da:
            case fa:
            case pa:
              B = dd;
              break;
            case ha:
              B = Ed;
              break;
            case "scroll":
              B = od;
              break;
            case "wheel":
              B = _d;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = pd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Ks;
          }
          var Y = (t & 4) !== 0, $e = !Y && e === "scroll", S = Y ? R !== null ? R + "Capture" : null : R;
          Y = [];
          for (var y = C, j; y !== null; ) {
            j = y;
            var $ = j.stateNode;
            if (j.tag === 5 && $ !== null && (j = $, S !== null && ($ = lr(y, S), $ != null && Y.push(jr(y, $, j)))), $e) break;
            y = y.return;
          }
          0 < Y.length && (R = new B(R, K, null, n, I), F.push({ event: R, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", R && n !== oi && (K = n.relatedTarget || n.fromElement) && (mn(K) || K[Ft])) break e;
          if ((B || R) && (R = I.window === I ? I : (R = I.ownerDocument) ? R.defaultView || R.parentWindow : window, B ? (K = n.relatedTarget || n.toElement, B = C, K = K ? mn(K) : null, K !== null && ($e = hn(K), K !== $e || K.tag !== 5 && K.tag !== 6) && (K = null)) : (B = null, K = C), B !== K)) {
            if (Y = Vs, $ = "onMouseLeave", S = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (Y = Ks, $ = "onPointerLeave", S = "onPointerEnter", y = "pointer"), $e = B == null ? R : On(B), j = K == null ? R : On(K), R = new Y($, y + "leave", B, n, I), R.target = $e, R.relatedTarget = j, $ = null, mn(I) === C && (Y = new Y(S, y + "enter", K, n, I), Y.target = j, Y.relatedTarget = $e, $ = Y), $e = $, B && K) t: {
              for (Y = B, S = K, y = 0, j = Y; j; j = $n(j)) y++;
              for (j = 0, $ = S; $; $ = $n($)) j++;
              for (; 0 < y - j; ) Y = $n(Y), y--;
              for (; 0 < j - y; ) S = $n(S), j--;
              for (; y--; ) {
                if (Y === S || S !== null && Y === S.alternate) break t;
                Y = $n(Y), S = $n(S);
              }
              Y = null;
            }
            else Y = null;
            B !== null && wa(F, R, B, Y, !1), K !== null && $e !== null && wa(F, $e, K, Y, !0);
          }
        }
        e: {
          if (R = C ? On(C) : window, B = R.nodeName && R.nodeName.toLowerCase(), B === "select" || B === "input" && R.type === "file") var X = Rd;
          else if (Js(R)) if (ta) X = Ad;
          else {
            X = Fd;
            var ee = Id;
          }
          else (B = R.nodeName) && B.toLowerCase() === "input" && (R.type === "checkbox" || R.type === "radio") && (X = $d);
          if (X && (X = X(e, C))) {
            ea(F, X, n, I);
            break e;
          }
          ee && ee(e, R, C), e === "focusout" && (ee = R._wrapperState) && ee.controlled && R.type === "number" && It(R, "number", R.value);
        }
        switch (ee = C ? On(C) : window, e) {
          case "focusin":
            (Js(ee) || ee.contentEditable === "true") && (In = ee, Pi = C, wr = null);
            break;
          case "focusout":
            wr = Pi = In = null;
            break;
          case "mousedown":
            Mi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Mi = !1, ua(F, n, I);
            break;
          case "selectionchange":
            if (Hd) break;
          case "keydown":
          case "keyup":
            ua(F, n, I);
        }
        var te;
        if (Ci) e: {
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
        else Rn ? Zs(e, n) && (ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ie = "onCompositionStart");
        ie && (Gs && n.locale !== "ko" && (Rn || ie !== "onCompositionStart" ? ie === "onCompositionEnd" && Rn && (te = Bs()) : (Xt = I, wi = "value" in Xt ? Xt.value : Xt.textContent, Rn = !0)), ee = fl(C, ie), 0 < ee.length && (ie = new Qs(ie, e, null, n, I), F.push({ event: ie, listeners: ee }), te ? ie.data = te : (te = qs(n), te !== null && (ie.data = te)))), (te = zd ? Pd(e, n) : Md(e, n)) && (C = fl(C, "onBeforeInput"), 0 < C.length && (I = new Qs("onBeforeInput", "beforeinput", null, n, I), F.push({ event: I, listeners: C }), I.data = te));
      }
      ya(F, t);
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
  function $n(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function wa(e, t, n, r, l) {
    for (var i = t._reactName, u = []; n !== null && n !== r; ) {
      var d = n, p = d.alternate, C = d.stateNode;
      if (p !== null && p === r) break;
      d.tag === 5 && C !== null && (d = C, l ? (p = lr(n, i), p != null && u.unshift(jr(n, p, d))) : l || (p = lr(n, i), p != null && u.push(jr(n, p, d)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Vd = /\r\n?/g, Qd = /\u0000|\uFFFD/g;
  function ka(e) {
    return (typeof e == "string" ? e : "" + e).replace(Vd, `
`).replace(Qd, "");
  }
  function pl(e, t, n) {
    if (t = ka(t), ka(e) !== t && n) throw Error(s(425));
  }
  function hl() {
  }
  var $i = null, Ai = null;
  function Oi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var bi = typeof setTimeout == "function" ? setTimeout : void 0, Kd = typeof clearTimeout == "function" ? clearTimeout : void 0, Sa = typeof Promise == "function" ? Promise : void 0, Gd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sa < "u" ? function(e) {
    return Sa.resolve(null).then(e).catch(Yd);
  } : bi;
  function Yd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Hi(e, t) {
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
  function ja(e) {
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
  var An = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + An, Nr = "__reactProps$" + An, Ft = "__reactContainer$" + An, Ui = "__reactEvents$" + An, Xd = "__reactListeners$" + An, Zd = "__reactHandles$" + An;
  function mn(e) {
    var t = e[Mt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Mt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ja(e); e !== null; ) {
          if (n = e[Mt]) return n;
          e = ja(e);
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
  var Bi = [], bn = -1;
  function Jt(e) {
    return { current: e };
  }
  function Ce(e) {
    0 > bn || (e.current = Bi[bn], Bi[bn] = null, bn--);
  }
  function je(e, t) {
    bn++, Bi[bn] = e.current, e.current = t;
  }
  var en = {}, Ge = Jt(en), tt = Jt(!1), gn = en;
  function Hn(e, t) {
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
  function Na(e, t, n) {
    if (Ge.current !== en) throw Error(s(168));
    je(Ge, t), je(tt, n);
  }
  function Ea(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ce(e) || "Unknown", l));
    return P({}, n, r);
  }
  function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, gn = Ge.current, je(Ge, e), je(tt, tt.current), !0;
  }
  function Ca(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Ea(e, t, gn), r.__reactInternalMemoizedMergedChildContext = e, Ce(tt), Ce(Ge), je(Ge, e)) : Ce(tt), je(tt, n);
  }
  var $t = null, yl = !1, Wi = !1;
  function _a(e) {
    $t === null ? $t = [e] : $t.push(e);
  }
  function qd(e) {
    yl = !0, _a(e);
  }
  function tn() {
    if (!Wi && $t !== null) {
      Wi = !0;
      var e = 0, t = xe;
      try {
        var n = $t;
        for (xe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        $t = null, yl = !1;
      } catch (l) {
        throw $t !== null && ($t = $t.slice(e + 1)), zs(fi, tn), l;
      } finally {
        xe = t, Wi = !1;
      }
    }
    return null;
  }
  var Un = [], Bn = 0, xl = null, wl = 0, ht = [], mt = 0, vn = null, At = 1, Ot = "";
  function yn(e, t) {
    Un[Bn++] = wl, Un[Bn++] = xl, xl = e, wl = t;
  }
  function Ta(e, t, n) {
    ht[mt++] = At, ht[mt++] = Ot, ht[mt++] = vn, vn = e;
    var r = At;
    e = Ot;
    var l = 32 - St(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - St(t) + l;
    if (30 < i) {
      var u = l - l % 5;
      i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, At = 1 << 32 - St(t) + l | n << l | r, Ot = i + e;
    } else At = 1 << i | n << l | r, Ot = e;
  }
  function Vi(e) {
    e.return !== null && (yn(e, 1), Ta(e, 1, 0));
  }
  function Qi(e) {
    for (; e === xl; ) xl = Un[--Bn], Un[Bn] = null, wl = Un[--Bn], Un[Bn] = null;
    for (; e === vn; ) vn = ht[--mt], ht[mt] = null, Ot = ht[--mt], ht[mt] = null, At = ht[--mt], ht[mt] = null;
  }
  var at = null, ut = null, ze = !1, Nt = null;
  function za(e, t) {
    var n = xt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Pa(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, at = e, ut = qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, at = e, ut = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = vn !== null ? { id: At, overflow: Ot } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = xt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, at = e, ut = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ki(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Gi(e) {
    if (ze) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Pa(e, t)) {
          if (Ki(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = at;
          t && Pa(e, t) ? za(r, n) : (e.flags = e.flags & -4097 | 2, ze = !1, at = e);
        }
      } else {
        if (Ki(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, ze = !1, at = e;
      }
    }
  }
  function Ma(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    at = e;
  }
  function kl(e) {
    if (e !== at) return !1;
    if (!ze) return Ma(e), ze = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Oi(e.type, e.memoizedProps)), t && (t = ut)) {
      if (Ki(e)) throw La(), Error(s(418));
      for (; t; ) za(e, t), t = qt(t.nextSibling);
    }
    if (Ma(e), e.tag === 13) {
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
  function La() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Wn() {
    ut = at = null, ze = !1;
  }
  function Yi(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var Jd = we.ReactCurrentBatchConfig;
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
  function Da(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ra(e) {
    function t(S, y) {
      if (e) {
        var j = S.deletions;
        j === null ? (S.deletions = [y], S.flags |= 16) : j.push(y);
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
    function i(S, y, j) {
      return S.index = j, e ? (j = S.alternate, j !== null ? (j = j.index, j < y ? (S.flags |= 2, y) : j) : (S.flags |= 2, y)) : (S.flags |= 1048576, y);
    }
    function u(S) {
      return e && S.alternate === null && (S.flags |= 2), S;
    }
    function d(S, y, j, $) {
      return y === null || y.tag !== 6 ? (y = Ho(j, S.mode, $), y.return = S, y) : (y = l(y, j), y.return = S, y);
    }
    function p(S, y, j, $) {
      var X = j.type;
      return X === ue ? I(S, y, j.props.children, $, j.key) : y !== null && (y.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Te && Da(X) === y.type) ? ($ = l(y, j.props), $.ref = Cr(S, y, j), $.return = S, $) : ($ = Ql(j.type, j.key, j.props, null, S.mode, $), $.ref = Cr(S, y, j), $.return = S, $);
    }
    function C(S, y, j, $) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== j.containerInfo || y.stateNode.implementation !== j.implementation ? (y = Uo(j, S.mode, $), y.return = S, y) : (y = l(y, j.children || []), y.return = S, y);
    }
    function I(S, y, j, $, X) {
      return y === null || y.tag !== 7 ? (y = Cn(j, S.mode, $, X), y.return = S, y) : (y = l(y, j), y.return = S, y);
    }
    function F(S, y, j) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = Ho("" + y, S.mode, j), y.return = S, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case De:
            return j = Ql(y.type, y.key, y.props, null, S.mode, j), j.ref = Cr(S, null, y), j.return = S, j;
          case he:
            return y = Uo(y, S.mode, j), y.return = S, y;
          case Te:
            var $ = y._init;
            return F(S, $(y._payload), j);
        }
        if (tr(y) || N(y)) return y = Cn(y, S.mode, j, null), y.return = S, y;
        Sl(S, y);
      }
      return null;
    }
    function R(S, y, j, $) {
      var X = y !== null ? y.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number") return X !== null ? null : d(S, y, "" + j, $);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case De:
            return j.key === X ? p(S, y, j, $) : null;
          case he:
            return j.key === X ? C(S, y, j, $) : null;
          case Te:
            return X = j._init, R(
              S,
              y,
              X(j._payload),
              $
            );
        }
        if (tr(j) || N(j)) return X !== null ? null : I(S, y, j, $, null);
        Sl(S, j);
      }
      return null;
    }
    function B(S, y, j, $, X) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return S = S.get(j) || null, d(y, S, "" + $, X);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case De:
            return S = S.get($.key === null ? j : $.key) || null, p(y, S, $, X);
          case he:
            return S = S.get($.key === null ? j : $.key) || null, C(y, S, $, X);
          case Te:
            var ee = $._init;
            return B(S, y, j, ee($._payload), X);
        }
        if (tr($) || N($)) return S = S.get(j) || null, I(y, S, $, X, null);
        Sl(y, $);
      }
      return null;
    }
    function K(S, y, j, $) {
      for (var X = null, ee = null, te = y, ie = y = 0, We = null; te !== null && ie < j.length; ie++) {
        te.index > ie ? (We = te, te = null) : We = te.sibling;
        var me = R(S, te, j[ie], $);
        if (me === null) {
          te === null && (te = We);
          break;
        }
        e && te && me.alternate === null && t(S, te), y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me, te = We;
      }
      if (ie === j.length) return n(S, te), ze && yn(S, ie), X;
      if (te === null) {
        for (; ie < j.length; ie++) te = F(S, j[ie], $), te !== null && (y = i(te, y, ie), ee === null ? X = te : ee.sibling = te, ee = te);
        return ze && yn(S, ie), X;
      }
      for (te = r(S, te); ie < j.length; ie++) We = B(te, S, ie, j[ie], $), We !== null && (e && We.alternate !== null && te.delete(We.key === null ? ie : We.key), y = i(We, y, ie), ee === null ? X = We : ee.sibling = We, ee = We);
      return e && te.forEach(function(dn) {
        return t(S, dn);
      }), ze && yn(S, ie), X;
    }
    function Y(S, y, j, $) {
      var X = N(j);
      if (typeof X != "function") throw Error(s(150));
      if (j = X.call(j), j == null) throw Error(s(151));
      for (var ee = X = null, te = y, ie = y = 0, We = null, me = j.next(); te !== null && !me.done; ie++, me = j.next()) {
        te.index > ie ? (We = te, te = null) : We = te.sibling;
        var dn = R(S, te, me.value, $);
        if (dn === null) {
          te === null && (te = We);
          break;
        }
        e && te && dn.alternate === null && t(S, te), y = i(dn, y, ie), ee === null ? X = dn : ee.sibling = dn, ee = dn, te = We;
      }
      if (me.done) return n(
        S,
        te
      ), ze && yn(S, ie), X;
      if (te === null) {
        for (; !me.done; ie++, me = j.next()) me = F(S, me.value, $), me !== null && (y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me);
        return ze && yn(S, ie), X;
      }
      for (te = r(S, te); !me.done; ie++, me = j.next()) me = B(te, S, ie, me.value, $), me !== null && (e && me.alternate !== null && te.delete(me.key === null ? ie : me.key), y = i(me, y, ie), ee === null ? X = me : ee.sibling = me, ee = me);
      return e && te.forEach(function(Df) {
        return t(S, Df);
      }), ze && yn(S, ie), X;
    }
    function $e(S, y, j, $) {
      if (typeof j == "object" && j !== null && j.type === ue && j.key === null && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case De:
            e: {
              for (var X = j.key, ee = y; ee !== null; ) {
                if (ee.key === X) {
                  if (X = j.type, X === ue) {
                    if (ee.tag === 7) {
                      n(S, ee.sibling), y = l(ee, j.props.children), y.return = S, S = y;
                      break e;
                    }
                  } else if (ee.elementType === X || typeof X == "object" && X !== null && X.$$typeof === Te && Da(X) === ee.type) {
                    n(S, ee.sibling), y = l(ee, j.props), y.ref = Cr(S, ee, j), y.return = S, S = y;
                    break e;
                  }
                  n(S, ee);
                  break;
                } else t(S, ee);
                ee = ee.sibling;
              }
              j.type === ue ? (y = Cn(j.props.children, S.mode, $, j.key), y.return = S, S = y) : ($ = Ql(j.type, j.key, j.props, null, S.mode, $), $.ref = Cr(S, y, j), $.return = S, S = $);
            }
            return u(S);
          case he:
            e: {
              for (ee = j.key; y !== null; ) {
                if (y.key === ee) if (y.tag === 4 && y.stateNode.containerInfo === j.containerInfo && y.stateNode.implementation === j.implementation) {
                  n(S, y.sibling), y = l(y, j.children || []), y.return = S, S = y;
                  break e;
                } else {
                  n(S, y);
                  break;
                }
                else t(S, y);
                y = y.sibling;
              }
              y = Uo(j, S.mode, $), y.return = S, S = y;
            }
            return u(S);
          case Te:
            return ee = j._init, $e(S, y, ee(j._payload), $);
        }
        if (tr(j)) return K(S, y, j, $);
        if (N(j)) return Y(S, y, j, $);
        Sl(S, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" ? (j = "" + j, y !== null && y.tag === 6 ? (n(S, y.sibling), y = l(y, j), y.return = S, S = y) : (n(S, y), y = Ho(j, S.mode, $), y.return = S, S = y), u(S)) : n(S, y);
    }
    return $e;
  }
  var Vn = Ra(!0), Ia = Ra(!1), jl = Jt(null), Nl = null, Qn = null, Xi = null;
  function Zi() {
    Xi = Qn = Nl = null;
  }
  function qi(e) {
    var t = jl.current;
    Ce(jl), e._currentValue = t;
  }
  function Ji(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Kn(e, t) {
    Nl = e, Xi = Qn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (rt = !0), e.firstContext = null);
  }
  function gt(e) {
    var t = e._currentValue;
    if (Xi !== e) if (e = { context: e, memoizedValue: t, next: null }, Qn === null) {
      if (Nl === null) throw Error(s(308));
      Qn = e, Nl.dependencies = { lanes: 0, firstContext: e };
    } else Qn = Qn.next = e;
    return t;
  }
  var xn = null;
  function eo(e) {
    xn === null ? xn = [e] : xn.push(e);
  }
  function Fa(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, eo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, bt(e, r);
  }
  function bt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nn = !1;
  function to(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $a(e, t) {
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
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, bt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, eo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, bt(e, n);
  }
  function El(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, mi(e, n);
    }
  }
  function Aa(e, t) {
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
      var p = d, C = p.next;
      p.next = null, u === null ? i = C : u.next = C, u = p;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, d = I.lastBaseUpdate, d !== u && (d === null ? I.firstBaseUpdate = C : d.next = C, I.lastBaseUpdate = p));
    }
    if (i !== null) {
      var F = l.baseState;
      u = 0, I = C = p = null, d = i;
      do {
        var R = d.lane, B = d.eventTime;
        if ((r & R) === R) {
          I !== null && (I = I.next = {
            eventTime: B,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var K = e, Y = d;
            switch (R = t, B = n, Y.tag) {
              case 1:
                if (K = Y.payload, typeof K == "function") {
                  F = K.call(B, F, R);
                  break e;
                }
                F = K;
                break e;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = Y.payload, R = typeof K == "function" ? K.call(B, F, R) : K, R == null) break e;
                F = P({}, F, R);
                break e;
              case 2:
                nn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, R = l.effects, R === null ? l.effects = [d] : R.push(d));
        } else B = { eventTime: B, lane: R, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, I === null ? (C = I = B, p = F) : I = I.next = B, u |= R;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          R = d, d = R.next, R.next = null, l.lastBaseUpdate = R, l.shared.pending = null;
        }
      } while (!0);
      if (I === null && (p = F), l.baseState = p, l.firstBaseUpdate = C, l.lastBaseUpdate = I, t = l.shared.interleaved, t !== null) {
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
  var _r = {}, Lt = Jt(_r), Tr = Jt(_r), zr = Jt(_r);
  function wn(e) {
    if (e === _r) throw Error(s(174));
    return e;
  }
  function no(e, t) {
    switch (je(zr, t), je(Tr, e), je(Lt, _r), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ri(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ri(t, e);
    }
    Ce(Lt), je(Lt, t);
  }
  function Gn() {
    Ce(Lt), Ce(Tr), Ce(zr);
  }
  function ba(e) {
    wn(zr.current);
    var t = wn(Lt.current), n = ri(t, e.type);
    t !== n && (je(Tr, e), je(Lt, n));
  }
  function ro(e) {
    Tr.current === e && (Ce(Lt), Ce(Tr));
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
  var lo = [];
  function io() {
    for (var e = 0; e < lo.length; e++) lo[e]._workInProgressVersionPrimary = null;
    lo.length = 0;
  }
  var Tl = we.ReactCurrentDispatcher, oo = we.ReactCurrentBatchConfig, kn = 0, Le = null, be = null, Ue = null, zl = !1, Pr = !1, Mr = 0, ef = 0;
  function Ye() {
    throw Error(s(321));
  }
  function so(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!jt(e[n], t[n])) return !1;
    return !0;
  }
  function ao(e, t, n, r, l, i) {
    if (kn = i, Le = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Tl.current = e === null || e.memoizedState === null ? lf : of, e = n(r, l), Pr) {
      i = 0;
      do {
        if (Pr = !1, Mr = 0, 25 <= i) throw Error(s(301));
        i += 1, Ue = be = null, t.updateQueue = null, Tl.current = sf, e = n(r, l);
      } while (Pr);
    }
    if (Tl.current = Ll, t = be !== null && be.next !== null, kn = 0, Ue = be = Le = null, zl = !1, t) throw Error(s(300));
    return e;
  }
  function uo() {
    var e = Mr !== 0;
    return Mr = 0, e;
  }
  function Dt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ue === null ? Le.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function vt() {
    if (be === null) {
      var e = Le.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = Ue === null ? Le.memoizedState : Ue.next;
    if (t !== null) Ue = t, be = e;
    else {
      if (e === null) throw Error(s(310));
      be = e, e = { memoizedState: be.memoizedState, baseState: be.baseState, baseQueue: be.baseQueue, queue: be.queue, next: null }, Ue === null ? Le.memoizedState = Ue = e : Ue = Ue.next = e;
    }
    return Ue;
  }
  function Lr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function co(e) {
    var t = vt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = be, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = i.next, i.next = u;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var d = u = null, p = null, C = i;
      do {
        var I = C.lane;
        if ((kn & I) === I) p !== null && (p = p.next = { lane: 0, action: C.action, hasEagerState: C.hasEagerState, eagerState: C.eagerState, next: null }), r = C.hasEagerState ? C.eagerState : e(r, C.action);
        else {
          var F = {
            lane: I,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          };
          p === null ? (d = p = F, u = r) : p = p.next = F, Le.lanes |= I, Sn |= I;
        }
        C = C.next;
      } while (C !== null && C !== i);
      p === null ? u = r : p.next = d, jt(r, t.memoizedState) || (rt = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = p, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Le.lanes |= i, Sn |= i, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function fo(e) {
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
  function Ha() {
  }
  function Ua(e, t) {
    var n = Le, r = vt(), l = t(), i = !jt(r.memoizedState, l);
    if (i && (r.memoizedState = l, rt = !0), r = r.queue, po(Va.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ue !== null && Ue.memoizedState.tag & 1) {
      if (n.flags |= 2048, Dr(9, Wa.bind(null, n, r, l, t), void 0, null), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ba(n, t, l);
    }
    return l;
  }
  function Ba(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Wa(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Qa(t) && Ka(e);
  }
  function Va(e, t, n) {
    return n(function() {
      Qa(t) && Ka(e);
    });
  }
  function Qa(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !jt(e, n);
    } catch {
      return !0;
    }
  }
  function Ka(e) {
    var t = bt(e, 1);
    t !== null && Tt(t, e, 1, -1);
  }
  function Ga(e) {
    var t = Dt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Lr, lastRenderedState: e }, t.queue = e, e = e.dispatch = rf.bind(null, Le, e), [t.memoizedState, e];
  }
  function Dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Le.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Le.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ya() {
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
    if (be !== null) {
      var u = be.memoizedState;
      if (i = u.destroy, r !== null && so(r, u.deps)) {
        l.memoizedState = Dr(t, n, i, r);
        return;
      }
    }
    Le.flags |= e, l.memoizedState = Dr(1 | t, n, i, r);
  }
  function Xa(e, t) {
    return Pl(8390656, 8, e, t);
  }
  function po(e, t) {
    return Ml(2048, 8, e, t);
  }
  function Za(e, t) {
    return Ml(4, 2, e, t);
  }
  function qa(e, t) {
    return Ml(4, 4, e, t);
  }
  function Ja(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function eu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ml(4, 4, Ja.bind(null, t, e), n);
  }
  function ho() {
  }
  function tu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && so(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function nu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && so(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ru(e, t, n) {
    return (kn & 21) === 0 ? (e.baseState && (e.baseState = !1, rt = !0), e.memoizedState = n) : (jt(n, t) || (n = Ds(), Le.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function tf(e, t) {
    var n = xe;
    xe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = oo.transition;
    oo.transition = {};
    try {
      e(!1), t();
    } finally {
      xe = n, oo.transition = r;
    }
  }
  function lu() {
    return vt().memoizedState;
  }
  function nf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, iu(e)) ou(t, n);
    else if (n = Fa(e, t, n, r), n !== null) {
      var l = Je();
      Tt(n, e, r, l), su(n, t, r);
    }
  }
  function rf(e, t, n) {
    var r = an(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (iu(e)) ou(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var u = t.lastRenderedState, d = i(u, n);
        if (l.hasEagerState = !0, l.eagerState = d, jt(d, u)) {
          var p = t.interleaved;
          p === null ? (l.next = l, eo(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Fa(e, t, l, r), n !== null && (l = Je(), Tt(n, e, r, l), su(n, t, r));
    }
  }
  function iu(e) {
    var t = e.alternate;
    return e === Le || t !== null && t === Le;
  }
  function ou(e, t) {
    Pr = zl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function su(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, mi(e, n);
    }
  }
  var Ll = { readContext: gt, useCallback: Ye, useContext: Ye, useEffect: Ye, useImperativeHandle: Ye, useInsertionEffect: Ye, useLayoutEffect: Ye, useMemo: Ye, useReducer: Ye, useRef: Ye, useState: Ye, useDebugValue: Ye, useDeferredValue: Ye, useTransition: Ye, useMutableSource: Ye, useSyncExternalStore: Ye, useId: Ye, unstable_isNewReconciler: !1 }, lf = { readContext: gt, useCallback: function(e, t) {
    return Dt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: gt, useEffect: Xa, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Pl(
      4194308,
      4,
      Ja.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = nf.bind(null, Le, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Dt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ga, useDebugValue: ho, useDeferredValue: function(e) {
    return Dt().memoizedState = e;
  }, useTransition: function() {
    var e = Ga(!1), t = e[0];
    return e = tf.bind(null, e[1]), Dt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Le, l = Dt();
    if (ze) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ba(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Xa(Va.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Dr(9, Wa.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Dt(), t = Be.identifierPrefix;
    if (ze) {
      var n = Ot, r = At;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Mr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ef++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, of = {
    readContext: gt,
    useCallback: tu,
    useContext: gt,
    useEffect: po,
    useImperativeHandle: eu,
    useInsertionEffect: Za,
    useLayoutEffect: qa,
    useMemo: nu,
    useReducer: co,
    useRef: Ya,
    useState: function() {
      return co(Lr);
    },
    useDebugValue: ho,
    useDeferredValue: function(e) {
      var t = vt();
      return ru(t, be.memoizedState, e);
    },
    useTransition: function() {
      var e = co(Lr)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ha,
    useSyncExternalStore: Ua,
    useId: lu,
    unstable_isNewReconciler: !1
  }, sf = { readContext: gt, useCallback: tu, useContext: gt, useEffect: po, useImperativeHandle: eu, useInsertionEffect: Za, useLayoutEffect: qa, useMemo: nu, useReducer: fo, useRef: Ya, useState: function() {
    return fo(Lr);
  }, useDebugValue: ho, useDeferredValue: function(e) {
    var t = vt();
    return be === null ? t.memoizedState = e : ru(t, be.memoizedState, e);
  }, useTransition: function() {
    var e = fo(Lr)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: Ha, useSyncExternalStore: Ua, useId: lu, unstable_isNewReconciler: !1 };
  function Et(e, t) {
    if (e && e.defaultProps) {
      t = P({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function mo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : P({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Dl = { isMounted: function(e) {
    return (e = e._reactInternals) ? hn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Je(), l = an(e), i = Ht(r, l);
    i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (Tt(t, e, l, r), El(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Je(), l = an(e), i = Ht(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (Tt(t, e, l, r), El(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Je(), r = an(e), l = Ht(n, r);
    l.tag = 2, t != null && (l.callback = t), t = rn(e, l, r), t !== null && (Tt(t, e, r, n), El(t, e, r));
  } };
  function au(e, t, n, r, l, i, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(l, i) : !0;
  }
  function uu(e, t, n) {
    var r = !1, l = en, i = t.contextType;
    return typeof i == "object" && i !== null ? i = gt(i) : (l = nt(t) ? gn : Ge.current, r = t.contextTypes, i = (r = r != null) ? Hn(e, l) : en), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function cu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Dl.enqueueReplaceState(t, t.state, null);
  }
  function go(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, to(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = gt(i) : (i = nt(t) ? gn : Ge.current, l.context = Hn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (mo(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Dl.enqueueReplaceState(l, l.state, null), Cl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Yn(e, t) {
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
  function vo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function yo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var af = typeof WeakMap == "function" ? WeakMap : Map;
  function du(e, t, n) {
    n = Ht(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      bl || (bl = !0, Do = r), yo(e, t);
    }, n;
  }
  function fu(e, t, n) {
    n = Ht(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        yo(e, t);
      };
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
      yo(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function pu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new af();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Sf.bind(null, e, t, n), t.then(e, e));
  }
  function hu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function mu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ht(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var uf = we.ReactCurrentOwner, rt = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? Ia(t, null, n, r) : Vn(t, e.child, n, r);
  }
  function gu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Kn(t, l), r = ao(e, t, n, r, i, l), n = uo(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (ze && n && Vi(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function vu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !bo(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, yu(e, t, i, r, l)) : (e = Ql(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var u = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xr, n(u, r) && e.ref === t.ref) return Ut(e, t, l);
    }
    return t.flags |= 1, e = cn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function yu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (xr(i, r) && e.ref === t.ref) if (rt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (rt = !0);
      else return t.lanes = e.lanes, Ut(e, t, l);
    }
    return xo(e, t, n, r, l);
  }
  function xu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, je(Zn, ct), ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, je(Zn, ct), ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, je(Zn, ct), ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, je(Zn, ct), ct |= r;
    return qe(e, t, l, n), t.child;
  }
  function wu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function xo(e, t, n, r, l) {
    var i = nt(n) ? gn : Ge.current;
    return i = Hn(t, i), Kn(t, l), n = ao(e, t, n, r, i, l), r = uo(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (ze && r && Vi(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function ku(e, t, n, r, l) {
    if (nt(n)) {
      var i = !0;
      vl(t);
    } else i = !1;
    if (Kn(t, l), t.stateNode === null) Il(e, t), uu(t, n, r), go(t, n, r, l), r = !0;
    else if (e === null) {
      var u = t.stateNode, d = t.memoizedProps;
      u.props = d;
      var p = u.context, C = n.contextType;
      typeof C == "object" && C !== null ? C = gt(C) : (C = nt(n) ? gn : Ge.current, C = Hn(t, C));
      var I = n.getDerivedStateFromProps, F = typeof I == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== r || p !== C) && cu(t, u, r, C), nn = !1;
      var R = t.memoizedState;
      u.state = R, Cl(t, r, u, l), p = t.memoizedState, d !== r || R !== p || tt.current || nn ? (typeof I == "function" && (mo(t, n, I, r), p = t.memoizedState), (d = nn || au(t, n, d, r, R, p, C)) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), u.props = r, u.state = p, u.context = C, r = d) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, $a(e, t), d = t.memoizedProps, C = t.type === t.elementType ? d : Et(t.type, d), u.props = C, F = t.pendingProps, R = u.context, p = n.contextType, typeof p == "object" && p !== null ? p = gt(p) : (p = nt(n) ? gn : Ge.current, p = Hn(t, p));
      var B = n.getDerivedStateFromProps;
      (I = typeof B == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== F || R !== p) && cu(t, u, r, p), nn = !1, R = t.memoizedState, u.state = R, Cl(t, r, u, l);
      var K = t.memoizedState;
      d !== F || R !== K || tt.current || nn ? (typeof B == "function" && (mo(t, n, B, r), K = t.memoizedState), (C = nn || au(t, n, C, r, R, K, p) || !1) ? (I || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, K, p), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, K, p)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = K), u.props = r, u.state = K, u.context = p, r = C) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return wo(e, t, n, r, i, l);
  }
  function wo(e, t, n, r, l, i) {
    wu(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && Ca(t, n, !1), Ut(e, t, i);
    r = t.stateNode, uf.current = t;
    var d = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Vn(t, e.child, null, i), t.child = Vn(t, null, d, i)) : qe(e, t, d, i), t.memoizedState = r.state, l && Ca(t, n, !0), t.child;
  }
  function Su(e) {
    var t = e.stateNode;
    t.pendingContext ? Na(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Na(e, t.context, !1), no(e, t.containerInfo);
  }
  function ju(e, t, n, r, l) {
    return Wn(), Yi(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var ko = { dehydrated: null, treeContext: null, retryLane: 0 };
  function So(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Nu(e, t, n) {
    var r = t.pendingProps, l = Me.current, i = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), je(Me, l & 1), e === null)
      return Gi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = Kl(u, r, 0, null), e = Cn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = So(n), t.memoizedState = ko, e) : jo(t, u));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return cf(e, t, u, r, d, l, n);
    if (i) {
      i = r.fallback, u = t.mode, l = e.child, d = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = cn(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = cn(d, i) : (i = Cn(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? So(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = ko, r;
    }
    return i = e.child, e = i.sibling, r = cn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function jo(e, t) {
    return t = Kl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Rl(e, t, n, r) {
    return r !== null && Yi(r), Vn(t, e.child, null, n), e = jo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function cf(e, t, n, r, l, i, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = vo(Error(s(422))), Rl(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Kl({ mode: "visible", children: r.children }, l, 0, null), i = Cn(i, l, u, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Vn(t, e.child, null, u), t.child.memoizedState = So(u), t.memoizedState = ko, i);
    if ((t.mode & 1) === 0) return Rl(e, t, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(s(419)), r = vo(i, r, void 0), Rl(e, t, u, r);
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
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, bt(e, l), Tt(r, e, l, -1));
      }
      return Oo(), r = vo(Error(s(421))), Rl(e, t, u, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = jf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ut = qt(l.nextSibling), at = t, ze = !0, Nt = null, e !== null && (ht[mt++] = At, ht[mt++] = Ot, ht[mt++] = vn, At = e.id, Ot = e.overflow, vn = t), t = jo(t, r.children), t.flags |= 4096, t);
  }
  function Eu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ji(e.return, t, n);
  }
  function No(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Cu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (qe(e, t, r.children, n), r = Me.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Eu(e, n, t);
        else if (e.tag === 19) Eu(e, n, t);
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
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), No(t, !1, l, n, i);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && _l(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        No(t, !0, n, null, i);
        break;
      case "together":
        No(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Il(e, t) {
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
  function df(e, t, n) {
    switch (t.tag) {
      case 3:
        Su(t), Wn();
        break;
      case 5:
        ba(t);
        break;
      case 1:
        nt(t.type) && vl(t);
        break;
      case 4:
        no(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        je(jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (je(Me, Me.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Nu(e, t, n) : (je(Me, Me.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
        je(Me, Me.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Cu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), je(Me, Me.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, xu(e, t, n);
    }
    return Ut(e, t, n);
  }
  var _u, Eo, Tu, zu;
  _u = function(e, t) {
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
  }, Eo = function() {
  }, Tu = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, wn(Lt.current);
      var i = null;
      switch (n) {
        case "input":
          l = b(e, l), r = b(e, r), i = [];
          break;
        case "select":
          l = P({}, l, { value: void 0 }), r = P({}, r, { value: void 0 }), i = [];
          break;
        case "textarea":
          l = ni(e, l), r = ni(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = hl);
      }
      li(n, r);
      var u;
      n = null;
      for (C in l) if (!r.hasOwnProperty(C) && l.hasOwnProperty(C) && l[C] != null) if (C === "style") {
        var d = l[C];
        for (u in d) d.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else C !== "dangerouslySetInnerHTML" && C !== "children" && C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && C !== "autoFocus" && (h.hasOwnProperty(C) ? i || (i = []) : (i = i || []).push(C, null));
      for (C in r) {
        var p = r[C];
        if (d = l != null ? l[C] : void 0, r.hasOwnProperty(C) && p !== d && (p != null || d != null)) if (C === "style") if (d) {
          for (u in d) !d.hasOwnProperty(u) || p && p.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in p) p.hasOwnProperty(u) && d[u] !== p[u] && (n || (n = {}), n[u] = p[u]);
        } else n || (i || (i = []), i.push(
          C,
          n
        )), n = p;
        else C === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, d = d ? d.__html : void 0, p != null && d !== p && (i = i || []).push(C, p)) : C === "children" ? typeof p != "string" && typeof p != "number" || (i = i || []).push(C, "" + p) : C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && (h.hasOwnProperty(C) ? (p != null && C === "onScroll" && Ee("scroll", e), i || d === p || (i = [])) : (i = i || []).push(C, p));
      }
      n && (i = i || []).push("style", n);
      var C = i;
      (t.updateQueue = C) && (t.flags |= 4);
    }
  }, zu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Rr(e, t) {
    if (!ze) switch (e.tailMode) {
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
  function ff(e, t, n) {
    var r = t.pendingProps;
    switch (Qi(t), t.tag) {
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
        return r = t.stateNode, Gn(), Ce(tt), Ce(Ge), io(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Fo(Nt), Nt = null))), Eo(e, t), Xe(t), null;
      case 5:
        ro(t);
        var l = wn(zr.current);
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
                fs(r, i), Ee("invalid", r);
            }
            li(n, i), l = null;
            for (var u in i) if (i.hasOwnProperty(u)) {
              var d = i[u];
              u === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && pl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && pl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : h.hasOwnProperty(u) && d != null && u === "onScroll" && Ee("scroll", r);
            }
            switch (n) {
              case "input":
                et(r), pt(r, i, !0);
                break;
              case "textarea":
                et(r), hs(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = hl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ms(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Mt] = t, e[Nr] = r, _u(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = ii(n, r), n) {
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
                  de(e, r), l = b(e, r), Ee("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = P({}, r, { value: void 0 }), Ee("invalid", e);
                  break;
                case "textarea":
                  fs(e, r), l = ni(e, r), Ee("invalid", e);
                  break;
                default:
                  l = r;
              }
              li(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var p = d[i];
                i === "style" ? ys(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && gs(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && nr(e, p) : typeof p == "number" && nr(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (h.hasOwnProperty(i) ? p != null && i === "onScroll" && Ee("scroll", e) : p != null && ke(e, i, p, u));
              }
              switch (n) {
                case "input":
                  et(e), pt(e, r, !1);
                  break;
                case "textarea":
                  et(e), hs(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + q(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? zn(e, !!r.multiple, i, !1) : r.defaultValue != null && zn(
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
        if (e && t.stateNode != null) zu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(s(166));
          if (n = wn(zr.current), wn(Lt.current), kl(t)) {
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
          if (ze && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) La(), Wn(), t.flags |= 98560, i = !1;
          else if (i = kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Mt] = t;
            } else Wn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else Nt !== null && (Fo(Nt), Nt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Me.current & 1) !== 0 ? He === 0 && (He = 3) : Oo())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Gn(), Eo(e, t), e === null && Sr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return qi(t.type._context), Xe(t), null;
      case 17:
        return nt(t.type) && gl(), Xe(t), null;
      case 19:
        if (Ce(Me), i = t.memoizedState, i === null) return Xe(t), null;
        if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) Rr(i, !1);
        else {
          if (He !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = _l(e), u !== null) {
              for (t.flags |= 128, Rr(i, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return je(Me, Me.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Fe() > qn && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = _l(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Rr(i, !0), i.tail === null && i.tailMode === "hidden" && !u.alternate && !ze) return Xe(t), null;
          } else 2 * Fe() - i.renderingStartTime > qn && n !== 1073741824 && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Fe(), t.sibling = null, n = Me.current, je(Me, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Ao(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ct & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function pf(e, t) {
    switch (Qi(t), t.tag) {
      case 1:
        return nt(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gn(), Ce(tt), Ce(Ge), io(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ro(t), null;
      case 13:
        if (Ce(Me), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Wn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ce(Me), null;
      case 4:
        return Gn(), null;
      case 10:
        return qi(t.type._context), null;
      case 22:
      case 23:
        return Ao(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Fl = !1, Ze = !1, hf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Xn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ie(e, t, r);
    }
    else n.current = null;
  }
  function Co(e, t, n) {
    try {
      n();
    } catch (r) {
      Ie(e, t, r);
    }
  }
  var Pu = !1;
  function mf(e, t) {
    if ($i = nl, e = aa(), zi(e)) {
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
          var u = 0, d = -1, p = -1, C = 0, I = 0, F = e, R = null;
          t: for (; ; ) {
            for (var B; F !== n || l !== 0 && F.nodeType !== 3 || (d = u + l), F !== i || r !== 0 && F.nodeType !== 3 || (p = u + r), F.nodeType === 3 && (u += F.nodeValue.length), (B = F.firstChild) !== null; )
              R = F, F = B;
            for (; ; ) {
              if (F === e) break t;
              if (R === n && ++C === l && (d = u), R === i && ++I === r && (p = u), (B = F.nextSibling) !== null) break;
              F = R, R = F.parentNode;
            }
            F = B;
          }
          n = d === -1 || p === -1 ? null : { start: d, end: p };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ai = { focusedElem: e, selectionRange: n }, nl = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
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
              var Y = K.memoizedProps, $e = K.memoizedState, S = t.stateNode, y = S.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Et(t.type, Y), $e);
              S.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var j = t.stateNode.containerInfo;
            j.nodeType === 1 ? j.textContent = "" : j.nodeType === 9 && j.documentElement && j.removeChild(j.documentElement);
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
        Ie(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return K = Pu, Pu = !1, K;
  }
  function Ir(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var i = l.destroy;
          l.destroy = void 0, i !== void 0 && Co(t, n, i);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function $l(e, t) {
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
  function _o(e) {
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
  function Mu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Mu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[Nr], delete t[Ui], delete t[Xd], delete t[Zd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Du(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Lu(e.return)) return null;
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
  function zo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (zo(e, t, n), e = e.sibling; e !== null; ) zo(e, t, n), e = e.sibling;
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
        Ze || Xn(n, t);
      case 6:
        var r = Ve, l = Ct;
        Ve = null, ln(e, t, n), Ve = r, Ct = l, Ve !== null && (Ct ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ve.removeChild(n.stateNode));
        break;
      case 18:
        Ve !== null && (Ct ? (e = Ve, n = n.stateNode, e.nodeType === 8 ? Hi(e.parentNode, n) : e.nodeType === 1 && Hi(e, n), pr(e)) : Hi(Ve, n.stateNode));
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
            i = i.tag, u !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Co(n, t, u), l = l.next;
          } while (l !== r);
        }
        ln(e, t, n);
        break;
      case 1:
        if (!Ze && (Xn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (d) {
          Ie(n, t, d);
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
  function Iu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new hf()), t.forEach(function(r) {
        var l = Nf.bind(null, e, r);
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
        var p = l.alternate;
        p !== null && (p.return = null), l.return = null;
      } catch (C) {
        Ie(l, t, C);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Fu(t, e), t = t.sibling;
  }
  function Fu(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), Rt(e), r & 4) {
          try {
            Ir(3, e, e.return), $l(3, e);
          } catch (Y) {
            Ie(e, e.return, Y);
          }
          try {
            Ir(5, e, e.return);
          } catch (Y) {
            Ie(e, e.return, Y);
          }
        }
        break;
      case 1:
        _t(t, e), Rt(e), r & 512 && n !== null && Xn(n, n.return);
        break;
      case 5:
        if (_t(t, e), Rt(e), r & 512 && n !== null && Xn(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            nr(l, "");
          } catch (Y) {
            Ie(e, e.return, Y);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, d = e.type, p = e.updateQueue;
          if (e.updateQueue = null, p !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Se(l, i), ii(d, u);
            var C = ii(d, i);
            for (u = 0; u < p.length; u += 2) {
              var I = p[u], F = p[u + 1];
              I === "style" ? ys(l, F) : I === "dangerouslySetInnerHTML" ? gs(l, F) : I === "children" ? nr(l, F) : ke(l, I, F, C);
            }
            switch (d) {
              case "input":
                fe(l, i);
                break;
              case "textarea":
                ps(l, i);
                break;
              case "select":
                var R = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var B = i.value;
                B != null ? zn(l, !!i.multiple, B, !1) : R !== !!i.multiple && (i.defaultValue != null ? zn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : zn(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Nr] = i;
          } catch (Y) {
            Ie(e, e.return, Y);
          }
        }
        break;
      case 6:
        if (_t(t, e), Rt(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (Y) {
            Ie(e, e.return, Y);
          }
        }
        break;
      case 3:
        if (_t(t, e), Rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          pr(t.containerInfo);
        } catch (Y) {
          Ie(e, e.return, Y);
        }
        break;
      case 4:
        _t(t, e), Rt(e);
        break;
      case 13:
        _t(t, e), Rt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Lo = Fe())), r & 4 && Iu(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (C = Ze) || I, _t(t, e), Ze = C) : _t(t, e), Rt(e), r & 8192) {
          if (C = e.memoizedState !== null, (e.stateNode.isHidden = C) && !I && (e.mode & 1) !== 0) for (V = e, I = e.child; I !== null; ) {
            for (F = V = I; V !== null; ) {
              switch (R = V, B = R.child, R.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ir(4, R, R.return);
                  break;
                case 1:
                  Xn(R, R.return);
                  var K = R.stateNode;
                  if (typeof K.componentWillUnmount == "function") {
                    r = R, n = R.return;
                    try {
                      t = r, K.props = t.memoizedProps, K.state = t.memoizedState, K.componentWillUnmount();
                    } catch (Y) {
                      Ie(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  Xn(R, R.return);
                  break;
                case 22:
                  if (R.memoizedState !== null) {
                    Ou(F);
                    continue;
                  }
              }
              B !== null ? (B.return = R, V = B) : Ou(F);
            }
            I = I.sibling;
          }
          e: for (I = null, F = e; ; ) {
            if (F.tag === 5) {
              if (I === null) {
                I = F;
                try {
                  l = F.stateNode, C ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = F.stateNode, p = F.memoizedProps.style, u = p != null && p.hasOwnProperty("display") ? p.display : null, d.style.display = vs("display", u));
                } catch (Y) {
                  Ie(e, e.return, Y);
                }
              }
            } else if (F.tag === 6) {
              if (I === null) try {
                F.stateNode.nodeValue = C ? "" : F.memoizedProps;
              } catch (Y) {
                Ie(e, e.return, Y);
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
        _t(t, e), Rt(e), r & 4 && Iu(e);
        break;
      case 21:
        break;
      default:
        _t(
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
            if (Lu(n)) {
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
            var i = Du(e);
            zo(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, d = Du(e);
            To(e, d, u);
            break;
          default:
            throw Error(s(161));
        }
      } catch (p) {
        Ie(e, e.return, p);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gf(e, t, n) {
    V = e, $u(e);
  }
  function $u(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var l = V, i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || Fl;
        if (!u) {
          var d = l.alternate, p = d !== null && d.memoizedState !== null || Ze;
          d = Fl;
          var C = Ze;
          if (Fl = u, (Ze = p) && !C) for (V = l; V !== null; ) u = V, p = u.child, u.tag === 22 && u.memoizedState !== null ? bu(l) : p !== null ? (p.return = u, V = p) : bu(l);
          for (; i !== null; ) V = i, $u(i), i = i.sibling;
          V = l, Fl = d, Ze = C;
        }
        Au(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, V = i) : Au(e);
    }
  }
  function Au(e) {
    for (; V !== null; ) {
      var t = V;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ze || $l(5, t);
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
                var C = t.alternate;
                if (C !== null) {
                  var I = C.memoizedState;
                  if (I !== null) {
                    var F = I.dehydrated;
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
          Ze || t.flags & 512 && _o(t);
        } catch (R) {
          Ie(t, t.return, R);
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
  function bu(e) {
    for (; V !== null; ) {
      var t = V;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              $l(4, t);
            } catch (p) {
              Ie(t, n, p);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (p) {
                Ie(t, l, p);
              }
            }
            var i = t.return;
            try {
              _o(t);
            } catch (p) {
              Ie(t, i, p);
            }
            break;
          case 5:
            var u = t.return;
            try {
              _o(t);
            } catch (p) {
              Ie(t, u, p);
            }
        }
      } catch (p) {
        Ie(t, t.return, p);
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
  var vf = Math.ceil, Al = we.ReactCurrentDispatcher, Po = we.ReactCurrentOwner, yt = we.ReactCurrentBatchConfig, pe = 0, Be = null, Ae = null, Qe = 0, ct = 0, Zn = Jt(0), He = 0, Fr = null, Sn = 0, Ol = 0, Mo = 0, $r = null, lt = null, Lo = 0, qn = 1 / 0, Bt = null, bl = !1, Do = null, on = null, Hl = !1, sn = null, Ul = 0, Ar = 0, Ro = null, Bl = -1, Wl = 0;
  function Je() {
    return (pe & 6) !== 0 ? Fe() : Bl !== -1 ? Bl : Bl = Fe();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && Qe !== 0 ? Qe & -Qe : Jd.transition !== null ? (Wl === 0 && (Wl = Ds()), Wl) : (e = xe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Us(e.type)), e);
  }
  function Tt(e, t, n, r) {
    if (50 < Ar) throw Ar = 0, Ro = null, Error(s(185));
    ar(e, n, r), ((pe & 2) === 0 || e !== Be) && (e === Be && ((pe & 2) === 0 && (Ol |= n), He === 4 && un(e, Qe)), it(e, r), n === 1 && pe === 0 && (t.mode & 1) === 0 && (qn = Fe() + 500, yl && tn()));
  }
  function it(e, t) {
    var n = e.callbackNode;
    Jc(e, t);
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Ps(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ps(n), t === 1) e.tag === 0 ? qd(Uu.bind(null, e)) : _a(Uu.bind(null, e)), Gd(function() {
        (pe & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Rs(r)) {
          case 1:
            n = fi;
            break;
          case 4:
            n = Ms;
            break;
          case 16:
            n = Yr;
            break;
          case 536870912:
            n = Ls;
            break;
          default:
            n = Yr;
        }
        n = Xu(n, Hu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Hu(e, t) {
    if (Bl = -1, Wl = 0, (pe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Jn() && e.callbackNode !== n) return null;
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Vl(e, r);
    else {
      t = r;
      var l = pe;
      pe |= 2;
      var i = Wu();
      (Be !== e || Qe !== t) && (Bt = null, qn = Fe() + 500, Nn(e, t));
      do
        try {
          wf();
          break;
        } catch (d) {
          Bu(e, d);
        }
      while (!0);
      Zi(), Al.current = i, pe = l, Ae !== null ? t = 0 : (Be = null, Qe = 0, t = He);
    }
    if (t !== 0) {
      if (t === 2 && (l = pi(e), l !== 0 && (r = l, t = Io(e, l))), t === 1) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
      if (t === 6) un(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !yf(l) && (t = Vl(e, r), t === 2 && (i = pi(e), i !== 0 && (r = i, t = Io(e, i))), t === 1)) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            En(e, lt, Bt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Lo + 500 - Fe(), 10 < t)) {
              if (Jr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Je(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = bi(En.bind(null, e, lt, Bt), t);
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
            if (r = l, r = Fe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * vf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = bi(En.bind(null, e, lt, Bt), r);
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
    return it(e, Fe()), e.callbackNode === n ? Hu.bind(null, e) : null;
  }
  function Io(e, t) {
    var n = $r;
    return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Vl(e, t), e !== 2 && (t = lt, lt = n, t !== null && Fo(t)), e;
  }
  function Fo(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function yf(e) {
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
    for (t &= ~Mo, t &= ~Ol, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - St(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Uu(e) {
    if ((pe & 6) !== 0) throw Error(s(327));
    Jn();
    var t = Jr(e, 0);
    if ((t & 1) === 0) return it(e, Fe()), null;
    var n = Vl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = pi(e);
      r !== 0 && (t = r, n = Io(e, r));
    }
    if (n === 1) throw n = Fr, Nn(e, 0), un(e, t), it(e, Fe()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), it(e, Fe()), null;
  }
  function $o(e, t) {
    var n = pe;
    pe |= 1;
    try {
      return e(t);
    } finally {
      pe = n, pe === 0 && (qn = Fe() + 500, yl && tn());
    }
  }
  function jn(e) {
    sn !== null && sn.tag === 0 && (pe & 6) === 0 && Jn();
    var t = pe;
    pe |= 1;
    var n = yt.transition, r = xe;
    try {
      if (yt.transition = null, xe = 1, e) return e();
    } finally {
      xe = r, yt.transition = n, pe = t, (pe & 6) === 0 && tn();
    }
  }
  function Ao() {
    ct = Zn.current, Ce(Zn);
  }
  function Nn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Kd(n)), Ae !== null) for (n = Ae.return; n !== null; ) {
      var r = n;
      switch (Qi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && gl();
          break;
        case 3:
          Gn(), Ce(tt), Ce(Ge), io();
          break;
        case 5:
          ro(r);
          break;
        case 4:
          Gn();
          break;
        case 13:
          Ce(Me);
          break;
        case 19:
          Ce(Me);
          break;
        case 10:
          qi(r.type._context);
          break;
        case 22:
        case 23:
          Ao();
      }
      n = n.return;
    }
    if (Be = e, Ae = e = cn(e.current, null), Qe = ct = t, He = 0, Fr = null, Mo = Ol = Sn = 0, lt = $r = null, xn !== null) {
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
  function Bu(e, t) {
    do {
      var n = Ae;
      try {
        if (Zi(), Tl.current = Ll, zl) {
          for (var r = Le.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          zl = !1;
        }
        if (kn = 0, Ue = be = Le = null, Pr = !1, Mr = 0, Po.current = null, n === null || n.return === null) {
          He = 1, Fr = t, Ae = null;
          break;
        }
        e: {
          var i = e, u = n.return, d = n, p = t;
          if (t = Qe, d.flags |= 32768, p !== null && typeof p == "object" && typeof p.then == "function") {
            var C = p, I = d, F = I.tag;
            if ((I.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var R = I.alternate;
              R ? (I.updateQueue = R.updateQueue, I.memoizedState = R.memoizedState, I.lanes = R.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var B = hu(u);
            if (B !== null) {
              B.flags &= -257, mu(B, u, d, i, t), B.mode & 1 && pu(i, C, t), t = B, p = C;
              var K = t.updateQueue;
              if (K === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(p), t.updateQueue = Y;
              } else K.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                pu(i, C, t), Oo();
                break e;
              }
              p = Error(s(426));
            }
          } else if (ze && d.mode & 1) {
            var $e = hu(u);
            if ($e !== null) {
              ($e.flags & 65536) === 0 && ($e.flags |= 256), mu($e, u, d, i, t), Yi(Yn(p, d));
              break e;
            }
          }
          i = p = Yn(p, d), He !== 4 && (He = 2), $r === null ? $r = [i] : $r.push(i), i = u;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var S = du(i, p, t);
                Aa(i, S);
                break e;
              case 1:
                d = p;
                var y = i.type, j = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || j !== null && typeof j.componentDidCatch == "function" && (on === null || !on.has(j)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var $ = fu(i, d, t);
                  Aa(i, $);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Qu(n);
      } catch (X) {
        t = X, Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Wu() {
    var e = Al.current;
    return Al.current = Ll, e === null ? Ll : e;
  }
  function Oo() {
    (He === 0 || He === 3 || He === 2) && (He = 4), Be === null || (Sn & 268435455) === 0 && (Ol & 268435455) === 0 || un(Be, Qe);
  }
  function Vl(e, t) {
    var n = pe;
    pe |= 2;
    var r = Wu();
    (Be !== e || Qe !== t) && (Bt = null, Nn(e, t));
    do
      try {
        xf();
        break;
      } catch (l) {
        Bu(e, l);
      }
    while (!0);
    if (Zi(), pe = n, Al.current = r, Ae !== null) throw Error(s(261));
    return Be = null, Qe = 0, He;
  }
  function xf() {
    for (; Ae !== null; ) Vu(Ae);
  }
  function wf() {
    for (; Ae !== null && !Wc(); ) Vu(Ae);
  }
  function Vu(e) {
    var t = Yu(e.alternate, e, ct);
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : Ae = t, Po.current = null;
  }
  function Qu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = ff(n, t, ct), n !== null) {
          Ae = n;
          return;
        }
      } else {
        if (n = pf(n, t), n !== null) {
          n.flags &= 32767, Ae = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          He = 6, Ae = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function En(e, t, n) {
    var r = xe, l = yt.transition;
    try {
      yt.transition = null, xe = 1, kf(e, t, n, r);
    } finally {
      yt.transition = l, xe = r;
    }
    return null;
  }
  function kf(e, t, n, r) {
    do
      Jn();
    while (sn !== null);
    if ((pe & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (ed(e, i), e === Be && (Ae = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Hl || (Hl = !0, Xu(Yr, function() {
      return Jn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = yt.transition, yt.transition = null;
      var u = xe;
      xe = 1;
      var d = pe;
      pe |= 4, Po.current = null, mf(e, n), Fu(n, e), bd(Ai), nl = !!$i, Ai = $i = null, e.current = n, gf(n), Vc(), pe = d, xe = u, yt.transition = i;
    } else e.current = n;
    if (Hl && (Hl = !1, sn = e, Ul = l), i = e.pendingLanes, i === 0 && (on = null), Gc(n.stateNode), it(e, Fe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (bl) throw bl = !1, e = Do, Do = null, e;
    return (Ul & 1) !== 0 && e.tag !== 0 && Jn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Ro ? Ar++ : (Ar = 0, Ro = e) : Ar = 0, tn(), null;
  }
  function Jn() {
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
                for (var p = 0; p < d.length; p++) {
                  var C = d[p];
                  for (V = C; V !== null; ) {
                    var I = V;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ir(8, I, i);
                    }
                    var F = I.child;
                    if (F !== null) F.return = I, V = F;
                    else for (; V !== null; ) {
                      I = V;
                      var R = I.sibling, B = I.return;
                      if (Mu(I), I === C) {
                        V = null;
                        break;
                      }
                      if (R !== null) {
                        R.return = B, V = R;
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
                      var $e = Y.sibling;
                      Y.sibling = null, Y = $e;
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
                  Ir(9, i, i.return);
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
            var j = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && j !== null) j.return = u, V = j;
            else e: for (u = y; V !== null; ) {
              if (d = V, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    $l(9, d);
                }
              } catch (X) {
                Ie(d, d.return, X);
              }
              if (d === u) {
                V = null;
                break e;
              }
              var $ = d.sibling;
              if ($ !== null) {
                $.return = d.return, V = $;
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
  function Ku(e, t, n) {
    t = Yn(n, t), t = du(e, t, 1), e = rn(e, t, 1), t = Je(), e !== null && (ar(e, 1, t), it(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Ku(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ku(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Yn(n, e), e = fu(t, e, 1), t = rn(t, e, 1), e = Je(), t !== null && (ar(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Sf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (He === 4 || He === 3 && (Qe & 130023424) === Qe && 500 > Fe() - Lo ? Nn(e, 0) : Mo |= n), it(e, t);
  }
  function Gu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qr, qr <<= 1, (qr & 130023424) === 0 && (qr = 4194304)));
    var n = Je();
    e = bt(e, t), e !== null && (ar(e, t, n), it(e, n));
  }
  function jf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Gu(e, n);
  }
  function Nf(e, t) {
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
    r !== null && r.delete(t), Gu(e, n);
  }
  var Yu;
  Yu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || tt.current) rt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return rt = !1, df(e, t, n);
      rt = (e.flags & 131072) !== 0;
    }
    else rt = !1, ze && (t.flags & 1048576) !== 0 && Ta(t, wl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Il(e, t), e = t.pendingProps;
        var l = Hn(t, Ge.current);
        Kn(t, n), l = ao(null, t, r, e, l, n);
        var i = uo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, nt(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, to(t), l.updater = Dl, t.stateNode = l, l._reactInternals = t, go(t, r, e, n), t = wo(null, t, r, !0, i, n)) : (t.tag = 0, ze && i && Vi(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Il(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Cf(r), e = Et(r, e), l) {
            case 0:
              t = xo(null, t, r, e, n);
              break e;
            case 1:
              t = ku(null, t, r, e, n);
              break e;
            case 11:
              t = gu(null, t, r, e, n);
              break e;
            case 14:
              t = vu(null, t, r, Et(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), xo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), ku(e, t, r, l, n);
      case 3:
        e: {
          if (Su(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, $a(e, t), Cl(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Yn(Error(s(423)), t), t = ju(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Yn(Error(s(424)), t), t = ju(e, t, r, n, l);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), at = t, ze = !0, Nt = null, n = Ia(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Wn(), r === l) {
              t = Ut(e, t, n);
              break e;
            }
            qe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ba(t), e === null && Gi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, Oi(r, l) ? u = null : i !== null && Oi(r, i) && (t.flags |= 32), wu(e, t), qe(e, t, u, n), t.child;
      case 6:
        return e === null && Gi(t), null;
      case 13:
        return Nu(e, t, n);
      case 4:
        return no(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Vn(t, null, r, n) : qe(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), gu(e, t, r, l, n);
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
              for (var p = d.firstContext; p !== null; ) {
                if (p.context === r) {
                  if (i.tag === 1) {
                    p = Ht(-1, n & -n), p.tag = 2;
                    var C = i.updateQueue;
                    if (C !== null) {
                      C = C.shared;
                      var I = C.pending;
                      I === null ? p.next = p : (p.next = I.next, I.next = p), C.pending = p;
                    }
                  }
                  i.lanes |= n, p = i.alternate, p !== null && (p.lanes |= n), Ji(
                    i.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                p = p.next;
              }
            } else if (i.tag === 10) u = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (u = i.return, u === null) throw Error(s(341));
              u.lanes |= n, d = u.alternate, d !== null && (d.lanes |= n), Ji(u, n, t), u = i.sibling;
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
        return l = t.type, r = t.pendingProps.children, Kn(t, n), l = gt(l), r = r(l), t.flags |= 1, qe(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Et(r, t.pendingProps), l = Et(r.type, l), vu(e, t, r, l, n);
      case 15:
        return yu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Il(e, t), t.tag = 1, nt(r) ? (e = !0, vl(t)) : e = !1, Kn(t, n), uu(t, r, l), go(t, r, l, n), wo(null, t, r, !0, e, n);
      case 19:
        return Cu(e, t, n);
      case 22:
        return xu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Xu(e, t) {
    return zs(e, t);
  }
  function Ef(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, n, r) {
    return new Ef(e, t, n, r);
  }
  function bo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Cf(e) {
    if (typeof e == "function") return bo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === W) return 11;
      if (e === Oe) return 14;
    }
    return 2;
  }
  function cn(e, t) {
    var n = e.alternate;
    return n === null ? (n = xt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ql(e, t, n, r, l, i) {
    var u = 2;
    if (r = e, typeof e == "function") bo(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case ue:
        return Cn(n.children, l, i, t);
      case Re:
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
          case Oe:
            u = 14;
            break e;
          case Te:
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
  function Ho(e, t, n) {
    return e = xt(6, e, null, t), e.lanes = n, e;
  }
  function Uo(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function _f(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = hi(0), this.expirationTimes = hi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Bo(e, t, n, r, l, i, u, d, p) {
    return e = new _f(e, t, n, d, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = xt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, to(i), e;
  }
  function Tf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: he, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Zu(e) {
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
      if (nt(n)) return Ea(e, n, t);
    }
    return t;
  }
  function qu(e, t, n, r, l, i, u, d, p) {
    return e = Bo(n, r, !0, e, l, i, u, d, p), e.context = Zu(null), n = e.current, r = Je(), l = an(n), i = Ht(r, l), i.callback = t ?? null, rn(n, i, l), e.current.lanes = l, ar(e, l, r), it(e, r), e;
  }
  function Gl(e, t, n, r) {
    var l = t.current, i = Je(), u = an(l);
    return n = Zu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ht(i, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, u), e !== null && (Tt(e, l, u, i), El(e, l, u)), u;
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
  function Ju(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Wo(e, t) {
    Ju(e, t), (e = e.alternate) && Ju(e, t);
  }
  function zf() {
    return null;
  }
  var ec = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Vo(e) {
    this._internalRoot = e;
  }
  Xl.prototype.render = Vo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Gl(e, t, null, null);
  }, Xl.prototype.unmount = Vo.prototype.unmount = function() {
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
      var t = $s();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
      Yt.splice(n, 0, e), n === 0 && bs(e);
    }
  };
  function Qo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function tc() {
  }
  function Pf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var C = Yl(u);
          i.call(C);
        };
      }
      var u = qu(t, r, e, 0, null, !1, !1, "", tc);
      return e._reactRootContainer = u, e[Ft] = u.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var C = Yl(p);
        d.call(C);
      };
    }
    var p = Bo(e, 0, !1, null, null, !1, !1, "", tc);
    return e._reactRootContainer = p, e[Ft] = p.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(function() {
      Gl(t, p, n, r);
    }), p;
  }
  function ql(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var p = Yl(u);
          d.call(p);
        };
      }
      Gl(t, u, e, l);
    } else u = Pf(n, t, e, l, r);
    return Yl(u);
  }
  Is = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = sr(t.pendingLanes);
          n !== 0 && (mi(t, n | 1), it(t, Fe()), (pe & 6) === 0 && (qn = Fe() + 500, tn()));
        }
        break;
      case 13:
        jn(function() {
          var r = bt(e, 1);
          if (r !== null) {
            var l = Je();
            Tt(r, e, 1, l);
          }
        }), Wo(e, 1);
    }
  }, gi = function(e) {
    if (e.tag === 13) {
      var t = bt(e, 134217728);
      if (t !== null) {
        var n = Je();
        Tt(t, e, 134217728, n);
      }
      Wo(e, 134217728);
    }
  }, Fs = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = bt(e, t);
      if (n !== null) {
        var r = Je();
        Tt(n, e, t, r);
      }
      Wo(e, t);
    }
  }, $s = function() {
    return xe;
  }, As = function(e, t) {
    var n = xe;
    try {
      return xe = e, t();
    } finally {
      xe = n;
    }
  }, ai = function(e, t, n) {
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
        ps(e, n);
        break;
      case "select":
        t = n.value, t != null && zn(e, !!n.multiple, t, !1);
    }
  }, Ss = $o, js = jn;
  var Mf = { usingClientEntryPoint: !1, Events: [Er, On, ml, ws, ks, $o] }, Or = { findFiberByHostInstance: mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Lf = { bundleType: Or.bundleType, version: Or.version, rendererPackageName: Or.rendererPackageName, rendererConfig: Or.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: we.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = _s(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Or.findFiberByHostInstance || zf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Jl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jl.isDisabled && Jl.supportsFiber) try {
      Xr = Jl.inject(Lf), Pt = Jl;
    } catch {
    }
  }
  return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Mf, ot.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Qo(t)) throw Error(s(200));
    return Tf(e, t, null, n);
  }, ot.createRoot = function(e, t) {
    if (!Qo(e)) throw Error(s(299));
    var n = !1, r = "", l = ec;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Bo(e, 1, !1, null, null, n, !1, r, l), e[Ft] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Vo(t);
  }, ot.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = _s(t), e = e === null ? null : e.stateNode, e;
  }, ot.flushSync = function(e) {
    return jn(e);
  }, ot.hydrate = function(e, t, n) {
    if (!Zl(t)) throw Error(s(200));
    return ql(null, e, t, !0, n);
  }, ot.hydrateRoot = function(e, t, n) {
    if (!Qo(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", u = ec;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = qu(t, null, e, 1, n ?? null, l, !1, i, u), e[Ft] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
  }, ot.unstable_batchedUpdates = $o, ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Zl(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return ql(e, t, n, !1, r);
  }, ot.version = "18.3.1-next-f1338f8080-20240426", ot;
}
var uc;
function Uf() {
  if (uc) return Yo.exports;
  uc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (c) {
        console.error(c);
      }
  }
  return a(), Yo.exports = Hf(), Yo.exports;
}
var cc;
function Bf() {
  if (cc) return ei;
  cc = 1;
  var a = Uf();
  return ei.createRoot = a.createRoot, ei.hydrateRoot = a.hydrateRoot, ei;
}
var Wf = Bf();
const Vf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}', ts = (a) => `faith.hub.${a}`, Nc = (a) => {
  if (a)
    try {
      return localStorage.getItem(ts(a)) || void 0;
    } catch {
      return;
    }
};
function is(a, c) {
  try {
    c ? localStorage.setItem(ts(a), c) : localStorage.removeItem(ts(a));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const Ec = (a) => `faith.device.${a}`, Qf = (a) => {
  if (a)
    try {
      return localStorage.getItem(Ec(a)) || void 0;
    } catch {
      return;
    }
};
function Kf(a, c) {
  try {
    localStorage.setItem(Ec(a), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
function Gf(a, c) {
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
      const h = a();
      if (!h) throw new Error("Home Assistant isn't ready yet.");
      const g = Nc(c.screen), w = Qf(c.screen);
      try {
        return await h.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...g ? { hub_session: g } : {}, ...w ? { device_token: w } : {} } });
      } catch (k) {
        throw new Error((k == null ? void 0 : k.message) || (k == null ? void 0 : k.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Ur = (1 + Math.sqrt(5)) / 2, dt = Math.PI * 2, ns = (() => {
  const a = Math.hypot(1, Ur), c = [];
  for (const s of [-1, 1]) for (const x of [-Ur, Ur]) c.push([0, s / a, x / a], [s / a, x / a, 0], [x / a, 0, s / a]);
  return c;
})(), Yf = (a, c) => (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2 + (a[2] - c[2]) ** 2, Xf = 4 / (1 + Ur * Ur), os = [];
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) Math.abs(Yf(ns[a], ns[c]) - Xf) < 0.01 && os.push([a, c]);
const Cc = [], qo = (a, c) => os.some(([s, x]) => s === a && x === c || s === c && x === a);
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) qo(a, c) && qo(c, s) && qo(a, s) && Cc.push([a, c, s]);
const Br = 7, fn = (a) => {
  const c = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, dc = Array.from({ length: Br }, (a, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * fn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * fn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => dt * fn(c * 9 + s + 6)),
  flap: dt * fn(c * 3 + 100)
})), _c = -1, Wr = [];
for (let a = 0; a < Br; a++) Wr.push({ a: _c, b: a, kind: "core", seed: fn(a + 40) });
for (let a = 0; a < Br; a++) Wr.push({ a, b: (a + 1) % Br, kind: "bee", seed: fn(a + 60) });
for (const [a, c] of [[0, 3], [2, 5], [4, 6]]) Wr.push({ a, b: c, kind: "bee", seed: fn(a * 7 + c) });
for (const [a, c] of [[1, 0], [3, 7], [5, 10]]) Wr.push({ a, b: c, kind: "shell", seed: fn(a + c * 3) });
const Zf = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], fc = ([a, c, s], x) => {
  const h = Math.cos(x), g = Math.sin(x);
  return [a, c * h - s * g, c * g + s * h];
}, pc = ([a, c, s], x) => {
  const h = Math.cos(x), g = Math.sin(x);
  return [a * h + s * g, c, -a * g + s * h];
}, hc = ([a, c, s], x) => {
  const h = Math.cos(x), g = Math.sin(x);
  return [a * h - c * g, a * g + c * h, s];
}, qf = {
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
class Jf {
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
    for (const h of Object.keys(s)) this.cur[h] += (s[h] - this.cur[h]) * x;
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
    const { ctx: c, w: s, h: x } = this, h = qf[this.opts.tone], g = s / 2, w = x / 2, k = Math.min(s, x) / 2 / 1.86, v = 5, E = this.level(), _ = this.acc.spin, M = 0.38 + 0.12 * Math.sin(this.t * 0.31), L = 0.08 * Math.sin(this.t * 0.23), m = (N) => fc(hc(pc(N, _), L), M), A = (N) => {
      const P = v / (v - N[2]);
      return { x: g + N[0] * k * P, y: w - N[1] * k * P, z: N[2], s: P };
    }, H = (N) => (N + 1) / 2;
    c.clearRect(0, 0, s, x);
    const Q = this.cur.glow + E * 0.5, ge = c.createRadialGradient(g, w, 0, g, w, k * 1.6);
    ge.addColorStop(0, _e(h.glow, 0.26 * Q)), ge.addColorStop(0.45, _e(h.glow, 0.1 * Q)), ge.addColorStop(1, _e(h.glow, 0)), c.fillStyle = ge, c.fillRect(0, 0, s, x);
    const Pe = [], ke = [], we = [];
    Zf.forEach((N, P) => {
      const f = N.phase + this.acc.rings * N.precess, z = (q, oe = N.r) => pc(hc(fc([Math.cos(q) * oe, 0, Math.sin(q) * oe], N.tiltX), N.tiltZ), f), U = 96, J = [];
      let re = A(z(0));
      for (let q = 1; q <= U; q++) {
        const oe = z(q / U * dt), Ne = A(oe);
        J.push({ a: re, b: Ne, z: (re.z + Ne.z) / 2, wd: N.width }), re = Ne;
      }
      Pe.push(J);
      const le = [], ce = this.acc.rings * 0.35 * (P ? -1 : 1);
      for (let q = 0; q < N.ticks; q++) {
        const oe = q / N.ticks * dt + ce, Ne = q % 3 === 0 ? 0.07 : 0.035, et = A(z(oe, N.r - Ne)), Vt = A(z(oe, N.r + Ne));
        le.push({ a: et, b: Vt, z: (et.z + Vt.z) / 2 });
      }
      if (ke.push(le), P === 0) for (const q of [0, Math.PI]) we.push(A(z(ce * 1.6 + q)));
      else we.push(A(z(-ce * 1.2 + 1)));
    });
    const De = (N) => {
      c.lineCap = "round", Pe.forEach((P) => {
        for (const f of P) {
          if (f.z >= 0 !== N) continue;
          const z = H(f.z);
          c.strokeStyle = `rgb(${h.ringLo.map((U, J) => Math.round(U + (h.ringHi[J] - U) * z)).join(",")})`, c.globalAlpha = N ? 1 : 0.55, c.lineWidth = Math.max(this.dpr * 1.2, k * f.wd * f.a.s), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke();
        }
      }), c.lineWidth = k * 8e-3;
      for (const P of ke) for (const f of P)
        f.z >= 0 === N && (c.strokeStyle = _e(h.ringHi, (N ? 0.9 : 0.35) * (0.4 + 0.6 * H(f.z))), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke());
      for (const P of we) {
        if (P.z >= 0 !== N) continue;
        c.globalAlpha = N ? 1 : 0.5;
        const f = k * 0.034 * P.s, z = c.createRadialGradient(P.x - f * 0.3, P.y - f * 0.3, f * 0.1, P.x, P.y, f);
        z.addColorStop(0, _e(h.spark, 1)), z.addColorStop(1, _e(h.ringLo, 1)), c.fillStyle = z, c.beginPath(), c.arc(P.x, P.y, f, 0, dt), c.fill();
      }
      c.globalAlpha = 1;
    };
    De(!1);
    const he = ns.map(m), ue = he.map(A), Re = (N) => {
      for (const [P, f] of os) {
        const z = (he[P][2] + he[f][2]) / 2;
        z >= -0.05 === N && (c.strokeStyle = N ? _e(h.edge, 0.55 + 0.45 * H(z)) : _e(h.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (N ? 1 : 0.6), k * (N ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(ue[P].x, ue[P].y), c.lineTo(ue[f].x, ue[f].y), c.stroke());
      }
    };
    Re(!1);
    const se = 1 - this.cur.gather, Z = dc.map((N) => {
      const P = (U) => [N.a[0] * Math.sin(N.w[0] * U + N.p[0]) * se, N.a[1] * Math.sin(N.w[1] * U + N.p[1]) * se, N.a[2] * Math.cos(N.w[2] * U + N.p[2]) * se], f = m(P(this.acc.bees)), z = A(m(P(this.acc.bees + 0.05)));
      return { v: f, p: A(f), next: z };
    }), G = A([0, 0, 0]), W = (N, P, f) => f === "a" && N === _c ? G : P === "shell" && f === "b" ? ue[N] : Z[N].p, ne = Wr.map((N) => ({ l: N, A: W(N.a, N.kind, "a"), B: W(N.b, N.kind, "b") })), ve = (N, P) => {
      const f = Math.hypot(P.x - N.x, P.y - N.y);
      return { mx: (N.x + P.x) / 2, my: (N.y + P.y) / 2 + f * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: N, A: P, B: f } of ne) {
      const { mx: z, my: U } = ve(P, f), J = (P.z + f.z) / 2;
      c.strokeStyle = _e(h.thread, (N.kind === "core" ? 0.6 : N.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * H(J))), c.lineWidth = Math.max(this.dpr * 0.6, k * (N.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(P.x, P.y), c.quadraticCurveTo(z, U, f.x, f.y), c.stroke();
    }
    for (const { l: N, A: P, B: f } of ne) {
      if (N.kind === "shell") continue;
      const z = this.cur.sparks;
      if (N.seed > z + 0.15) continue;
      const U = (this.acc.sparks * (0.6 + N.seed) + N.seed * 7) % 1, { mx: J, my: re } = ve(P, f), le = 1 - U, ce = le * le * P.x + 2 * le * U * J + U * U * f.x, q = le * le * P.y + 2 * le * U * re + U * U * f.y, oe = k * 0.018 * (0.6 + z * 0.6), Ne = Math.sin(U * Math.PI), et = c.createRadialGradient(ce, q, 0, ce, q, oe * 2.4);
      et.addColorStop(0, _e(h.spark, 0.95 * Ne)), et.addColorStop(1, _e(h.spark, 0)), c.fillStyle = et, c.beginPath(), c.arc(ce, q, oe * 2.4, 0, dt), c.fill();
    }
    const Oe = k * (0.085 + 0.035 * E + 0.01 * Math.sin(this.t * 2)), Te = c.createRadialGradient(G.x, G.y, 0, G.x, G.y, Oe * 3.2);
    Te.addColorStop(0, _e(h.core, 0.55 * Q)), Te.addColorStop(1, _e(h.core, 0)), c.fillStyle = Te, c.beginPath(), c.arc(G.x, G.y, Oe * 3.2, 0, dt), c.fill(), this.hex(G.x, G.y, Oe, this.acc.spin * 0.5, h);
    const ye = Z.map((N, P) => P).sort((N, P) => Z[N].v[2] - Z[P].v[2]);
    for (const N of ye) {
      const P = Z[N];
      let z = Math.atan2(P.next.y - P.p.y, P.next.x - P.p.x) - this.heading[N];
      z = ((z + Math.PI) % dt + dt) % dt - Math.PI, this.heading[N] += this.opts.still ? z : z * 0.15;
      const U = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + dc[N].flap));
      this.bee(P.p.x, P.p.y, k * 0.15 * P.p.s, this.heading[N], U, 0.55 + 0.45 * H(P.v[2]), h);
    }
    const O = [-0.4, 0.6, 0.7];
    for (const [N, P, f] of Cc) {
      const z = he[N], U = he[P], J = he[f], re = [(z[0] + U[0] + J[0]) / 3, (z[1] + U[1] + J[1]) / 3, (z[2] + U[2] + J[2]) / 3];
      if (re[2] <= 0) continue;
      const le = Math.max(0, (re[0] * O[0] + re[1] * O[1] + re[2] * O[2]) / Math.hypot(...re));
      c.fillStyle = _e(h.face, 0.03 + 0.07 * le * le), c.beginPath(), c.moveTo(ue[N].x, ue[N].y), c.lineTo(ue[P].x, ue[P].y), c.lineTo(ue[f].x, ue[f].y), c.closePath(), c.fill();
    }
    Re(!0);
    for (let N = 0; N < 12; N++)
      he[N][2] < -0.05 || (c.fillStyle = _e(h.edge, 0.6 + 0.4 * H(he[N][2])), c.beginPath(), c.arc(ue[N].x, ue[N].y, k * 0.02 * ue[N].s, 0, dt), c.fill());
    De(!0);
  }
  hex(c, s, x, h, g) {
    const { ctx: w } = this, k = Array.from({ length: 6 }, (v, E) => [c + x * Math.cos(h + E * dt / 6), s + x * Math.sin(h + E * dt / 6)]);
    for (let v = 0; v < 6; v++) {
      const [E, _] = k[v], [M, L] = k[(v + 1) % 6];
      w.fillStyle = _e(g.bee[v % 3], 1), w.beginPath(), w.moveTo(c, s), w.lineTo(E, _), w.lineTo(M, L), w.closePath(), w.fill();
    }
    w.strokeStyle = _e(g.spark, 0.9), w.lineWidth = x * 0.12, w.beginPath(), k.forEach(([v, E], _) => _ ? w.lineTo(v, E) : w.moveTo(v, E)), w.closePath(), w.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(c, s, x, h, g, w, k) {
    const { ctx: v } = this;
    v.save(), v.translate(c, s), v.rotate(h), v.scale(x, x), v.globalAlpha = w;
    const E = (L) => {
      v.beginPath(), L.forEach(([m, A], H) => H ? v.lineTo(m, A) : v.moveTo(m, A)), v.closePath();
    };
    v.fillStyle = _e(k.head, 1), E([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), v.fill();
    const _ = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], M = [-0.3, 0];
    for (let L = 0; L < _.length; L++)
      v.fillStyle = _e(k.bee[L % 3], 1), E([M, _[L], _[(L + 1) % _.length]]), v.fill();
    v.save(), E(_), v.clip(), v.fillStyle = _e(k.stripe, 0.92), E([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), v.fill(), E([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), v.fill(), v.restore(), v.fillStyle = _e(k.head, 1), E([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), v.fill(), v.fillStyle = _e(k.bee[1], 0.9), E([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), v.fill(), E([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), v.fill(), v.strokeStyle = _e(k.head, 1), v.lineWidth = 0.06, v.lineCap = "round", v.beginPath(), v.moveTo(0.9, -0.1), v.lineTo(1.08, -0.2), v.lineTo(1.2, -0.4), v.moveTo(0.9, 0.1), v.lineTo(1.08, 0.2), v.lineTo(1.2, 0.4), v.stroke();
    for (const L of [-1, 1]) {
      const m = L * g, A = [[0.22, 0.16 * L], [0.05, 1.08 * m], [-0.5, 0.92 * m], [-0.22, 0.24 * L]];
      v.fillStyle = _e(k.wing, 0.38), E(A), v.fill(), v.strokeStyle = _e(k.bee[1], 0.85), v.lineWidth = 0.04, v.stroke(), v.beginPath(), v.moveTo(0.05, 0.2 * L), v.lineTo(-0.22, 0.95 * m), v.stroke();
    }
    v.restore();
  }
}
const mc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function Tc({ size: a = 160, state: c = "idle", level: s, tone: x = "dark", still: h, className: g }) {
  const w = D.useRef(null), k = D.useRef();
  return D.useEffect(() => (k.current = new Jf(w.current, { state: c, level: s, tone: x, still: h ?? mc() }), () => {
    var v;
    return (v = k.current) == null ? void 0 : v.destroy();
  }), []), D.useEffect(() => {
    var v;
    (v = k.current) == null || v.set({ state: c, level: s, tone: x, still: h ?? mc() });
  }, [c, s, x, h]), /* @__PURE__ */ o.jsx("canvas", { ref: w, className: g, style: { width: a, height: a, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const gc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], vc = (a) => String(a).padStart(2, "0"), zt = (a) => `${a.getFullYear()}-${vc(a.getMonth() + 1)}-${vc(a.getDate())}`, Wt = (a) => /* @__PURE__ */ new Date(`${a}T00:00:00`), pn = (a, c) => {
  const s = new Date(a);
  return s.setDate(s.getDate() + c), s;
}, wt = (a) => /^\d{4}-\d{2}-\d{2}$/.test(a) ? Wt(a) : new Date(a), Tn = (a) => a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), yc = (a, c) => pn(a, -((a.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function ep(a, c, s) {
  const x = Wt(c);
  return a === "day" ? { start: c, days: 1 } : a === "week" ? { start: zt(yc(x, s)), days: 7 } : { start: zt(yc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function Jo(a, c) {
  const s = wt(a.start), x = wt(a.end), h = pn(c, 1);
  return a.all_day ? s < h && x > c : s < h && (x > c || s >= c);
}
const xc = (a, c, s, x) => {
  const h = Wt(c), g = pn(h, s - 1);
  if (a === "day") return h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (a === "month") return Wt(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const w = h.getMonth() === g.getMonth();
  return `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${g.toLocaleDateString([], w ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, tp = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, np = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function rp({ api: a, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, h] = D.useState(/* @__PURE__ */ new Date()), g = zt(x), [w, k] = D.useState(s), [v, E] = D.useState(g), [_, M] = D.useState(c.week_starts === "monday" ? "monday" : "sunday"), L = ep(w, v, _), { data: m, err: A, load: H } = Vr(a, "/api/ha/wall", L, 6e4), [Q, ge] = D.useState([]), [Pe, ke] = D.useState(null), [we, De] = D.useState(!1), [he, ue] = D.useState(!1), [Re, se] = D.useState(!1), [Z, G] = D.useState(null), [W, ne] = D.useState(!1), [ve, Oe] = D.useState(""), Te = D.useRef(Date.now());
  D.useEffect(() => {
    const T = setInterval(() => h(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(T);
  }, []), D.useEffect(() => {
    m && m.week_starts !== _ && M(m.week_starts);
  }, [m == null ? void 0 : m.week_starts]), D.useEffect(() => {
    if (we || Pe || he || Re || Z) {
      Te.current = Date.now();
      return;
    }
    const T = Date.now() - Te.current;
    T > 12e4 && (w !== s || v !== g || Q.length) && (k(s), E(g), ge([])), m != null && m.photos.enabled && !W && T > m.photos.after_minutes * 6e4 && ne(!0);
  }, [x]);
  const ye = (T, b) => a.call("/api/ha/wall/zone", { phase: T, chore: b.chore, minutes: b.minutes, ...b.person ? { person: b.person.id } : {} }).then((de) => {
    de != null && de.note && Oe(de.note);
  }).catch((de) => Oe(ft(de.message)));
  D.useEffect(() => {
    if (!Z || Z.over) return;
    const T = setInterval(() => {
      Date.now() >= Z.ends && (G((b) => b && { ...b, over: !0 }), ye("end", Z));
    }, 500);
    return () => clearInterval(T);
  }, [Z]);
  const O = (T) => a.call("/api/ha/wall/note", T).then(() => (H(), "")).catch((b) => ft(b.message)), N = D.useMemo(() => {
    const T = /* @__PURE__ */ new Map();
    return ((m == null ? void 0 : m.people) ?? []).forEach((b, de) => T.set(b.id, b.color || gc[de % gc.length])), T;
  }, [m == null ? void 0 : m.people]), P = (T) => m == null ? void 0 : m.people.find((b) => b.id === T), f = (T) => {
    var b;
    return (T.people.length ? N.get(T.people[0]) : (b = m == null ? void 0 : m.calendars.find((de) => de.entity === T.calendar)) == null ? void 0 : b.color) || "var(--fc-accent)";
  }, z = (T) => !Q.length || T.people.some((b) => Q.includes(b)) || Q.includes("") && !T.people.length, U = ((m == null ? void 0 : m.events) ?? []).filter(z), J = (T) => {
    const b = Wt(v);
    E(zt(w === "day" ? pn(b, T) : w === "week" ? pn(b, 7 * T) : new Date(b.getFullYear(), b.getMonth() + T, 1)));
  }, re = Array.from({ length: L.days }, (T, b) => pn(Wt(L.start), b)), le = (T) => (m == null ? void 0 : m.meals.find((b) => b.date === T && /dinner|supper/i.test(b.meal))) ?? (m == null ? void 0 : m.meals.find((b) => b.date === T)), ce = ({ e: T, compact: b }) => /* @__PURE__ */ o.jsxs(
    "button",
    {
      className: `ev ${T.all_day ? "allday" : ""} ${b ? "compact" : ""}`,
      style: { "--c": f(T), ...T.all_day && rs(f(T)) ? { color: rs(f(T)), textShadow: "none" } : {} },
      onClick: () => ke(T),
      "aria-label": `${T.title}, ${T.all_day ? "all day" : Tn(wt(T.start))}${T.people.length ? `, ${T.people.map((de) => {
        var Se;
        return ((Se = P(de)) == null ? void 0 : Se.name) ?? de;
      }).join(" and ")}` : ""}`,
      children: [
        !T.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: Tn(wt(T.start)) }),
        /* @__PURE__ */ o.jsx("span", { className: "n", children: T.title }),
        !b && T.people.length > 1 && /* @__PURE__ */ o.jsx("span", { className: "who", children: T.people.slice(0, 3).map((de) => P(de) && /* @__PURE__ */ o.jsx(kt, { p: { ...P(de), color: N.get(de) }, size: 18 }, de)) })
      ]
    }
  );
  let q;
  if (!m) q = /* @__PURE__ */ o.jsx("div", { className: "empty", role: "status", children: A ? "" : "Loading the calendar…" });
  else if (!m.calendars.length) q = /* @__PURE__ */ o.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ o.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (w === "month") {
    const T = Wt(v).getMonth();
    q = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": xc(w, L.start, L.days, v), children: [
      re.slice(0, 7).map((b) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: b.toLocaleDateString([], { weekday: "short" }) }, `h${b.getDay()}`)),
      re.map((b) => {
        const de = zt(b), Se = U.filter((fe) => Jo(fe, b));
        return /* @__PURE__ */ o.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${de === g ? "today" : ""} ${b.getMonth() !== T ? "other" : ""}`,
            onClick: () => {
              E(de), k("day");
            },
            "aria-label": `${b.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${Se.length ? `${Se.length} event${Se.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ o.jsx("span", { className: "num", children: b.getDate() }),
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
    const T = re[0], b = U.filter((fe) => Jo(fe, T)), de = [...m.people.filter((fe) => b.some((pt) => pt.people.includes(fe.id))).map((fe) => ({ id: fe.id, p: fe })), ...b.some((fe) => !fe.people.length) ? [{ id: "", p: null }] : []], Se = le(zt(T));
    q = /* @__PURE__ */ o.jsxs("div", { className: "dayview", children: [
      !b.length && /* @__PURE__ */ o.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        zt(T) === g ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ o.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "dcols", style: { "--n": Math.max(1, de.length) }, children: de.map(({ id: fe, p: pt }) => /* @__PURE__ */ o.jsxs("section", { className: "dcol", "aria-label": pt ? pt.name : "Everyone", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          pt ? /* @__PURE__ */ o.jsx(kt, { p: { ...pt, color: N.get(pt.id) }, size: 30 }) : /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }),
          pt ? pt.name : "Everyone"
        ] }),
        b.filter((It) => fe ? It.people.includes(fe) : !It.people.length).map((It) => /* @__PURE__ */ o.jsx(ce, { e: It }, It.id))
      ] }, fe || "family")) }),
      Se && /* @__PURE__ */ o.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ o.jsx("span", { className: "label", children: Se.meal }),
        /* @__PURE__ */ o.jsx("span", { className: "what", children: Se.what })
      ] })
    ] });
  } else
    q = /* @__PURE__ */ o.jsx("div", { className: "week", children: re.map((T) => {
      const b = zt(T), de = U.filter((fe) => Jo(fe, T)), Se = le(b);
      return /* @__PURE__ */ o.jsxs("section", { className: `col ${b === g ? "today" : ""} ${b < g ? "past" : ""}`, "aria-label": T.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ o.jsxs("button", { className: "dhead", onClick: () => {
          E(b), k("day");
        }, "aria-label": `Open ${T.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ o.jsx("span", { className: "wd", children: T.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ o.jsx("span", { className: "dn", children: T.getDate() })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "evs", children: [
          de.map((fe) => /* @__PURE__ */ o.jsx(ce, { e: fe }, fe.id)),
          !de.length && /* @__PURE__ */ o.jsx("span", { className: "free", children: "Free" })
        ] }),
        Se && /* @__PURE__ */ o.jsxs("div", { className: "meal", title: `${Se.meal}: ${Se.what}`, children: [
          /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ o.jsx("span", { children: Se.what })
        ] })
      ] }, b);
    }) });
  const oe = ((m == null ? void 0 : m.events) ?? []).filter(z).filter((T) => !T.all_day && wt(T.start) > x && zt(wt(T.start)) === g)[0], Ne = le(g), et = m != null && m.chores ? [
    ...m.people.filter((T) => m.chores.some((b) => b.people.includes(T.id)) || T.points !== void 0).map((T) => ({ p: T, list: m.chores.filter((b) => b.people.includes(T.id)) })),
    ...m.chores.some((T) => !T.people.length) ? [{ p: null, list: m.chores.filter((T) => !T.people.length) }] : []
  ] : [], Vt = oe ? Math.round((wt(oe.start).getTime() - x.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    Te.current = Date.now();
  }, onKeyDown: () => {
    Te.current = Date.now();
  }, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: c.title ?? `${(m == null ? void 0 : m.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ o.jsxs("div", { className: "today-big", children: [
          x.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ o.jsx("em", { children: x.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (m == null ? void 0 : m.weather) && /* @__PURE__ */ o.jsxs("div", { className: "weather", "aria-label": `Weather: ${m.weather.condition}, ${m.weather.temperature}${m.weather.unit}`, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: np[m.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ o.jsxs("span", { className: "deg", children: [
          m.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "cond", children: [
          tp[m.weather.condition] ?? m.weather.condition,
          m.weather.high != null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("br", {}),
            m.weather.high,
            "° / ",
            m.weather.low,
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
          E(g);
        }, disabled: v === g && w !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${w}`, onClick: () => J(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: xc(w, L.start, L.days, v) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((T) => /* @__PURE__ */ o.jsx("button", { "aria-pressed": w === T, onClick: () => k(T), children: T[0].toUpperCase() + T.slice(1) }, T)) }),
      m && m.people.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !Q.length, onClick: () => ge([]), children: "Everyone" }),
        m.people.map((T) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": Q.includes(T.id), onClick: () => ge((b) => b.includes(T.id) ? b.filter((de) => de !== T.id) : [...b, T.id]), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...T, color: N.get(T.id) }, size: 26 }),
          T.name
        ] }, T.id))
      ] }),
      (m == null ? void 0 : m.can_add) && /* @__PURE__ */ o.jsxs("button", { className: "primary add", onClick: () => De(!0), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (A || !!(m != null && m.errors.length)) && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: A ? ft(A) : `Some of the calendar didn't load: ${m.errors.join("; ")}` }),
    (m == null ? void 0 : m.hub) && /* @__PURE__ */ o.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
        m.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => as(a).then(H), children: "Sign out" })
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
          /* @__PURE__ */ o.jsx("ul", { className: "chores", children: et.map(({ p: T, list: b }) => {
            const de = b.filter((fe) => fe.done).length, Se = b.filter((fe) => !fe.done);
            return /* @__PURE__ */ o.jsxs("li", { children: [
              T ? /* @__PURE__ */ o.jsx(wc, { c: N.get(T.id), done: de, total: b.length, children: /* @__PURE__ */ o.jsx(kt, { p: { ...T, color: N.get(T.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(wc, { c: "var(--fc-accent)", done: de, total: b.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "nm", children: [
                  T ? T.name : "Anyone",
                  " ",
                  /* @__PURE__ */ o.jsx("span", { className: "meta", children: b.length ? `${de} of ${b.length}` : "no chores" })
                ] }),
                Se.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "meta left", children: [
                  Se.slice(0, 2).map((fe) => fe.title).join(" · "),
                  Se.length > 2 ? ` +${Se.length - 2}` : ""
                ] })
              ] }),
              (T == null ? void 0 : T.points) !== void 0 && /* @__PURE__ */ o.jsxs("span", { className: "coin", "aria-label": `${T.points} points`, children: [
                T.points,
                /* @__PURE__ */ o.jsx("small", { children: "pts" })
              ] })
            ] }, (T == null ? void 0 : T.id) ?? "anyone");
          }) })
        ] }),
        (m == null ? void 0 : m.notes) && /* @__PURE__ */ o.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => ue(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !m.notes.length && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ o.jsx("ul", { className: "stickies", children: m.notes.map((T) => /* @__PURE__ */ o.jsxs("li", { style: { "--c": T.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              T.text,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                T.by
              ] })
            ] }),
            /* @__PURE__ */ o.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${T.text}`, onClick: () => O({ done: T.id }).then(Oe), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, T.id)) })
        ] }),
        !!(m != null && m.countdowns.length) && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ o.jsx("ul", { className: "counts", children: m.countdowns.slice(0, 4).map((T) => /* @__PURE__ */ o.jsxs("li", { children: [
            /* @__PURE__ */ o.jsxs("span", { className: "days", style: { "--c": T.people[0] ? N.get(T.people[0]) : "var(--fc-accent)" }, children: [
              T.days === 0 ? "Today" : T.days,
              T.days > 0 && /* @__PURE__ */ o.jsx("small", { children: T.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              T.title,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                Wt(T.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, T.title + T.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: ve }),
    ve && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", onClick: () => Oe(""), children: ve }),
    he && /* @__PURE__ */ o.jsx(op, { onSave: (T) => O({ text: T }), onClose: () => ue(!1) }),
    Re && m && /* @__PURE__ */ o.jsx(sp, { data: m, color: N, onStart: (T) => {
      se(!1), G(T), ye("start", T);
    }, onClose: () => se(!1) }),
    Z && /* @__PURE__ */ o.jsx(
      ap,
      {
        z: Z,
        c: Z.person ? N.get(Z.person.id) : "var(--fc-accent)",
        now: x,
        onDone: () => {
          Z.over || ye("end", Z), G(null);
        },
        onStop: () => {
          ye("stop", Z), G(null);
        }
      }
    ),
    W && m && !Z && /* @__PURE__ */ o.jsx(up, { api: a, seconds: m.photos.seconds, now: x, next: oe, onWake: () => {
      Te.current = Date.now(), ne(!1);
    } }),
    Pe && /* @__PURE__ */ o.jsx(lp, { e: Pe, color: f(Pe), who: Pe.people.map((T) => P(T)).filter(Boolean).map((T) => ({ ...T, color: N.get(T.id) })), onClose: () => ke(null) }),
    we && /* @__PURE__ */ o.jsx(ip, { api: a, onClose: () => {
      De(!1), H();
    } })
  ] });
}
function wc({ c: a, done: c, total: s, children: x }) {
  const h = s ? c / s : 0, g = 25, w = 2 * Math.PI * g;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: g, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: g, style: { stroke: a }, strokeDasharray: `${w * h} ${w}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function lp({ e: a, color: c, who: s, onClose: x }) {
  const h = wt(a.start), g = wt(a.end), w = a.all_day ? zt(pn(g, -1)) === zt(h) ? h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(g, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(h)} – ${Tn(g)}`;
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
function ip({ api: a, onClose: c }) {
  const s = cs(a, !1, "Add this to the family calendar:"), [x, h] = D.useState(""), [g, w] = D.useState(!1), k = g ? [...s.lines].reverse().find((_) => !_.me && !_.confirm && !_.waiting && _.text !== "…") : void 0, v = g ? s.lines.filter((_) => _.confirm && !_.confirm.done || _.waiting).slice(-2) : [], E = () => {
    const _ = x.trim();
    !_ || s.busy || (w(!0), s.send({ text: _ }, _), h(""));
  };
  return D.useEffect(() => {
    const _ = (M) => M.key === "Escape" && c();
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
      _.preventDefault(), E();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        w(!0), s.mic();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, value: x, onChange: (_) => h(_.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !x.trim(), "aria-label": "Add", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ o.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      k && !s.busy && /* @__PURE__ */ o.jsx(ss, { text: k.text })
    ] }),
    v.map((_, M) => /* @__PURE__ */ o.jsx(ds, { l: _, answer: s.answer }, M)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function op({ onSave: a, onClose: c }) {
  const [s, x] = D.useState(""), [h, g] = D.useState(""), [w, k] = D.useState(!1);
  D.useEffect(() => {
    const E = (_) => _.key === "Escape" && c();
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, []);
  const v = async () => {
    if (!s.trim() || w) return;
    k(!0);
    const E = await a(s.trim());
    k(!1), E ? g(E) : c();
  };
  return /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (E) => E.target === E.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Leave a note" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Everyone at home sees it: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Out of milk”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin: practice at 5”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (E) => {
      E.preventDefault(), v();
    }, children: [
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (E) => x(E.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: w || !s.trim(), children: "Put it up" })
    ] }),
    h && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: h }),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Cancel" }) })
  ] }) });
}
function sp({ data: a, color: c, onStart: s, onClose: x }) {
  var M, L;
  const h = (a.chores ?? []).filter((m) => !m.done), [g, w] = D.useState(((M = h[0]) == null ? void 0 : M.title) ?? ""), [k, v] = D.useState(((L = h[0]) == null ? void 0 : L.people[0]) ?? ""), [E, _] = D.useState(a.zone.minutes[0]);
  return D.useEffect(() => {
    const m = (A) => A.key === "Escape" && x();
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (m) => m.target === m.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      a.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ o.jsx("input", { list: "faith-zone-chores", value: g, onChange: (m) => {
        w(m.target.value);
        const A = h.find((H) => H.title === m.target.value);
        A != null && A.people[0] && v(A.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ o.jsx("datalist", { id: "faith-zone-chores", children: h.map((m) => /* @__PURE__ */ o.jsx("option", { value: m.title }, m.title)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ o.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !k, onClick: () => v(""), children: "Everyone" }),
        a.people.map((m) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": k === m.id, onClick: () => v(m.id), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...m, color: c.get(m.id) }, size: 26 }),
          m.name
        ] }, m.id))
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ o.jsx("div", { className: "seg", children: a.zone.minutes.map((m) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": E === m, onClick: () => _(m), children: [
        m,
        " min"
      ] }, m)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ o.jsx("button", { onClick: x, children: "Cancel" }),
      /* @__PURE__ */ o.jsxs("button", { className: "primary", disabled: !g.trim(), onClick: () => s({ chore: g.trim(), person: a.people.find((m) => m.id === k), minutes: E, ends: Date.now() + E * 6e4 }), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function ap({ z: a, c, onDone: s, onStop: x }) {
  const [, h] = D.useState(0);
  D.useEffect(() => {
    const L = setInterval(() => h((m) => m + 1), 1e3);
    return () => clearInterval(L);
  }, []);
  const g = Math.max(0, a.ends - Date.now()), w = a.minutes * 6e4, k = 1 - g / w, v = 120, E = 2 * Math.PI * v, _ = Math.floor(g / 6e4), M = Math.floor(g % 6e4 / 1e3);
  return /* @__PURE__ */ o.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${a.chore}`, style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      a.person ? ` · ${a.person.name}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("h2", { children: a.chore }),
    /* @__PURE__ */ o.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: v, className: "track" }),
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: v, style: { stroke: c }, strokeDasharray: `${E * k} ${E}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: a.over ? "Time!" : `${_}:${String(M).padStart(2, "0")}` })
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
function up({ api: a, seconds: c, now: s, next: x, onWake: h }) {
  const [g, w] = D.useState(null), [k, v] = D.useState(0), [E, _] = D.useState(""), [M, L] = D.useState("");
  D.useEffect(() => {
    a.call("/api/ha/wall/photos", {}).then((A) => {
      w(A.photos || []), A.error && L(A.error);
    }).catch((A) => {
      w([]), L(ft(A.message));
    });
  }, []), D.useEffect(() => {
    if (!(g != null && g.length)) return;
    const A = setInterval(() => v((H) => (H + 1) % g.length), c * 1e3);
    return () => clearInterval(A);
  }, [g]), D.useEffect(() => {
    const A = g == null ? void 0 : g[k];
    A && a.call("/api/ha/wall/photo", { id: A.id }).then((H) => _(H.data)).catch(() => v((H) => (H + 1) % (g.length || 1)));
  }, [k, g]), D.useEffect(() => {
    g && !g.length && !M && h();
  }, [g]);
  const m = g == null ? void 0 : g[k];
  return /* @__PURE__ */ o.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: h, onKeyDown: h, tabIndex: -1, children: [
    E && /* @__PURE__ */ o.jsx("img", { src: E, alt: m ? `A family photo${m.place ? ` in ${m.place}` : ""}${m.taken ? `, ${m.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ o.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ o.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      x && /* @__PURE__ */ o.jsxs("div", { className: "nextline", children: [
        "Next: ",
        x.title,
        " at ",
        Tn(wt(x.start))
      ] }),
      m && (m.place || m.taken) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [m.place, m.taken ? Wt(m.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      M && /* @__PURE__ */ o.jsx("div", { className: "meta", children: M })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "ghost wake", onClick: h, children: "Back to the calendar" })
  ] });
}
const cp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, dp = (a) => a.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), kt = ({ p: a, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: a.color || "var(--fc-accent)", color: rs(a.color) }, children: dp(a.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function rs(a) {
  const c = /^#?([0-9a-f]{6})$/i.exec(a || "");
  if (!c) return;
  const s = (h) => {
    const g = parseInt(c[1].slice(h, h + 2), 16) / 255;
    return g <= 0.03928 ? g / 12.92 : ((g + 0.055) / 1.055) ** 2.4;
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
function ss({ text: a }) {
  const c = (g) => g.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((w, k) => /^(\*\*|__).+\1$/.test(w) ? /* @__PURE__ */ o.jsx("b", { children: w.slice(2, -2) }, k) : /^\*.+\*$/.test(w) ? /* @__PURE__ */ o.jsx("i", { children: w.slice(1, -1) }, k) : /^`.+`$/.test(w) ? /* @__PURE__ */ o.jsx("code", { children: w.slice(1, -1) }, k) : w), s = [];
  let x = [];
  const h = () => {
    x.length && s.push(/* @__PURE__ */ o.jsx("ul", { className: "md-list", children: x }, `l${s.length}`)), x = [];
  };
  return a.split(`
`).forEach((g, w) => {
    const k = g.replace(/^#{1,6}\s+/, ""), v = k.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (v) {
      x.push(/* @__PURE__ */ o.jsx("li", { children: c(v[1]) }, w));
      return;
    }
    h(), s.push(/* @__PURE__ */ o.jsxs("span", { className: "md-line", children: [
      c(k),
      `
`
    ] }, w));
  }), h(), /* @__PURE__ */ o.jsx(o.Fragment, { children: s });
}
const fp = (a, c = /* @__PURE__ */ new Date()) => {
  if (!a || !/^\d{2}:\d{2}$/.test(a)) return !0;
  const [s, x] = a.split(":").map(Number);
  return s * 60 + x >= c.getHours() * 60 + c.getMinutes();
};
function Vr(a, c, s = {}, x = 6e4) {
  const [h, g] = D.useState(null), [w, k] = D.useState(""), v = D.useCallback(() => a.call(c, s).then((E) => {
    g(E), k("");
  }).catch((E) => k(E.message)), [a, c, JSON.stringify(s)]);
  return D.useEffect(() => {
    v();
    const E = setInterval(v, x), _ = (M) => {
      var m;
      const L = (m = M.detail) == null ? void 0 : m.screen;
      (!L || L === a.screen) && v();
    };
    return window.addEventListener("faith-hub-changed", _), () => {
      clearInterval(E), window.removeEventListener("faith-hub-changed", _);
    };
  }, [v, x]), { data: h, err: w, load: v };
}
function pp({ api: a, items: c, can: s, onDone: x, say: h }) {
  const g = (w, k) => a.call(`/api/ha/approvals/${w}`, { approve: k }).then((v) => {
    h(v.text), x();
  }).catch((v) => h(ft(v.message)));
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
        /* @__PURE__ */ o.jsx("button", { className: "primary", "aria-label": `Approve: ${w.summary}`, onClick: () => g(w.id, !0), children: "Approve" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Deny: ${w.summary}`, onClick: () => g(w.id, !1), children: "Deny" })
      ] })
    ] }, w.id)) }),
    !s && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function hp({ c: a, api: c, can: s, reload: x, say: h }) {
  var E;
  const g = (_) => c.call("/api/ha/shopping/done", { args: { item: _ } }).then((M) => {
    h(M.approval ? `Asked a grown-up to tick ${_} off.` : `Ticked ${_} off.`), x();
  }).catch((M) => h(ft(M.message))), w = a.items ?? [];
  let k;
  a.error ? k = /* @__PURE__ */ o.jsx("div", { className: "err", children: ft(a.error) }) : a.empty ? k = /* @__PURE__ */ o.jsx("div", { className: "empty", children: a.empty }) : a.kind === "schedule" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((_, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsx("span", { className: "time", children: Hr(_.time) }),
    /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ o.jsx("div", { children: _.title }),
      _.meta && /* @__PURE__ */ o.jsx("div", { className: "meta", children: _.meta })
    ] })
  ] }, M)) }) : a.kind === "meals" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((_, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsxs("span", { className: "label grow", children: [
      _.label,
      _.time && Hr(_.time) !== "Today" ? ` · ${Hr(_.time)}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("span", { children: _.title })
  ] }, M)) }) : a.kind === "checklist" || a.kind === "list" ? k = /* @__PURE__ */ o.jsx("ul", { children: w.map((_, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    a.kind === "checklist" && /* @__PURE__ */ o.jsx("button", { className: "tick", "aria-label": `Tick ${_.title} off the list`, onClick: () => g(_.title), children: /* @__PURE__ */ o.jsx("span", { className: `check ${_.done ? "done" : ""}` }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
      _.label && /* @__PURE__ */ o.jsxs("span", { className: "label", children: [
        _.label,
        " "
      ] }),
      _.title
    ] }),
    (_.meta || _.time) && /* @__PURE__ */ o.jsx("span", { className: "meta", children: _.meta || Hr(_.time) })
  ] }, M)) }) : a.kind === "entities" ? k = /* @__PURE__ */ o.jsx("div", { className: "tiles", children: (a.entities ?? []).map((_) => /* @__PURE__ */ o.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ o.jsx("div", { className: "meta", children: _.name }),
    /* @__PURE__ */ o.jsx("div", { className: "v", children: _.state })
  ] }, _.entity_id)) }) : a.kind === "approvals" ? k = /* @__PURE__ */ o.jsx(pp, { api: c, items: a.approvals ?? [], can: s, onDone: x, say: h }) : k = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: a.text });
  const v = a.kind === "checklist" ? w.length : a.kind === "approvals" ? (E = a.approvals) == null ? void 0 : E.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: cp[a.id] || "mdi:note-text-outline" }),
      a.title,
      v ? /* @__PURE__ */ o.jsx("span", { className: "count", children: v }) : null
    ] }),
    k
  ] });
}
function mp({ api: a, layout: c, onDone: s }) {
  const x = c.available, [h, g] = D.useState([...c.order, ...x.map((m) => m.id).filter((m) => !c.order.includes(m))]), [w, k] = D.useState(c.hidden), [v, E] = D.useState(""), _ = (m) => {
    var A;
    return ((A = x.find((H) => H.id === m)) == null ? void 0 : A.title) ?? m;
  }, M = (m, A) => g((H) => {
    const Q = [...H], ge = m + A;
    return ge < 0 || ge >= Q.length ? H : ([Q[m], Q[ge]] = [Q[ge], Q[m]], Q);
  }), L = (m) => a.call("/api/ha/prefs/cards", m).then(s).catch((A) => E(A.message));
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ o.jsx("ul", { "aria-label": "Sections, in order", children: h.map((m, A) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: !w.includes(m), onChange: (H) => k((Q) => H.target.checked ? Q.filter((ge) => ge !== m) : [...Q, m]) }),
        "Show ",
        _(m)
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${_(m)} up`, disabled: A === 0, onClick: () => M(A, -1), children: "↑" }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${_(m)} down`, disabled: A === h.length - 1, onClick: () => M(A, 1), children: "↓" })
    ] }, m)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => L({ order: h, hidden: w }), children: "Save" }),
      /* @__PURE__ */ o.jsx("button", { onClick: s, children: "Cancel" }),
      c.saved && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => L({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function gp({ api: a, config: c }) {
  var _;
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [g, w] = D.useState(!1), [k, v] = D.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const E = s.person ? `${s.person.name}'s` : "The family's";
  return g && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(mp, { api: a, layout: s.layout, onDone: () => {
    w(!1), h();
  } }) }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((_ = s.layout) == null ? void 0 : _.can_arrange) && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => w(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hello", children: c.title ?? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        E,
        " ",
        /* @__PURE__ */ o.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    c.show_apps !== !1 && s.apps.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "section", children: /* @__PURE__ */ o.jsx("div", { className: "apps", children: s.apps.map((M) => /* @__PURE__ */ o.jsxs("a", { href: M.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ o.jsx("span", { children: M.icon || "↗" }),
      M.name
    ] }, M.id)) }) }),
    s.cards.map((M) => /* @__PURE__ */ o.jsx(hp, { c: M, api: a, can: s.can_approve, reload: h, say: v }, M.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: k })
  ] });
}
const zc = (a) => a.call("/api/ha/hub/people");
function Pc({ api: a, people: c, pick: s, onBack: x, onDone: h }) {
  const [g, w] = D.useState(""), [k, v] = D.useState(""), E = async (M) => {
    v("");
    try {
      const L = await a.call("/api/ha/hub/signin", M);
      is(a.screen, L.hub_session), h();
    } catch (L) {
      v(L.message), w("");
    }
  }, _ = (M) => w((L) => (L + M).slice(0, 8));
  return D.useEffect(() => {
    const M = (L) => {
      const m = L.composedPath()[0];
      if (!(m && /^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))) {
        if (/^[0-9]$/.test(L.key)) _(L.key);
        else if (L.key === "Backspace") w((A) => A.slice(0, -1));
        else if (L.key === "Enter")
          g.length >= 4 && E({ person: s.id, pin: g });
        else if (L.key === "Escape") x();
        else return;
        L.preventDefault();
      }
    };
    return window.addEventListener("keydown", M), () => window.removeEventListener("keydown", M);
  }, [g, s.id]), /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsx(kt, { p: s, size: 44 }),
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: x, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === s.id && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => E({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ o.jsx("div", { className: "dots", role: "status", "aria-label": `${g.length} digit${g.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, g.length) }, (M, L) => /* @__PURE__ */ o.jsx("span", { className: L < g.length ? "on" : "" }, L)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((M) => /* @__PURE__ */ o.jsx("button", { onClick: () => _(M), children: M }, M)),
      /* @__PURE__ */ o.jsx("button", { onClick: () => w(g.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => _("0"), children: "0" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: g.length < 4, onClick: () => E({ person: s.id, pin: g }), children: "OK" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: k })
  ] });
}
function Mc({ api: a }) {
  const [c, s] = D.useState(""), [x, h] = D.useState("");
  return /* @__PURE__ */ o.jsxs("form", { className: "pin", onSubmit: (g) => {
    g.preventDefault(), a.call("/api/ha/hub/pair", { code: c }).then((w) => Kf(a.screen, w.device_token)).catch((w) => h(w.message));
  }, children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("div", { className: "meta", style: { textAlign: "center" }, children: [
      "Before people can sign in here, pair this tablet as ",
      /* @__PURE__ */ o.jsx("b", { children: a.screen }),
      ". On the server run ",
      /* @__PURE__ */ o.jsxs("code", { children: [
        "faith pair ",
        a.screen
      ] }),
      ", then type the code."
    ] }),
    /* @__PURE__ */ o.jsx("input", { value: c, onChange: (g) => s(g.target.value), inputMode: "numeric", autoComplete: "one-time-code", "aria-label": "Pairing code", placeholder: "Pairing code", style: { maxWidth: 220, textAlign: "center" } }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: !c.trim(), children: "Pair" }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: x })
  ] });
}
function Lc(a) {
  const c = D.useRef(null), [s, x] = D.useState("");
  return D.useEffect(() => {
    var k;
    if (!a) return;
    let g = null, w = !1;
    return (k = navigator.mediaDevices) == null || k.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((v) => {
      if (w) {
        v.getTracks().forEach((_) => _.stop());
        return;
      }
      g = v;
      const E = document.createElement("video");
      E.muted = !0, E.playsInline = !0, E.srcObject = v, E.play().catch(() => {
      }), c.current = E, x("");
    }).catch(() => x("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      w = !0, g == null || g.getTracks().forEach((v) => v.stop()), c.current = null;
    };
  }, [a]), { grab: D.useCallback(() => {
    const g = c.current;
    if (!g || !g.videoWidth) return null;
    const w = Math.min(1, 640 / g.videoWidth), k = document.createElement("canvas");
    return k.width = Math.round(g.videoWidth * w), k.height = Math.round(g.videoHeight * w), k.getContext("2d").drawImage(g, 0, 0, k.width, k.height), k.toDataURL("image/jpeg", 0.8);
  }, []), err: s };
}
function vp(a, c, s) {
  const x = Lc(c);
  return D.useEffect(() => {
    if (!c) return;
    let h = !1;
    const w = setInterval(async () => {
      if (h || document.hidden) return;
      const k = x.grab();
      if (k) {
        h = !0;
        try {
          const v = await a.call("/api/ha/hub/face", { image: k });
          s(v.suggested ?? null);
        } catch {
        }
        h = !1;
      }
    }, 4e3);
    return () => clearInterval(w);
  }, [c, x.grab]), x.err;
}
function yp({ api: a, teach: c, name: s }) {
  const [x, h] = D.useState(!1), [g, w] = D.useState(""), [k, v] = D.useState(null), E = Lc(x && c.face), _ = async () => {
    w("Look at the screen…");
    let L = 0;
    for (let m = 0; m < 3; m++) {
      await new Promise((H) => setTimeout(H, 900));
      const A = E.grab();
      if (!A) {
        w("The camera isn't ready yet. Try again in a moment.");
        return;
      }
      try {
        L = (await a.call("/api/ha/hub/teach", { kind: "face", image: A })).samples, w(`Got it (${m + 1} of 3). Turn your head a little.`);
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
      const L = await navigator.mediaDevices.getUserMedia({ audio: !0 }), m = new MediaRecorder(L), A = [];
      m.ondataavailable = (H) => H.data.size && A.push(H.data), m.onstop = async () => {
        L.getTracks().forEach((Q) => Q.stop());
        const H = new Blob(A, { type: m.mimeType || "audio/webm" });
        try {
          const Q = await a.call("/api/ha/hub/teach", { kind: "voice", audio: us(new Uint8Array(await H.arrayBuffer())), mime: H.type.split(";")[0] });
          w(`Saved. FAITH has ${Q.samples} recording${Q.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (Q) {
          w(Q.message);
        }
      }, m.start(), v(m), w("Say a sentence or two in your normal voice, then tap Stop.");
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
        k == null || k.stop(), v(null), h(!1), w("");
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    c.face && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: _, disabled: !!k, children: "Teach my face" }),
    c.face && E.err && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: E.err }),
    c.voice && /* @__PURE__ */ o.jsx("button", { onClick: M, children: k ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: g })
  ] }) }) : /* @__PURE__ */ o.jsx("button", { onClick: () => h(!0), children: "Teach FAITH me" });
}
function Dc(a, c) {
  var x;
  const s = D.useRef(0);
  D.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const h = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), a.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", h, !0), () => window.removeEventListener("pointerdown", h, !0);
  }, [(x = c == null ? void 0 : c.hub) == null ? void 0 : x.person.id]), D.useEffect(() => {
    c && !c.hub && c.household && a.screen && Nc(a.screen) && is(a.screen, null);
  }, [c]);
}
function Rc(a, c, s) {
  var k, v;
  const [x, h] = D.useState(0), [, g] = D.useState(0);
  D.useEffect(() => {
    h(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(k = c == null ? void 0 : c.hub) == null ? void 0 : k.remaining_seconds, (v = c == null ? void 0 : c.hub) == null ? void 0 : v.person.id]), D.useEffect(() => {
    if (!x) return;
    const E = setInterval(() => g((_) => _ + 1), 1e3);
    return () => clearInterval(E);
  }, [x]);
  const w = x ? Math.max(0, Math.round((x - Date.now()) / 1e3)) : 1 / 0;
  return { soon: w <= 20, left: w, stay: () => a.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const as = async (a) => {
  await a.call("/api/ha/hub/signout").catch(() => {
  }), is(a.screen, null);
};
function xp({ api: a }) {
  const { data: c, err: s, load: x } = Vr(a, "/api/ha/view", { cards: [] }, 1e4), [h, g] = D.useState(null), [w, k] = D.useState(null), [v, E] = D.useState("");
  Dc(a, c);
  const _ = Rc(a, c, x);
  return a.screen ? s ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(s) }) }) : c ? c.hub ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ o.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        _.soon ? ` · signing out in ${_.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
      _.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: _.stay, children: "Stay" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => as(a), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Mc, { api: a }) }) : w ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Pc, { api: a, people: h, pick: w, onBack: () => k(null), onDone: () => {
    k(null), g(null);
  } }) }) : h ? /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => g(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "people", children: h.people.map((M) => /* @__PURE__ */ o.jsxs("button", { className: `person ${h.suggested === M.id ? "suggested" : ""}`, onClick: () => k(M), children: [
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
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => zc(a).then((M) => {
        g(M);
        const L = M.people.find((m) => m.id === M.suggested);
        L && k(L);
      }).catch((M) => E(M.message)), children: "Sign in" }) })
    ] }),
    v && /* @__PURE__ */ o.jsx("div", { className: "err", children: v })
  ] }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ o.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const wp = [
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
], kp = (a) => {
  var c;
  return ((c = wp.find(([s]) => s.test(a))) == null ? void 0 : c[1]) ?? a.replace(/_/g, " ");
};
let Sp;
const _n = () => Sp ?? (Sp = new AudioContext()), jp = (a) => {
  const c = new Uint8Array(a.fftSize);
  a.getByteTimeDomainData(c);
  let s = 0;
  for (const x of c) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / c.length) * 4);
}, us = (a) => {
  let c = "";
  for (let s = 0; s < a.length; s += 32768) c += String.fromCharCode(...a.subarray(s, s + 32768));
  return btoa(c);
};
function cs(a, c, s = "") {
  const [x, h] = D.useState([]), [g, w] = D.useState(!1), [k, v] = D.useState(null), [E, _] = D.useState(!1), [M, L] = D.useState(0), m = D.useRef(null), A = D.useRef(null), H = D.useRef(null), Q = D.useCallback(() => {
    m.current = null, a.call("/api/ha/chat/history").then((se) => {
      m.current = se.conversation_id, h(se.messages.map((Z) => ({ me: Z.role === "user", text: Z.content })));
    }).catch(() => h([]));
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
      ne.fftSize = 512, _n().createMediaElementSource(W).connect(ne), ne.connect(_n().destination), H.current = W, A.current = ne, _(!0);
      const ve = () => {
        H.current === W && (A.current = null, _(!1));
      };
      W.onended = ve, W.onerror = ve, await _n().resume(), await W.play();
    } catch {
      A.current = null, _(!1);
    }
  }, ke = async (se, Z) => {
    w(!0), h((G) => [...G, ...Z ? [{ me: !0, text: Z }] : [], { text: "…" }]);
    try {
      const G = await a.call("/api/ha/chat", { ...se, ...s ? { lead: s } : {}, conversation_id: m.current });
      m.current = G.conversation_id, h((W) => {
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
      h((W) => [...W.slice(0, -1), { text: ft(G.message) === G.message ? `Sorry, that didn't work: ${G.message}` : ft(G.message) }]);
    } finally {
      w(!1);
    }
  }, we = async () => {
    var se;
    if (k) {
      k.stop(), v(null);
      return;
    }
    (se = H.current) == null || se.pause(), A.current = null, _(!1);
    try {
      const Z = await navigator.mediaDevices.getUserMedia({ audio: !0 }), G = new MediaRecorder(Z), W = [];
      try {
        const ne = _n().createAnalyser();
        ne.fftSize = 512, _n().createMediaStreamSource(Z).connect(ne), A.current = ne, _n().resume();
      } catch {
      }
      G.ondataavailable = (ne) => ne.data.size && W.push(ne.data), G.onstop = async () => {
        Z.getTracks().forEach((ve) => ve.stop()), A.current = null;
        const ne = new Blob(W, { type: G.mimeType || "audio/webm" });
        ke({ audio: us(new Uint8Array(await ne.arrayBuffer())), mime: ne.type.split(";")[0] }, "");
      }, G.start(), v(G);
    } catch {
      h((Z) => [...Z, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, De = (se, Z) => a.call(`/api/ha/confirm/${se}`, { approve: Z }).then((G) => h((W) => W.map((ne) => {
    var ve;
    return ((ve = ne.confirm) == null ? void 0 : ve.id) === se ? { ...ne, confirm: { ...ne.confirm, done: G.text } } : ne;
  }))).catch((G) => h((W) => [...W, { text: G.message }])), he = D.useCallback(() => A.current ? jp(A.current) : void 0, []), ue = k ? "listening" : g ? "thinking" : E || !c && Date.now() - M < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: g, rec: k, state: ue, level: he, send: ke, mic: we, answer: De, fresh: () => {
    m.current = null, h([]);
  } };
}
function Ic({ api: a, photos: c }) {
  const [s, x] = D.useState({});
  D.useEffect(() => {
    let g = !0;
    for (const w of c) a.call("/api/ha/photo", { source: w.source, id: w.id }).then((k) => g && x((v) => ({ ...v, [w.id]: k.data_url }))).catch(() => {
    });
    return () => {
      g = !1;
    };
  }, [c.map((g) => g.id).join()]);
  const h = (g) => {
    var w;
    return [g.kind === "video" ? "Video" : "Photo", g.taken && `from ${g.taken.slice(0, 10)}`, g.place && `in ${g.place}`, ((w = g.people) == null ? void 0 : w.length) && `with ${g.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ o.jsx("div", { className: "photos", children: c.map((g) => /* @__PURE__ */ o.jsxs("a", { href: g.link, target: "_blank", rel: "noreferrer", "aria-label": `${h(g)}. Opens in Immich.`, title: h(g), children: [
    s[g.id] ? /* @__PURE__ */ o.jsx("img", { src: s[g.id], alt: "" }) : /* @__PURE__ */ o.jsx("span", { className: "ph" }),
    g.kind === "video" && /* @__PURE__ */ o.jsx("span", { className: "vid", children: "Video" })
  ] }, g.id)) });
}
function ds({ l: a, answer: c }) {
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
const Np = 28e6;
async function Ep(a) {
  var h;
  const c = await createImageBitmap(a), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (h = c.close) == null || h.call(c), x.toDataURL("image/jpeg", 0.85);
}
function Fc({ c: a, placeholder: c = "Ask FAITH" }) {
  const [s, x] = D.useState(""), [h, g] = D.useState(null), [w, k] = D.useState(""), v = D.useRef(null), E = async (M) => {
    if (k(""), !!M)
      try {
        if (M.type.startsWith("video/")) {
          if (M.size > Np) {
            k("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          g({ kind: "video", data: us(new Uint8Array(await M.arrayBuffer())), mime: M.type, name: M.name });
        } else g({ kind: "photo", data: await Ep(M) });
      } catch {
        k("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, _ = () => {
    const M = s.trim();
    if (!M && !h || a.busy) return;
    const L = { text: M };
    (h == null ? void 0 : h.kind) === "photo" && (L.image = h.data), (h == null ? void 0 : h.kind) === "video" && (L.video = h.data, L.video_mime = h.mime), a.send(L, h ? `${h.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${M ? `: ${M}` : ""}` : M), x(""), g(null);
  };
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    (h || w) && /* @__PURE__ */ o.jsxs("div", { className: "attached", role: "status", children: [
      (h == null ? void 0 : h.kind) === "photo" && /* @__PURE__ */ o.jsx("img", { src: h.data, alt: "The photo you're sending" }),
      (h == null ? void 0 : h.kind) === "video" && /* @__PURE__ */ o.jsxs("span", { children: [
        "🎞️ ",
        h.name
      ] }),
      w && /* @__PURE__ */ o.jsx("span", { children: w }),
      h && /* @__PURE__ */ o.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => g(null), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (M) => {
      M.preventDefault(), _();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: a.rec ? "rec" : "", title: a.rec ? "Stop and send" : "Talk", "aria-label": a.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!a.rec, disabled: a.busy, onClick: a.mic, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: a.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: a.busy || !!a.rec, onClick: () => {
        var M;
        return (M = v.current) == null ? void 0 : M.click();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ o.jsx("input", { ref: v, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (M) => {
        var L;
        E((L = M.target.files) == null ? void 0 : L[0]), M.target.value = "";
      } }),
      /* @__PURE__ */ o.jsx("input", { value: s, onChange: (M) => x(M.target.value), "aria-label": "Message to FAITH", placeholder: a.rec ? "Listening… tap stop when done" : h ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: a.busy || !s.trim() && !h, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Cp({ api: a, config: c }) {
  const s = cs(a, c.speak === !0), x = D.useRef(null);
  return D.useEffect(() => {
    var h;
    (h = x.current) == null || h.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(Tc, { className: "emblem", size: 56, tone: a.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((h, g) => {
        var w, k;
        return h.confirm || h.waiting ? /* @__PURE__ */ o.jsx(ds, { l: h, answer: s.answer }, g) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: h.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${h.me ? "me" : "faith"}`, children: h.me ? h.text : /* @__PURE__ */ o.jsx(ss, { text: h.text }) }),
          !!((w = h.photos) != null && w.length) && /* @__PURE__ */ o.jsx(Ic, { api: a, photos: h.photos }),
          !!((k = h.tools) != null && k.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(h.tools.map(kp))].map((v) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: v }, v)) })
        ] }, g);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx(Fc, { c: s })
  ] });
}
const _p = (a) => a.getHours() < 5 ? "Good night" : a.getHours() < 12 ? "Good morning" : a.getHours() < 18 ? "Good afternoon" : "Good evening";
function Tp({ api: a, config: c }) {
  var he, ue, Re, se, Z, G;
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), g = cs(a, c.speak !== !1), [w, k] = D.useState(/* @__PURE__ */ new Date()), [v, E] = D.useState(null), [_, M] = D.useState(null);
  D.useEffect(() => {
    const W = setInterval(() => k(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(W);
  }, []), Dc(a, s);
  const L = Rc(a, s, h), m = !!a.screen && !!s && !s.person;
  D.useEffect(() => {
    m && (s != null && s.can_sign_in) && zc(a).then(E).catch(() => {
    });
  }, [m, s == null ? void 0 : s.can_sign_in, (he = s == null ? void 0 : s.hub) == null ? void 0 : he.person.id]);
  const A = vp(a, !!(m && (v != null && v.face_scan) && !(s != null && s.hub) && !_), (W) => E((ne) => ne && ne.suggested !== W ? { ...ne, suggested: W } : ne)), H = ((ue = s == null ? void 0 : s.hub) == null ? void 0 : ue.person) ?? (s == null ? void 0 : s.person) ?? null, Q = [...g.lines].reverse().find((W) => !W.me && !W.confirm && !W.waiting), ge = [...g.lines].reverse().find((W) => W.me), Pe = g.lines.filter((W) => W.confirm && !W.confirm.done || W.waiting).slice(-2), ke = s == null ? void 0 : s.cards.flatMap((W) => W.kind === "schedule" ? W.items ?? [] : []).find((W) => !W.done && fp(W.time, w)), we = Number(c.size) || 300, De = g.rec ? "Listening… tap FAITH to send" : g.busy ? "Thinking…" : g.state === "speaking" ? "" : "Tap FAITH to talk";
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
        ((Re = s == null ? void 0 : s.hub) == null ? void 0 : Re.teach) && /* @__PURE__ */ o.jsx(yp, { api: a, teach: s.hub.teach, name: s.hub.person.name }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => as(a).then(h), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        _p(w),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: H ? H.name : "everyone" }),
        "."
      ] }),
      (ke || !!((se = s == null ? void 0 : s.home) != null && se.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [ke ? `Next: ${Hr(ke.time)} ${ke.title}` : "", (Z = s == null ? void 0 : s.home) != null && Z.length ? `Home now: ${s.home.map((W) => W.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: g.mic, disabled: g.busy, "aria-label": g.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(Tc, { size: we, tone: a.dark ? "dark" : "light", state: g.state, level: g.level }) }),
      De && /* @__PURE__ */ o.jsx("div", { className: "hint", children: De }),
      ge && !g.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        ge.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: Q && Q.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(ss, { text: Q.text }),
        !!((G = Q.photos) != null && G.length) && /* @__PURE__ */ o.jsx(Ic, { api: a, photos: Q.photos.slice(0, 6) })
      ] }) }),
      Pe.map((W, ne) => /* @__PURE__ */ o.jsx(ds, { l: W, answer: g.answer }, ne))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx(Fc, { c: g, placeholder: "Or type to FAITH" }),
    m && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Mc, { api: a }) }),
    m && v && !(s != null && s.hub) && /* @__PURE__ */ o.jsxs("div", { className: "faces", children: [
      v.people.map((W) => /* @__PURE__ */ o.jsxs("button", { className: `face ${v.suggested === W.id ? "on" : ""}`, "aria-current": v.suggested === W.id ? "true" : void 0, onClick: () => M(W), children: [
        /* @__PURE__ */ o.jsx(kt, { p: W, size: 56, ring: v.suggested === W.id }),
        W.name,
        v.suggested === W.id && /* @__PURE__ */ o.jsx("span", { className: "pill", children: "I see you" })
      ] }, W.id)),
      A && /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", children: A })
    ] }),
    _ && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Pc, { api: a, people: v, pick: _, onBack: () => M(null), onDone: () => {
      M(null), h();
    } }) })
  ] });
}
const kc = (a) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: a.currency || "USD" }).format(a.amount);
  } catch {
    return `${a.amount.toFixed(2)} ${a.currency}`;
  }
};
function zp({ api: a, config: c }) {
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/rewards"), [g, w] = D.useState(""), k = (E, _, M) => a.call(E, { args: _ }).then((L) => {
    w(L.approval ? `${M} A grown-up will approve it.` : M), h();
  }).catch((L) => w(L.message));
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const v = (E) => `${E} pt${E === 1 ? "" : "s"}`;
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
            /* @__PURE__ */ o.jsx("b", { children: kc(s.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Jobs" }),
        !s.activities.some((E) => E.kids_can_claim) && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.activities.filter((E) => E.kids_can_claim).map((E) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsx("span", { className: "grow", children: E.name }),
          /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
            "+",
            v(E.points)
          ] }),
          /* @__PURE__ */ o.jsx("button", { onClick: () => k("/api/ha/rewards/claim", { activity: E.id }, `Asked for ${v(E.points)} for "${E.name}".`), children: "I did it" })
        ] }, E.id)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Rewards" }),
        !s.rewards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.rewards.map((E) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
            E.name,
            E.kind === "money" && E.amount && s.me.card && !/card/i.test(E.name) ? /* @__PURE__ */ o.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(E.cost) }),
          /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: s.me.points < E.cost, onClick: () => k("/api/ha/rewards/redeem", { reward: E.id }, `Asked for "${E.name}".`), children: "Get it" })
        ] }, E.id)) })
      ] })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      !s.kids.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ o.jsx("ul", { children: s.kids.map((E) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ o.jsx(kt, { p: E, size: 34 }),
        /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
          E.name,
          E.card && /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
            " · card ",
            kc(E.card)
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "pill", children: v(E.points) }),
        s.can_give && /* @__PURE__ */ o.jsx("div", { className: "btns", children: s.allowed_points.map((_) => /* @__PURE__ */ o.jsxs("button", { "aria-label": `Give ${E.name} ${v(_)}`, onClick: () => k("/api/ha/rewards/award", { person: E.id, points: _, reason: "Well done (from the dashboard)" }, `Gave ${E.name} ${v(_)}.`), children: [
          "+",
          _
        ] }, _)) })
      ] }, E.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: g })
  ] });
}
function er(a, c, s, x, h) {
  if (customElements.get(a)) return;
  class g extends HTMLElement {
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
      const E = !this._hass;
      this._hass = v, E && this.render();
    }
    getCardSize() {
      return h;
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
          const v = this.shadowRoot ?? this.attachShadow({ mode: "open" }), E = document.createElement("style");
          E.textContent = Vf, v.appendChild(E);
          const _ = document.createElement("div");
          v.appendChild(_), this._root = Wf.createRoot(_);
        }
        this._api ?? (this._api = Gf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(a, g), (window.customCards ?? (window.customCards = [])).push({ type: a, name: c, description: s, preview: !1 });
}
let Sc = !1;
function es() {
  if (!Sc) {
    Sc = !0, er("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", gp, 6), er("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", xp, 2), er("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Cp, 6), er("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Tp, 9), er("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", rp, 12), er("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", zp, 4);
    for (const a of [0, 500, 2e3, 6e3]) setTimeout(Pp, a);
  }
}
const jc = () => !!customElements.get("home-assistant");
if (jc()) es();
else {
  const a = setInterval(() => {
    jc() && (clearInterval(a), es());
  }, 50);
  setTimeout(() => {
    clearInterval(a), es();
  }, 2e4);
}
function Pp() {
  const a = [], c = (s) => s.querySelectorAll("*").forEach((x) => {
    var h;
    if (x.tagName === "HUI-ERROR-CARD") {
      const g = x._config ?? x.config ?? {};
      /faith-[a-z-]*card/.test(`${((h = g.origConfig) == null ? void 0 : h.type) ?? ""} ${g.message ?? ""} ${g.error ?? ""}`) && a.push(x);
    }
    x.shadowRoot && c(x.shadowRoot);
  });
  c(document);
  for (const s of a) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return a.length;
}
export {
  kt as Avatar,
  ds as Held,
  ss as Md,
  rs as inkOn,
  ft as plain,
  as as signOut,
  cs as useChat,
  Vr as useView
};
