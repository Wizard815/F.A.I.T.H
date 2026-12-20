var Df = Object.defineProperty;
var Rf = (u, c, s) => c in u ? Df(u, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : u[c] = s;
var Ke = (u, c, s) => Rf(u, typeof c != "symbol" ? c + "" : c, s);
var Ko = { exports: {} }, br = {}, Yo = { exports: {} }, se = {};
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
  if (tc) return se;
  tc = 1;
  var u = Symbol.for("react.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), v = Symbol.for("react.provider"), j = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), L = Symbol.iterator;
  function D(f) {
    return f === null || typeof f != "object" ? null : (f = L && f[L] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var m = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, W = {};
  function X(f, T, H) {
    this.props = f, this.context = T, this.refs = W, this.updater = H || m;
  }
  X.prototype.isReactComponent = {}, X.prototype.setState = function(f, T) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, T, "setState");
  }, X.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function ve() {
  }
  ve.prototype = X.prototype;
  function ke(f, T, H) {
    this.props = f, this.context = T, this.refs = W, this.updater = H || m;
  }
  var Pe = ke.prototype = new ve();
  Pe.constructor = ke, b(Pe, X.prototype), Pe.isPureReactComponent = !0;
  var we = Array.isArray, De = Object.prototype.hasOwnProperty, he = { current: null }, ae = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Re(f, T, H) {
    var q, te = {}, ne = null, ue = null;
    if (T != null) for (q in T.ref !== void 0 && (ue = T.ref), T.key !== void 0 && (ne = "" + T.key), T) De.call(T, q) && !ae.hasOwnProperty(q) && (te[q] = T[q]);
    var Z = arguments.length - 2;
    if (Z === 1) te.children = H;
    else if (1 < Z) {
      for (var le = Array(Z), Ne = 0; Ne < Z; Ne++) le[Ne] = arguments[Ne + 2];
      te.children = le;
    }
    if (f && f.defaultProps) for (q in Z = f.defaultProps, Z) te[q] === void 0 && (te[q] = Z[q]);
    return { $$typeof: u, type: f, key: ne, ref: ue, props: te, _owner: he.current };
  }
  function oe(f, T) {
    return { $$typeof: u, type: f.type, key: T, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function A(f) {
    return typeof f == "object" && f !== null && f.$$typeof === u;
  }
  function K(f) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(H) {
      return T[H];
    });
  }
  var fe = /\/+/g;
  function ie(f, T) {
    return typeof f == "object" && f !== null && f.key != null ? K("" + f.key) : T.toString(36);
  }
  function ge(f, T, H, q, te) {
    var ne = typeof f;
    (ne === "undefined" || ne === "boolean") && (f = null);
    var ue = !1;
    if (f === null) ue = !0;
    else switch (ne) {
      case "string":
      case "number":
        ue = !0;
        break;
      case "object":
        switch (f.$$typeof) {
          case u:
          case c:
            ue = !0;
        }
    }
    if (ue) return ue = f, te = te(ue), f = q === "" ? "." + ie(ue, 0) : q, we(te) ? (H = "", f != null && (H = f.replace(fe, "$&/") + "/"), ge(te, T, H, "", function(Ne) {
      return Ne;
    })) : te != null && (A(te) && (te = oe(te, H + (!te.key || ue && ue.key === te.key ? "" : ("" + te.key).replace(fe, "$&/") + "/") + f)), T.push(te)), 1;
    if (ue = 0, q = q === "" ? "." : q + ":", we(f)) for (var Z = 0; Z < f.length; Z++) {
      ne = f[Z];
      var le = q + ie(ne, Z);
      ue += ge(ne, T, H, le, te);
    }
    else if (le = D(f), typeof le == "function") for (f = le.call(f), Z = 0; !(ne = f.next()).done; ) ne = ne.value, le = q + ie(ne, Z++), ue += ge(ne, T, H, le, te);
    else if (ne === "object") throw T = String(f), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return ue;
  }
  function Oe(f, T, H) {
    if (f == null) return f;
    var q = [], te = 0;
    return ge(f, q, "", "", function(ne) {
      return T.call(H, ne, te++);
    }), q;
  }
  function ze(f) {
    if (f._status === -1) {
      var T = f._result;
      T = T(), T.then(function(H) {
        (f._status === 0 || f._status === -1) && (f._status = 1, f._result = H);
      }, function(H) {
        (f._status === 0 || f._status === -1) && (f._status = 2, f._result = H);
      }), f._status === -1 && (f._status = 0, f._result = T);
    }
    if (f._status === 1) return f._result.default;
    throw f._result;
  }
  var ye = { current: null }, O = { transition: null }, N = { ReactCurrentDispatcher: ye, ReactCurrentBatchConfig: O, ReactCurrentOwner: he };
  function P() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return se.Children = { map: Oe, forEach: function(f, T, H) {
    Oe(f, function() {
      T.apply(this, arguments);
    }, H);
  }, count: function(f) {
    var T = 0;
    return Oe(f, function() {
      T++;
    }), T;
  }, toArray: function(f) {
    return Oe(f, function(T) {
      return T;
    }) || [];
  }, only: function(f) {
    if (!A(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, se.Component = X, se.Fragment = s, se.Profiler = h, se.PureComponent = ke, se.StrictMode = x, se.Suspense = y, se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = N, se.act = P, se.cloneElement = function(f, T, H) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var q = b({}, f.props), te = f.key, ne = f.ref, ue = f._owner;
    if (T != null) {
      if (T.ref !== void 0 && (ne = T.ref, ue = he.current), T.key !== void 0 && (te = "" + T.key), f.type && f.type.defaultProps) var Z = f.type.defaultProps;
      for (le in T) De.call(T, le) && !ae.hasOwnProperty(le) && (q[le] = T[le] === void 0 && Z !== void 0 ? Z[le] : T[le]);
    }
    var le = arguments.length - 2;
    if (le === 1) q.children = H;
    else if (1 < le) {
      Z = Array(le);
      for (var Ne = 0; Ne < le; Ne++) Z[Ne] = arguments[Ne + 2];
      q.children = Z;
    }
    return { $$typeof: u, type: f.type, key: te, ref: ne, props: q, _owner: ue };
  }, se.createContext = function(f) {
    return f = { $$typeof: j, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: v, _context: f }, f.Consumer = f;
  }, se.createElement = Re, se.createFactory = function(f) {
    var T = Re.bind(null, f);
    return T.type = f, T;
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(f) {
    return { $$typeof: E, render: f };
  }, se.isValidElement = A, se.lazy = function(f) {
    return { $$typeof: S, _payload: { _status: -1, _result: f }, _init: ze };
  }, se.memo = function(f, T) {
    return { $$typeof: _, type: f, compare: T === void 0 ? null : T };
  }, se.startTransition = function(f) {
    var T = O.transition;
    O.transition = {};
    try {
      f();
    } finally {
      O.transition = T;
    }
  }, se.unstable_act = P, se.useCallback = function(f, T) {
    return ye.current.useCallback(f, T);
  }, se.useContext = function(f) {
    return ye.current.useContext(f);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(f) {
    return ye.current.useDeferredValue(f);
  }, se.useEffect = function(f, T) {
    return ye.current.useEffect(f, T);
  }, se.useId = function() {
    return ye.current.useId();
  }, se.useImperativeHandle = function(f, T, H) {
    return ye.current.useImperativeHandle(f, T, H);
  }, se.useInsertionEffect = function(f, T) {
    return ye.current.useInsertionEffect(f, T);
  }, se.useLayoutEffect = function(f, T) {
    return ye.current.useLayoutEffect(f, T);
  }, se.useMemo = function(f, T) {
    return ye.current.useMemo(f, T);
  }, se.useReducer = function(f, T, H) {
    return ye.current.useReducer(f, T, H);
  }, se.useRef = function(f) {
    return ye.current.useRef(f);
  }, se.useState = function(f) {
    return ye.current.useState(f);
  }, se.useSyncExternalStore = function(f, T, H) {
    return ye.current.useSyncExternalStore(f, T, H);
  }, se.useTransition = function() {
    return ye.current.useTransition();
  }, se.version = "18.3.1", se;
}
var nc;
function ls() {
  return nc || (nc = 1, Yo.exports = If()), Yo.exports;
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
  if (rc) return br;
  rc = 1;
  var u = ls(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, h = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, v = { key: !0, ref: !0, __self: !0, __source: !0 };
  function j(E, y, _) {
    var S, L = {}, D = null, m = null;
    _ !== void 0 && (D = "" + _), y.key !== void 0 && (D = "" + y.key), y.ref !== void 0 && (m = y.ref);
    for (S in y) x.call(y, S) && !v.hasOwnProperty(S) && (L[S] = y[S]);
    if (E && E.defaultProps) for (S in y = E.defaultProps, y) L[S] === void 0 && (L[S] = y[S]);
    return { $$typeof: c, type: E, key: D, ref: m, props: L, _owner: h.current };
  }
  return br.Fragment = s, br.jsx = j, br.jsxs = j, br;
}
var lc;
function $f() {
  return lc || (lc = 1, Ko.exports = Ff()), Ko.exports;
}
var o = $f(), I = ls(), ei = {}, Go = { exports: {} }, ot = {}, Xo = { exports: {} }, Zo = {};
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
    function c(O, N) {
      var P = O.length;
      O.push(N);
      e: for (; 0 < P; ) {
        var f = P - 1 >>> 1, T = O[f];
        if (0 < h(T, N)) O[f] = N, O[P] = T, P = f;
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
        e: for (var f = 0, T = O.length, H = T >>> 1; f < H; ) {
          var q = 2 * (f + 1) - 1, te = O[q], ne = q + 1, ue = O[ne];
          if (0 > h(te, P)) ne < T && 0 > h(ue, te) ? (O[f] = ue, O[ne] = P, f = ne) : (O[f] = te, O[q] = P, f = q);
          else if (ne < T && 0 > h(ue, P)) O[f] = ue, O[ne] = P, f = ne;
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
      var v = performance;
      u.unstable_now = function() {
        return v.now();
      };
    } else {
      var j = Date, E = j.now();
      u.unstable_now = function() {
        return j.now() - E;
      };
    }
    var y = [], _ = [], S = 1, L = null, D = 3, m = !1, b = !1, W = !1, X = typeof setTimeout == "function" ? setTimeout : null, ve = typeof clearTimeout == "function" ? clearTimeout : null, ke = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Pe(O) {
      for (var N = s(_); N !== null; ) {
        if (N.callback === null) x(_);
        else if (N.startTime <= O) x(_), N.sortIndex = N.expirationTime, c(y, N);
        else break;
        N = s(_);
      }
    }
    function we(O) {
      if (W = !1, Pe(O), !b) if (s(y) !== null) b = !0, ze(De);
      else {
        var N = s(_);
        N !== null && ye(we, N.startTime - O);
      }
    }
    function De(O, N) {
      b = !1, W && (W = !1, ve(Re), Re = -1), m = !0;
      var P = D;
      try {
        for (Pe(N), L = s(y); L !== null && (!(L.expirationTime > N) || O && !K()); ) {
          var f = L.callback;
          if (typeof f == "function") {
            L.callback = null, D = L.priorityLevel;
            var T = f(L.expirationTime <= N);
            N = u.unstable_now(), typeof T == "function" ? L.callback = T : L === s(y) && x(y), Pe(N);
          } else x(y);
          L = s(y);
        }
        if (L !== null) var H = !0;
        else {
          var q = s(_);
          q !== null && ye(we, q.startTime - N), H = !1;
        }
        return H;
      } finally {
        L = null, D = P, m = !1;
      }
    }
    var he = !1, ae = null, Re = -1, oe = 5, A = -1;
    function K() {
      return !(u.unstable_now() - A < oe);
    }
    function fe() {
      if (ae !== null) {
        var O = u.unstable_now();
        A = O;
        var N = !0;
        try {
          N = ae(!0, O);
        } finally {
          N ? ie() : (he = !1, ae = null);
        }
      } else he = !1;
    }
    var ie;
    if (typeof ke == "function") ie = function() {
      ke(fe);
    };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), Oe = ge.port2;
      ge.port1.onmessage = fe, ie = function() {
        Oe.postMessage(null);
      };
    } else ie = function() {
      X(fe, 0);
    };
    function ze(O) {
      ae = O, he || (he = !0, ie());
    }
    function ye(O, N) {
      Re = X(function() {
        O(u.unstable_now());
      }, N);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(O) {
      O.callback = null;
    }, u.unstable_continueExecution = function() {
      b || m || (b = !0, ze(De));
    }, u.unstable_forceFrameRate = function(O) {
      0 > O || 125 < O ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : oe = 0 < O ? Math.floor(1e3 / O) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, u.unstable_getFirstCallbackNode = function() {
      return s(y);
    }, u.unstable_next = function(O) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var N = 3;
          break;
        default:
          N = D;
      }
      var P = D;
      D = N;
      try {
        return O();
      } finally {
        D = P;
      }
    }, u.unstable_pauseExecution = function() {
    }, u.unstable_requestPaint = function() {
    }, u.unstable_runWithPriority = function(O, N) {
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
      var P = D;
      D = O;
      try {
        return N();
      } finally {
        D = P;
      }
    }, u.unstable_scheduleCallback = function(O, N, P) {
      var f = u.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? f + P : f) : P = f, O) {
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
      return T = P + T, O = { id: S++, callback: N, priorityLevel: O, startTime: P, expirationTime: T, sortIndex: -1 }, P > f ? (O.sortIndex = P, c(_, O), s(y) === null && O === s(_) && (W ? (ve(Re), Re = -1) : W = !0, ye(we, P - f))) : (O.sortIndex = T, c(y, O), b || m || (b = !0, ze(De))), O;
    }, u.unstable_shouldYield = K, u.unstable_wrapCallback = function(O) {
      var N = D;
      return function() {
        var P = D;
        D = N;
        try {
          return O.apply(this, arguments);
        } finally {
          D = P;
        }
      };
    };
  })(Zo)), Zo;
}
var oc;
function Of() {
  return oc || (oc = 1, Xo.exports = Af()), Xo.exports;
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
function bf() {
  if (sc) return ot;
  sc = 1;
  var u = ls(), c = Of();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), h = {};
  function v(e, t) {
    j(e, t), j(e + "Capture", t);
  }
  function j(e, t) {
    for (h[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var E = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), y = Object.prototype.hasOwnProperty, _ = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, L = {};
  function D(e) {
    return y.call(L, e) ? !0 : y.call(S, e) ? !1 : _.test(e) ? L[e] = !0 : (S[e] = !0, !1);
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
  function b(e, t, n, r) {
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
  function W(e, t, n, r, l, i, a) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = a;
  }
  var X = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    X[e] = new W(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    X[t] = new W(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    X[e] = new W(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    X[e] = new W(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    X[e] = new W(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    X[e] = new W(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    X[e] = new W(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    X[e] = new W(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    X[e] = new W(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ve = /[\-:]([a-z])/g;
  function ke(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ve,
      ke
    );
    X[t] = new W(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ve, ke);
    X[t] = new W(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ve, ke);
    X[t] = new W(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    X[e] = new W(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), X.xlinkHref = new W("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    X[e] = new W(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Pe(e, t, n, r) {
    var l = X.hasOwnProperty(t) ? X[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, r) && (n = null), r || l === null ? D(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var we = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, De = Symbol.for("react.element"), he = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), Re = Symbol.for("react.strict_mode"), oe = Symbol.for("react.profiler"), A = Symbol.for("react.provider"), K = Symbol.for("react.context"), fe = Symbol.for("react.forward_ref"), ie = Symbol.for("react.suspense"), ge = Symbol.for("react.suspense_list"), Oe = Symbol.for("react.memo"), ze = Symbol.for("react.lazy"), ye = Symbol.for("react.offscreen"), O = Symbol.iterator;
  function N(e) {
    return e === null || typeof e != "object" ? null : (e = O && e[O] || e["@@iterator"], typeof e == "function" ? e : null);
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
  var H = !1;
  function q(e, t) {
    if (!e || H) return "";
    H = !0;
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
`), a = l.length - 1, d = i.length - 1; 1 <= a && 0 <= d && l[a] !== i[d]; ) d--;
        for (; 1 <= a && 0 <= d; a--, d--) if (l[a] !== i[d]) {
          if (a !== 1 || d !== 1)
            do
              if (a--, d--, 0 > d || l[a] !== i[d]) {
                var p = `
` + l[a].replace(" at new ", " at ");
                return e.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", e.displayName)), p;
              }
            while (1 <= a && 0 <= d);
          break;
        }
      }
    } finally {
      H = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? T(e) : "";
  }
  function te(e) {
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
        return e = q(e.type, !1), e;
      case 11:
        return e = q(e.type.render, !1), e;
      case 1:
        return e = q(e.type, !0), e;
      default:
        return "";
    }
  }
  function ne(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case he:
        return "Portal";
      case oe:
        return "Profiler";
      case Re:
        return "StrictMode";
      case ie:
        return "Suspense";
      case ge:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case K:
        return (e.displayName || "Context") + ".Consumer";
      case A:
        return (e._context.displayName || "Context") + ".Provider";
      case fe:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Oe:
        return t = e.displayName || null, t !== null ? t : ne(e.type) || "Memo";
      case ze:
        t = e._payload, e = e._init;
        try {
          return ne(e(t));
        } catch {
        }
    }
    return null;
  }
  function ue(e) {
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
        return ne(t);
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
  function Z(e) {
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
  function le(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ne(e) {
    var t = le(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
  function et(e) {
    e._valueTracker || (e._valueTracker = Ne(e));
  }
  function Wt(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = le(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function z(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function U(e, t) {
    var n = t.checked;
    return P({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ce(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = Z(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Se(e, t) {
    t = t.checked, t != null && Pe(e, "checked", t, !1);
  }
  function de(e, t) {
    Se(e, t);
    var n = Z(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? It(e, t.type, n) : t.hasOwnProperty("defaultValue") && It(e, t.type, Z(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
    (t !== "number" || z(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var tr = Array.isArray;
  function Tn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Z(n), t = null, l = 0; l < e.length; l++) {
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
  function ds(e, t) {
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
    e._wrapperState = { initialValue: Z(n) };
  }
  function fs(e, t) {
    var n = Z(t.value), r = Z(t.defaultValue);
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
  function ri(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? hs(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Qr, ms = (function(e) {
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
  }, Fc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(rr).forEach(function(e) {
    Fc.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), rr[t] = rr[e];
    });
  });
  function gs(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || rr.hasOwnProperty(e) && rr[e] ? ("" + t).trim() : t + "px";
  }
  function vs(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = gs(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var $c = P({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function li(e, t) {
    if (t) {
      if ($c[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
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
  var ai = null, Pn = null, Ln = null;
  function ys(e) {
    if (e = Er(e)) {
      if (typeof ai != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ml(t), ai(e.stateNode, e.type, t));
    }
  }
  function xs(e) {
    Pn ? Ln ? Ln.push(e) : Ln = [e] : Pn = e;
  }
  function ws() {
    if (Pn) {
      var e = Pn, t = Ln;
      if (Ln = Pn = null, ys(e), t) for (e = 0; e < t.length; e++) ys(t[e]);
    }
  }
  function ks(e, t) {
    return e(t);
  }
  function Ss() {
  }
  var ui = !1;
  function js(e, t, n) {
    if (ui) return e(t, n);
    ui = !0;
    try {
      return ks(e, t, n);
    } finally {
      ui = !1, (Pn !== null || Ln !== null) && (Ss(), ws());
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
  if (E) try {
    var ir = {};
    Object.defineProperty(ir, "passive", { get: function() {
      ci = !0;
    } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
  } catch {
    ci = !1;
  }
  function Ac(e, t, n, r, l, i, a, d, p) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (R) {
      this.onError(R);
    }
  }
  var or = !1, Kr = null, Yr = !1, di = null, Oc = { onError: function(e) {
    or = !0, Kr = e;
  } };
  function bc(e, t, n, r, l, i, a, d, p) {
    or = !1, Kr = null, Ac.apply(Oc, arguments);
  }
  function Uc(e, t, n, r, l, i, a, d, p) {
    if (bc.apply(this, arguments), or) {
      if (or) {
        var C = Kr;
        or = !1, Kr = null;
      } else throw Error(s(198));
      Yr || (Yr = !0, di = C);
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
  function Ns(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Es(e) {
    if (hn(e) !== e) throw Error(s(188));
  }
  function Hc(e) {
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
          if (i === n) return Es(l), e;
          if (i === r) return Es(l), t;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== r.return) n = l, r = i;
      else {
        for (var a = !1, d = l.child; d; ) {
          if (d === n) {
            a = !0, n = l, r = i;
            break;
          }
          if (d === r) {
            a = !0, r = l, n = i;
            break;
          }
          d = d.sibling;
        }
        if (!a) {
          for (d = i.child; d; ) {
            if (d === n) {
              a = !0, n = i, r = l;
              break;
            }
            if (d === r) {
              a = !0, r = i, n = l;
              break;
            }
            d = d.sibling;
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
    return e = Hc(e), e !== null ? _s(e) : null;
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
  var zs = c.unstable_scheduleCallback, Ts = c.unstable_cancelCallback, Bc = c.unstable_shouldYield, Vc = c.unstable_requestPaint, Fe = c.unstable_now, Wc = c.unstable_getCurrentPriorityLevel, fi = c.unstable_ImmediatePriority, Ps = c.unstable_UserBlockingPriority, Gr = c.unstable_NormalPriority, Qc = c.unstable_LowPriority, Ls = c.unstable_IdlePriority, Xr = null, Pt = null;
  function Kc(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Xr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : Xc, Yc = Math.log, Gc = Math.LN2;
  function Xc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Yc(e) / Gc | 0) | 0;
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
    var r = 0, l = e.suspendedLanes, i = e.pingedLanes, a = n & 268435455;
    if (a !== 0) {
      var d = a & ~l;
      d !== 0 ? r = sr(d) : (i &= a, i !== 0 && (r = sr(i)));
    } else a = n & ~l, a !== 0 ? r = sr(a) : i !== 0 && (r = sr(i));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - St(t), l = 1 << n, r |= e[n], t &= ~l;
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
  function qc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var a = 31 - St(i), d = 1 << a, p = l[a];
      p === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[a] = Zc(d, t)) : p <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function pi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ms() {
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
  function Jc(e, t) {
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
  function Ds(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Rs, gi, Is, Fs, $s, vi = !1, el = [], Qt = null, Kt = null, Yt = null, ur = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map(), Gt = [], ed = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function As(e, t) {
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
  function td(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Qt = dr(Qt, e, t, n, r, l), !0;
      case "dragenter":
        return Kt = dr(Kt, e, t, n, r, l), !0;
      case "mouseover":
        return Yt = dr(Yt, e, t, n, r, l), !0;
      case "pointerover":
        var i = l.pointerId;
        return ur.set(i, dr(ur.get(i) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return i = l.pointerId, cr.set(i, dr(cr.get(i) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Os(e) {
    var t = mn(e.target);
    if (t !== null) {
      var n = hn(t);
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
  function bs(e, t, n) {
    tl(e) && n.delete(t);
  }
  function nd() {
    vi = !1, Qt !== null && tl(Qt) && (Qt = null), Kt !== null && tl(Kt) && (Kt = null), Yt !== null && tl(Yt) && (Yt = null), ur.forEach(bs), cr.forEach(bs);
  }
  function fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vi || (vi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, nd)));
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
    for (Qt !== null && fr(Qt, e), Kt !== null && fr(Kt, e), Yt !== null && fr(Yt, e), ur.forEach(t), cr.forEach(t), n = 0; n < Gt.length; n++) r = Gt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Gt.length && (n = Gt[0], n.blockedOn === null); ) Os(n), n.blockedOn === null && Gt.shift();
  }
  var Mn = we.ReactCurrentBatchConfig, nl = !0;
  function rd(e, t, n, r) {
    var l = xe, i = Mn.transition;
    Mn.transition = null;
    try {
      xe = 1, yi(e, t, n, r);
    } finally {
      xe = l, Mn.transition = i;
    }
  }
  function ld(e, t, n, r) {
    var l = xe, i = Mn.transition;
    Mn.transition = null;
    try {
      xe = 4, yi(e, t, n, r);
    } finally {
      xe = l, Mn.transition = i;
    }
  }
  function yi(e, t, n, r) {
    if (nl) {
      var l = xi(e, t, n, r);
      if (l === null) Fi(e, t, r, rl, n), As(e, r);
      else if (td(l, e, t, n, r)) r.stopPropagation();
      else if (As(e, r), t & 4 && -1 < ed.indexOf(e)) {
        for (; l !== null; ) {
          var i = Er(l);
          if (i !== null && Rs(i), i = xi(e, t, n, r), i === null && Fi(e, t, r, rl, n), i === l) break;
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
      if (e = Ns(t), e !== null) return e;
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
        switch (Wc()) {
          case fi:
            return 1;
          case Ps:
            return 4;
          case Gr:
          case Qc:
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
  function Hs() {
    if (ll) return ll;
    var e, t = wi, n = t.length, r, l = "value" in Xt ? Xt.value : Xt.textContent, i = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var a = n - e;
    for (r = 1; r <= a && t[n - r] === l[i - r]; r++) ;
    return ll = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function il(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ol() {
    return !0;
  }
  function Bs() {
    return !1;
  }
  function st(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ol : Bs, this.isPropagationStopped = Bs, this;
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
  }, defaultPrevented: 0, isTrusted: 0 }, ki = st(Dn), hr = P({}, Dn, { view: 0, detail: 0 }), id = st(hr), Si, ji, mr, sl = P({}, hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ei, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mr && (mr && e.type === "mousemove" ? (Si = e.screenX - mr.screenX, ji = e.screenY - mr.screenY) : ji = Si = 0, mr = e), Si);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ji;
  } }), Vs = st(sl), od = P({}, sl, { dataTransfer: 0 }), sd = st(od), ad = P({}, hr, { relatedTarget: 0 }), Ni = st(ad), ud = P({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), cd = st(ud), dd = P({}, Dn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), fd = st(dd), pd = P({}, Dn, { data: 0 }), Ws = st(pd), hd = {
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
  function Ei() {
    return vd;
  }
  var yd = P({}, hr, { key: function(e) {
    if (e.key) {
      var t = hd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? md[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ei, charCode: function(e) {
    return e.type === "keypress" ? il(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), xd = st(yd), wd = P({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Qs = st(wd), kd = P({}, hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ei }), Sd = st(kd), jd = P({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Nd = st(jd), Ed = P({}, sl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Cd = st(Ed), _d = [9, 13, 27, 32], Ci = E && "CompositionEvent" in window, gr = null;
  E && "documentMode" in document && (gr = document.documentMode);
  var zd = E && "TextEvent" in window && !gr, Ks = E && (!Ci || gr && 8 < gr && 11 >= gr), Ys = " ", Gs = !1;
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
  var Rn = !1;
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
    if (Rn) return e === "compositionend" || !Ci && Xs(e, t) ? (e = Hs(), ll = wi = Xt = null, Rn = !1, e) : null;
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
  var Ld = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ld[e.type] : t === "textarea";
  }
  function Js(e, t, n, r) {
    xs(r), t = fl(t, "onChange"), 0 < t.length && (n = new ki("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vr = null, yr = null;
  function Md(e) {
    va(e, 0);
  }
  function al(e) {
    var t = On(e);
    if (Wt(t)) return e;
  }
  function Dd(e, t) {
    if (e === "change") return t;
  }
  var ea = !1;
  if (E) {
    var _i;
    if (E) {
      var zi = "oninput" in document;
      if (!zi) {
        var ta = document.createElement("div");
        ta.setAttribute("oninput", "return;"), zi = typeof ta.oninput == "function";
      }
      _i = zi;
    } else _i = !1;
    ea = _i && (!document.documentMode || 9 < document.documentMode);
  }
  function na() {
    vr && (vr.detachEvent("onpropertychange", ra), yr = vr = null);
  }
  function ra(e) {
    if (e.propertyName === "value" && al(yr)) {
      var t = [];
      Js(t, yr, e, si(e)), js(Md, t);
    }
  }
  function Rd(e, t, n) {
    e === "focusin" ? (na(), vr = t, yr = n, vr.attachEvent("onpropertychange", ra)) : e === "focusout" && na();
  }
  function Id(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(yr);
  }
  function Fd(e, t) {
    if (e === "click") return al(t);
  }
  function $d(e, t) {
    if (e === "input" || e === "change") return al(t);
  }
  function Ad(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var jt = typeof Object.is == "function" ? Object.is : Ad;
  function xr(e, t) {
    if (jt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!y.call(t, l) || !jt(e[l], t[l])) return !1;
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
  function Ti(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Od(e) {
    var t = sa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && oa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ti(n)) {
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
  var bd = E && "documentMode" in document && 11 >= document.documentMode, In = null, Pi = null, wr = null, Li = !1;
  function aa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Li || In == null || In !== z(r) || (r = In, "selectionStart" in r && Ti(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && xr(wr, r) || (wr = r, r = fl(Pi, "onSelect"), 0 < r.length && (t = new ki("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = In)));
  }
  function ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fn = { animationend: ul("Animation", "AnimationEnd"), animationiteration: ul("Animation", "AnimationIteration"), animationstart: ul("Animation", "AnimationStart"), transitionend: ul("Transition", "TransitionEnd") }, Mi = {}, ua = {};
  E && (ua = document.createElement("div").style, "AnimationEvent" in window || (delete Fn.animationend.animation, delete Fn.animationiteration.animation, delete Fn.animationstart.animation), "TransitionEvent" in window || delete Fn.transitionend.transition);
  function cl(e) {
    if (Mi[e]) return Mi[e];
    if (!Fn[e]) return e;
    var t = Fn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ua) return Mi[e] = t[n];
    return e;
  }
  var ca = cl("animationend"), da = cl("animationiteration"), fa = cl("animationstart"), pa = cl("transitionend"), ha = /* @__PURE__ */ new Map(), ma = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ha.set(e, t), v(t, [e]);
  }
  for (var Di = 0; Di < ma.length; Di++) {
    var Ri = ma[Di], Ud = Ri.toLowerCase(), Hd = Ri[0].toUpperCase() + Ri.slice(1);
    Zt(Ud, "on" + Hd);
  }
  Zt(ca, "onAnimationEnd"), Zt(da, "onAnimationIteration"), Zt(fa, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(pa, "onTransitionEnd"), j("onMouseEnter", ["mouseout", "mouseover"]), j("onMouseLeave", ["mouseout", "mouseover"]), j("onPointerEnter", ["pointerout", "pointerover"]), j("onPointerLeave", ["pointerout", "pointerover"]), v("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), v("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), v("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), v("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bd = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
  function ga(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Uc(r, t, void 0, e), e.currentTarget = null;
  }
  function va(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var d = r[a], p = d.instance, C = d.currentTarget;
          if (d = d.listener, p !== i && l.isPropagationStopped()) break e;
          ga(l, d, C), i = p;
        }
        else for (a = 0; a < r.length; a++) {
          if (d = r[a], p = d.instance, C = d.currentTarget, d = d.listener, p !== i && l.isPropagationStopped()) break e;
          ga(l, d, C), i = p;
        }
      }
    }
    if (Yr) throw e = di, Yr = !1, di = null, e;
  }
  function Ee(e, t) {
    var n = t[Hi];
    n === void 0 && (n = t[Hi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ya(t, e, 2, !1), n.add(r));
  }
  function Ii(e, t, n) {
    var r = 0;
    t && (r |= 4), ya(n, e, r, t);
  }
  var dl = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[dl]) {
      e[dl] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (Bd.has(n) || Ii(n, !1, e), Ii(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[dl] || (t[dl] = !0, Ii("selectionchange", !1, t));
    }
  }
  function ya(e, t, n, r) {
    switch (Us(t)) {
      case 1:
        var l = rd;
        break;
      case 4:
        l = ld;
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
      var a = r.tag;
      if (a === 3 || a === 4) {
        var d = r.stateNode.containerInfo;
        if (d === l || d.nodeType === 8 && d.parentNode === l) break;
        if (a === 4) for (a = r.return; a !== null; ) {
          var p = a.tag;
          if ((p === 3 || p === 4) && (p = a.stateNode.containerInfo, p === l || p.nodeType === 8 && p.parentNode === l)) return;
          a = a.return;
        }
        for (; d !== null; ) {
          if (a = mn(d), a === null) return;
          if (p = a.tag, p === 5 || p === 6) {
            r = i = a;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    js(function() {
      var C = i, R = si(n), F = [];
      e: {
        var M = ha.get(e);
        if (M !== void 0) {
          var B = ki, Q = e;
          switch (e) {
            case "keypress":
              if (il(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = xd;
              break;
            case "focusin":
              Q = "focus", B = Ni;
              break;
            case "focusout":
              Q = "blur", B = Ni;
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
              B = sd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Sd;
              break;
            case ca:
            case da:
            case fa:
              B = cd;
              break;
            case pa:
              B = Nd;
              break;
            case "scroll":
              B = id;
              break;
            case "wheel":
              B = Cd;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = fd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Qs;
          }
          var Y = (t & 4) !== 0, $e = !Y && e === "scroll", w = Y ? M !== null ? M + "Capture" : null : M;
          Y = [];
          for (var g = C, k; g !== null; ) {
            k = g;
            var $ = k.stateNode;
            if (k.tag === 5 && $ !== null && (k = $, w !== null && ($ = lr(g, w), $ != null && Y.push(jr(g, $, k)))), $e) break;
            g = g.return;
          }
          0 < Y.length && (M = new B(M, Q, null, n, R), F.push({ event: M, listeners: Y }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", M && n !== oi && (Q = n.relatedTarget || n.fromElement) && (mn(Q) || Q[Ft])) break e;
          if ((B || M) && (M = R.window === R ? R : (M = R.ownerDocument) ? M.defaultView || M.parentWindow : window, B ? (Q = n.relatedTarget || n.toElement, B = C, Q = Q ? mn(Q) : null, Q !== null && ($e = hn(Q), Q !== $e || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (B = null, Q = C), B !== Q)) {
            if (Y = Vs, $ = "onMouseLeave", w = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (Y = Qs, $ = "onPointerLeave", w = "onPointerEnter", g = "pointer"), $e = B == null ? M : On(B), k = Q == null ? M : On(Q), M = new Y($, g + "leave", B, n, R), M.target = $e, M.relatedTarget = k, $ = null, mn(R) === C && (Y = new Y(w, g + "enter", Q, n, R), Y.target = k, Y.relatedTarget = $e, $ = Y), $e = $, B && Q) t: {
              for (Y = B, w = Q, g = 0, k = Y; k; k = $n(k)) g++;
              for (k = 0, $ = w; $; $ = $n($)) k++;
              for (; 0 < g - k; ) Y = $n(Y), g--;
              for (; 0 < k - g; ) w = $n(w), k--;
              for (; g--; ) {
                if (Y === w || w !== null && Y === w.alternate) break t;
                Y = $n(Y), w = $n(w);
              }
              Y = null;
            }
            else Y = null;
            B !== null && xa(F, M, B, Y, !1), Q !== null && $e !== null && xa(F, $e, Q, Y, !0);
          }
        }
        e: {
          if (M = C ? On(C) : window, B = M.nodeName && M.nodeName.toLowerCase(), B === "select" || B === "input" && M.type === "file") var G = Dd;
          else if (qs(M)) if (ea) G = $d;
          else {
            G = Id;
            var J = Rd;
          }
          else (B = M.nodeName) && B.toLowerCase() === "input" && (M.type === "checkbox" || M.type === "radio") && (G = Fd);
          if (G && (G = G(e, C))) {
            Js(F, G, n, R);
            break e;
          }
          J && J(e, M, C), e === "focusout" && (J = M._wrapperState) && J.controlled && M.type === "number" && It(M, "number", M.value);
        }
        switch (J = C ? On(C) : window, e) {
          case "focusin":
            (qs(J) || J.contentEditable === "true") && (In = J, Pi = C, wr = null);
            break;
          case "focusout":
            wr = Pi = In = null;
            break;
          case "mousedown":
            Li = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Li = !1, aa(F, n, R);
            break;
          case "selectionchange":
            if (bd) break;
          case "keydown":
          case "keyup":
            aa(F, n, R);
        }
        var ee;
        if (Ci) e: {
          switch (e) {
            case "compositionstart":
              var re = "onCompositionStart";
              break e;
            case "compositionend":
              re = "onCompositionEnd";
              break e;
            case "compositionupdate":
              re = "onCompositionUpdate";
              break e;
          }
          re = void 0;
        }
        else Rn ? Xs(e, n) && (re = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (re = "onCompositionStart");
        re && (Ks && n.locale !== "ko" && (Rn || re !== "onCompositionStart" ? re === "onCompositionEnd" && Rn && (ee = Hs()) : (Xt = R, wi = "value" in Xt ? Xt.value : Xt.textContent, Rn = !0)), J = fl(C, re), 0 < J.length && (re = new Ws(re, e, null, n, R), F.push({ event: re, listeners: J }), ee ? re.data = ee : (ee = Zs(n), ee !== null && (re.data = ee)))), (ee = zd ? Td(e, n) : Pd(e, n)) && (C = fl(C, "onBeforeInput"), 0 < C.length && (R = new Ws("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: C }), R.data = ee));
      }
      va(F, t);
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
  function xa(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r; ) {
      var d = n, p = d.alternate, C = d.stateNode;
      if (p !== null && p === r) break;
      d.tag === 5 && C !== null && (d = C, l ? (p = lr(n, i), p != null && a.unshift(jr(n, p, d))) : l || (p = lr(n, i), p != null && a.push(jr(n, p, d)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Vd = /\r\n?/g, Wd = /\u0000|\uFFFD/g;
  function wa(e) {
    return (typeof e == "string" ? e : "" + e).replace(Vd, `
`).replace(Wd, "");
  }
  function pl(e, t, n) {
    if (t = wa(t), wa(e) !== t && n) throw Error(s(425));
  }
  function hl() {
  }
  var $i = null, Ai = null;
  function Oi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var bi = typeof setTimeout == "function" ? setTimeout : void 0, Qd = typeof clearTimeout == "function" ? clearTimeout : void 0, ka = typeof Promise == "function" ? Promise : void 0, Kd = typeof queueMicrotask == "function" ? queueMicrotask : typeof ka < "u" ? function(e) {
    return ka.resolve(null).then(e).catch(Yd);
  } : bi;
  function Yd(e) {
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
  var An = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + An, Nr = "__reactProps$" + An, Ft = "__reactContainer$" + An, Hi = "__reactEvents$" + An, Gd = "__reactListeners$" + An, Xd = "__reactHandles$" + An;
  function mn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Lt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Sa(e); e !== null; ) {
          if (n = e[Lt]) return n;
          e = Sa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Er(e) {
    return e = e[Lt] || e[Ft], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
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
  var en = {}, Ye = Jt(en), tt = Jt(!1), gn = en;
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
    Ce(tt), Ce(Ye);
  }
  function ja(e, t, n) {
    if (Ye.current !== en) throw Error(s(168));
    je(Ye, t), je(tt, n);
  }
  function Na(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ue(e) || "Unknown", l));
    return P({}, n, r);
  }
  function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, gn = Ye.current, je(Ye, e), je(tt, tt.current), !0;
  }
  function Ea(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Na(e, t, gn), r.__reactInternalMemoizedMergedChildContext = e, Ce(tt), Ce(Ye), je(Ye, e)) : Ce(tt), je(tt, n);
  }
  var $t = null, yl = !1, Vi = !1;
  function Ca(e) {
    $t === null ? $t = [e] : $t.push(e);
  }
  function Zd(e) {
    yl = !0, Ca(e);
  }
  function tn() {
    if (!Vi && $t !== null) {
      Vi = !0;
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
        xe = t, Vi = !1;
      }
    }
    return null;
  }
  var Hn = [], Bn = 0, xl = null, wl = 0, ht = [], mt = 0, vn = null, At = 1, Ot = "";
  function yn(e, t) {
    Hn[Bn++] = wl, Hn[Bn++] = xl, xl = e, wl = t;
  }
  function _a(e, t, n) {
    ht[mt++] = At, ht[mt++] = Ot, ht[mt++] = vn, vn = e;
    var r = At;
    e = Ot;
    var l = 32 - St(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - St(t) + l;
    if (30 < i) {
      var a = l - l % 5;
      i = (r & (1 << a) - 1).toString(32), r >>= a, l -= a, At = 1 << 32 - St(t) + l | n << l | r, Ot = i + e;
    } else At = 1 << i | n << l | r, Ot = e;
  }
  function Wi(e) {
    e.return !== null && (yn(e, 1), _a(e, 1, 0));
  }
  function Qi(e) {
    for (; e === xl; ) xl = Hn[--Bn], Hn[Bn] = null, wl = Hn[--Bn], Hn[Bn] = null;
    for (; e === vn; ) vn = ht[--mt], ht[mt] = null, Ot = ht[--mt], ht[mt] = null, At = ht[--mt], ht[mt] = null;
  }
  var at = null, ut = null, Te = !1, Nt = null;
  function za(e, t) {
    var n = xt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Ta(e, t) {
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
  function Yi(e) {
    if (Te) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Ta(e, t)) {
          if (Ki(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = at;
          t && Ta(e, t) ? za(r, n) : (e.flags = e.flags & -4097 | 2, Te = !1, at = e);
        }
      } else {
        if (Ki(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Te = !1, at = e;
      }
    }
  }
  function Pa(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    at = e;
  }
  function kl(e) {
    if (e !== at) return !1;
    if (!Te) return Pa(e), Te = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Oi(e.type, e.memoizedProps)), t && (t = ut)) {
      if (Ki(e)) throw La(), Error(s(418));
      for (; t; ) za(e, t), t = qt(t.nextSibling);
    }
    if (Pa(e), e.tag === 13) {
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
  function Vn() {
    ut = at = null, Te = !1;
  }
  function Gi(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var qd = we.ReactCurrentBatchConfig;
  function Cr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(s(147, e));
        var l = r, i = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(a) {
          var d = l.refs;
          a === null ? delete d[i] : d[i] = a;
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
  function Ma(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Da(e) {
    function t(w, g) {
      if (e) {
        var k = w.deletions;
        k === null ? (w.deletions = [g], w.flags |= 16) : k.push(g);
      }
    }
    function n(w, g) {
      if (!e) return null;
      for (; g !== null; ) t(w, g), g = g.sibling;
      return null;
    }
    function r(w, g) {
      for (w = /* @__PURE__ */ new Map(); g !== null; ) g.key !== null ? w.set(g.key, g) : w.set(g.index, g), g = g.sibling;
      return w;
    }
    function l(w, g) {
      return w = cn(w, g), w.index = 0, w.sibling = null, w;
    }
    function i(w, g, k) {
      return w.index = k, e ? (k = w.alternate, k !== null ? (k = k.index, k < g ? (w.flags |= 2, g) : k) : (w.flags |= 2, g)) : (w.flags |= 1048576, g);
    }
    function a(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function d(w, g, k, $) {
      return g === null || g.tag !== 6 ? (g = Uo(k, w.mode, $), g.return = w, g) : (g = l(g, k), g.return = w, g);
    }
    function p(w, g, k, $) {
      var G = k.type;
      return G === ae ? R(w, g, k.props.children, $, k.key) : g !== null && (g.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ze && Ma(G) === g.type) ? ($ = l(g, k.props), $.ref = Cr(w, g, k), $.return = w, $) : ($ = Ql(k.type, k.key, k.props, null, w.mode, $), $.ref = Cr(w, g, k), $.return = w, $);
    }
    function C(w, g, k, $) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== k.containerInfo || g.stateNode.implementation !== k.implementation ? (g = Ho(k, w.mode, $), g.return = w, g) : (g = l(g, k.children || []), g.return = w, g);
    }
    function R(w, g, k, $, G) {
      return g === null || g.tag !== 7 ? (g = Cn(k, w.mode, $, G), g.return = w, g) : (g = l(g, k), g.return = w, g);
    }
    function F(w, g, k) {
      if (typeof g == "string" && g !== "" || typeof g == "number") return g = Uo("" + g, w.mode, k), g.return = w, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case De:
            return k = Ql(g.type, g.key, g.props, null, w.mode, k), k.ref = Cr(w, null, g), k.return = w, k;
          case he:
            return g = Ho(g, w.mode, k), g.return = w, g;
          case ze:
            var $ = g._init;
            return F(w, $(g._payload), k);
        }
        if (tr(g) || N(g)) return g = Cn(g, w.mode, k, null), g.return = w, g;
        Sl(w, g);
      }
      return null;
    }
    function M(w, g, k, $) {
      var G = g !== null ? g.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number") return G !== null ? null : d(w, g, "" + k, $);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case De:
            return k.key === G ? p(w, g, k, $) : null;
          case he:
            return k.key === G ? C(w, g, k, $) : null;
          case ze:
            return G = k._init, M(
              w,
              g,
              G(k._payload),
              $
            );
        }
        if (tr(k) || N(k)) return G !== null ? null : R(w, g, k, $, null);
        Sl(w, k);
      }
      return null;
    }
    function B(w, g, k, $, G) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return w = w.get(k) || null, d(g, w, "" + $, G);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case De:
            return w = w.get($.key === null ? k : $.key) || null, p(g, w, $, G);
          case he:
            return w = w.get($.key === null ? k : $.key) || null, C(g, w, $, G);
          case ze:
            var J = $._init;
            return B(w, g, k, J($._payload), G);
        }
        if (tr($) || N($)) return w = w.get(k) || null, R(g, w, $, G, null);
        Sl(g, $);
      }
      return null;
    }
    function Q(w, g, k, $) {
      for (var G = null, J = null, ee = g, re = g = 0, Ve = null; ee !== null && re < k.length; re++) {
        ee.index > re ? (Ve = ee, ee = null) : Ve = ee.sibling;
        var me = M(w, ee, k[re], $);
        if (me === null) {
          ee === null && (ee = Ve);
          break;
        }
        e && ee && me.alternate === null && t(w, ee), g = i(me, g, re), J === null ? G = me : J.sibling = me, J = me, ee = Ve;
      }
      if (re === k.length) return n(w, ee), Te && yn(w, re), G;
      if (ee === null) {
        for (; re < k.length; re++) ee = F(w, k[re], $), ee !== null && (g = i(ee, g, re), J === null ? G = ee : J.sibling = ee, J = ee);
        return Te && yn(w, re), G;
      }
      for (ee = r(w, ee); re < k.length; re++) Ve = B(ee, w, re, k[re], $), Ve !== null && (e && Ve.alternate !== null && ee.delete(Ve.key === null ? re : Ve.key), g = i(Ve, g, re), J === null ? G = Ve : J.sibling = Ve, J = Ve);
      return e && ee.forEach(function(dn) {
        return t(w, dn);
      }), Te && yn(w, re), G;
    }
    function Y(w, g, k, $) {
      var G = N(k);
      if (typeof G != "function") throw Error(s(150));
      if (k = G.call(k), k == null) throw Error(s(151));
      for (var J = G = null, ee = g, re = g = 0, Ve = null, me = k.next(); ee !== null && !me.done; re++, me = k.next()) {
        ee.index > re ? (Ve = ee, ee = null) : Ve = ee.sibling;
        var dn = M(w, ee, me.value, $);
        if (dn === null) {
          ee === null && (ee = Ve);
          break;
        }
        e && ee && dn.alternate === null && t(w, ee), g = i(dn, g, re), J === null ? G = dn : J.sibling = dn, J = dn, ee = Ve;
      }
      if (me.done) return n(
        w,
        ee
      ), Te && yn(w, re), G;
      if (ee === null) {
        for (; !me.done; re++, me = k.next()) me = F(w, me.value, $), me !== null && (g = i(me, g, re), J === null ? G = me : J.sibling = me, J = me);
        return Te && yn(w, re), G;
      }
      for (ee = r(w, ee); !me.done; re++, me = k.next()) me = B(ee, w, re, me.value, $), me !== null && (e && me.alternate !== null && ee.delete(me.key === null ? re : me.key), g = i(me, g, re), J === null ? G = me : J.sibling = me, J = me);
      return e && ee.forEach(function(Mf) {
        return t(w, Mf);
      }), Te && yn(w, re), G;
    }
    function $e(w, g, k, $) {
      if (typeof k == "object" && k !== null && k.type === ae && k.key === null && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case De:
            e: {
              for (var G = k.key, J = g; J !== null; ) {
                if (J.key === G) {
                  if (G = k.type, G === ae) {
                    if (J.tag === 7) {
                      n(w, J.sibling), g = l(J, k.props.children), g.return = w, w = g;
                      break e;
                    }
                  } else if (J.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ze && Ma(G) === J.type) {
                    n(w, J.sibling), g = l(J, k.props), g.ref = Cr(w, J, k), g.return = w, w = g;
                    break e;
                  }
                  n(w, J);
                  break;
                } else t(w, J);
                J = J.sibling;
              }
              k.type === ae ? (g = Cn(k.props.children, w.mode, $, k.key), g.return = w, w = g) : ($ = Ql(k.type, k.key, k.props, null, w.mode, $), $.ref = Cr(w, g, k), $.return = w, w = $);
            }
            return a(w);
          case he:
            e: {
              for (J = k.key; g !== null; ) {
                if (g.key === J) if (g.tag === 4 && g.stateNode.containerInfo === k.containerInfo && g.stateNode.implementation === k.implementation) {
                  n(w, g.sibling), g = l(g, k.children || []), g.return = w, w = g;
                  break e;
                } else {
                  n(w, g);
                  break;
                }
                else t(w, g);
                g = g.sibling;
              }
              g = Ho(k, w.mode, $), g.return = w, w = g;
            }
            return a(w);
          case ze:
            return J = k._init, $e(w, g, J(k._payload), $);
        }
        if (tr(k)) return Q(w, g, k, $);
        if (N(k)) return Y(w, g, k, $);
        Sl(w, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" ? (k = "" + k, g !== null && g.tag === 6 ? (n(w, g.sibling), g = l(g, k), g.return = w, w = g) : (n(w, g), g = Uo(k, w.mode, $), g.return = w, w = g), a(w)) : n(w, g);
    }
    return $e;
  }
  var Wn = Da(!0), Ra = Da(!1), jl = Jt(null), Nl = null, Qn = null, Xi = null;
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
  function Ia(e, t, n, r) {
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
  function Fa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ut(e, t) {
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
  function Cl(e, t, n, r) {
    var l = e.updateQueue;
    nn = !1;
    var i = l.firstBaseUpdate, a = l.lastBaseUpdate, d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var p = d, C = p.next;
      p.next = null, a === null ? i = C : a.next = C, a = p;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, d = R.lastBaseUpdate, d !== a && (d === null ? R.firstBaseUpdate = C : d.next = C, R.lastBaseUpdate = p));
    }
    if (i !== null) {
      var F = l.baseState;
      a = 0, R = C = p = null, d = i;
      do {
        var M = d.lane, B = d.eventTime;
        if ((r & M) === M) {
          R !== null && (R = R.next = {
            eventTime: B,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var Q = e, Y = d;
            switch (M = t, B = n, Y.tag) {
              case 1:
                if (Q = Y.payload, typeof Q == "function") {
                  F = Q.call(B, F, M);
                  break e;
                }
                F = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = Y.payload, M = typeof Q == "function" ? Q.call(B, F, M) : Q, M == null) break e;
                F = P({}, F, M);
                break e;
              case 2:
                nn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, M = l.effects, M === null ? l.effects = [d] : M.push(d));
        } else B = { eventTime: B, lane: M, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, R === null ? (C = R = B, p = F) : R = R.next = B, a |= M;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          M = d, d = M.next, M.next = null, l.lastBaseUpdate = M, l.shared.pending = null;
        }
      } while (!0);
      if (R === null && (p = F), l.baseState = p, l.firstBaseUpdate = C, l.lastBaseUpdate = R, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          a |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Sn |= a, e.lanes = a, e.memoizedState = F;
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
  var _r = {}, Mt = Jt(_r), zr = Jt(_r), Tr = Jt(_r);
  function wn(e) {
    if (e === _r) throw Error(s(174));
    return e;
  }
  function no(e, t) {
    switch (je(Tr, t), je(zr, e), je(Mt, _r), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ri(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ri(t, e);
    }
    Ce(Mt), je(Mt, t);
  }
  function Yn() {
    Ce(Mt), Ce(zr), Ce(Tr);
  }
  function Oa(e) {
    wn(Tr.current);
    var t = wn(Mt.current), n = ri(t, e.type);
    t !== n && (je(zr, e), je(Mt, n));
  }
  function ro(e) {
    zr.current === e && (Ce(Mt), Ce(zr));
  }
  var Le = Jt(0);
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
  var zl = we.ReactCurrentDispatcher, oo = we.ReactCurrentBatchConfig, kn = 0, Me = null, be = null, He = null, Tl = !1, Pr = !1, Lr = 0, Jd = 0;
  function Ge() {
    throw Error(s(321));
  }
  function so(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!jt(e[n], t[n])) return !1;
    return !0;
  }
  function ao(e, t, n, r, l, i) {
    if (kn = i, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zl.current = e === null || e.memoizedState === null ? rf : lf, e = n(r, l), Pr) {
      i = 0;
      do {
        if (Pr = !1, Lr = 0, 25 <= i) throw Error(s(301));
        i += 1, He = be = null, t.updateQueue = null, zl.current = of, e = n(r, l);
      } while (Pr);
    }
    if (zl.current = Ml, t = be !== null && be.next !== null, kn = 0, He = be = Me = null, Tl = !1, t) throw Error(s(300));
    return e;
  }
  function uo() {
    var e = Lr !== 0;
    return Lr = 0, e;
  }
  function Dt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return He === null ? Me.memoizedState = He = e : He = He.next = e, He;
  }
  function vt() {
    if (be === null) {
      var e = Me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = be.next;
    var t = He === null ? Me.memoizedState : He.next;
    if (t !== null) He = t, be = e;
    else {
      if (e === null) throw Error(s(310));
      be = e, e = { memoizedState: be.memoizedState, baseState: be.baseState, baseQueue: be.baseQueue, queue: be.queue, next: null }, He === null ? Me.memoizedState = He = e : He = He.next = e;
    }
    return He;
  }
  function Mr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function co(e) {
    var t = vt(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var r = be, l = r.baseQueue, i = n.pending;
    if (i !== null) {
      if (l !== null) {
        var a = l.next;
        l.next = i.next, i.next = a;
      }
      r.baseQueue = l = i, n.pending = null;
    }
    if (l !== null) {
      i = l.next, r = r.baseState;
      var d = a = null, p = null, C = i;
      do {
        var R = C.lane;
        if ((kn & R) === R) p !== null && (p = p.next = { lane: 0, action: C.action, hasEagerState: C.hasEagerState, eagerState: C.eagerState, next: null }), r = C.hasEagerState ? C.eagerState : e(r, C.action);
        else {
          var F = {
            lane: R,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          };
          p === null ? (d = p = F, a = r) : p = p.next = F, Me.lanes |= R, Sn |= R;
        }
        C = C.next;
      } while (C !== null && C !== i);
      p === null ? a = r : p.next = d, jt(r, t.memoizedState) || (rt = !0), t.memoizedState = r, t.baseState = a, t.baseQueue = p, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, Me.lanes |= i, Sn |= i, l = l.next;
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
      var a = l = l.next;
      do
        i = e(i, a.action), a = a.next;
      while (a !== l);
      jt(i, t.memoizedState) || (rt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, r];
  }
  function ba() {
  }
  function Ua(e, t) {
    var n = Me, r = vt(), l = t(), i = !jt(r.memoizedState, l);
    if (i && (r.memoizedState = l, rt = !0), r = r.queue, po(Va.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || He !== null && He.memoizedState.tag & 1) {
      if (n.flags |= 2048, Dr(9, Ba.bind(null, n, r, l, t), void 0, null), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ha(n, t, l);
    }
    return l;
  }
  function Ha(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ba(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Wa(t) && Qa(e);
  }
  function Va(e, t, n) {
    return n(function() {
      Wa(t) && Qa(e);
    });
  }
  function Wa(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !jt(e, n);
    } catch {
      return !0;
    }
  }
  function Qa(e) {
    var t = bt(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Ka(e) {
    var t = Dt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Mr, lastRenderedState: e }, t.queue = e, e = e.dispatch = nf.bind(null, Me, e), [t.memoizedState, e];
  }
  function Dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ya() {
    return vt().memoizedState;
  }
  function Pl(e, t, n, r) {
    var l = Dt();
    Me.flags |= e, l.memoizedState = Dr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Ll(e, t, n, r) {
    var l = vt();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (be !== null) {
      var a = be.memoizedState;
      if (i = a.destroy, r !== null && so(r, a.deps)) {
        l.memoizedState = Dr(t, n, i, r);
        return;
      }
    }
    Me.flags |= e, l.memoizedState = Dr(1 | t, n, i, r);
  }
  function Ga(e, t) {
    return Pl(8390656, 8, e, t);
  }
  function po(e, t) {
    return Ll(2048, 8, e, t);
  }
  function Xa(e, t) {
    return Ll(4, 2, e, t);
  }
  function Za(e, t) {
    return Ll(4, 4, e, t);
  }
  function qa(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ja(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ll(4, 4, qa.bind(null, t, e), n);
  }
  function ho() {
  }
  function eu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && so(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function tu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && so(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function nu(e, t, n) {
    return (kn & 21) === 0 ? (e.baseState && (e.baseState = !1, rt = !0), e.memoizedState = n) : (jt(n, t) || (n = Ms(), Me.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function ef(e, t) {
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
  function ru() {
    return vt().memoizedState;
  }
  function tf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, lu(e)) iu(t, n);
    else if (n = Ia(e, t, n, r), n !== null) {
      var l = Je();
      zt(n, e, r, l), ou(n, t, r);
    }
  }
  function nf(e, t, n) {
    var r = an(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (lu(e)) iu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, d = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = d, jt(d, a)) {
          var p = t.interleaved;
          p === null ? (l.next = l, eo(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Ia(e, t, l, r), n !== null && (l = Je(), zt(n, e, r, l), ou(n, t, r));
    }
  }
  function lu(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function iu(e, t) {
    Pr = Tl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function ou(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, mi(e, n);
    }
  }
  var Ml = { readContext: gt, useCallback: Ge, useContext: Ge, useEffect: Ge, useImperativeHandle: Ge, useInsertionEffect: Ge, useLayoutEffect: Ge, useMemo: Ge, useReducer: Ge, useRef: Ge, useState: Ge, useDebugValue: Ge, useDeferredValue: Ge, useTransition: Ge, useMutableSource: Ge, useSyncExternalStore: Ge, useId: Ge, unstable_isNewReconciler: !1 }, rf = { readContext: gt, useCallback: function(e, t) {
    return Dt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: gt, useEffect: Ga, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Pl(
      4194308,
      4,
      qa.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = tf.bind(null, Me, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Dt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ka, useDebugValue: ho, useDeferredValue: function(e) {
    return Dt().memoizedState = e;
  }, useTransition: function() {
    var e = Ka(!1), t = e[0];
    return e = ef.bind(null, e[1]), Dt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Me, l = Dt();
    if (Te) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ha(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Ga(Va.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Dr(9, Ba.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Dt(), t = Be.identifierPrefix;
    if (Te) {
      var n = Ot, r = At;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Lr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Jd++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, lf = {
    readContext: gt,
    useCallback: eu,
    useContext: gt,
    useEffect: po,
    useImperativeHandle: Ja,
    useInsertionEffect: Xa,
    useLayoutEffect: Za,
    useMemo: tu,
    useReducer: co,
    useRef: Ya,
    useState: function() {
      return co(Mr);
    },
    useDebugValue: ho,
    useDeferredValue: function(e) {
      var t = vt();
      return nu(t, be.memoizedState, e);
    },
    useTransition: function() {
      var e = co(Mr)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: ba,
    useSyncExternalStore: Ua,
    useId: ru,
    unstable_isNewReconciler: !1
  }, of = { readContext: gt, useCallback: eu, useContext: gt, useEffect: po, useImperativeHandle: Ja, useInsertionEffect: Xa, useLayoutEffect: Za, useMemo: tu, useReducer: fo, useRef: Ya, useState: function() {
    return fo(Mr);
  }, useDebugValue: ho, useDeferredValue: function(e) {
    var t = vt();
    return be === null ? t.memoizedState = e : nu(t, be.memoizedState, e);
  }, useTransition: function() {
    var e = fo(Mr)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: ba, useSyncExternalStore: Ua, useId: ru, unstable_isNewReconciler: !1 };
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
    var r = Je(), l = an(e), i = Ut(r, l);
    i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (zt(t, e, l, r), El(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Je(), l = an(e), i = Ut(r, l);
    i.tag = 1, i.payload = t, n != null && (i.callback = n), t = rn(e, i, l), t !== null && (zt(t, e, l, r), El(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Je(), r = an(e), l = Ut(n, r);
    l.tag = 2, t != null && (l.callback = t), t = rn(e, l, r), t !== null && (zt(t, e, r, n), El(t, e, r));
  } };
  function su(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(l, i) : !0;
  }
  function au(e, t, n) {
    var r = !1, l = en, i = t.contextType;
    return typeof i == "object" && i !== null ? i = gt(i) : (l = nt(t) ? gn : Ye.current, r = t.contextTypes, i = (r = r != null) ? Un(e, l) : en), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function uu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Dl.enqueueReplaceState(t, t.state, null);
  }
  function go(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, to(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = gt(i) : (i = nt(t) ? gn : Ye.current, l.context = Un(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (mo(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Dl.enqueueReplaceState(l, l.state, null), Cl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Gn(e, t) {
    try {
      var n = "", r = t;
      do
        n += te(r), r = r.return;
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
  var sf = typeof WeakMap == "function" ? WeakMap : Map;
  function cu(e, t, n) {
    n = Ut(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      bl || (bl = !0, Do = r), yo(e, t);
    }, n;
  }
  function du(e, t, n) {
    n = Ut(-1, n), n.tag = 3;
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
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ut(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var af = we.ReactCurrentOwner, rt = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? Ra(t, null, n, r) : Wn(t, e.child, n, r);
  }
  function mu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Kn(t, l), r = ao(e, t, n, r, i, l), n = uo(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ht(e, t, l)) : (Te && n && Wi(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function gu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !bo(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, vu(e, t, i, r, l)) : (e = Ql(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var a = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xr, n(a, r) && e.ref === t.ref) return Ht(e, t, l);
    }
    return t.flags |= 1, e = cn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function vu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (xr(i, r) && e.ref === t.ref) if (rt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (rt = !0);
      else return t.lanes = e.lanes, Ht(e, t, l);
    }
    return xo(e, t, n, r, l);
  }
  function yu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, je(Zn, ct), ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, je(Zn, ct), ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, je(Zn, ct), ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, je(Zn, ct), ct |= r;
    return qe(e, t, l, n), t.child;
  }
  function xu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function xo(e, t, n, r, l) {
    var i = nt(n) ? gn : Ye.current;
    return i = Un(t, i), Kn(t, l), n = ao(e, t, n, r, i, l), r = uo(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ht(e, t, l)) : (Te && r && Wi(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function wu(e, t, n, r, l) {
    if (nt(n)) {
      var i = !0;
      vl(t);
    } else i = !1;
    if (Kn(t, l), t.stateNode === null) Il(e, t), au(t, n, r), go(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, d = t.memoizedProps;
      a.props = d;
      var p = a.context, C = n.contextType;
      typeof C == "object" && C !== null ? C = gt(C) : (C = nt(n) ? gn : Ye.current, C = Un(t, C));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      F || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== r || p !== C) && uu(t, a, r, C), nn = !1;
      var M = t.memoizedState;
      a.state = M, Cl(t, r, a, l), p = t.memoizedState, d !== r || M !== p || tt.current || nn ? (typeof R == "function" && (mo(t, n, R, r), p = t.memoizedState), (d = nn || su(t, n, d, r, M, p, C)) ? (F || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = C, r = d) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, Fa(e, t), d = t.memoizedProps, C = t.type === t.elementType ? d : Et(t.type, d), a.props = C, F = t.pendingProps, M = a.context, p = n.contextType, typeof p == "object" && p !== null ? p = gt(p) : (p = nt(n) ? gn : Ye.current, p = Un(t, p));
      var B = n.getDerivedStateFromProps;
      (R = typeof B == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== F || M !== p) && uu(t, a, r, p), nn = !1, M = t.memoizedState, a.state = M, Cl(t, r, a, l);
      var Q = t.memoizedState;
      d !== F || M !== Q || tt.current || nn ? (typeof B == "function" && (mo(t, n, B, r), Q = t.memoizedState), (C = nn || su(t, n, C, r, M, Q, p) || !1) ? (R || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, Q, p), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, Q, p)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Q), a.props = r, a.state = Q, a.context = p, r = C) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return wo(e, t, n, r, i, l);
  }
  function wo(e, t, n, r, l, i) {
    xu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && Ea(t, n, !1), Ht(e, t, i);
    r = t.stateNode, af.current = t;
    var d = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = Wn(t, e.child, null, i), t.child = Wn(t, null, d, i)) : qe(e, t, d, i), t.memoizedState = r.state, l && Ea(t, n, !0), t.child;
  }
  function ku(e) {
    var t = e.stateNode;
    t.pendingContext ? ja(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ja(e, t.context, !1), no(e, t.containerInfo);
  }
  function Su(e, t, n, r, l) {
    return Vn(), Gi(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var ko = { dehydrated: null, treeContext: null, retryLane: 0 };
  function So(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ju(e, t, n) {
    var r = t.pendingProps, l = Le.current, i = !1, a = (t.flags & 128) !== 0, d;
    if ((d = a) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), je(Le, l & 1), e === null)
      return Yi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Kl(a, r, 0, null), e = Cn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = So(n), t.memoizedState = ko, e) : jo(t, a));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return uf(e, t, a, r, d, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, d = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = cn(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = cn(d, i) : (i = Cn(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? So(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = ko, r;
    }
    return i = e.child, e = i.sibling, r = cn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function jo(e, t) {
    return t = Kl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Rl(e, t, n, r) {
    return r !== null && Gi(r), Wn(t, e.child, null, n), e = jo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function uf(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = vo(Error(s(422))), Rl(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Kl({ mode: "visible", children: r.children }, l, 0, null), i = Cn(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Wn(t, e.child, null, a), t.child.memoizedState = So(a), t.memoizedState = ko, i);
    if ((t.mode & 1) === 0) return Rl(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(s(419)), r = vo(i, r, void 0), Rl(e, t, a, r);
    }
    if (d = (a & e.childLanes) !== 0, rt || d) {
      if (r = Be, r !== null) {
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
        l = (l & (r.suspendedLanes | a)) !== 0 ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, bt(e, l), zt(r, e, l, -1));
      }
      return Oo(), r = vo(Error(s(421))), Rl(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Sf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ut = qt(l.nextSibling), at = t, Te = !0, Nt = null, e !== null && (ht[mt++] = At, ht[mt++] = Ot, ht[mt++] = vn, At = e.id, Ot = e.overflow, vn = t), t = jo(t, r.children), t.flags |= 4096, t);
  }
  function Nu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ji(e.return, t, n);
  }
  function No(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Eu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (qe(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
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
    if (je(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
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
  function Ht(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Sn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = cn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = cn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function cf(e, t, n) {
    switch (t.tag) {
      case 3:
        ku(t), Vn();
        break;
      case 5:
        Oa(t);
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
          return r.dehydrated !== null ? (je(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ju(e, t, n) : (je(Le, Le.current & 1), e = Ht(e, t, n), e !== null ? e.sibling : null);
        je(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Eu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), je(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, yu(e, t, n);
    }
    return Ht(e, t, n);
  }
  var Cu, Eo, _u, zu;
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
  }, Eo = function() {
  }, _u = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, wn(Mt.current);
      var i = null;
      switch (n) {
        case "input":
          l = U(e, l), r = U(e, r), i = [];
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
      var a;
      n = null;
      for (C in l) if (!r.hasOwnProperty(C) && l.hasOwnProperty(C) && l[C] != null) if (C === "style") {
        var d = l[C];
        for (a in d) d.hasOwnProperty(a) && (n || (n = {}), n[a] = "");
      } else C !== "dangerouslySetInnerHTML" && C !== "children" && C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && C !== "autoFocus" && (h.hasOwnProperty(C) ? i || (i = []) : (i = i || []).push(C, null));
      for (C in r) {
        var p = r[C];
        if (d = l != null ? l[C] : void 0, r.hasOwnProperty(C) && p !== d && (p != null || d != null)) if (C === "style") if (d) {
          for (a in d) !d.hasOwnProperty(a) || p && p.hasOwnProperty(a) || (n || (n = {}), n[a] = "");
          for (a in p) p.hasOwnProperty(a) && d[a] !== p[a] && (n || (n = {}), n[a] = p[a]);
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
  function df(e, t, n) {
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
        return r = t.stateNode, Yn(), Ce(tt), Ce(Ye), io(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Fo(Nt), Nt = null))), Eo(e, t), Xe(t), null;
      case 5:
        ro(t);
        var l = wn(Tr.current);
        if (n = t.type, e !== null && t.stateNode != null) _u(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(s(166));
            return Xe(t), null;
          }
          if (e = wn(Mt.current), kl(t)) {
            r = t.stateNode, n = t.type;
            var i = t.memoizedProps;
            switch (r[Lt] = t, r[Nr] = i, e = (t.mode & 1) !== 0, n) {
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
                ce(r, i), Ee("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Ee("invalid", r);
                break;
              case "textarea":
                ds(r, i), Ee("invalid", r);
            }
            li(n, i), l = null;
            for (var a in i) if (i.hasOwnProperty(a)) {
              var d = i[a];
              a === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && pl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && pl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : h.hasOwnProperty(a) && d != null && a === "onScroll" && Ee("scroll", r);
            }
            switch (n) {
              case "input":
                et(r), pt(r, i, !0);
                break;
              case "textarea":
                et(r), ps(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = hl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = hs(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Lt] = t, e[Nr] = r, Cu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = ii(n, r), n) {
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
                  ce(e, r), l = U(e, r), Ee("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = P({}, r, { value: void 0 }), Ee("invalid", e);
                  break;
                case "textarea":
                  ds(e, r), l = ni(e, r), Ee("invalid", e);
                  break;
                default:
                  l = r;
              }
              li(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var p = d[i];
                i === "style" ? vs(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && ms(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && nr(e, p) : typeof p == "number" && nr(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (h.hasOwnProperty(i) ? p != null && i === "onScroll" && Ee("scroll", e) : p != null && Pe(e, i, p, a));
              }
              switch (n) {
                case "input":
                  et(e), pt(e, r, !1);
                  break;
                case "textarea":
                  et(e), ps(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + Z(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, i = r.value, i != null ? Tn(e, !!r.multiple, i, !1) : r.defaultValue != null && Tn(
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
          if (n = wn(Tr.current), wn(Mt.current), kl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Lt] = t, (i = r.nodeValue !== n) && (e = at, e !== null)) switch (e.tag) {
              case 3:
                pl(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && pl(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            i && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Lt] = t, t.stateNode = r;
        }
        return Xe(t), null;
      case 13:
        if (Ce(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Te && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) La(), Vn(), t.flags |= 98560, i = !1;
          else if (i = kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Lt] = t;
            } else Vn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else Nt !== null && (Fo(Nt), Nt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ue === 0 && (Ue = 3) : Oo())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Yn(), Eo(e, t), e === null && Sr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return qi(t.type._context), Xe(t), null;
      case 17:
        return nt(t.type) && gl(), Xe(t), null;
      case 19:
        if (Ce(Le), i = t.memoizedState, i === null) return Xe(t), null;
        if (r = (t.flags & 128) !== 0, a = i.rendering, a === null) if (r) Rr(i, !1);
        else {
          if (Ue !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (a = _l(e), a !== null) {
              for (t.flags |= 128, Rr(i, !1), r = a.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, a = i.alternate, a === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = a.childLanes, i.lanes = a.lanes, i.child = a.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = a.memoizedProps, i.memoizedState = a.memoizedState, i.updateQueue = a.updateQueue, i.type = a.type, e = a.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return je(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Fe() > qn && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = _l(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Rr(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Te) return Xe(t), null;
          } else 2 * Fe() - i.renderingStartTime > qn && n !== 1073741824 && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Fe(), t.sibling = null, n = Le.current, je(Le, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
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
  function ff(e, t) {
    switch (Qi(t), t.tag) {
      case 1:
        return nt(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(), Ce(tt), Ce(Ye), io(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ro(t), null;
      case 13:
        if (Ce(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ce(Le), null;
      case 4:
        return Yn(), null;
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
  var Fl = !1, Ze = !1, pf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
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
  var Tu = !1;
  function hf(e, t) {
    if ($i = nl, e = sa(), Ti(e)) {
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
          var a = 0, d = -1, p = -1, C = 0, R = 0, F = e, M = null;
          t: for (; ; ) {
            for (var B; F !== n || l !== 0 && F.nodeType !== 3 || (d = a + l), F !== i || r !== 0 && F.nodeType !== 3 || (p = a + r), F.nodeType === 3 && (a += F.nodeValue.length), (B = F.firstChild) !== null; )
              M = F, F = B;
            for (; ; ) {
              if (F === e) break t;
              if (M === n && ++C === l && (d = a), M === i && ++R === r && (p = a), (B = F.nextSibling) !== null) break;
              F = M, M = F.parentNode;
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
        var Q = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Q !== null) {
              var Y = Q.memoizedProps, $e = Q.memoizedState, w = t.stateNode, g = w.getSnapshotBeforeUpdate(t.elementType === t.type ? Y : Et(t.type, Y), $e);
              w.__reactInternalSnapshotBeforeUpdate = g;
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
      } catch ($) {
        Ie(t, t.return, $);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return Q = Tu, Tu = !1, Q;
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
  function Pu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Pu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Nr], delete t[Hi], delete t[Gd], delete t[Xd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Lu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Mu(e) {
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
  function zo(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = hl));
    else if (r !== 4 && (e = e.child, e !== null)) for (zo(e, t, n), e = e.sibling; e !== null; ) zo(e, t, n), e = e.sibling;
  }
  function To(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (To(e, t, n), e = e.sibling; e !== null; ) To(e, t, n), e = e.sibling;
  }
  var We = null, Ct = !1;
  function ln(e, t, n) {
    for (n = n.child; n !== null; ) Du(e, t, n), n = n.sibling;
  }
  function Du(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(Xr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ze || Xn(n, t);
      case 6:
        var r = We, l = Ct;
        We = null, ln(e, t, n), We = r, Ct = l, We !== null && (Ct ? (e = We, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : We.removeChild(n.stateNode));
        break;
      case 18:
        We !== null && (Ct ? (e = We, n = n.stateNode, e.nodeType === 8 ? Ui(e.parentNode, n) : e.nodeType === 1 && Ui(e, n), pr(e)) : Ui(We, n.stateNode));
        break;
      case 4:
        r = We, l = Ct, We = n.stateNode.containerInfo, Ct = !0, ln(e, t, n), We = r, Ct = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ze && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var i = l, a = i.destroy;
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && Co(n, t, a), l = l.next;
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
  function Ru(e) {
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
  function _t(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e, a = t, d = a;
        e: for (; d !== null; ) {
          switch (d.tag) {
            case 5:
              We = d.stateNode, Ct = !1;
              break e;
            case 3:
              We = d.stateNode.containerInfo, Ct = !0;
              break e;
            case 4:
              We = d.stateNode.containerInfo, Ct = !0;
              break e;
          }
          d = d.return;
        }
        if (We === null) throw Error(s(160));
        Du(i, a, l), We = null, Ct = !1;
        var p = l.alternate;
        p !== null && (p.return = null), l.return = null;
      } catch (C) {
        Ie(l, t, C);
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
          var i = e.memoizedProps, a = n !== null ? n.memoizedProps : i, d = e.type, p = e.updateQueue;
          if (e.updateQueue = null, p !== null) try {
            d === "input" && i.type === "radio" && i.name != null && Se(l, i), ii(d, a);
            var C = ii(d, i);
            for (a = 0; a < p.length; a += 2) {
              var R = p[a], F = p[a + 1];
              R === "style" ? vs(l, F) : R === "dangerouslySetInnerHTML" ? ms(l, F) : R === "children" ? nr(l, F) : Pe(l, R, F, C);
            }
            switch (d) {
              case "input":
                de(l, i);
                break;
              case "textarea":
                fs(l, i);
                break;
              case "select":
                var M = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var B = i.value;
                B != null ? Tn(l, !!i.multiple, B, !1) : M !== !!i.multiple && (i.defaultValue != null ? Tn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Tn(l, !!i.multiple, i.multiple ? [] : "", !1));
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
        _t(t, e), Rt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Mo = Fe())), r & 4 && Ru(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (C = Ze) || R, _t(t, e), Ze = C) : _t(t, e), Rt(e), r & 8192) {
          if (C = e.memoizedState !== null, (e.stateNode.isHidden = C) && !R && (e.mode & 1) !== 0) for (V = e, R = e.child; R !== null; ) {
            for (F = V = R; V !== null; ) {
              switch (M = V, B = M.child, M.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ir(4, M, M.return);
                  break;
                case 1:
                  Xn(M, M.return);
                  var Q = M.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    r = M, n = M.return;
                    try {
                      t = r, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (Y) {
                      Ie(r, n, Y);
                    }
                  }
                  break;
                case 5:
                  Xn(M, M.return);
                  break;
                case 22:
                  if (M.memoizedState !== null) {
                    Au(F);
                    continue;
                  }
              }
              B !== null ? (B.return = M, V = B) : Au(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  l = F.stateNode, C ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = F.stateNode, p = F.memoizedProps.style, a = p != null && p.hasOwnProperty("display") ? p.display : null, d.style.display = gs("display", a));
                } catch (Y) {
                  Ie(e, e.return, Y);
                }
              }
            } else if (F.tag === 6) {
              if (R === null) try {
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
              R === F && (R = null), F = F.return;
            }
            R === F && (R = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        _t(t, e), Rt(e), r & 4 && Ru(e);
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
            var i = Mu(e);
            To(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, d = Mu(e);
            zo(e, d, a);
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
  function mf(e, t, n) {
    V = e, Fu(e);
  }
  function Fu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var l = V, i = l.child;
      if (l.tag === 22 && r) {
        var a = l.memoizedState !== null || Fl;
        if (!a) {
          var d = l.alternate, p = d !== null && d.memoizedState !== null || Ze;
          d = Fl;
          var C = Ze;
          if (Fl = a, (Ze = p) && !C) for (V = l; V !== null; ) a = V, p = a.child, a.tag === 22 && a.memoizedState !== null ? Ou(l) : p !== null ? (p.return = a, V = p) : Ou(l);
          for (; i !== null; ) V = i, Fu(i), i = i.sibling;
          V = l, Fl = d, Ze = C;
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
                  var R = C.memoizedState;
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
          Ze || t.flags & 512 && _o(t);
        } catch (M) {
          Ie(t, t.return, M);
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
            var a = t.return;
            try {
              _o(t);
            } catch (p) {
              Ie(t, a, p);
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
  var gf = Math.ceil, Al = we.ReactCurrentDispatcher, Po = we.ReactCurrentOwner, yt = we.ReactCurrentBatchConfig, pe = 0, Be = null, Ae = null, Qe = 0, ct = 0, Zn = Jt(0), Ue = 0, Fr = null, Sn = 0, Ol = 0, Lo = 0, $r = null, lt = null, Mo = 0, qn = 1 / 0, Bt = null, bl = !1, Do = null, on = null, Ul = !1, sn = null, Hl = 0, Ar = 0, Ro = null, Bl = -1, Vl = 0;
  function Je() {
    return (pe & 6) !== 0 ? Fe() : Bl !== -1 ? Bl : Bl = Fe();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && Qe !== 0 ? Qe & -Qe : qd.transition !== null ? (Vl === 0 && (Vl = Ms()), Vl) : (e = xe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Us(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Ar) throw Ar = 0, Ro = null, Error(s(185));
    ar(e, n, r), ((pe & 2) === 0 || e !== Be) && (e === Be && ((pe & 2) === 0 && (Ol |= n), Ue === 4 && un(e, Qe)), it(e, r), n === 1 && pe === 0 && (t.mode & 1) === 0 && (qn = Fe() + 500, yl && tn()));
  }
  function it(e, t) {
    var n = e.callbackNode;
    qc(e, t);
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Ts(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ts(n), t === 1) e.tag === 0 ? Zd(Uu.bind(null, e)) : Ca(Uu.bind(null, e)), Kd(function() {
        (pe & 6) === 0 && tn();
      }), n = null;
      else {
        switch (Ds(r)) {
          case 1:
            n = fi;
            break;
          case 4:
            n = Ps;
            break;
          case 16:
            n = Gr;
            break;
          case 536870912:
            n = Ls;
            break;
          default:
            n = Gr;
        }
        n = Gu(n, bu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function bu(e, t) {
    if (Bl = -1, Vl = 0, (pe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (Jn() && e.callbackNode !== n) return null;
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Wl(e, r);
    else {
      t = r;
      var l = pe;
      pe |= 2;
      var i = Bu();
      (Be !== e || Qe !== t) && (Bt = null, qn = Fe() + 500, Nn(e, t));
      do
        try {
          xf();
          break;
        } catch (d) {
          Hu(e, d);
        }
      while (!0);
      Zi(), Al.current = i, pe = l, Ae !== null ? t = 0 : (Be = null, Qe = 0, t = Ue);
    }
    if (t !== 0) {
      if (t === 2 && (l = pi(e), l !== 0 && (r = l, t = Io(e, l))), t === 1) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
      if (t === 6) un(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !vf(l) && (t = Wl(e, r), t === 2 && (i = pi(e), i !== 0 && (r = i, t = Io(e, i))), t === 1)) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            En(e, lt, Bt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Mo + 500 - Fe(), 10 < t)) {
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
              var a = 31 - St(r);
              i = 1 << a, a = t[a], a > l && (l = a), r &= ~i;
            }
            if (r = l, r = Fe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * gf(r / 1960)) - r, 10 < r) {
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
    return it(e, Fe()), e.callbackNode === n ? bu.bind(null, e) : null;
  }
  function Io(e, t) {
    var n = $r;
    return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Wl(e, t), e !== 2 && (t = lt, lt = n, t !== null && Fo(t)), e;
  }
  function Fo(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function vf(e) {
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
    for (t &= ~Lo, t &= ~Ol, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - St(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Uu(e) {
    if ((pe & 6) !== 0) throw Error(s(327));
    Jn();
    var t = Jr(e, 0);
    if ((t & 1) === 0) return it(e, Fe()), null;
    var n = Wl(e, t);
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
    if (n !== -1 && (e.timeoutHandle = -1, Qd(n)), Ae !== null) for (n = Ae.return; n !== null; ) {
      var r = n;
      switch (Qi(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && gl();
          break;
        case 3:
          Yn(), Ce(tt), Ce(Ye), io();
          break;
        case 5:
          ro(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          Ce(Le);
          break;
        case 19:
          Ce(Le);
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
    if (Be = e, Ae = e = cn(e.current, null), Qe = ct = t, Ue = 0, Fr = null, Lo = Ol = Sn = 0, lt = $r = null, xn !== null) {
      for (t = 0; t < xn.length; t++) if (n = xn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, i = n.pending;
        if (i !== null) {
          var a = i.next;
          i.next = l, r.next = a;
        }
        n.pending = r;
      }
      xn = null;
    }
    return e;
  }
  function Hu(e, t) {
    do {
      var n = Ae;
      try {
        if (Zi(), zl.current = Ml, Tl) {
          for (var r = Me.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Tl = !1;
        }
        if (kn = 0, He = be = Me = null, Pr = !1, Lr = 0, Po.current = null, n === null || n.return === null) {
          Ue = 1, Fr = t, Ae = null;
          break;
        }
        e: {
          var i = e, a = n.return, d = n, p = t;
          if (t = Qe, d.flags |= 32768, p !== null && typeof p == "object" && typeof p.then == "function") {
            var C = p, R = d, F = R.tag;
            if ((R.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var M = R.alternate;
              M ? (R.updateQueue = M.updateQueue, R.memoizedState = M.memoizedState, R.lanes = M.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var B = pu(a);
            if (B !== null) {
              B.flags &= -257, hu(B, a, d, i, t), B.mode & 1 && fu(i, C, t), t = B, p = C;
              var Q = t.updateQueue;
              if (Q === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(p), t.updateQueue = Y;
              } else Q.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                fu(i, C, t), Oo();
                break e;
              }
              p = Error(s(426));
            }
          } else if (Te && d.mode & 1) {
            var $e = pu(a);
            if ($e !== null) {
              ($e.flags & 65536) === 0 && ($e.flags |= 256), hu($e, a, d, i, t), Gi(Gn(p, d));
              break e;
            }
          }
          i = p = Gn(p, d), Ue !== 4 && (Ue = 2), $r === null ? $r = [i] : $r.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var w = cu(i, p, t);
                $a(i, w);
                break e;
              case 1:
                d = p;
                var g = i.type, k = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof g.getDerivedStateFromError == "function" || k !== null && typeof k.componentDidCatch == "function" && (on === null || !on.has(k)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var $ = du(i, d, t);
                  $a(i, $);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Wu(n);
      } catch (G) {
        t = G, Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Bu() {
    var e = Al.current;
    return Al.current = Ml, e === null ? Ml : e;
  }
  function Oo() {
    (Ue === 0 || Ue === 3 || Ue === 2) && (Ue = 4), Be === null || (Sn & 268435455) === 0 && (Ol & 268435455) === 0 || un(Be, Qe);
  }
  function Wl(e, t) {
    var n = pe;
    pe |= 2;
    var r = Bu();
    (Be !== e || Qe !== t) && (Bt = null, Nn(e, t));
    do
      try {
        yf();
        break;
      } catch (l) {
        Hu(e, l);
      }
    while (!0);
    if (Zi(), pe = n, Al.current = r, Ae !== null) throw Error(s(261));
    return Be = null, Qe = 0, Ue;
  }
  function yf() {
    for (; Ae !== null; ) Vu(Ae);
  }
  function xf() {
    for (; Ae !== null && !Bc(); ) Vu(Ae);
  }
  function Vu(e) {
    var t = Yu(e.alternate, e, ct);
    e.memoizedProps = e.pendingProps, t === null ? Wu(e) : Ae = t, Po.current = null;
  }
  function Wu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = df(n, t, ct), n !== null) {
          Ae = n;
          return;
        }
      } else {
        if (n = ff(n, t), n !== null) {
          n.flags &= 32767, Ae = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ue = 6, Ae = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    Ue === 0 && (Ue = 5);
  }
  function En(e, t, n) {
    var r = xe, l = yt.transition;
    try {
      yt.transition = null, xe = 1, wf(e, t, n, r);
    } finally {
      yt.transition = l, xe = r;
    }
    return null;
  }
  function wf(e, t, n, r) {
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
    if (Jc(e, i), e === Be && (Ae = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ul || (Ul = !0, Gu(Gr, function() {
      return Jn(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = yt.transition, yt.transition = null;
      var a = xe;
      xe = 1;
      var d = pe;
      pe |= 4, Po.current = null, hf(e, n), Iu(n, e), Od(Ai), nl = !!$i, Ai = $i = null, e.current = n, mf(n), Vc(), pe = d, xe = a, yt.transition = i;
    } else e.current = n;
    if (Ul && (Ul = !1, sn = e, Hl = l), i = e.pendingLanes, i === 0 && (on = null), Kc(n.stateNode), it(e, Fe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (bl) throw bl = !1, e = Do, Do = null, e;
    return (Hl & 1) !== 0 && e.tag !== 0 && Jn(), i = e.pendingLanes, (i & 1) !== 0 ? e === Ro ? Ar++ : (Ar = 0, Ro = e) : Ar = 0, tn(), null;
  }
  function Jn() {
    if (sn !== null) {
      var e = Ds(Hl), t = yt.transition, n = xe;
      try {
        if (yt.transition = null, xe = 16 > e ? 16 : e, sn === null) var r = !1;
        else {
          if (e = sn, sn = null, Hl = 0, (pe & 6) !== 0) throw Error(s(331));
          var l = pe;
          for (pe |= 4, V = e.current; V !== null; ) {
            var i = V, a = i.child;
            if ((V.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var p = 0; p < d.length; p++) {
                  var C = d[p];
                  for (V = C; V !== null; ) {
                    var R = V;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ir(8, R, i);
                    }
                    var F = R.child;
                    if (F !== null) F.return = R, V = F;
                    else for (; V !== null; ) {
                      R = V;
                      var M = R.sibling, B = R.return;
                      if (Pu(R), R === C) {
                        V = null;
                        break;
                      }
                      if (M !== null) {
                        M.return = B, V = M;
                        break;
                      }
                      V = B;
                    }
                  }
                }
                var Q = i.alternate;
                if (Q !== null) {
                  var Y = Q.child;
                  if (Y !== null) {
                    Q.child = null;
                    do {
                      var $e = Y.sibling;
                      Y.sibling = null, Y = $e;
                    } while (Y !== null);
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
                  Ir(9, i, i.return);
              }
              var w = i.sibling;
              if (w !== null) {
                w.return = i.return, V = w;
                break e;
              }
              V = i.return;
            }
          }
          var g = e.current;
          for (V = g; V !== null; ) {
            a = V;
            var k = a.child;
            if ((a.subtreeFlags & 2064) !== 0 && k !== null) k.return = a, V = k;
            else e: for (a = g; V !== null; ) {
              if (d = V, (d.flags & 2048) !== 0) try {
                switch (d.tag) {
                  case 0:
                  case 11:
                  case 15:
                    $l(9, d);
                }
              } catch (G) {
                Ie(d, d.return, G);
              }
              if (d === a) {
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
  function Qu(e, t, n) {
    t = Gn(n, t), t = cu(e, t, 1), e = rn(e, t, 1), t = Je(), e !== null && (ar(e, 1, t), it(e, t));
  }
  function Ie(e, t, n) {
    if (e.tag === 3) Qu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Qu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Gn(n, e), e = du(t, e, 1), t = rn(t, e, 1), e = Je(), t !== null && (ar(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function kf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (Ue === 4 || Ue === 3 && (Qe & 130023424) === Qe && 500 > Fe() - Mo ? Nn(e, 0) : Lo |= n), it(e, t);
  }
  function Ku(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qr, qr <<= 1, (qr & 130023424) === 0 && (qr = 4194304)));
    var n = Je();
    e = bt(e, t), e !== null && (ar(e, t, n), it(e, n));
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
    if (e !== null) if (e.memoizedProps !== t.pendingProps || tt.current) rt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return rt = !1, cf(e, t, n);
      rt = (e.flags & 131072) !== 0;
    }
    else rt = !1, Te && (t.flags & 1048576) !== 0 && _a(t, wl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Il(e, t), e = t.pendingProps;
        var l = Un(t, Ye.current);
        Kn(t, n), l = ao(null, t, r, e, l, n);
        var i = uo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, nt(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, to(t), l.updater = Dl, t.stateNode = l, l._reactInternals = t, go(t, r, e, n), t = wo(null, t, r, !0, i, n)) : (t.tag = 0, Te && i && Wi(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Il(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Ef(r), e = Et(r, e), l) {
            case 0:
              t = xo(null, t, r, e, n);
              break e;
            case 1:
              t = wu(null, t, r, e, n);
              break e;
            case 11:
              t = mu(null, t, r, e, n);
              break e;
            case 14:
              t = gu(null, t, r, Et(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), wu(e, t, r, l, n);
      case 3:
        e: {
          if (ku(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Fa(e, t), Cl(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Gn(Error(s(423)), t), t = Su(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Gn(Error(s(424)), t), t = Su(e, t, r, n, l);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), at = t, Te = !0, Nt = null, n = Ra(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Vn(), r === l) {
              t = Ht(e, t, n);
              break e;
            }
            qe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Oa(t), e === null && Yi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, Oi(r, l) ? a = null : i !== null && Oi(r, i) && (t.flags |= 32), xu(e, t), qe(e, t, a, n), t.child;
      case 6:
        return e === null && Yi(t), null;
      case 13:
        return ju(e, t, n);
      case 4:
        return no(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Wn(t, null, r, n) : qe(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), mu(e, t, r, l, n);
      case 7:
        return qe(e, t, t.pendingProps, n), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, a = l.value, je(jl, r._currentValue), r._currentValue = a, i !== null) if (jt(i.value, a)) {
            if (i.children === l.children && !tt.current) {
              t = Ht(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var d = i.dependencies;
            if (d !== null) {
              a = i.child;
              for (var p = d.firstContext; p !== null; ) {
                if (p.context === r) {
                  if (i.tag === 1) {
                    p = Ut(-1, n & -n), p.tag = 2;
                    var C = i.updateQueue;
                    if (C !== null) {
                      C = C.shared;
                      var R = C.pending;
                      R === null ? p.next = p : (p.next = R.next, R.next = p), C.pending = p;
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
            } else if (i.tag === 10) a = i.type === t.type ? null : i.child;
            else if (i.tag === 18) {
              if (a = i.return, a === null) throw Error(s(341));
              a.lanes |= n, d = a.alternate, d !== null && (d.lanes |= n), Ji(a, n, t), a = i.sibling;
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
          qe(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, Kn(t, n), l = gt(l), r = r(l), t.flags |= 1, qe(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Et(r, t.pendingProps), l = Et(r.type, l), gu(e, t, r, l, n);
      case 15:
        return vu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Il(e, t), t.tag = 1, nt(r) ? (e = !0, vl(t)) : e = !1, Kn(t, n), au(t, r, l), go(t, r, l, n), wo(null, t, r, !0, e, n);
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
  function xt(e, t, n, r) {
    return new Nf(e, t, n, r);
  }
  function bo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ef(e) {
    if (typeof e == "function") return bo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === fe) return 11;
      if (e === Oe) return 14;
    }
    return 2;
  }
  function cn(e, t) {
    var n = e.alternate;
    return n === null ? (n = xt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ql(e, t, n, r, l, i) {
    var a = 2;
    if (r = e, typeof e == "function") bo(e) && (a = 1);
    else if (typeof e == "string") a = 5;
    else e: switch (e) {
      case ae:
        return Cn(n.children, l, i, t);
      case Re:
        a = 8, l |= 8;
        break;
      case oe:
        return e = xt(12, n, t, l | 2), e.elementType = oe, e.lanes = i, e;
      case ie:
        return e = xt(13, n, t, l), e.elementType = ie, e.lanes = i, e;
      case ge:
        return e = xt(19, n, t, l), e.elementType = ge, e.lanes = i, e;
      case ye:
        return Kl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case A:
            a = 10;
            break e;
          case K:
            a = 9;
            break e;
          case fe:
            a = 11;
            break e;
          case Oe:
            a = 14;
            break e;
          case ze:
            a = 16, r = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = xt(a, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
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
  function Ho(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Cf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = hi(0), this.expirationTimes = hi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Bo(e, t, n, r, l, i, a, d, p) {
    return e = new Cf(e, t, n, d, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = xt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, to(i), e;
  }
  function _f(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: he, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Xu(e) {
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
      if (nt(n)) return Na(e, n, t);
    }
    return t;
  }
  function Zu(e, t, n, r, l, i, a, d, p) {
    return e = Bo(n, r, !0, e, l, i, a, d, p), e.context = Xu(null), n = e.current, r = Je(), l = an(n), i = Ut(r, l), i.callback = t ?? null, rn(n, i, l), e.current.lanes = l, ar(e, l, r), it(e, r), e;
  }
  function Yl(e, t, n, r) {
    var l = t.current, i = Je(), a = an(l);
    return n = Xu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ut(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, a), e !== null && (zt(e, l, a, i), El(e, l, a)), a;
  }
  function Gl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function qu(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Vo(e, t) {
    qu(e, t), (e = e.alternate) && qu(e, t);
  }
  function zf() {
    return null;
  }
  var Ju = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Wo(e) {
    this._internalRoot = e;
  }
  Xl.prototype.render = Wo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Yl(e, t, null, null);
  }, Xl.prototype.unmount = Wo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      jn(function() {
        Yl(null, e, null, null);
      }), t[Ft] = null;
    }
  };
  function Xl(e) {
    this._internalRoot = e;
  }
  Xl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Fs();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gt.length && t !== 0 && t < Gt[n].priority; n++) ;
      Gt.splice(n, 0, e), n === 0 && Os(e);
    }
  };
  function Qo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function ec() {
  }
  function Tf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var C = Gl(a);
          i.call(C);
        };
      }
      var a = Zu(t, r, e, 0, null, !1, !1, "", ec);
      return e._reactRootContainer = a, e[Ft] = a.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(), a;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var C = Gl(p);
        d.call(C);
      };
    }
    var p = Bo(e, 0, !1, null, null, !1, !1, "", ec);
    return e._reactRootContainer = p, e[Ft] = p.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(function() {
      Yl(t, p, n, r);
    }), p;
  }
  function ql(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var a = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var p = Gl(a);
          d.call(p);
        };
      }
      Yl(t, a, e, l);
    } else a = Tf(n, t, e, l, r);
    return Gl(a);
  }
  Rs = function(e) {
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
            zt(r, e, 1, l);
          }
        }), Vo(e, 1);
    }
  }, gi = function(e) {
    if (e.tag === 13) {
      var t = bt(e, 134217728);
      if (t !== null) {
        var n = Je();
        zt(t, e, 134217728, n);
      }
      Vo(e, 134217728);
    }
  }, Is = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = bt(e, t);
      if (n !== null) {
        var r = Je();
        zt(n, e, t, r);
      }
      Vo(e, t);
    }
  }, Fs = function() {
    return xe;
  }, $s = function(e, t) {
    var n = xe;
    try {
      return xe = e, t();
    } finally {
      xe = n;
    }
  }, ai = function(e, t, n) {
    switch (t) {
      case "input":
        if (de(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = ml(r);
              if (!l) throw Error(s(90));
              Wt(r), de(r, l);
            }
          }
        }
        break;
      case "textarea":
        fs(e, n);
        break;
      case "select":
        t = n.value, t != null && Tn(e, !!n.multiple, t, !1);
    }
  }, ks = $o, Ss = jn;
  var Pf = { usingClientEntryPoint: !1, Events: [Er, On, ml, xs, ws, $o] }, Or = { findFiberByHostInstance: mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Lf = { bundleType: Or.bundleType, version: Or.version, rendererPackageName: Or.rendererPackageName, rendererConfig: Or.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: we.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Cs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Or.findFiberByHostInstance || zf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Jl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jl.isDisabled && Jl.supportsFiber) try {
      Xr = Jl.inject(Lf), Pt = Jl;
    } catch {
    }
  }
  return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pf, ot.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Qo(t)) throw Error(s(200));
    return _f(e, t, null, n);
  }, ot.createRoot = function(e, t) {
    if (!Qo(e)) throw Error(s(299));
    var n = !1, r = "", l = Ju;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Bo(e, 1, !1, null, null, n, !1, r, l), e[Ft] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Wo(t);
  }, ot.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Cs(t), e = e === null ? null : e.stateNode, e;
  }, ot.flushSync = function(e) {
    return jn(e);
  }, ot.hydrate = function(e, t, n) {
    if (!Zl(t)) throw Error(s(200));
    return ql(null, e, t, !0, n);
  }, ot.hydrateRoot = function(e, t, n) {
    if (!Qo(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = Ju;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = Zu(t, null, e, 1, n ?? null, l, !1, i, a), e[Ft] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
var ac;
function Uf() {
  if (ac) return Go.exports;
  ac = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), Go.exports = bf(), Go.exports;
}
var uc;
function Hf() {
  if (uc) return ei;
  uc = 1;
  var u = Uf();
  return ei.createRoot = u.createRoot, ei.hydrateRoot = u.hydrateRoot, ei;
}
var Bf = Hf();
const Vf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}', ts = (u) => `faith.hub.${u}`, jc = (u) => {
  if (u)
    try {
      return localStorage.getItem(ts(u)) || void 0;
    } catch {
      return;
    }
};
function is(u, c) {
  try {
    c ? localStorage.setItem(ts(u), c) : localStorage.removeItem(ts(u));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: u } }));
}
const Nc = (u) => `faith.device.${u}`, Wf = (u) => {
  if (u)
    try {
      return localStorage.getItem(Nc(u)) || void 0;
    } catch {
      return;
    }
};
function Qf(u, c) {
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
      const h = u();
      if (!h) throw new Error("Home Assistant isn't ready yet.");
      const v = jc(c.screen), j = Wf(c.screen);
      try {
        return await h.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...v ? { hub_session: v } : {}, ...j ? { device_token: j } : {} } });
      } catch (E) {
        throw new Error((E == null ? void 0 : E.message) || (E == null ? void 0 : E.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Hr = (1 + Math.sqrt(5)) / 2, dt = Math.PI * 2, ns = (() => {
  const u = Math.hypot(1, Hr), c = [];
  for (const s of [-1, 1]) for (const x of [-Hr, Hr]) c.push([0, s / u, x / u], [s / u, x / u, 0], [x / u, 0, s / u]);
  return c;
})(), Yf = (u, c) => (u[0] - c[0]) ** 2 + (u[1] - c[1]) ** 2 + (u[2] - c[2]) ** 2, Gf = 4 / (1 + Hr * Hr), os = [];
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) Math.abs(Yf(ns[u], ns[c]) - Gf) < 0.01 && os.push([u, c]);
const Ec = [], qo = (u, c) => os.some(([s, x]) => s === u && x === c || s === c && x === u);
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) qo(u, c) && qo(c, s) && qo(u, s) && Ec.push([u, c, s]);
const Br = 7, fn = (u) => {
  const c = Math.sin(u * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, cc = Array.from({ length: Br }, (u, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * fn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * fn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => dt * fn(c * 9 + s + 6)),
  flap: dt * fn(c * 3 + 100)
})), Cc = -1, Vr = [];
for (let u = 0; u < Br; u++) Vr.push({ a: Cc, b: u, kind: "core", seed: fn(u + 40) });
for (let u = 0; u < Br; u++) Vr.push({ a: u, b: (u + 1) % Br, kind: "bee", seed: fn(u + 60) });
for (const [u, c] of [[0, 3], [2, 5], [4, 6]]) Vr.push({ a: u, b: c, kind: "bee", seed: fn(u * 7 + c) });
for (const [u, c] of [[1, 0], [3, 7], [5, 10]]) Vr.push({ a: u, b: c, kind: "shell", seed: fn(u + c * 3) });
const Xf = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], dc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u, c * h - s * v, c * v + s * h];
}, fc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u * h + s * v, c, -u * v + s * h];
}, pc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u * h - c * v, u * v + c * h, s];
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
}, _e = (u, c) => `rgba(${u[0]},${u[1]},${u[2]},${Math.max(0, Math.min(1, c))})`, ti = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class qf {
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
    const { ctx: c, w: s, h: x } = this, h = Zf[this.opts.tone], v = s / 2, j = x / 2, E = Math.min(s, x) / 2 / 1.86, y = 5, _ = this.level(), S = this.acc.spin, L = 0.38 + 0.12 * Math.sin(this.t * 0.31), D = 0.08 * Math.sin(this.t * 0.23), m = (N) => dc(pc(fc(N, S), D), L), b = (N) => {
      const P = y / (y - N[2]);
      return { x: v + N[0] * E * P, y: j - N[1] * E * P, z: N[2], s: P };
    }, W = (N) => (N + 1) / 2;
    c.clearRect(0, 0, s, x);
    const X = this.cur.glow + _ * 0.5, ve = c.createRadialGradient(v, j, 0, v, j, E * 1.6);
    ve.addColorStop(0, _e(h.glow, 0.26 * X)), ve.addColorStop(0.45, _e(h.glow, 0.1 * X)), ve.addColorStop(1, _e(h.glow, 0)), c.fillStyle = ve, c.fillRect(0, 0, s, x);
    const ke = [], Pe = [], we = [];
    Xf.forEach((N, P) => {
      const f = N.phase + this.acc.rings * N.precess, T = (Z, le = N.r) => fc(pc(dc([Math.cos(Z) * le, 0, Math.sin(Z) * le], N.tiltX), N.tiltZ), f), H = 96, q = [];
      let te = b(T(0));
      for (let Z = 1; Z <= H; Z++) {
        const le = T(Z / H * dt), Ne = b(le);
        q.push({ a: te, b: Ne, z: (te.z + Ne.z) / 2, wd: N.width }), te = Ne;
      }
      ke.push(q);
      const ne = [], ue = this.acc.rings * 0.35 * (P ? -1 : 1);
      for (let Z = 0; Z < N.ticks; Z++) {
        const le = Z / N.ticks * dt + ue, Ne = Z % 3 === 0 ? 0.07 : 0.035, et = b(T(le, N.r - Ne)), Wt = b(T(le, N.r + Ne));
        ne.push({ a: et, b: Wt, z: (et.z + Wt.z) / 2 });
      }
      if (Pe.push(ne), P === 0) for (const Z of [0, Math.PI]) we.push(b(T(ue * 1.6 + Z)));
      else we.push(b(T(-ue * 1.2 + 1)));
    });
    const De = (N) => {
      c.lineCap = "round", ke.forEach((P) => {
        for (const f of P) {
          if (f.z >= 0 !== N) continue;
          const T = W(f.z);
          c.strokeStyle = `rgb(${h.ringLo.map((H, q) => Math.round(H + (h.ringHi[q] - H) * T)).join(",")})`, c.globalAlpha = N ? 1 : 0.55, c.lineWidth = Math.max(this.dpr * 1.2, E * f.wd * f.a.s), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke();
        }
      }), c.lineWidth = E * 8e-3;
      for (const P of Pe) for (const f of P)
        f.z >= 0 === N && (c.strokeStyle = _e(h.ringHi, (N ? 0.9 : 0.35) * (0.4 + 0.6 * W(f.z))), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke());
      for (const P of we) {
        if (P.z >= 0 !== N) continue;
        c.globalAlpha = N ? 1 : 0.5;
        const f = E * 0.034 * P.s, T = c.createRadialGradient(P.x - f * 0.3, P.y - f * 0.3, f * 0.1, P.x, P.y, f);
        T.addColorStop(0, _e(h.spark, 1)), T.addColorStop(1, _e(h.ringLo, 1)), c.fillStyle = T, c.beginPath(), c.arc(P.x, P.y, f, 0, dt), c.fill();
      }
      c.globalAlpha = 1;
    };
    De(!1);
    const he = ns.map(m), ae = he.map(b), Re = (N) => {
      for (const [P, f] of os) {
        const T = (he[P][2] + he[f][2]) / 2;
        T >= -0.05 === N && (c.strokeStyle = N ? _e(h.edge, 0.55 + 0.45 * W(T)) : _e(h.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (N ? 1 : 0.6), E * (N ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(ae[P].x, ae[P].y), c.lineTo(ae[f].x, ae[f].y), c.stroke());
      }
    };
    Re(!1);
    const oe = 1 - this.cur.gather, A = cc.map((N) => {
      const P = (H) => [N.a[0] * Math.sin(N.w[0] * H + N.p[0]) * oe, N.a[1] * Math.sin(N.w[1] * H + N.p[1]) * oe, N.a[2] * Math.cos(N.w[2] * H + N.p[2]) * oe], f = m(P(this.acc.bees)), T = b(m(P(this.acc.bees + 0.05)));
      return { v: f, p: b(f), next: T };
    }), K = b([0, 0, 0]), fe = (N, P, f) => f === "a" && N === Cc ? K : P === "shell" && f === "b" ? ae[N] : A[N].p, ie = Vr.map((N) => ({ l: N, A: fe(N.a, N.kind, "a"), B: fe(N.b, N.kind, "b") })), ge = (N, P) => {
      const f = Math.hypot(P.x - N.x, P.y - N.y);
      return { mx: (N.x + P.x) / 2, my: (N.y + P.y) / 2 + f * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: N, A: P, B: f } of ie) {
      const { mx: T, my: H } = ge(P, f), q = (P.z + f.z) / 2;
      c.strokeStyle = _e(h.thread, (N.kind === "core" ? 0.6 : N.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * W(q))), c.lineWidth = Math.max(this.dpr * 0.6, E * (N.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(P.x, P.y), c.quadraticCurveTo(T, H, f.x, f.y), c.stroke();
    }
    for (const { l: N, A: P, B: f } of ie) {
      if (N.kind === "shell") continue;
      const T = this.cur.sparks;
      if (N.seed > T + 0.15) continue;
      const H = (this.acc.sparks * (0.6 + N.seed) + N.seed * 7) % 1, { mx: q, my: te } = ge(P, f), ne = 1 - H, ue = ne * ne * P.x + 2 * ne * H * q + H * H * f.x, Z = ne * ne * P.y + 2 * ne * H * te + H * H * f.y, le = E * 0.018 * (0.6 + T * 0.6), Ne = Math.sin(H * Math.PI), et = c.createRadialGradient(ue, Z, 0, ue, Z, le * 2.4);
      et.addColorStop(0, _e(h.spark, 0.95 * Ne)), et.addColorStop(1, _e(h.spark, 0)), c.fillStyle = et, c.beginPath(), c.arc(ue, Z, le * 2.4, 0, dt), c.fill();
    }
    const Oe = E * (0.085 + 0.035 * _ + 0.01 * Math.sin(this.t * 2)), ze = c.createRadialGradient(K.x, K.y, 0, K.x, K.y, Oe * 3.2);
    ze.addColorStop(0, _e(h.core, 0.55 * X)), ze.addColorStop(1, _e(h.core, 0)), c.fillStyle = ze, c.beginPath(), c.arc(K.x, K.y, Oe * 3.2, 0, dt), c.fill(), this.hex(K.x, K.y, Oe, this.acc.spin * 0.5, h);
    const ye = A.map((N, P) => P).sort((N, P) => A[N].v[2] - A[P].v[2]);
    for (const N of ye) {
      const P = A[N];
      let T = Math.atan2(P.next.y - P.p.y, P.next.x - P.p.x) - this.heading[N];
      T = ((T + Math.PI) % dt + dt) % dt - Math.PI, this.heading[N] += this.opts.still ? T : T * 0.15;
      const H = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + cc[N].flap));
      this.bee(P.p.x, P.p.y, E * 0.15 * P.p.s, this.heading[N], H, 0.55 + 0.45 * W(P.v[2]), h);
    }
    const O = [-0.4, 0.6, 0.7];
    for (const [N, P, f] of Ec) {
      const T = he[N], H = he[P], q = he[f], te = [(T[0] + H[0] + q[0]) / 3, (T[1] + H[1] + q[1]) / 3, (T[2] + H[2] + q[2]) / 3];
      if (te[2] <= 0) continue;
      const ne = Math.max(0, (te[0] * O[0] + te[1] * O[1] + te[2] * O[2]) / Math.hypot(...te));
      c.fillStyle = _e(h.face, 0.03 + 0.07 * ne * ne), c.beginPath(), c.moveTo(ae[N].x, ae[N].y), c.lineTo(ae[P].x, ae[P].y), c.lineTo(ae[f].x, ae[f].y), c.closePath(), c.fill();
    }
    Re(!0);
    for (let N = 0; N < 12; N++)
      he[N][2] < -0.05 || (c.fillStyle = _e(h.edge, 0.6 + 0.4 * W(he[N][2])), c.beginPath(), c.arc(ae[N].x, ae[N].y, E * 0.02 * ae[N].s, 0, dt), c.fill());
    De(!0);
  }
  hex(c, s, x, h, v) {
    const { ctx: j } = this, E = Array.from({ length: 6 }, (y, _) => [c + x * Math.cos(h + _ * dt / 6), s + x * Math.sin(h + _ * dt / 6)]);
    for (let y = 0; y < 6; y++) {
      const [_, S] = E[y], [L, D] = E[(y + 1) % 6];
      j.fillStyle = _e(v.bee[y % 3], 1), j.beginPath(), j.moveTo(c, s), j.lineTo(_, S), j.lineTo(L, D), j.closePath(), j.fill();
    }
    j.strokeStyle = _e(v.spark, 0.9), j.lineWidth = x * 0.12, j.beginPath(), E.forEach(([y, _], S) => S ? j.lineTo(y, _) : j.moveTo(y, _)), j.closePath(), j.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(c, s, x, h, v, j, E) {
    const { ctx: y } = this;
    y.save(), y.translate(c, s), y.rotate(h), y.scale(x, x), y.globalAlpha = j;
    const _ = (D) => {
      y.beginPath(), D.forEach(([m, b], W) => W ? y.lineTo(m, b) : y.moveTo(m, b)), y.closePath();
    };
    y.fillStyle = _e(E.head, 1), _([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), y.fill();
    const S = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], L = [-0.3, 0];
    for (let D = 0; D < S.length; D++)
      y.fillStyle = _e(E.bee[D % 3], 1), _([L, S[D], S[(D + 1) % S.length]]), y.fill();
    y.save(), _(S), y.clip(), y.fillStyle = _e(E.stripe, 0.92), _([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), y.fill(), _([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), y.fill(), y.restore(), y.fillStyle = _e(E.head, 1), _([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), y.fill(), y.fillStyle = _e(E.bee[1], 0.9), _([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), y.fill(), _([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), y.fill(), y.strokeStyle = _e(E.head, 1), y.lineWidth = 0.06, y.lineCap = "round", y.beginPath(), y.moveTo(0.9, -0.1), y.lineTo(1.08, -0.2), y.lineTo(1.2, -0.4), y.moveTo(0.9, 0.1), y.lineTo(1.08, 0.2), y.lineTo(1.2, 0.4), y.stroke();
    for (const D of [-1, 1]) {
      const m = D * v, b = [[0.22, 0.16 * D], [0.05, 1.08 * m], [-0.5, 0.92 * m], [-0.22, 0.24 * D]];
      y.fillStyle = _e(E.wing, 0.38), _(b), y.fill(), y.strokeStyle = _e(E.bee[1], 0.85), y.lineWidth = 0.04, y.stroke(), y.beginPath(), y.moveTo(0.05, 0.2 * D), y.lineTo(-0.22, 0.95 * m), y.stroke();
    }
    y.restore();
  }
}
const hc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function _c({ size: u = 160, state: c = "idle", level: s, tone: x = "dark", still: h, className: v }) {
  const j = I.useRef(null), E = I.useRef();
  return I.useEffect(() => (E.current = new qf(j.current, { state: c, level: s, tone: x, still: h ?? hc() }), () => {
    var y;
    return (y = E.current) == null ? void 0 : y.destroy();
  }), []), I.useEffect(() => {
    var y;
    (y = E.current) == null || y.set({ state: c, level: s, tone: x, still: h ?? hc() });
  }, [c, s, x, h]), /* @__PURE__ */ o.jsx("canvas", { ref: j, className: v, style: { width: u, height: u, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const mc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], gc = (u) => String(u).padStart(2, "0"), Tt = (u) => `${u.getFullYear()}-${gc(u.getMonth() + 1)}-${gc(u.getDate())}`, Vt = (u) => /* @__PURE__ */ new Date(`${u}T00:00:00`), pn = (u, c) => {
  const s = new Date(u);
  return s.setDate(s.getDate() + c), s;
}, wt = (u) => /^\d{4}-\d{2}-\d{2}$/.test(u) ? Vt(u) : new Date(u), zn = (u) => u.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), vc = (u, c) => pn(u, -((u.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function Jf(u, c, s) {
  const x = Vt(c);
  return u === "day" ? { start: c, days: 1 } : u === "week" ? { start: Tt(vc(x, s)), days: 7 } : { start: Tt(vc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function Jo(u, c) {
  const s = wt(u.start), x = wt(u.end), h = pn(c, 1);
  return u.all_day ? s < h && x > c : s < h && (x > c || s >= c);
}
const yc = (u, c, s, x) => {
  const h = Vt(c), v = pn(h, s - 1);
  if (u === "day") return h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (u === "month") return Vt(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const j = h.getMonth() === v.getMonth();
  return `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${v.toLocaleDateString([], j ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, ep = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, tp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function np({ api: u, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, h] = I.useState(/* @__PURE__ */ new Date()), v = Tt(x), [j, E] = I.useState(s), [y, _] = I.useState(v), [S, L] = I.useState(c.week_starts === "monday" ? "monday" : "sunday"), D = Jf(j, y, S), { data: m, err: b, load: W } = Wr(u, "/api/ha/wall", D, 6e4), [X, ve] = I.useState([]), [ke, Pe] = I.useState(null), [we, De] = I.useState(!1), [he, ae] = I.useState(!1), [Re, oe] = I.useState(!1), [A, K] = I.useState(null), [fe, ie] = I.useState(!1), [ge, Oe] = I.useState(""), ze = I.useRef(Date.now());
  I.useEffect(() => {
    const z = setInterval(() => h(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(z);
  }, []), I.useEffect(() => {
    m && m.week_starts !== S && L(m.week_starts);
  }, [m == null ? void 0 : m.week_starts]), I.useEffect(() => {
    if (we || ke || he || Re || A) {
      ze.current = Date.now();
      return;
    }
    const z = Date.now() - ze.current;
    z > 12e4 && (j !== s || y !== v || X.length) && (E(s), _(v), ve([])), m != null && m.photos.enabled && !fe && z > m.photos.after_minutes * 6e4 && ie(!0);
  }, [x]);
  const ye = (z, U) => u.call("/api/ha/wall/zone", { phase: z, chore: U.chore, minutes: U.minutes, ...U.person ? { person: U.person.id } : {} }).then((ce) => {
    ce != null && ce.note && Oe(ce.note);
  }).catch((ce) => Oe(ft(ce.message)));
  I.useEffect(() => {
    if (!A || A.over) return;
    const z = setInterval(() => {
      Date.now() >= A.ends && (K((U) => U && { ...U, over: !0 }), ye("end", A));
    }, 500);
    return () => clearInterval(z);
  }, [A]);
  const O = (z) => u.call("/api/ha/wall/note", z).then(() => (W(), "")).catch((U) => ft(U.message)), N = I.useMemo(() => {
    const z = /* @__PURE__ */ new Map();
    return ((m == null ? void 0 : m.people) ?? []).forEach((U, ce) => z.set(U.id, U.color || mc[ce % mc.length])), z;
  }, [m == null ? void 0 : m.people]), P = (z) => m == null ? void 0 : m.people.find((U) => U.id === z), f = (z) => {
    var U;
    return (z.people.length ? N.get(z.people[0]) : (U = m == null ? void 0 : m.calendars.find((ce) => ce.entity === z.calendar)) == null ? void 0 : U.color) || "var(--fc-accent)";
  }, T = (z) => !X.length || z.people.some((U) => X.includes(U)) || X.includes("") && !z.people.length, H = ((m == null ? void 0 : m.events) ?? []).filter(T), q = (z) => {
    const U = Vt(y);
    _(Tt(j === "day" ? pn(U, z) : j === "week" ? pn(U, 7 * z) : new Date(U.getFullYear(), U.getMonth() + z, 1)));
  }, te = Array.from({ length: D.days }, (z, U) => pn(Vt(D.start), U)), ne = (z) => (m == null ? void 0 : m.meals.find((U) => U.date === z && /dinner|supper/i.test(U.meal))) ?? (m == null ? void 0 : m.meals.find((U) => U.date === z)), ue = ({ e: z, compact: U }) => /* @__PURE__ */ o.jsxs(
    "button",
    {
      className: `ev ${z.all_day ? "allday" : ""} ${U ? "compact" : ""}`,
      style: { "--c": f(z), ...z.all_day && rs(f(z)) ? { color: rs(f(z)), textShadow: "none" } : {} },
      onClick: () => Pe(z),
      "aria-label": `${z.title}, ${z.all_day ? "all day" : zn(wt(z.start))}${z.people.length ? `, ${z.people.map((ce) => {
        var Se;
        return ((Se = P(ce)) == null ? void 0 : Se.name) ?? ce;
      }).join(" and ")}` : ""}`,
      children: [
        !z.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: zn(wt(z.start)) }),
        /* @__PURE__ */ o.jsx("span", { className: "n", children: z.title }),
        !U && z.people.length > 1 && /* @__PURE__ */ o.jsx("span", { className: "who", children: z.people.slice(0, 3).map((ce) => P(ce) && /* @__PURE__ */ o.jsx(kt, { p: { ...P(ce), color: N.get(ce) }, size: 18 }, ce)) })
      ]
    }
  );
  let Z;
  if (!m) Z = /* @__PURE__ */ o.jsx("div", { className: "empty", role: "status", children: b ? "" : "Loading the calendar…" });
  else if (!m.calendars.length) Z = /* @__PURE__ */ o.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ o.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (j === "month") {
    const z = Vt(y).getMonth();
    Z = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": yc(j, D.start, D.days, y), children: [
      te.slice(0, 7).map((U) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: U.toLocaleDateString([], { weekday: "short" }) }, `h${U.getDay()}`)),
      te.map((U) => {
        const ce = Tt(U), Se = H.filter((de) => Jo(de, U));
        return /* @__PURE__ */ o.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${ce === v ? "today" : ""} ${U.getMonth() !== z ? "other" : ""}`,
            onClick: () => {
              _(ce), E("day");
            },
            "aria-label": `${U.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${Se.length ? `${Se.length} event${Se.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ o.jsx("span", { className: "num", children: U.getDate() }),
              Se.slice(0, 3).map((de) => /* @__PURE__ */ o.jsxs("span", { className: "mev", style: { "--c": f(de) }, children: [
                !de.all_day && /* @__PURE__ */ o.jsx("b", { children: zn(wt(de.start)) }),
                " ",
                de.title
              ] }, de.id)),
              Se.length > 3 && /* @__PURE__ */ o.jsxs("span", { className: "more", children: [
                "+",
                Se.length - 3,
                " more"
              ] })
            ]
          },
          ce
        );
      })
    ] });
  } else if (j === "day") {
    const z = te[0], U = H.filter((de) => Jo(de, z)), ce = [...m.people.filter((de) => U.some((pt) => pt.people.includes(de.id))).map((de) => ({ id: de.id, p: de })), ...U.some((de) => !de.people.length) ? [{ id: "", p: null }] : []], Se = ne(Tt(z));
    Z = /* @__PURE__ */ o.jsxs("div", { className: "dayview", children: [
      !U.length && /* @__PURE__ */ o.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Tt(z) === v ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ o.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "dcols", style: { "--n": Math.max(1, ce.length) }, children: ce.map(({ id: de, p: pt }) => /* @__PURE__ */ o.jsxs("section", { className: "dcol", "aria-label": pt ? pt.name : "Everyone", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          pt ? /* @__PURE__ */ o.jsx(kt, { p: { ...pt, color: N.get(pt.id) }, size: 30 }) : /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }),
          pt ? pt.name : "Everyone"
        ] }),
        U.filter((It) => de ? It.people.includes(de) : !It.people.length).map((It) => /* @__PURE__ */ o.jsx(ue, { e: It }, It.id))
      ] }, de || "family")) }),
      Se && /* @__PURE__ */ o.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ o.jsx("span", { className: "label", children: Se.meal }),
        /* @__PURE__ */ o.jsx("span", { className: "what", children: Se.what })
      ] })
    ] });
  } else
    Z = /* @__PURE__ */ o.jsx("div", { className: "week", children: te.map((z) => {
      const U = Tt(z), ce = H.filter((de) => Jo(de, z)), Se = ne(U);
      return /* @__PURE__ */ o.jsxs("section", { className: `col ${U === v ? "today" : ""} ${U < v ? "past" : ""}`, "aria-label": z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ o.jsxs("button", { className: "dhead", onClick: () => {
          _(U), E("day");
        }, "aria-label": `Open ${z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ o.jsx("span", { className: "wd", children: z.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ o.jsx("span", { className: "dn", children: z.getDate() })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "evs", children: [
          ce.map((de) => /* @__PURE__ */ o.jsx(ue, { e: de }, de.id)),
          !ce.length && /* @__PURE__ */ o.jsx("span", { className: "free", children: "Free" })
        ] }),
        Se && /* @__PURE__ */ o.jsxs("div", { className: "meal", title: `${Se.meal}: ${Se.what}`, children: [
          /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ o.jsx("span", { children: Se.what })
        ] })
      ] }, U);
    }) });
  const le = ((m == null ? void 0 : m.events) ?? []).filter(T).filter((z) => !z.all_day && wt(z.start) > x && Tt(wt(z.start)) === v)[0], Ne = ne(v), et = m != null && m.chores ? [
    ...m.people.filter((z) => m.chores.some((U) => U.people.includes(z.id)) || z.points !== void 0).map((z) => ({ p: z, list: m.chores.filter((U) => U.people.includes(z.id)) })),
    ...m.chores.some((z) => !z.people.length) ? [{ p: null, list: m.chores.filter((z) => !z.people.length) }] : []
  ] : [], Wt = le ? Math.round((wt(le.start).getTime() - x.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    ze.current = Date.now();
  }, onKeyDown: () => {
    ze.current = Date.now();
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
        /* @__PURE__ */ o.jsx("ha-icon", { icon: tp[m.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ o.jsxs("span", { className: "deg", children: [
          m.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "cond", children: [
          ep[m.weather.condition] ?? m.weather.condition,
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
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Previous ${j}`, onClick: () => q(-1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ o.jsx("button", { onClick: () => {
          _(v);
        }, disabled: y === v && j !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${j}`, onClick: () => q(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: yc(j, D.start, D.days, y) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((z) => /* @__PURE__ */ o.jsx("button", { "aria-pressed": j === z, onClick: () => E(z), children: z[0].toUpperCase() + z.slice(1) }, z)) }),
      m && m.people.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !X.length, onClick: () => ve([]), children: "Everyone" }),
        m.people.map((z) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": X.includes(z.id), onClick: () => ve((U) => U.includes(z.id) ? U.filter((ce) => ce !== z.id) : [...U, z.id]), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: N.get(z.id) }, size: 26 }),
          z.name
        ] }, z.id))
      ] }),
      (m == null ? void 0 : m.can_add) && /* @__PURE__ */ o.jsxs("button", { className: "primary add", onClick: () => De(!0), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (b || !!(m != null && m.errors.length)) && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: b ? ft(b) : `Some of the calendar didn't load: ${m.errors.join("; ")}` }),
    (m == null ? void 0 : m.hub) && /* @__PURE__ */ o.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
        m.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => as(u).then(W), children: "Sign out" })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ o.jsx("main", { className: "cal", children: Z }),
      /* @__PURE__ */ o.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        Ne && /* @__PURE__ */ o.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ o.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            Ne.what
          ] })
        ] }),
        le && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Wt < 60 ? `in ${Wt} min` : `at ${zn(wt(le.start))}`
          ] }),
          /* @__PURE__ */ o.jsx("button", { className: "next", onClick: () => Pe(le), style: { "--c": f(le) }, children: le.title })
        ] }),
        et.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => oe(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ o.jsx("ul", { className: "chores", children: et.map(({ p: z, list: U }) => {
            const ce = U.filter((de) => de.done).length, Se = U.filter((de) => !de.done);
            return /* @__PURE__ */ o.jsxs("li", { children: [
              z ? /* @__PURE__ */ o.jsx(xc, { c: N.get(z.id), done: ce, total: U.length, children: /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: N.get(z.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(xc, { c: "var(--fc-accent)", done: ce, total: U.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "nm", children: [
                  z ? z.name : "Anyone",
                  " ",
                  /* @__PURE__ */ o.jsx("span", { className: "meta", children: U.length ? `${ce} of ${U.length}` : "no chores" })
                ] }),
                Se.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "meta left", children: [
                  Se.slice(0, 2).map((de) => de.title).join(" · "),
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
        (m == null ? void 0 : m.notes) && /* @__PURE__ */ o.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => ae(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !m.notes.length && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ o.jsx("ul", { className: "stickies", children: m.notes.map((z) => /* @__PURE__ */ o.jsxs("li", { style: { "--c": z.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              z.text,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                z.by
              ] })
            ] }),
            /* @__PURE__ */ o.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${z.text}`, onClick: () => O({ done: z.id }).then(Oe), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, z.id)) })
        ] }),
        !!(m != null && m.countdowns.length) && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ o.jsx("ul", { className: "counts", children: m.countdowns.slice(0, 4).map((z) => /* @__PURE__ */ o.jsxs("li", { children: [
            /* @__PURE__ */ o.jsxs("span", { className: "days", style: { "--c": z.people[0] ? N.get(z.people[0]) : "var(--fc-accent)" }, children: [
              z.days === 0 ? "Today" : z.days,
              z.days > 0 && /* @__PURE__ */ o.jsx("small", { children: z.days === 1 ? "day" : "days" })
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              z.title,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                Vt(z.date).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })
              ] })
            ] })
          ] }, z.title + z.date)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: ge }),
    ge && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", onClick: () => Oe(""), children: ge }),
    he && /* @__PURE__ */ o.jsx(ip, { onSave: (z) => O({ text: z }), onClose: () => ae(!1) }),
    Re && m && /* @__PURE__ */ o.jsx(op, { data: m, color: N, onStart: (z) => {
      oe(!1), K(z), ye("start", z);
    }, onClose: () => oe(!1) }),
    A && /* @__PURE__ */ o.jsx(
      sp,
      {
        z: A,
        c: A.person ? N.get(A.person.id) : "var(--fc-accent)",
        now: x,
        onDone: () => {
          A.over || ye("end", A), K(null);
        },
        onStop: () => {
          ye("stop", A), K(null);
        }
      }
    ),
    fe && m && !A && /* @__PURE__ */ o.jsx(ap, { api: u, seconds: m.photos.seconds, now: x, next: le, onWake: () => {
      ze.current = Date.now(), ie(!1);
    } }),
    ke && /* @__PURE__ */ o.jsx(rp, { e: ke, color: f(ke), who: ke.people.map((z) => P(z)).filter(Boolean).map((z) => ({ ...z, color: N.get(z.id) })), onClose: () => Pe(null) }),
    we && /* @__PURE__ */ o.jsx(lp, { api: u, onClose: () => {
      De(!1), W();
    } })
  ] });
}
function xc({ c: u, done: c, total: s, children: x }) {
  const h = s ? c / s : 0, v = 25, j = 2 * Math.PI * v;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: v, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: v, style: { stroke: u }, strokeDasharray: `${j * h} ${j}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function rp({ e: u, color: c, who: s, onClose: x }) {
  const h = wt(u.start), v = wt(u.end), j = u.all_day ? Tt(pn(v, -1)) === Tt(h) ? h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(v, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${zn(h)} – ${zn(v)}`;
  return I.useEffect(() => {
    const E = (y) => y.key === "Escape" && x();
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": u.title, onClick: (E) => E.target === E.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", style: { "--c": c }, children: [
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
    s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "row", children: s.map((E) => /* @__PURE__ */ o.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ o.jsx(kt, { p: E, size: 26 }),
      E.name
    ] }, E.id)) }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", autoFocus: !0, onClick: x, children: "Done" })
  ] }) });
}
function lp({ api: u, onClose: c }) {
  const s = us(u, !1, "Add this to the family calendar:"), [x, h] = I.useState(""), [v, j] = I.useState(!1), E = v ? [...s.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, y = v ? s.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], _ = () => {
    const S = x.trim();
    !S || s.busy || (j(!0), s.send({ text: S }, S), h(""));
  };
  return I.useEffect(() => {
    const S = (L) => L.key === "Escape" && c();
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (S) => S.target === S.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (S) => {
      S.preventDefault(), _();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        j(!0), s.mic();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, value: x, onChange: (S) => h(S.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !x.trim(), "aria-label": "Add", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ o.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      E && !s.busy && /* @__PURE__ */ o.jsx(ss, { text: E.text })
    ] }),
    y.map((S, L) => /* @__PURE__ */ o.jsx(cs, { l: S, answer: s.answer }, L)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function ip({ onSave: u, onClose: c }) {
  const [s, x] = I.useState(""), [h, v] = I.useState(""), [j, E] = I.useState(!1);
  I.useEffect(() => {
    const _ = (S) => S.key === "Escape" && c();
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, []);
  const y = async () => {
    if (!s.trim() || j) return;
    E(!0);
    const _ = await u(s.trim());
    E(!1), _ ? v(_) : c();
  };
  return /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (_) => _.target === _.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Leave a note" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Everyone at home sees it: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Out of milk”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin: practice at 5”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (_) => {
      _.preventDefault(), y();
    }, children: [
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (_) => x(_.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: j || !s.trim(), children: "Put it up" })
    ] }),
    h && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: h }),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Cancel" }) })
  ] }) });
}
function op({ data: u, color: c, onStart: s, onClose: x }) {
  var L, D;
  const h = (u.chores ?? []).filter((m) => !m.done), [v, j] = I.useState(((L = h[0]) == null ? void 0 : L.title) ?? ""), [E, y] = I.useState(((D = h[0]) == null ? void 0 : D.people[0]) ?? ""), [_, S] = I.useState(u.zone.minutes[0]);
  return I.useEffect(() => {
    const m = (b) => b.key === "Escape" && x();
    return window.addEventListener("keydown", m), () => window.removeEventListener("keydown", m);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (m) => m.target === m.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      u.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ o.jsx("input", { list: "faith-zone-chores", value: v, onChange: (m) => {
        j(m.target.value);
        const b = h.find((W) => W.title === m.target.value);
        b != null && b.people[0] && y(b.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ o.jsx("datalist", { id: "faith-zone-chores", children: h.map((m) => /* @__PURE__ */ o.jsx("option", { value: m.title }, m.title)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ o.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !E, onClick: () => y(""), children: "Everyone" }),
        u.people.map((m) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": E === m.id, onClick: () => y(m.id), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...m, color: c.get(m.id) }, size: 26 }),
          m.name
        ] }, m.id))
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ o.jsx("div", { className: "seg", children: u.zone.minutes.map((m) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": _ === m, onClick: () => S(m), children: [
        m,
        " min"
      ] }, m)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ o.jsx("button", { onClick: x, children: "Cancel" }),
      /* @__PURE__ */ o.jsxs("button", { className: "primary", disabled: !v.trim(), onClick: () => s({ chore: v.trim(), person: u.people.find((m) => m.id === E), minutes: _, ends: Date.now() + _ * 6e4 }), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function sp({ z: u, c, onDone: s, onStop: x }) {
  const [, h] = I.useState(0);
  I.useEffect(() => {
    const D = setInterval(() => h((m) => m + 1), 1e3);
    return () => clearInterval(D);
  }, []);
  const v = Math.max(0, u.ends - Date.now()), j = u.minutes * 6e4, E = 1 - v / j, y = 120, _ = 2 * Math.PI * y, S = Math.floor(v / 6e4), L = Math.floor(v % 6e4 / 1e3);
  return /* @__PURE__ */ o.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${u.chore}`, style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      u.person ? ` · ${u.person.name}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("h2", { children: u.chore }),
    /* @__PURE__ */ o.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: y, className: "track" }),
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: y, style: { stroke: c }, strokeDasharray: `${_ * E} ${_}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: u.over ? "Time!" : `${S}:${String(L).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: u.over ? `Time's up for ${u.chore}.` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ o.jsxs("button", { className: "primary big", onClick: s, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check-bold" }),
        u.over ? "Finished" : "Done!"
      ] }),
      !u.over && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: x, children: "Stop the timer" })
    ] })
  ] });
}
function ap({ api: u, seconds: c, now: s, next: x, onWake: h }) {
  const [v, j] = I.useState(null), [E, y] = I.useState(0), [_, S] = I.useState(""), [L, D] = I.useState("");
  I.useEffect(() => {
    u.call("/api/ha/wall/photos", {}).then((b) => {
      j(b.photos || []), b.error && D(b.error);
    }).catch((b) => {
      j([]), D(ft(b.message));
    });
  }, []), I.useEffect(() => {
    if (!(v != null && v.length)) return;
    const b = setInterval(() => y((W) => (W + 1) % v.length), c * 1e3);
    return () => clearInterval(b);
  }, [v]), I.useEffect(() => {
    const b = v == null ? void 0 : v[E];
    b && u.call("/api/ha/wall/photo", { id: b.id }).then((W) => S(W.data)).catch(() => y((W) => (W + 1) % (v.length || 1)));
  }, [E, v]), I.useEffect(() => {
    v && !v.length && !L && h();
  }, [v]);
  const m = v == null ? void 0 : v[E];
  return /* @__PURE__ */ o.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: h, onKeyDown: h, tabIndex: -1, children: [
    _ && /* @__PURE__ */ o.jsx("img", { src: _, alt: m ? `A family photo${m.place ? ` in ${m.place}` : ""}${m.taken ? `, ${m.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ o.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ o.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      x && /* @__PURE__ */ o.jsxs("div", { className: "nextline", children: [
        "Next: ",
        x.title,
        " at ",
        zn(wt(x.start))
      ] }),
      m && (m.place || m.taken) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [m.place, m.taken ? Vt(m.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      L && /* @__PURE__ */ o.jsx("div", { className: "meta", children: L })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "ghost wake", onClick: h, children: "Back to the calendar" })
  ] });
}
const up = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, cp = (u) => u.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), kt = ({ p: u, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: u.color || "var(--fc-accent)", color: rs(u.color) }, children: cp(u.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function rs(u) {
  const c = /^#?([0-9a-f]{6})$/i.exec(u || "");
  if (!c) return;
  const s = (h) => {
    const v = parseInt(c[1].slice(h, h + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  }, x = 0.2126 * s(0) + 0.7152 * s(2) + 0.0722 * s(4);
  return (x + 0.05) / 0.0625 > 1.05 / (x + 0.05) ? "#2b1e15" : "#fffaf0";
}
const ft = (u) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(u) ? "FAITH isn't answering. Check that its container is running." : u;
function Ur(u) {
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
function ss({ text: u }) {
  const c = (v) => v.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((j, E) => /^(\*\*|__).+\1$/.test(j) ? /* @__PURE__ */ o.jsx("b", { children: j.slice(2, -2) }, E) : /^\*.+\*$/.test(j) ? /* @__PURE__ */ o.jsx("i", { children: j.slice(1, -1) }, E) : /^`.+`$/.test(j) ? /* @__PURE__ */ o.jsx("code", { children: j.slice(1, -1) }, E) : j), s = [];
  let x = [];
  const h = () => {
    x.length && s.push(/* @__PURE__ */ o.jsx("ul", { className: "md-list", children: x }, `l${s.length}`)), x = [];
  };
  return u.split(`
`).forEach((v, j) => {
    const E = v.replace(/^#{1,6}\s+/, ""), y = E.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (y) {
      x.push(/* @__PURE__ */ o.jsx("li", { children: c(y[1]) }, j));
      return;
    }
    h(), s.push(/* @__PURE__ */ o.jsxs("span", { className: "md-line", children: [
      c(E),
      `
`
    ] }, j));
  }), h(), /* @__PURE__ */ o.jsx(o.Fragment, { children: s });
}
const dp = (u, c = /* @__PURE__ */ new Date()) => {
  if (!u || !/^\d{2}:\d{2}$/.test(u)) return !0;
  const [s, x] = u.split(":").map(Number);
  return s * 60 + x >= c.getHours() * 60 + c.getMinutes();
};
function Wr(u, c, s = {}, x = 6e4) {
  const [h, v] = I.useState(null), [j, E] = I.useState(""), y = I.useCallback(() => u.call(c, s).then((_) => {
    v(_), E("");
  }).catch((_) => E(_.message)), [u, c, JSON.stringify(s)]);
  return I.useEffect(() => {
    y();
    const _ = setInterval(y, x), S = (L) => {
      var m;
      const D = (m = L.detail) == null ? void 0 : m.screen;
      (!D || D === u.screen) && y();
    };
    return window.addEventListener("faith-hub-changed", S), () => {
      clearInterval(_), window.removeEventListener("faith-hub-changed", S);
    };
  }, [y, x]), { data: h, err: j, load: y };
}
function fp({ api: u, items: c, can: s, onDone: x, say: h }) {
  const v = (j, E) => u.call(`/api/ha/approvals/${j}`, { approve: E }).then((y) => {
    h(y.text), x();
  }).catch((y) => h(ft(y.message)));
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
        /* @__PURE__ */ o.jsx("button", { className: "primary", "aria-label": `Approve: ${j.summary}`, onClick: () => v(j.id, !0), children: "Approve" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Deny: ${j.summary}`, onClick: () => v(j.id, !1), children: "Deny" })
      ] })
    ] }, j.id)) }),
    !s && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function pp({ c: u, api: c, can: s, reload: x, say: h }) {
  var _;
  const v = (S) => c.call("/api/ha/shopping/done", { args: { item: S } }).then((L) => {
    h(L.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), x();
  }).catch((L) => h(ft(L.message))), j = u.items ?? [];
  let E;
  u.error ? E = /* @__PURE__ */ o.jsx("div", { className: "err", children: ft(u.error) }) : u.empty ? E = /* @__PURE__ */ o.jsx("div", { className: "empty", children: u.empty }) : u.kind === "schedule" ? E = /* @__PURE__ */ o.jsx("ul", { children: j.map((S, L) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsx("span", { className: "time", children: Ur(S.time) }),
    /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ o.jsx("div", { children: S.title }),
      S.meta && /* @__PURE__ */ o.jsx("div", { className: "meta", children: S.meta })
    ] })
  ] }, L)) }) : u.kind === "meals" ? E = /* @__PURE__ */ o.jsx("ul", { children: j.map((S, L) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsxs("span", { className: "label grow", children: [
      S.label,
      S.time && Ur(S.time) !== "Today" ? ` · ${Ur(S.time)}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("span", { children: S.title })
  ] }, L)) }) : u.kind === "checklist" || u.kind === "list" ? E = /* @__PURE__ */ o.jsx("ul", { children: j.map((S, L) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    u.kind === "checklist" && /* @__PURE__ */ o.jsx("button", { className: "tick", "aria-label": `Tick ${S.title} off the list`, onClick: () => v(S.title), children: /* @__PURE__ */ o.jsx("span", { className: `check ${S.done ? "done" : ""}` }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
      S.label && /* @__PURE__ */ o.jsxs("span", { className: "label", children: [
        S.label,
        " "
      ] }),
      S.title
    ] }),
    (S.meta || S.time) && /* @__PURE__ */ o.jsx("span", { className: "meta", children: S.meta || Ur(S.time) })
  ] }, L)) }) : u.kind === "entities" ? E = /* @__PURE__ */ o.jsx("div", { className: "tiles", children: (u.entities ?? []).map((S) => /* @__PURE__ */ o.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ o.jsx("div", { className: "meta", children: S.name }),
    /* @__PURE__ */ o.jsx("div", { className: "v", children: S.state })
  ] }, S.entity_id)) }) : u.kind === "approvals" ? E = /* @__PURE__ */ o.jsx(fp, { api: c, items: u.approvals ?? [], can: s, onDone: x, say: h }) : E = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: u.text });
  const y = u.kind === "checklist" ? j.length : u.kind === "approvals" ? (_ = u.approvals) == null ? void 0 : _.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: up[u.id] || "mdi:note-text-outline" }),
      u.title,
      y ? /* @__PURE__ */ o.jsx("span", { className: "count", children: y }) : null
    ] }),
    E
  ] });
}
function hp({ api: u, layout: c, onDone: s }) {
  const x = c.available, [h, v] = I.useState([...c.order, ...x.map((m) => m.id).filter((m) => !c.order.includes(m))]), [j, E] = I.useState(c.hidden), [y, _] = I.useState(""), S = (m) => {
    var b;
    return ((b = x.find((W) => W.id === m)) == null ? void 0 : b.title) ?? m;
  }, L = (m, b) => v((W) => {
    const X = [...W], ve = m + b;
    return ve < 0 || ve >= X.length ? W : ([X[m], X[ve]] = [X[ve], X[m]], X);
  }), D = (m) => u.call("/api/ha/prefs/cards", m).then(s).catch((b) => _(b.message));
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ o.jsx("ul", { "aria-label": "Sections, in order", children: h.map((m, b) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: !j.includes(m), onChange: (W) => E((X) => W.target.checked ? X.filter((ve) => ve !== m) : [...X, m]) }),
        "Show ",
        S(m)
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${S(m)} up`, disabled: b === 0, onClick: () => L(b, -1), children: "↑" }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${S(m)} down`, disabled: b === h.length - 1, onClick: () => L(b, 1), children: "↓" })
    ] }, m)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => D({ order: h, hidden: j }), children: "Save" }),
      /* @__PURE__ */ o.jsx("button", { onClick: s, children: "Cancel" }),
      c.saved && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => D({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: y })
  ] });
}
function mp({ api: u, config: c }) {
  var S;
  const { data: s, err: x, load: h } = Wr(u, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [v, j] = I.useState(!1), [E, y] = I.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const _ = s.person ? `${s.person.name}'s` : "The family's";
  return v && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(hp, { api: u, layout: s.layout, onDone: () => {
    j(!1), h();
  } }) }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((S = s.layout) == null ? void 0 : S.can_arrange) && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => j(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "hello", children: c.title ?? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        _,
        " ",
        /* @__PURE__ */ o.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    c.show_apps !== !1 && s.apps.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "section", children: /* @__PURE__ */ o.jsx("div", { className: "apps", children: s.apps.map((L) => /* @__PURE__ */ o.jsxs("a", { href: L.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ o.jsx("span", { children: L.icon || "↗" }),
      L.name
    ] }, L.id)) }) }),
    s.cards.map((L) => /* @__PURE__ */ o.jsx(pp, { c: L, api: u, can: s.can_approve, reload: h, say: y }, L.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: E })
  ] });
}
const zc = (u) => u.call("/api/ha/hub/people");
function Tc({ api: u, people: c, pick: s, onBack: x, onDone: h }) {
  const [v, j] = I.useState(""), [E, y] = I.useState(""), _ = async (L) => {
    y("");
    try {
      const D = await u.call("/api/ha/hub/signin", L);
      is(u.screen, D.hub_session), h();
    } catch (D) {
      y(D.message), j("");
    }
  }, S = (L) => j((D) => (D + L).slice(0, 8));
  return I.useEffect(() => {
    const L = (D) => {
      const m = D.composedPath()[0];
      if (!(m && /^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))) {
        if (/^[0-9]$/.test(D.key)) S(D.key);
        else if (D.key === "Backspace") j((b) => b.slice(0, -1));
        else if (D.key === "Enter")
          v.length >= 4 && _({ person: s.id, pin: v });
        else if (D.key === "Escape") x();
        else return;
        D.preventDefault();
      }
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [v, s.id]), /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsx(kt, { p: s, size: 44 }),
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: x, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === s.id && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => _({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ o.jsx("div", { className: "dots", role: "status", "aria-label": `${v.length} digit${v.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, v.length) }, (L, D) => /* @__PURE__ */ o.jsx("span", { className: D < v.length ? "on" : "" }, D)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((L) => /* @__PURE__ */ o.jsx("button", { onClick: () => S(L), children: L }, L)),
      /* @__PURE__ */ o.jsx("button", { onClick: () => j(v.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => S("0"), children: "0" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: v.length < 4, onClick: () => _({ person: s.id, pin: v }), children: "OK" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: E })
  ] });
}
function Pc({ api: u }) {
  const [c, s] = I.useState(""), [x, h] = I.useState(""), [v, j] = I.useState(!1), E = (_) => {
    _.length !== 6 || v || (j(!0), h(""), u.call("/api/ha/hub/pair", { code: _ }).then((S) => Qf(u.screen, S.device_token)).catch((S) => {
      h(S.message), s("");
    }).finally(() => j(!1)));
  }, y = (_) => {
    const S = _.replace(/\D/g, "").slice(0, 6);
    s(S), S.length === 6 && E(S);
  };
  return /* @__PURE__ */ o.jsxs("form", { className: "pair", onSubmit: (_) => {
    _.preventDefault(), E(c);
  }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: "⌁" }),
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ o.jsx("b", { children: u.screen }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (_, S) => /* @__PURE__ */ o.jsx("span", { className: S < c.length ? "on" : S === c.length ? "next" : "", children: c[S] ?? "" }, S)),
      /* @__PURE__ */ o.jsx("input", { value: c, onChange: (_) => y(_.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", autoFocus: !0, disabled: v })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "primary pair-go", type: "submit", disabled: c.length !== 6 || v, children: v ? "Pairing…" : "Pair" }),
    x ? /* @__PURE__ */ o.jsx("div", { className: "pair-err", role: "alert", children: x }) : /* @__PURE__ */ o.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Lc(u, c) {
  var x;
  const s = I.useRef(0);
  I.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const h = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), u.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", h, !0), () => window.removeEventListener("pointerdown", h, !0);
  }, [(x = c == null ? void 0 : c.hub) == null ? void 0 : x.person.id]), I.useEffect(() => {
    c && !c.hub && c.household && u.screen && jc(u.screen) && is(u.screen, null);
  }, [c]);
}
function Mc(u, c, s) {
  var E, y;
  const [x, h] = I.useState(0), [, v] = I.useState(0);
  I.useEffect(() => {
    h(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(E = c == null ? void 0 : c.hub) == null ? void 0 : E.remaining_seconds, (y = c == null ? void 0 : c.hub) == null ? void 0 : y.person.id]), I.useEffect(() => {
    if (!x) return;
    const _ = setInterval(() => v((S) => S + 1), 1e3);
    return () => clearInterval(_);
  }, [x]);
  const j = x ? Math.max(0, Math.round((x - Date.now()) / 1e3)) : 1 / 0;
  return { soon: j <= 20, left: j, stay: () => u.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const as = async (u) => {
  await u.call("/api/ha/hub/signout").catch(() => {
  }), is(u.screen, null);
};
function gp({ api: u }) {
  const { data: c, err: s, load: x } = Wr(u, "/api/ha/view", { cards: [] }, 1e4), [h, v] = I.useState(null), [j, E] = I.useState(null), [y, _] = I.useState("");
  Lc(u, c);
  const S = Mc(u, c, x);
  return u.screen ? s ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(s) }) }) : c ? c.hub ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ o.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        S.soon ? ` · signing out in ${S.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
      S.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: S.stay, children: "Stay" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => as(u), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Pc, { api: u }) }) : j ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Tc, { api: u, people: h, pick: j, onBack: () => E(null), onDone: () => {
    E(null), v(null);
  } }) }) : h ? /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => v(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "people", children: h.people.map((L) => /* @__PURE__ */ o.jsxs("button", { className: `person ${h.suggested === L.id ? "suggested" : ""}`, onClick: () => E(L), children: [
      /* @__PURE__ */ o.jsx(kt, { p: L, size: 52 }),
      L.name
    ] }, L.id)) })
  ] }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:account-group-outline" }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("h2", { children: "Shared view" }),
        /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Everyone sees the family's things. Sign in for your own." })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => zc(u).then((L) => {
        v(L);
        const D = L.people.find((m) => m.id === L.suggested);
        D && E(D);
      }).catch((L) => _(L.message)), children: "Sign in" }) })
    ] }),
    y && /* @__PURE__ */ o.jsx("div", { className: "err", children: y })
  ] }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ o.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const vp = [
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
], yp = (u) => {
  var c;
  return ((c = vp.find(([s]) => s.test(u))) == null ? void 0 : c[1]) ?? u.replace(/_/g, " ");
};
let xp;
const _n = () => xp ?? (xp = new AudioContext()), wp = (u) => {
  const c = new Uint8Array(u.fftSize);
  u.getByteTimeDomainData(c);
  let s = 0;
  for (const x of c) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / c.length) * 4);
}, Dc = (u) => {
  let c = "";
  for (let s = 0; s < u.length; s += 32768) c += String.fromCharCode(...u.subarray(s, s + 32768));
  return btoa(c);
};
function us(u, c, s = "") {
  const [x, h] = I.useState([]), [v, j] = I.useState(!1), [E, y] = I.useState(null), [_, S] = I.useState(!1), [L, D] = I.useState(0), m = I.useRef(null), b = I.useRef(null), W = I.useRef(null), X = I.useCallback(() => {
    m.current = null, u.call("/api/ha/chat/history").then((oe) => {
      m.current = oe.conversation_id, h(oe.messages.map((A) => ({ me: A.role === "user", text: A.content })));
    }).catch(() => h([]));
  }, [u]);
  I.useEffect(() => {
    X();
    const oe = (A) => {
      var K;
      ((K = A.detail) == null ? void 0 : K.screen) === u.screen && X();
    };
    return window.addEventListener("faith-hub-changed", oe), () => window.removeEventListener("faith-hub-changed", oe);
  }, [X]);
  const [, ve] = I.useState(0);
  I.useEffect(() => {
    if (!L) return;
    const oe = setTimeout(() => ve((A) => A + 1), 3100);
    return () => clearTimeout(oe);
  }, [L]), I.useEffect(() => () => {
    var oe;
    (oe = W.current) == null || oe.pause();
  }, []);
  const ke = async (oe) => {
    var A;
    try {
      const K = await u.call("/api/ha/speak", { text: oe });
      (A = W.current) == null || A.pause();
      const fe = new Audio(`data:${K.mime};base64,${K.audio}`), ie = _n().createAnalyser();
      ie.fftSize = 512, _n().createMediaElementSource(fe).connect(ie), ie.connect(_n().destination), W.current = fe, b.current = ie, S(!0);
      const ge = () => {
        W.current === fe && (b.current = null, S(!1));
      };
      fe.onended = ge, fe.onerror = ge, await _n().resume(), await fe.play();
    } catch {
      b.current = null, S(!1);
    }
  }, Pe = async (oe, A) => {
    j(!0), h((K) => [...K, ...A ? [{ me: !0, text: A }] : [], { text: "…" }]);
    try {
      const K = await u.call("/api/ha/chat", { ...oe, ...s ? { lead: s } : {}, conversation_id: m.current });
      m.current = K.conversation_id, h((fe) => {
        var ie;
        return [
          ...fe.slice(0, -1),
          ...K.heard ? [{ me: !0, text: K.heard + (K.speaker ? ` (${K.speaker.name}${K.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...K.confirms.map((ge) => ({ text: "", confirm: ge })),
          ...K.approvals.map((ge) => ({ text: "", waiting: ge.summary })),
          { text: K.text, tools: K.tools, photos: (ie = K.photos) != null && ie.length ? K.photos : void 0 }
        ];
      }), D(Date.now()), c && K.text && ke(K.text);
    } catch (K) {
      h((fe) => [...fe.slice(0, -1), { text: ft(K.message) === K.message ? `Sorry, that didn't work: ${K.message}` : ft(K.message) }]);
    } finally {
      j(!1);
    }
  }, we = async () => {
    var oe;
    if (E) {
      E.stop(), y(null);
      return;
    }
    (oe = W.current) == null || oe.pause(), b.current = null, S(!1);
    try {
      const A = await navigator.mediaDevices.getUserMedia({ audio: !0 }), K = new MediaRecorder(A), fe = [];
      try {
        const ie = _n().createAnalyser();
        ie.fftSize = 512, _n().createMediaStreamSource(A).connect(ie), b.current = ie, _n().resume();
      } catch {
      }
      K.ondataavailable = (ie) => ie.data.size && fe.push(ie.data), K.onstop = async () => {
        A.getTracks().forEach((ge) => ge.stop()), b.current = null;
        const ie = new Blob(fe, { type: K.mimeType || "audio/webm" });
        Pe({ audio: Dc(new Uint8Array(await ie.arrayBuffer())), mime: ie.type.split(";")[0] }, "");
      }, K.start(), y(K);
    } catch {
      h((A) => [...A, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, De = (oe, A) => u.call(`/api/ha/confirm/${oe}`, { approve: A }).then((K) => h((fe) => fe.map((ie) => {
    var ge;
    return ((ge = ie.confirm) == null ? void 0 : ge.id) === oe ? { ...ie, confirm: { ...ie.confirm, done: K.text } } : ie;
  }))).catch((K) => h((fe) => [...fe, { text: K.message }])), he = I.useCallback(() => b.current ? wp(b.current) : void 0, []), ae = E ? "listening" : v ? "thinking" : _ || !c && Date.now() - L < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: v, rec: E, state: ae, level: he, send: Pe, mic: we, answer: De, fresh: () => {
    m.current = null, h([]);
  } };
}
function Rc({ api: u, photos: c }) {
  const [s, x] = I.useState({});
  I.useEffect(() => {
    let v = !0;
    for (const j of c) u.call("/api/ha/photo", { source: j.source, id: j.id }).then((E) => v && x((y) => ({ ...y, [j.id]: E.data_url }))).catch(() => {
    });
    return () => {
      v = !1;
    };
  }, [c.map((v) => v.id).join()]);
  const h = (v) => {
    var j;
    return [v.kind === "video" ? "Video" : "Photo", v.taken && `from ${v.taken.slice(0, 10)}`, v.place && `in ${v.place}`, ((j = v.people) == null ? void 0 : j.length) && `with ${v.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ o.jsx("div", { className: "photos", children: c.map((v) => /* @__PURE__ */ o.jsxs("a", { href: v.link, target: "_blank", rel: "noreferrer", "aria-label": `${h(v)}. Opens in Immich.`, title: h(v), children: [
    s[v.id] ? /* @__PURE__ */ o.jsx("img", { src: s[v.id], alt: "" }) : /* @__PURE__ */ o.jsx("span", { className: "ph" }),
    v.kind === "video" && /* @__PURE__ */ o.jsx("span", { className: "vid", children: "Video" })
  ] }, v.id)) });
}
function cs({ l: u, answer: c }) {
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
const kp = 28e6;
async function Sp(u) {
  var h;
  const c = await createImageBitmap(u), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (h = c.close) == null || h.call(c), x.toDataURL("image/jpeg", 0.85);
}
function Ic({ c: u, placeholder: c = "Ask FAITH" }) {
  const [s, x] = I.useState(""), [h, v] = I.useState(null), [j, E] = I.useState(""), y = I.useRef(null), _ = async (L) => {
    if (E(""), !!L)
      try {
        if (L.type.startsWith("video/")) {
          if (L.size > kp) {
            E("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          v({ kind: "video", data: Dc(new Uint8Array(await L.arrayBuffer())), mime: L.type, name: L.name });
        } else v({ kind: "photo", data: await Sp(L) });
      } catch {
        E("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const L = s.trim();
    if (!L && !h || u.busy) return;
    const D = { text: L };
    (h == null ? void 0 : h.kind) === "photo" && (D.image = h.data), (h == null ? void 0 : h.kind) === "video" && (D.video = h.data, D.video_mime = h.mime), u.send(D, h ? `${h.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${L ? `: ${L}` : ""}` : L), x(""), v(null);
  };
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    (h || j) && /* @__PURE__ */ o.jsxs("div", { className: "attached", role: "status", children: [
      (h == null ? void 0 : h.kind) === "photo" && /* @__PURE__ */ o.jsx("img", { src: h.data, alt: "The photo you're sending" }),
      (h == null ? void 0 : h.kind) === "video" && /* @__PURE__ */ o.jsxs("span", { children: [
        "🎞️ ",
        h.name
      ] }),
      j && /* @__PURE__ */ o.jsx("span", { children: j }),
      h && /* @__PURE__ */ o.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => v(null), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (L) => {
      L.preventDefault(), S();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: u.rec ? "rec" : "", title: u.rec ? "Stop and send" : "Talk", "aria-label": u.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!u.rec, disabled: u.busy, onClick: u.mic, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: u.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: u.busy || !!u.rec, onClick: () => {
        var L;
        return (L = y.current) == null ? void 0 : L.click();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ o.jsx("input", { ref: y, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (L) => {
        var D;
        _((D = L.target.files) == null ? void 0 : D[0]), L.target.value = "";
      } }),
      /* @__PURE__ */ o.jsx("input", { value: s, onChange: (L) => x(L.target.value), "aria-label": "Message to FAITH", placeholder: u.rec ? "Listening… tap stop when done" : h ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: u.busy || !s.trim() && !h, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function jp({ api: u, config: c }) {
  const s = us(u, c.speak === !0), x = I.useRef(null);
  return I.useEffect(() => {
    var h;
    (h = x.current) == null || h.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(_c, { className: "emblem", size: 56, tone: u.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((h, v) => {
        var j, E;
        return h.confirm || h.waiting ? /* @__PURE__ */ o.jsx(cs, { l: h, answer: s.answer }, v) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: h.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${h.me ? "me" : "faith"}`, children: h.me ? h.text : /* @__PURE__ */ o.jsx(ss, { text: h.text }) }),
          !!((j = h.photos) != null && j.length) && /* @__PURE__ */ o.jsx(Rc, { api: u, photos: h.photos }),
          !!((E = h.tools) != null && E.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(h.tools.map(yp))].map((y) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: y }, y)) })
        ] }, v);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx(Ic, { c: s })
  ] });
}
const Np = (u) => u.getHours() < 5 ? "Good night" : u.getHours() < 12 ? "Good morning" : u.getHours() < 18 ? "Good afternoon" : "Good evening";
function Ep({ api: u, config: c }) {
  var De, he, ae, Re, oe;
  const { data: s, err: x, load: h } = Wr(u, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), v = us(u, c.speak !== !1), [j, E] = I.useState(/* @__PURE__ */ new Date()), [y, _] = I.useState(null), [S, L] = I.useState(null);
  I.useEffect(() => {
    const A = setInterval(() => E(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(A);
  }, []), Lc(u, s);
  const D = Mc(u, s, h), m = !!u.screen && !!s && !s.person;
  I.useEffect(() => {
    m && (s != null && s.can_sign_in) && zc(u).then(_).catch(() => {
    });
  }, [m, s == null ? void 0 : s.can_sign_in, (De = s == null ? void 0 : s.hub) == null ? void 0 : De.person.id]);
  const b = ((he = s == null ? void 0 : s.hub) == null ? void 0 : he.person) ?? (s == null ? void 0 : s.person) ?? null, W = [...v.lines].reverse().find((A) => !A.me && !A.confirm && !A.waiting), X = [...v.lines].reverse().find((A) => A.me), ve = v.lines.filter((A) => A.confirm && !A.confirm.done || A.waiting).slice(-2), ke = s == null ? void 0 : s.cards.flatMap((A) => A.kind === "schedule" ? A.items ?? [] : []).find((A) => !A.done && dp(A.time, j)), Pe = Number(c.size) || 300, we = v.rec ? "Listening… tap FAITH to send" : v.busy ? "Thinking…" : v.state === "speaking" ? "" : "Tap FAITH to talk";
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
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => as(u).then(h), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        Np(j),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: b ? b.name : "Everyone" }),
        "."
      ] }),
      (ke || !!((ae = s == null ? void 0 : s.home) != null && ae.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [ke ? `Next: ${Ur(ke.time)} ${ke.title}` : "", (Re = s == null ? void 0 : s.home) != null && Re.length ? `Home now: ${s.home.map((A) => A.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: v.mic, disabled: v.busy, "aria-label": v.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(_c, { size: Pe, tone: u.dark ? "dark" : "light", state: v.state, level: v.level }) }),
      we && /* @__PURE__ */ o.jsx("div", { className: "hint", children: we }),
      X && !v.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        X.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: W && W.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(ss, { text: W.text }),
        !!((oe = W.photos) != null && oe.length) && /* @__PURE__ */ o.jsx(Rc, { api: u, photos: W.photos.slice(0, 6) })
      ] }) }),
      ve.map((A, K) => /* @__PURE__ */ o.jsx(cs, { l: A, answer: v.answer }, K))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx(Ic, { c: v, placeholder: "Or type to FAITH" }),
    m && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Pc, { api: u }) }),
    m && y && !(s != null && s.hub) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: y.people.map((A) => /* @__PURE__ */ o.jsxs("button", { className: `face ${y.suggested === A.id ? "on" : ""}`, onClick: () => L(A), children: [
      /* @__PURE__ */ o.jsx(kt, { p: A, size: 56, ring: y.suggested === A.id }),
      A.name
    ] }, A.id)) }),
    S && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Tc, { api: u, people: y, pick: S, onBack: () => L(null), onDone: () => {
      L(null), h();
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
function Cp({ api: u, config: c }) {
  const { data: s, err: x, load: h } = Wr(u, "/api/ha/rewards"), [v, j] = I.useState(""), E = (_, S, L) => u.call(_, { args: S }).then((D) => {
    j(D.approval ? `${L} A grown-up will approve it.` : L), h();
  }).catch((D) => j(D.message));
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const y = (_) => `${_} pt${_ === 1 ? "" : "s"}`;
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
        !s.activities.some((_) => _.kids_can_claim) && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.activities.filter((_) => _.kids_can_claim).map((_) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsx("span", { className: "grow", children: _.name }),
          /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
            "+",
            y(_.points)
          ] }),
          /* @__PURE__ */ o.jsx("button", { onClick: () => E("/api/ha/rewards/claim", { activity: _.id }, `Asked for ${y(_.points)} for "${_.name}".`), children: "I did it" })
        ] }, _.id)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Rewards" }),
        !s.rewards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ o.jsx("ul", { children: s.rewards.map((_) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
            _.name,
            _.kind === "money" && _.amount && s.me.card && !/card/i.test(_.name) ? /* @__PURE__ */ o.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ o.jsx("span", { className: "pill", children: y(_.cost) }),
          /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: s.me.points < _.cost, onClick: () => E("/api/ha/rewards/redeem", { reward: _.id }, `Asked for "${_.name}".`), children: "Get it" })
        ] }, _.id)) })
      ] })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      !s.kids.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ o.jsx("ul", { children: s.kids.map((_) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ o.jsx(kt, { p: _, size: 34 }),
        /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
          _.name,
          _.card && /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
            " · card ",
            wc(_.card)
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "pill", children: y(_.points) }),
        s.can_give && /* @__PURE__ */ o.jsx("div", { className: "btns", children: s.allowed_points.map((S) => /* @__PURE__ */ o.jsxs("button", { "aria-label": `Give ${_.name} ${y(S)}`, onClick: () => E("/api/ha/rewards/award", { person: _.id, points: S, reason: "Well done (from the dashboard)" }, `Gave ${_.name} ${y(S)}.`), children: [
          "+",
          S
        ] }, S)) })
      ] }, _.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: v })
  ] });
}
function er(u, c, s, x, h) {
  if (customElements.get(u)) return;
  class v extends HTMLElement {
    constructor() {
      super(...arguments);
      Ke(this, "_hass");
      Ke(this, "_config");
      Ke(this, "_root");
      Ke(this, "_api");
    }
    setConfig(y) {
      this._config = { ...y }, this._api = void 0, this.render();
    }
    set hass(y) {
      const _ = !this._hass;
      this._hass = y, _ && this.render();
    }
    getCardSize() {
      return h;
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
          const y = this.shadowRoot ?? this.attachShadow({ mode: "open" }), _ = document.createElement("style");
          _.textContent = Vf, y.appendChild(_);
          const S = document.createElement("div");
          y.appendChild(S), this._root = Bf.createRoot(S);
        }
        this._api ?? (this._api = Kf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(u, v), (window.customCards ?? (window.customCards = [])).push({ type: u, name: c, description: s, preview: !1 });
}
let kc = !1;
function es() {
  if (!kc) {
    kc = !0, er("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", mp, 6), er("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", gp, 2), er("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", jp, 6), er("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Ep, 9), er("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", np, 12), er("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Cp, 4);
    for (const u of [0, 500, 2e3, 6e3]) setTimeout(_p, u);
  }
}
const Sc = () => !!customElements.get("home-assistant");
if (Sc()) es();
else {
  const u = setInterval(() => {
    Sc() && (clearInterval(u), es());
  }, 50);
  setTimeout(() => {
    clearInterval(u), es();
  }, 2e4);
}
function _p() {
  const u = [], c = (s) => s.querySelectorAll("*").forEach((x) => {
    var h;
    if (x.tagName === "HUI-ERROR-CARD") {
      const v = x._config ?? x.config ?? {};
      /faith-[a-z-]*card/.test(`${((h = v.origConfig) == null ? void 0 : h.type) ?? ""} ${v.message ?? ""} ${v.error ?? ""}`) && u.push(x);
    }
    x.shadowRoot && c(x.shadowRoot);
  });
  c(document);
  for (const s of u) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return u.length;
}
export {
  kt as Avatar,
  cs as Held,
  ss as Md,
  rs as inkOn,
  ft as plain,
  as as signOut,
  us as useChat,
  Wr as useView
};
