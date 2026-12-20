var Rf = Object.defineProperty;
var If = (u, c, s) => c in u ? Rf(u, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : u[c] = s;
var Ke = (u, c, s) => If(u, typeof c != "symbol" ? c + "" : c, s);
var Yo = { exports: {} }, br = {}, Go = { exports: {} }, se = {};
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
  if (nc) return se;
  nc = 1;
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
var rc;
function is() {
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
  var u = is(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, h = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, v = { key: !0, ref: !0, __self: !0, __source: !0 };
  function j(E, y, _) {
    var S, L = {}, D = null, m = null;
    _ !== void 0 && (D = "" + _), y.key !== void 0 && (D = "" + y.key), y.ref !== void 0 && (m = y.ref);
    for (S in y) x.call(y, S) && !v.hasOwnProperty(S) && (L[S] = y[S]);
    if (E && E.defaultProps) for (S in y = E.defaultProps, y) L[S] === void 0 && (L[S] = y[S]);
    return { $$typeof: c, type: E, key: D, ref: m, props: L, _owner: h.current };
  }
  return br.Fragment = s, br.jsx = j, br.jsxs = j, br;
}
var ic;
function Af() {
  return ic || (ic = 1, Yo.exports = $f()), Yo.exports;
}
var o = Af(), I = is(), ei = {}, Xo = { exports: {} }, ot = {}, Zo = { exports: {} }, qo = {};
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
  return oc || (oc = 1, (function(u) {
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
  })(qo)), qo;
}
var sc;
function bf() {
  return sc || (sc = 1, Zo.exports = Of()), Zo.exports;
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
function Uf() {
  if (ac) return ot;
  ac = 1;
  var u = is(), c = bf();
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
  function Pn(e, t, n, r) {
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
  function ri(e, t) {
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
    e._wrapperState = { initialValue: Z(n) };
  }
  function ps(e, t) {
    var n = Z(t.value), r = Z(t.defaultValue);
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
  function li(e, t) {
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
  function ii(e, t) {
    if (t) {
      if (Ac[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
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
  var ui = null, Ln = null, Mn = null;
  function xs(e) {
    if (e = Er(e)) {
      if (typeof ui != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ml(t), ui(e.stateNode, e.type, t));
    }
  }
  function ws(e) {
    Ln ? Mn ? Mn.push(e) : Mn = [e] : Ln = e;
  }
  function ks() {
    if (Ln) {
      var e = Ln, t = Mn;
      if (Mn = Ln = null, xs(e), t) for (e = 0; e < t.length; e++) xs(t[e]);
    }
  }
  function Ss(e, t) {
    return e(t);
  }
  function js() {
  }
  var ci = !1;
  function Ns(e, t, n) {
    if (ci) return e(t, n);
    ci = !0;
    try {
      return Ss(e, t, n);
    } finally {
      ci = !1, (Ln !== null || Mn !== null) && (js(), ks());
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
  if (E) try {
    var ir = {};
    Object.defineProperty(ir, "passive", { get: function() {
      di = !0;
    } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
  } catch {
    di = !1;
  }
  function Oc(e, t, n, r, l, i, a, d, p) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (R) {
      this.onError(R);
    }
  }
  var or = !1, Kr = null, Yr = !1, fi = null, bc = { onError: function(e) {
    or = !0, Kr = e;
  } };
  function Uc(e, t, n, r, l, i, a, d, p) {
    or = !1, Kr = null, Oc.apply(bc, arguments);
  }
  function Hc(e, t, n, r, l, i, a, d, p) {
    if (Uc.apply(this, arguments), or) {
      if (or) {
        var C = Kr;
        or = !1, Kr = null;
      } else throw Error(s(198));
      Yr || (Yr = !0, fi = C);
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
  function _s(e) {
    return e = Bc(e), e !== null ? zs(e) : null;
  }
  function zs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = zs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ts = c.unstable_scheduleCallback, Ps = c.unstable_cancelCallback, Vc = c.unstable_shouldYield, Wc = c.unstable_requestPaint, Fe = c.unstable_now, Qc = c.unstable_getCurrentPriorityLevel, pi = c.unstable_ImmediatePriority, Ls = c.unstable_UserBlockingPriority, Gr = c.unstable_NormalPriority, Kc = c.unstable_LowPriority, Ms = c.unstable_IdlePriority, Xr = null, Pt = null;
  function Yc(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Xr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : Zc, Gc = Math.log, Xc = Math.LN2;
  function Zc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Gc(e) / Xc | 0) | 0;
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
      var a = 31 - St(i), d = 1 << a, p = l[a];
      p === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[a] = qc(d, t)) : p <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function hi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Ds() {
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
  function ed(e, t) {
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
  var Is, vi, Fs, $s, As, yi = !1, el = [], Qt = null, Kt = null, Yt = null, ur = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map(), Gt = [], td = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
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
    return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = Er(t), t !== null && vi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function nd(e, t, n, r, l) {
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
  function rd() {
    yi = !1, Qt !== null && tl(Qt) && (Qt = null), Kt !== null && tl(Kt) && (Kt = null), Yt !== null && tl(Yt) && (Yt = null), ur.forEach(Us), cr.forEach(Us);
  }
  function fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, yi || (yi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, rd)));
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
    for (; 0 < Gt.length && (n = Gt[0], n.blockedOn === null); ) bs(n), n.blockedOn === null && Gt.shift();
  }
  var Dn = we.ReactCurrentBatchConfig, nl = !0;
  function ld(e, t, n, r) {
    var l = xe, i = Dn.transition;
    Dn.transition = null;
    try {
      xe = 1, xi(e, t, n, r);
    } finally {
      xe = l, Dn.transition = i;
    }
  }
  function id(e, t, n, r) {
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
      if (l === null) $i(e, t, r, rl, n), Os(e, r);
      else if (nd(l, e, t, n, r)) r.stopPropagation();
      else if (Os(e, r), t & 4 && -1 < td.indexOf(e)) {
        for (; l !== null; ) {
          var i = Er(l);
          if (i !== null && Is(i), i = wi(e, t, n, r), i === null && $i(e, t, r, rl, n), i === l) break;
          l = i;
        }
        l !== null && r.stopPropagation();
      } else $i(e, t, r, null, n);
    }
  }
  var rl = null;
  function wi(e, t, n, r) {
    if (rl = null, e = ai(r), e = mn(e), e !== null) if (t = hn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Es(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return rl = e, null;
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
          case pi:
            return 1;
          case Ls:
            return 4;
          case Gr:
          case Kc:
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
  var Xt = null, ki = null, ll = null;
  function Bs() {
    if (ll) return ll;
    var e, t = ki, n = t.length, r, l = "value" in Xt ? Xt.value : Xt.textContent, i = l.length;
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
  function Vs() {
    return !1;
  }
  function st(e) {
    function t(n, r, l, i, a) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = a, this.currentTarget = null;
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
  var Rn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Si = st(Rn), hr = P({}, Rn, { view: 0, detail: 0 }), od = st(hr), ji, Ni, mr, sl = P({}, hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ci, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mr && (mr && e.type === "mousemove" ? (ji = e.screenX - mr.screenX, Ni = e.screenY - mr.screenY) : Ni = ji = 0, mr = e), ji);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ni;
  } }), Ws = st(sl), sd = P({}, sl, { dataTransfer: 0 }), ad = st(sd), ud = P({}, hr, { relatedTarget: 0 }), Ei = st(ud), cd = P({}, Rn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dd = st(cd), fd = P({}, Rn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), pd = st(fd), hd = P({}, Rn, { data: 0 }), Qs = st(hd), md = {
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
  function Ci() {
    return yd;
  }
  var xd = P({}, hr, { key: function(e) {
    if (e.key) {
      var t = md[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? gd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ci, charCode: function(e) {
    return e.type === "keypress" ? il(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), wd = st(xd), kd = P({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ks = st(kd), Sd = P({}, hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ci }), jd = st(Sd), Nd = P({}, Rn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ed = st(Nd), Cd = P({}, sl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), _d = st(Cd), zd = [9, 13, 27, 32], _i = E && "CompositionEvent" in window, gr = null;
  E && "documentMode" in document && (gr = document.documentMode);
  var Td = E && "TextEvent" in window && !gr, Ys = E && (!_i || gr && 8 < gr && 11 >= gr), Gs = " ", Xs = !1;
  function Zs(e, t) {
    switch (e) {
      case "keyup":
        return zd.indexOf(t.keyCode) !== -1;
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
  var In = !1;
  function Pd(e, t) {
    switch (e) {
      case "compositionend":
        return qs(t);
      case "keypress":
        return t.which !== 32 ? null : (Xs = !0, Gs);
      case "textInput":
        return e = t.data, e === Gs && Xs ? null : e;
      default:
        return null;
    }
  }
  function Ld(e, t) {
    if (In) return e === "compositionend" || !_i && Zs(e, t) ? (e = Bs(), ll = ki = Xt = null, In = !1, e) : null;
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
  var Md = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Js(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Md[e.type] : t === "textarea";
  }
  function ea(e, t, n, r) {
    ws(r), t = fl(t, "onChange"), 0 < t.length && (n = new Si("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vr = null, yr = null;
  function Dd(e) {
    ya(e, 0);
  }
  function al(e) {
    var t = bn(e);
    if (Wt(t)) return e;
  }
  function Rd(e, t) {
    if (e === "change") return t;
  }
  var ta = !1;
  if (E) {
    var zi;
    if (E) {
      var Ti = "oninput" in document;
      if (!Ti) {
        var na = document.createElement("div");
        na.setAttribute("oninput", "return;"), Ti = typeof na.oninput == "function";
      }
      zi = Ti;
    } else zi = !1;
    ta = zi && (!document.documentMode || 9 < document.documentMode);
  }
  function ra() {
    vr && (vr.detachEvent("onpropertychange", la), yr = vr = null);
  }
  function la(e) {
    if (e.propertyName === "value" && al(yr)) {
      var t = [];
      ea(t, yr, e, ai(e)), Ns(Dd, t);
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
      if (!y.call(t, l) || !jt(e[l], t[l])) return !1;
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
  function bd(e) {
    var t = aa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && sa(n.ownerDocument.documentElement, n)) {
      if (r !== null && Pi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = oa(n, i);
          var a = oa(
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
  var Ud = E && "documentMode" in document && 11 >= document.documentMode, Fn = null, Li = null, wr = null, Mi = !1;
  function ua(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Mi || Fn == null || Fn !== z(r) || (r = Fn, "selectionStart" in r && Pi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && xr(wr, r) || (wr = r, r = fl(Li, "onSelect"), 0 < r.length && (t = new Si("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Fn)));
  }
  function ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $n = { animationend: ul("Animation", "AnimationEnd"), animationiteration: ul("Animation", "AnimationIteration"), animationstart: ul("Animation", "AnimationStart"), transitionend: ul("Transition", "TransitionEnd") }, Di = {}, ca = {};
  E && (ca = document.createElement("div").style, "AnimationEvent" in window || (delete $n.animationend.animation, delete $n.animationiteration.animation, delete $n.animationstart.animation), "TransitionEvent" in window || delete $n.transitionend.transition);
  function cl(e) {
    if (Di[e]) return Di[e];
    if (!$n[e]) return e;
    var t = $n[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ca) return Di[e] = t[n];
    return e;
  }
  var da = cl("animationend"), fa = cl("animationiteration"), pa = cl("animationstart"), ha = cl("transitionend"), ma = /* @__PURE__ */ new Map(), ga = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ma.set(e, t), v(t, [e]);
  }
  for (var Ri = 0; Ri < ga.length; Ri++) {
    var Ii = ga[Ri], Hd = Ii.toLowerCase(), Bd = Ii[0].toUpperCase() + Ii.slice(1);
    Zt(Hd, "on" + Bd);
  }
  Zt(da, "onAnimationEnd"), Zt(fa, "onAnimationIteration"), Zt(pa, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(ha, "onTransitionEnd"), j("onMouseEnter", ["mouseout", "mouseover"]), j("onMouseLeave", ["mouseout", "mouseover"]), j("onPointerEnter", ["pointerout", "pointerover"]), j("onPointerLeave", ["pointerout", "pointerover"]), v("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), v("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), v("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), v("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), v("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Vd = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
  function va(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Hc(r, t, void 0, e), e.currentTarget = null;
  }
  function ya(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var a = r.length - 1; 0 <= a; a--) {
          var d = r[a], p = d.instance, C = d.currentTarget;
          if (d = d.listener, p !== i && l.isPropagationStopped()) break e;
          va(l, d, C), i = p;
        }
        else for (a = 0; a < r.length; a++) {
          if (d = r[a], p = d.instance, C = d.currentTarget, d = d.listener, p !== i && l.isPropagationStopped()) break e;
          va(l, d, C), i = p;
        }
      }
    }
    if (Yr) throw e = fi, Yr = !1, fi = null, e;
  }
  function Ee(e, t) {
    var n = t[Bi];
    n === void 0 && (n = t[Bi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (xa(t, e, 2, !1), n.add(r));
  }
  function Fi(e, t, n) {
    var r = 0;
    t && (r |= 4), xa(n, e, r, t);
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
  function xa(e, t, n, r) {
    switch (Hs(t)) {
      case 1:
        var l = ld;
        break;
      case 4:
        l = id;
        break;
      default:
        l = xi;
    }
    n = l.bind(null, t, n, e), l = void 0, !di || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function $i(e, t, n, r, l) {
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
    Ns(function() {
      var C = i, R = ai(n), F = [];
      e: {
        var M = ma.get(e);
        if (M !== void 0) {
          var B = Si, Q = e;
          switch (e) {
            case "keypress":
              if (il(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = wd;
              break;
            case "focusin":
              Q = "focus", B = Ei;
              break;
            case "focusout":
              Q = "blur", B = Ei;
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
              B = Ws;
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
          if (M = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", M && n !== si && (Q = n.relatedTarget || n.fromElement) && (mn(Q) || Q[Ft])) break e;
          if ((B || M) && (M = R.window === R ? R : (M = R.ownerDocument) ? M.defaultView || M.parentWindow : window, B ? (Q = n.relatedTarget || n.toElement, B = C, Q = Q ? mn(Q) : null, Q !== null && ($e = hn(Q), Q !== $e || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (B = null, Q = C), B !== Q)) {
            if (Y = Ws, $ = "onMouseLeave", w = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (Y = Ks, $ = "onPointerLeave", w = "onPointerEnter", g = "pointer"), $e = B == null ? M : bn(B), k = Q == null ? M : bn(Q), M = new Y($, g + "leave", B, n, R), M.target = $e, M.relatedTarget = k, $ = null, mn(R) === C && (Y = new Y(w, g + "enter", Q, n, R), Y.target = k, Y.relatedTarget = $e, $ = Y), $e = $, B && Q) t: {
              for (Y = B, w = Q, g = 0, k = Y; k; k = An(k)) g++;
              for (k = 0, $ = w; $; $ = An($)) k++;
              for (; 0 < g - k; ) Y = An(Y), g--;
              for (; 0 < k - g; ) w = An(w), k--;
              for (; g--; ) {
                if (Y === w || w !== null && Y === w.alternate) break t;
                Y = An(Y), w = An(w);
              }
              Y = null;
            }
            else Y = null;
            B !== null && wa(F, M, B, Y, !1), Q !== null && $e !== null && wa(F, $e, Q, Y, !0);
          }
        }
        e: {
          if (M = C ? bn(C) : window, B = M.nodeName && M.nodeName.toLowerCase(), B === "select" || B === "input" && M.type === "file") var G = Rd;
          else if (Js(M)) if (ta) G = Ad;
          else {
            G = Fd;
            var J = Id;
          }
          else (B = M.nodeName) && B.toLowerCase() === "input" && (M.type === "checkbox" || M.type === "radio") && (G = $d);
          if (G && (G = G(e, C))) {
            ea(F, G, n, R);
            break e;
          }
          J && J(e, M, C), e === "focusout" && (J = M._wrapperState) && J.controlled && M.type === "number" && It(M, "number", M.value);
        }
        switch (J = C ? bn(C) : window, e) {
          case "focusin":
            (Js(J) || J.contentEditable === "true") && (Fn = J, Li = C, wr = null);
            break;
          case "focusout":
            wr = Li = Fn = null;
            break;
          case "mousedown":
            Mi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Mi = !1, ua(F, n, R);
            break;
          case "selectionchange":
            if (Ud) break;
          case "keydown":
          case "keyup":
            ua(F, n, R);
        }
        var ee;
        if (_i) e: {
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
        else In ? Zs(e, n) && (re = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (re = "onCompositionStart");
        re && (Ys && n.locale !== "ko" && (In || re !== "onCompositionStart" ? re === "onCompositionEnd" && In && (ee = Bs()) : (Xt = R, ki = "value" in Xt ? Xt.value : Xt.textContent, In = !0)), J = fl(C, re), 0 < J.length && (re = new Qs(re, e, null, n, R), F.push({ event: re, listeners: J }), ee ? re.data = ee : (ee = qs(n), ee !== null && (re.data = ee)))), (ee = Td ? Pd(e, n) : Ld(e, n)) && (C = fl(C, "onBeforeInput"), 0 < C.length && (R = new Qs("onBeforeInput", "beforeinput", null, n, R), F.push({ event: R, listeners: C }), R.data = ee));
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
  function An(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function wa(e, t, n, r, l) {
    for (var i = t._reactName, a = []; n !== null && n !== r; ) {
      var d = n, p = d.alternate, C = d.stateNode;
      if (p !== null && p === r) break;
      d.tag === 5 && C !== null && (d = C, l ? (p = lr(n, i), p != null && a.unshift(jr(n, p, d))) : l || (p = lr(n, i), p != null && a.push(jr(n, p, d)))), n = n.return;
    }
    a.length !== 0 && e.push({ event: t, listeners: a });
  }
  var Wd = /\r\n?/g, Qd = /\u0000|\uFFFD/g;
  function ka(e) {
    return (typeof e == "string" ? e : "" + e).replace(Wd, `
`).replace(Qd, "");
  }
  function pl(e, t, n) {
    if (t = ka(t), ka(e) !== t && n) throw Error(s(425));
  }
  function hl() {
  }
  var Ai = null, Oi = null;
  function bi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ui = typeof setTimeout == "function" ? setTimeout : void 0, Kd = typeof clearTimeout == "function" ? clearTimeout : void 0, Sa = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sa < "u" ? function(e) {
    return Sa.resolve(null).then(e).catch(Gd);
  } : Ui;
  function Gd(e) {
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
  var On = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + On, Nr = "__reactProps$" + On, Ft = "__reactContainer$" + On, Bi = "__reactEvents$" + On, Xd = "__reactListeners$" + On, Zd = "__reactHandles$" + On;
  function mn(e) {
    var t = e[Lt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Ft] || n[Lt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ja(e); e !== null; ) {
          if (n = e[Lt]) return n;
          e = ja(e);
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
  function bn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function ml(e) {
    return e[Nr] || null;
  }
  var Vi = [], Un = -1;
  function Jt(e) {
    return { current: e };
  }
  function Ce(e) {
    0 > Un || (e.current = Vi[Un], Vi[Un] = null, Un--);
  }
  function je(e, t) {
    Un++, Vi[Un] = e.current, e.current = t;
  }
  var en = {}, Ye = Jt(en), tt = Jt(!1), gn = en;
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
    Ce(tt), Ce(Ye);
  }
  function Na(e, t, n) {
    if (Ye.current !== en) throw Error(s(168));
    je(Ye, t), je(tt, n);
  }
  function Ea(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, ue(e) || "Unknown", l));
    return P({}, n, r);
  }
  function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, gn = Ye.current, je(Ye, e), je(tt, tt.current), !0;
  }
  function Ca(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = Ea(e, t, gn), r.__reactInternalMemoizedMergedChildContext = e, Ce(tt), Ce(Ye), je(Ye, e)) : Ce(tt), je(tt, n);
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
        throw $t !== null && ($t = $t.slice(e + 1)), Ts(pi, tn), l;
      } finally {
        xe = t, Wi = !1;
      }
    }
    return null;
  }
  var Bn = [], Vn = 0, xl = null, wl = 0, ht = [], mt = 0, vn = null, At = 1, Ot = "";
  function yn(e, t) {
    Bn[Vn++] = wl, Bn[Vn++] = xl, xl = e, wl = t;
  }
  function za(e, t, n) {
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
  function Qi(e) {
    e.return !== null && (yn(e, 1), za(e, 1, 0));
  }
  function Ki(e) {
    for (; e === xl; ) xl = Bn[--Vn], Bn[Vn] = null, wl = Bn[--Vn], Bn[Vn] = null;
    for (; e === vn; ) vn = ht[--mt], ht[mt] = null, Ot = ht[--mt], ht[mt] = null, At = ht[--mt], ht[mt] = null;
  }
  var at = null, ut = null, Te = !1, Nt = null;
  function Ta(e, t) {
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
  function Yi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Gi(e) {
    if (Te) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Pa(e, t)) {
          if (Yi(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = at;
          t && Pa(e, t) ? Ta(r, n) : (e.flags = e.flags & -4097 | 2, Te = !1, at = e);
        }
      } else {
        if (Yi(e)) throw Error(s(418));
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
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !bi(e.type, e.memoizedProps)), t && (t = ut)) {
      if (Yi(e)) throw Ma(), Error(s(418));
      for (; t; ) Ta(e, t), t = qt(t.nextSibling);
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
  function Ma() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Wn() {
    ut = at = null, Te = !1;
  }
  function Xi(e) {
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
  function Da(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Ra(e) {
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
      return g === null || g.tag !== 6 ? (g = Ho(k, w.mode, $), g.return = w, g) : (g = l(g, k), g.return = w, g);
    }
    function p(w, g, k, $) {
      var G = k.type;
      return G === ae ? R(w, g, k.props.children, $, k.key) : g !== null && (g.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ze && Da(G) === g.type) ? ($ = l(g, k.props), $.ref = Cr(w, g, k), $.return = w, $) : ($ = Ql(k.type, k.key, k.props, null, w.mode, $), $.ref = Cr(w, g, k), $.return = w, $);
    }
    function C(w, g, k, $) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== k.containerInfo || g.stateNode.implementation !== k.implementation ? (g = Bo(k, w.mode, $), g.return = w, g) : (g = l(g, k.children || []), g.return = w, g);
    }
    function R(w, g, k, $, G) {
      return g === null || g.tag !== 7 ? (g = Cn(k, w.mode, $, G), g.return = w, g) : (g = l(g, k), g.return = w, g);
    }
    function F(w, g, k) {
      if (typeof g == "string" && g !== "" || typeof g == "number") return g = Ho("" + g, w.mode, k), g.return = w, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case De:
            return k = Ql(g.type, g.key, g.props, null, w.mode, k), k.ref = Cr(w, null, g), k.return = w, k;
          case he:
            return g = Bo(g, w.mode, k), g.return = w, g;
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
      return e && ee.forEach(function(Df) {
        return t(w, Df);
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
                  } else if (J.elementType === G || typeof G == "object" && G !== null && G.$$typeof === ze && Da(G) === J.type) {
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
              g = Bo(k, w.mode, $), g.return = w, w = g;
            }
            return a(w);
          case ze:
            return J = k._init, $e(w, g, J(k._payload), $);
        }
        if (tr(k)) return Q(w, g, k, $);
        if (N(k)) return Y(w, g, k, $);
        Sl(w, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" ? (k = "" + k, g !== null && g.tag === 6 ? (n(w, g.sibling), g = l(g, k), g.return = w, w = g) : (n(w, g), g = Ho(k, w.mode, $), g.return = w, w = g), a(w)) : n(w, g);
    }
    return $e;
  }
  var Qn = Ra(!0), Ia = Ra(!1), jl = Jt(null), Nl = null, Kn = null, Zi = null;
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
  function Yn(e, t) {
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
  function Fa(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, to(t)) : (n.next = l.next, l.next = n), t.interleaved = n, bt(e, r);
  }
  function bt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var nn = !1;
  function no(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function $a(e, t) {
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
    return l = r.interleaved, l === null ? (t.next = t, to(r)) : (t.next = l.next, l.next = t), r.interleaved = t, bt(e, n);
  }
  function El(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, gi(e, n);
    }
  }
  function Aa(e, t) {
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
  function Oa(e, t, n) {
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
  function ro(e, t) {
    switch (je(Tr, t), je(zr, e), je(Mt, _r), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : li(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = li(t, e);
    }
    Ce(Mt), je(Mt, t);
  }
  function Gn() {
    Ce(Mt), Ce(zr), Ce(Tr);
  }
  function ba(e) {
    wn(Tr.current);
    var t = wn(Mt.current), n = li(t, e.type);
    t !== n && (je(zr, e), je(Mt, n));
  }
  function lo(e) {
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
  var io = [];
  function oo() {
    for (var e = 0; e < io.length; e++) io[e]._workInProgressVersionPrimary = null;
    io.length = 0;
  }
  var zl = we.ReactCurrentDispatcher, so = we.ReactCurrentBatchConfig, kn = 0, Me = null, be = null, He = null, Tl = !1, Pr = !1, Lr = 0, ef = 0;
  function Ge() {
    throw Error(s(321));
  }
  function ao(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!jt(e[n], t[n])) return !1;
    return !0;
  }
  function uo(e, t, n, r, l, i) {
    if (kn = i, Me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zl.current = e === null || e.memoizedState === null ? lf : of, e = n(r, l), Pr) {
      i = 0;
      do {
        if (Pr = !1, Lr = 0, 25 <= i) throw Error(s(301));
        i += 1, He = be = null, t.updateQueue = null, zl.current = sf, e = n(r, l);
      } while (Pr);
    }
    if (zl.current = Ml, t = be !== null && be.next !== null, kn = 0, He = be = Me = null, Tl = !1, t) throw Error(s(300));
    return e;
  }
  function co() {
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
  function fo(e) {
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
  function po(e) {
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
  function Ua() {
  }
  function Ha(e, t) {
    var n = Me, r = vt(), l = t(), i = !jt(r.memoizedState, l);
    if (i && (r.memoizedState = l, rt = !0), r = r.queue, ho(Wa.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || He !== null && He.memoizedState.tag & 1) {
      if (n.flags |= 2048, Dr(9, Va.bind(null, n, r, l, t), void 0, null), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ba(n, t, l);
    }
    return l;
  }
  function Ba(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Va(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Qa(t) && Ka(e);
  }
  function Wa(e, t, n) {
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
    t !== null && zt(t, e, 1, -1);
  }
  function Ya(e) {
    var t = Dt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Mr, lastRenderedState: e }, t.queue = e, e = e.dispatch = rf.bind(null, Me, e), [t.memoizedState, e];
  }
  function Dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Me.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ga() {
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
      if (i = a.destroy, r !== null && ao(r, a.deps)) {
        l.memoizedState = Dr(t, n, i, r);
        return;
      }
    }
    Me.flags |= e, l.memoizedState = Dr(1 | t, n, i, r);
  }
  function Xa(e, t) {
    return Pl(8390656, 8, e, t);
  }
  function ho(e, t) {
    return Ll(2048, 8, e, t);
  }
  function Za(e, t) {
    return Ll(4, 2, e, t);
  }
  function qa(e, t) {
    return Ll(4, 4, e, t);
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
    return n = n != null ? n.concat([e]) : null, Ll(4, 4, Ja.bind(null, t, e), n);
  }
  function mo() {
  }
  function tu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function nu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ru(e, t, n) {
    return (kn & 21) === 0 ? (e.baseState && (e.baseState = !1, rt = !0), e.memoizedState = n) : (jt(n, t) || (n = Ds(), Me.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function tf(e, t) {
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
  function lu() {
    return vt().memoizedState;
  }
  function nf(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, iu(e)) ou(t, n);
    else if (n = Fa(e, t, n, r), n !== null) {
      var l = Je();
      zt(n, e, r, l), su(n, t, r);
    }
  }
  function rf(e, t, n) {
    var r = an(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (iu(e)) ou(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var a = t.lastRenderedState, d = i(a, n);
        if (l.hasEagerState = !0, l.eagerState = d, jt(d, a)) {
          var p = t.interleaved;
          p === null ? (l.next = l, to(t)) : (l.next = p.next, p.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = Fa(e, t, l, r), n !== null && (l = Je(), zt(n, e, r, l), su(n, t, r));
    }
  }
  function iu(e) {
    var t = e.alternate;
    return e === Me || t !== null && t === Me;
  }
  function ou(e, t) {
    Pr = Tl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function su(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, gi(e, n);
    }
  }
  var Ml = { readContext: gt, useCallback: Ge, useContext: Ge, useEffect: Ge, useImperativeHandle: Ge, useInsertionEffect: Ge, useLayoutEffect: Ge, useMemo: Ge, useReducer: Ge, useRef: Ge, useState: Ge, useDebugValue: Ge, useDeferredValue: Ge, useTransition: Ge, useMutableSource: Ge, useSyncExternalStore: Ge, useId: Ge, unstable_isNewReconciler: !1 }, lf = { readContext: gt, useCallback: function(e, t) {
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = nf.bind(null, Me, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Dt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ya, useDebugValue: mo, useDeferredValue: function(e) {
    return Dt().memoizedState = e;
  }, useTransition: function() {
    var e = Ya(!1), t = e[0];
    return e = tf.bind(null, e[1]), Dt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Me, l = Dt();
    if (Te) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Ba(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Xa(Wa.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Dr(9, Va.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Dt(), t = Be.identifierPrefix;
    if (Te) {
      var n = Ot, r = At;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Lr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ef++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, of = {
    readContext: gt,
    useCallback: tu,
    useContext: gt,
    useEffect: ho,
    useImperativeHandle: eu,
    useInsertionEffect: Za,
    useLayoutEffect: qa,
    useMemo: nu,
    useReducer: fo,
    useRef: Ga,
    useState: function() {
      return fo(Mr);
    },
    useDebugValue: mo,
    useDeferredValue: function(e) {
      var t = vt();
      return ru(t, be.memoizedState, e);
    },
    useTransition: function() {
      var e = fo(Mr)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: Ua,
    useSyncExternalStore: Ha,
    useId: lu,
    unstable_isNewReconciler: !1
  }, sf = { readContext: gt, useCallback: tu, useContext: gt, useEffect: ho, useImperativeHandle: eu, useInsertionEffect: Za, useLayoutEffect: qa, useMemo: nu, useReducer: po, useRef: Ga, useState: function() {
    return po(Mr);
  }, useDebugValue: mo, useDeferredValue: function(e) {
    var t = vt();
    return be === null ? t.memoizedState = e : ru(t, be.memoizedState, e);
  }, useTransition: function() {
    var e = po(Mr)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: Ua, useSyncExternalStore: Ha, useId: lu, unstable_isNewReconciler: !1 };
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
  function au(e, t, n, r, l, i, a) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, a) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(l, i) : !0;
  }
  function uu(e, t, n) {
    var r = !1, l = en, i = t.contextType;
    return typeof i == "object" && i !== null ? i = gt(i) : (l = nt(t) ? gn : Ye.current, r = t.contextTypes, i = (r = r != null) ? Hn(e, l) : en), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function cu(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Dl.enqueueReplaceState(t, t.state, null);
  }
  function vo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, no(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? l.context = gt(i) : (i = nt(t) ? gn : Ye.current, l.context = Hn(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (go(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Dl.enqueueReplaceState(l, l.state, null), Cl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xn(e, t) {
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
  var af = typeof WeakMap == "function" ? WeakMap : Map;
  function du(e, t, n) {
    n = Ut(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      bl || (bl = !0, Ro = r), xo(e, t);
    }, n;
  }
  function fu(e, t, n) {
    n = Ut(-1, n), n.tag = 3;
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
      var a = t.stack;
      this.componentDidCatch(t.value, { componentStack: a !== null ? a : "" });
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
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ut(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var uf = we.ReactCurrentOwner, rt = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? Ia(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function gu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Yn(t, l), r = uo(e, t, n, r, i, l), n = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ht(e, t, l)) : (Te && n && Qi(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function vu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Uo(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, yu(e, t, i, r, l)) : (e = Ql(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var a = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xr, n(a, r) && e.ref === t.ref) return Ht(e, t, l);
    }
    return t.flags |= 1, e = cn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function yu(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (xr(i, r) && e.ref === t.ref) if (rt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (rt = !0);
      else return t.lanes = e.lanes, Ht(e, t, l);
    }
    return wo(e, t, n, r, l);
  }
  function xu(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, je(qn, ct), ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, je(qn, ct), ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, je(qn, ct), ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, je(qn, ct), ct |= r;
    return qe(e, t, l, n), t.child;
  }
  function wu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function wo(e, t, n, r, l) {
    var i = nt(n) ? gn : Ye.current;
    return i = Hn(t, i), Yn(t, l), n = uo(e, t, n, r, i, l), r = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ht(e, t, l)) : (Te && r && Qi(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function ku(e, t, n, r, l) {
    if (nt(n)) {
      var i = !0;
      vl(t);
    } else i = !1;
    if (Yn(t, l), t.stateNode === null) Il(e, t), uu(t, n, r), vo(t, n, r, l), r = !0;
    else if (e === null) {
      var a = t.stateNode, d = t.memoizedProps;
      a.props = d;
      var p = a.context, C = n.contextType;
      typeof C == "object" && C !== null ? C = gt(C) : (C = nt(n) ? gn : Ye.current, C = Hn(t, C));
      var R = n.getDerivedStateFromProps, F = typeof R == "function" || typeof a.getSnapshotBeforeUpdate == "function";
      F || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== r || p !== C) && cu(t, a, r, C), nn = !1;
      var M = t.memoizedState;
      a.state = M, Cl(t, r, a, l), p = t.memoizedState, d !== r || M !== p || tt.current || nn ? (typeof R == "function" && (go(t, n, R, r), p = t.memoizedState), (d = nn || au(t, n, d, r, M, p, C)) ? (F || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = C, r = d) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      a = t.stateNode, $a(e, t), d = t.memoizedProps, C = t.type === t.elementType ? d : Et(t.type, d), a.props = C, F = t.pendingProps, M = a.context, p = n.contextType, typeof p == "object" && p !== null ? p = gt(p) : (p = nt(n) ? gn : Ye.current, p = Hn(t, p));
      var B = n.getDerivedStateFromProps;
      (R = typeof B == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (d !== F || M !== p) && cu(t, a, r, p), nn = !1, M = t.memoizedState, a.state = M, Cl(t, r, a, l);
      var Q = t.memoizedState;
      d !== F || M !== Q || tt.current || nn ? (typeof B == "function" && (go(t, n, B, r), Q = t.memoizedState), (C = nn || au(t, n, C, r, M, Q, p) || !1) ? (R || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, Q, p), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, Q, p)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Q), a.props = r, a.state = Q, a.context = p, r = C) : (typeof a.componentDidUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ko(e, t, n, r, i, l);
  }
  function ko(e, t, n, r, l, i) {
    wu(e, t);
    var a = (t.flags & 128) !== 0;
    if (!r && !a) return l && Ca(t, n, !1), Ht(e, t, i);
    r = t.stateNode, uf.current = t;
    var d = a && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && a ? (t.child = Qn(t, e.child, null, i), t.child = Qn(t, null, d, i)) : qe(e, t, d, i), t.memoizedState = r.state, l && Ca(t, n, !0), t.child;
  }
  function Su(e) {
    var t = e.stateNode;
    t.pendingContext ? Na(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Na(e, t.context, !1), ro(e, t.containerInfo);
  }
  function ju(e, t, n, r, l) {
    return Wn(), Xi(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var So = { dehydrated: null, treeContext: null, retryLane: 0 };
  function jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Nu(e, t, n) {
    var r = t.pendingProps, l = Le.current, i = !1, a = (t.flags & 128) !== 0, d;
    if ((d = a) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), je(Le, l & 1), e === null)
      return Gi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (a = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, a = { mode: "hidden", children: a }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = a) : i = Kl(a, r, 0, null), e = Cn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = jo(n), t.memoizedState = So, e) : No(t, a));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return cf(e, t, a, r, d, l, n);
    if (i) {
      i = r.fallback, a = t.mode, l = e.child, d = l.sibling;
      var p = { mode: "hidden", children: r.children };
      return (a & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = p, t.deletions = null) : (r = cn(l, p), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = cn(d, i) : (i = Cn(i, a, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, a = e.child.memoizedState, a = a === null ? jo(n) : { baseLanes: a.baseLanes | n, cachePool: null, transitions: a.transitions }, i.memoizedState = a, i.childLanes = e.childLanes & ~n, t.memoizedState = So, r;
    }
    return i = e.child, e = i.sibling, r = cn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function No(e, t) {
    return t = Kl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Rl(e, t, n, r) {
    return r !== null && Xi(r), Qn(t, e.child, null, n), e = No(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function cf(e, t, n, r, l, i, a) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = yo(Error(s(422))), Rl(e, t, a, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = Kl({ mode: "visible", children: r.children }, l, 0, null), i = Cn(i, l, a, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, (t.mode & 1) !== 0 && Qn(t, e.child, null, a), t.child.memoizedState = jo(a), t.memoizedState = So, i);
    if ((t.mode & 1) === 0) return Rl(e, t, a, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var d = r.dgst;
      return r = d, i = Error(s(419)), r = yo(i, r, void 0), Rl(e, t, a, r);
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
      return bo(), r = yo(Error(s(421))), Rl(e, t, a, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = jf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ut = qt(l.nextSibling), at = t, Te = !0, Nt = null, e !== null && (ht[mt++] = At, ht[mt++] = Ot, ht[mt++] = vn, At = e.id, Ot = e.overflow, vn = t), t = No(t, r.children), t.flags |= 4096, t);
  }
  function Eu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), eo(e.return, t, n);
  }
  function Eo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Cu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (qe(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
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
    if (je(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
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
        ro(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        je(jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (je(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Nu(e, t, n) : (je(Le, Le.current & 1), e = Ht(e, t, n), e !== null ? e.sibling : null);
        je(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Cu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), je(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, xu(e, t, n);
    }
    return Ht(e, t, n);
  }
  var _u, Co, zu, Tu;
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
  }, Co = function() {
  }, zu = function(e, t, n, r) {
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
          l = ri(e, l), r = ri(e, r), i = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = hl);
      }
      ii(n, r);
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
  }, Tu = function(e, t, n, r) {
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
  function ff(e, t, n) {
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
        return r = t.stateNode, Gn(), Ce(tt), Ce(Ye), oo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && ($o(Nt), Nt = null))), Co(e, t), Xe(t), null;
      case 5:
        lo(t);
        var l = wn(Tr.current);
        if (n = t.type, e !== null && t.stateNode != null) zu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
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
                fs(r, i), Ee("invalid", r);
            }
            ii(n, i), l = null;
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
            a = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ms(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = a.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = a.createElement(n, { is: r.is }) : (e = a.createElement(n), n === "select" && (a = e, r.multiple ? a.multiple = !0 : r.size && (a.size = r.size))) : e = a.createElementNS(e, n), e[Lt] = t, e[Nr] = r, _u(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (a = oi(n, r), n) {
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
                  fs(e, r), l = ri(e, r), Ee("invalid", e);
                  break;
                default:
                  l = r;
              }
              ii(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var p = d[i];
                i === "style" ? ys(e, p) : i === "dangerouslySetInnerHTML" ? (p = p ? p.__html : void 0, p != null && gs(e, p)) : i === "children" ? typeof p == "string" ? (n !== "textarea" || p !== "") && nr(e, p) : typeof p == "number" && nr(e, "" + p) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (h.hasOwnProperty(i) ? p != null && i === "onScroll" && Ee("scroll", e) : p != null && Pe(e, i, p, a));
              }
              switch (n) {
                case "input":
                  et(e), pt(e, r, !1);
                  break;
                case "textarea":
                  et(e), hs(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + Z(r.value));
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
        if (e && t.stateNode != null) Tu(e, t, e.memoizedProps, r);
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
          if (Te && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ma(), Wn(), t.flags |= 98560, i = !1;
          else if (i = kl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!i) throw Error(s(318));
              if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[Lt] = t;
            } else Wn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Xe(t), i = !1;
          } else Nt !== null && ($o(Nt), Nt = null), i = !0;
          if (!i) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? Ue === 0 && (Ue = 3) : bo())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Gn(), Co(e, t), e === null && Sr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Ji(t.type._context), Xe(t), null;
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
          i.tail !== null && Fe() > Jn && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = _l(a), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Rr(i, !0), i.tail === null && i.tailMode === "hidden" && !a.alternate && !Te) return Xe(t), null;
          } else 2 * Fe() - i.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, Rr(i, !1), t.lanes = 4194304);
          i.isBackwards ? (a.sibling = t.child, t.child = a) : (n = i.last, n !== null ? n.sibling = a : t.child = a, i.last = a);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Fe(), t.sibling = null, n = Le.current, je(Le, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
      case 22:
      case 23:
        return Oo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ct & 1073741824) !== 0 && (Xe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Xe(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function pf(e, t) {
    switch (Ki(t), t.tag) {
      case 1:
        return nt(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Gn(), Ce(tt), Ce(Ye), oo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return lo(t), null;
      case 13:
        if (Ce(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Wn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ce(Le), null;
      case 4:
        return Gn(), null;
      case 10:
        return Ji(t.type._context), null;
      case 22:
      case 23:
        return Oo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Fl = !1, Ze = !1, hf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ie(e, t, r);
    }
    else n.current = null;
  }
  function _o(e, t, n) {
    try {
      n();
    } catch (r) {
      Ie(e, t, r);
    }
  }
  var Pu = !1;
  function mf(e, t) {
    if (Ai = nl, e = aa(), Pi(e)) {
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
    for (Oi = { focusedElem: e, selectionRange: n }, nl = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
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
    return Q = Pu, Pu = !1, Q;
  }
  function Ir(e, t, n) {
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
    t !== null && (e.alternate = null, Lu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Nr], delete t[Bi], delete t[Xd], delete t[Zd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Mu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Du(e) {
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
  var We = null, Ct = !1;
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
        var r = We, l = Ct;
        We = null, ln(e, t, n), We = r, Ct = l, We !== null && (Ct ? (e = We, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : We.removeChild(n.stateNode));
        break;
      case 18:
        We !== null && (Ct ? (e = We, n = n.stateNode, e.nodeType === 8 ? Hi(e.parentNode, n) : e.nodeType === 1 && Hi(e, n), pr(e)) : Hi(We, n.stateNode));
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
            i = i.tag, a !== void 0 && ((i & 2) !== 0 || (i & 4) !== 0) && _o(n, t, a), l = l.next;
          } while (l !== r);
        }
        ln(e, t, n);
        break;
      case 1:
        if (!Ze && (Zn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
        Ru(i, a, l), We = null, Ct = !1;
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
        _t(t, e), Rt(e), r & 512 && n !== null && Zn(n, n.return);
        break;
      case 5:
        if (_t(t, e), Rt(e), r & 512 && n !== null && Zn(n, n.return), e.flags & 32) {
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
            d === "input" && i.type === "radio" && i.name != null && Se(l, i), oi(d, a);
            var C = oi(d, i);
            for (a = 0; a < p.length; a += 2) {
              var R = p[a], F = p[a + 1];
              R === "style" ? ys(l, F) : R === "dangerouslySetInnerHTML" ? gs(l, F) : R === "children" ? nr(l, F) : Pe(l, R, F, C);
            }
            switch (d) {
              case "input":
                de(l, i);
                break;
              case "textarea":
                ps(l, i);
                break;
              case "select":
                var M = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var B = i.value;
                B != null ? Pn(l, !!i.multiple, B, !1) : M !== !!i.multiple && (i.defaultValue != null ? Pn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Pn(l, !!i.multiple, i.multiple ? [] : "", !1));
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
        _t(t, e), Rt(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Do = Fe())), r & 4 && Iu(e);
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
                  Zn(M, M.return);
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
                  Zn(M, M.return);
                  break;
                case 22:
                  if (M.memoizedState !== null) {
                    Ou(F);
                    continue;
                  }
              }
              B !== null ? (B.return = M, V = B) : Ou(F);
            }
            R = R.sibling;
          }
          e: for (R = null, F = e; ; ) {
            if (F.tag === 5) {
              if (R === null) {
                R = F;
                try {
                  l = F.stateNode, C ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = F.stateNode, p = F.memoizedProps.style, a = p != null && p.hasOwnProperty("display") ? p.display : null, d.style.display = vs("display", a));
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
            r.flags & 32 && (nr(l, ""), r.flags &= -33);
            var i = Du(e);
            Po(e, i, l);
            break;
          case 3:
          case 4:
            var a = r.stateNode.containerInfo, d = Du(e);
            To(e, d, a);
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
        var a = l.memoizedState !== null || Fl;
        if (!a) {
          var d = l.alternate, p = d !== null && d.memoizedState !== null || Ze;
          d = Fl;
          var C = Ze;
          if (Fl = a, (Ze = p) && !C) for (V = l; V !== null; ) a = V, p = a.child, a.tag === 22 && a.memoizedState !== null ? bu(l) : p !== null ? (p.return = a, V = p) : bu(l);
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
              var a = t.updateQueue;
              if (a !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Oa(t, a, n);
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
          Ze || t.flags & 512 && zo(t);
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
              zo(t);
            } catch (p) {
              Ie(t, i, p);
            }
            break;
          case 5:
            var a = t.return;
            try {
              zo(t);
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
  var vf = Math.ceil, Al = we.ReactCurrentDispatcher, Lo = we.ReactCurrentOwner, yt = we.ReactCurrentBatchConfig, pe = 0, Be = null, Ae = null, Qe = 0, ct = 0, qn = Jt(0), Ue = 0, Fr = null, Sn = 0, Ol = 0, Mo = 0, $r = null, lt = null, Do = 0, Jn = 1 / 0, Bt = null, bl = !1, Ro = null, on = null, Ul = !1, sn = null, Hl = 0, Ar = 0, Io = null, Bl = -1, Vl = 0;
  function Je() {
    return (pe & 6) !== 0 ? Fe() : Bl !== -1 ? Bl : Bl = Fe();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (pe & 2) !== 0 && Qe !== 0 ? Qe & -Qe : Jd.transition !== null ? (Vl === 0 && (Vl = Ds()), Vl) : (e = xe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Hs(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Ar) throw Ar = 0, Io = null, Error(s(185));
    ar(e, n, r), ((pe & 2) === 0 || e !== Be) && (e === Be && ((pe & 2) === 0 && (Ol |= n), Ue === 4 && un(e, Qe)), it(e, r), n === 1 && pe === 0 && (t.mode & 1) === 0 && (Jn = Fe() + 500, yl && tn()));
  }
  function it(e, t) {
    var n = e.callbackNode;
    Jc(e, t);
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Ps(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ps(n), t === 1) e.tag === 0 ? qd(Hu.bind(null, e)) : _a(Hu.bind(null, e)), Yd(function() {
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
            n = Gr;
            break;
          case 536870912:
            n = Ms;
            break;
          default:
            n = Gr;
        }
        n = Xu(n, Uu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Uu(e, t) {
    if (Bl = -1, Vl = 0, (pe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Wl(e, r);
    else {
      t = r;
      var l = pe;
      pe |= 2;
      var i = Vu();
      (Be !== e || Qe !== t) && (Bt = null, Jn = Fe() + 500, Nn(e, t));
      do
        try {
          wf();
          break;
        } catch (d) {
          Bu(e, d);
        }
      while (!0);
      qi(), Al.current = i, pe = l, Ae !== null ? t = 0 : (Be = null, Qe = 0, t = Ue);
    }
    if (t !== 0) {
      if (t === 2 && (l = hi(e), l !== 0 && (r = l, t = Fo(e, l))), t === 1) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
      if (t === 6) un(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !yf(l) && (t = Wl(e, r), t === 2 && (i = hi(e), i !== 0 && (r = i, t = Fo(e, i))), t === 1)) throw n = Fr, Nn(e, 0), un(e, r), it(e, Fe()), n;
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
              e.timeoutHandle = Ui(En.bind(null, e, lt, Bt), t);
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
            if (r = l, r = Fe() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * vf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Ui(En.bind(null, e, lt, Bt), r);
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
    var n = $r;
    return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Wl(e, t), e !== 2 && (t = lt, lt = n, t !== null && $o(t)), e;
  }
  function $o(e) {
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
  function Hu(e) {
    if ((pe & 6) !== 0) throw Error(s(327));
    er();
    var t = Jr(e, 0);
    if ((t & 1) === 0) return it(e, Fe()), null;
    var n = Wl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = hi(e);
      r !== 0 && (t = r, n = Fo(e, r));
    }
    if (n === 1) throw n = Fr, Nn(e, 0), un(e, t), it(e, Fe()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), it(e, Fe()), null;
  }
  function Ao(e, t) {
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
  function Oo() {
    ct = qn.current, Ce(qn);
  }
  function Nn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Kd(n)), Ae !== null) for (n = Ae.return; n !== null; ) {
      var r = n;
      switch (Ki(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && gl();
          break;
        case 3:
          Gn(), Ce(tt), Ce(Ye), oo();
          break;
        case 5:
          lo(r);
          break;
        case 4:
          Gn();
          break;
        case 13:
          Ce(Le);
          break;
        case 19:
          Ce(Le);
          break;
        case 10:
          Ji(r.type._context);
          break;
        case 22:
        case 23:
          Oo();
      }
      n = n.return;
    }
    if (Be = e, Ae = e = cn(e.current, null), Qe = ct = t, Ue = 0, Fr = null, Mo = Ol = Sn = 0, lt = $r = null, xn !== null) {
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
  function Bu(e, t) {
    do {
      var n = Ae;
      try {
        if (qi(), zl.current = Ml, Tl) {
          for (var r = Me.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Tl = !1;
        }
        if (kn = 0, He = be = Me = null, Pr = !1, Lr = 0, Lo.current = null, n === null || n.return === null) {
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
            var B = hu(a);
            if (B !== null) {
              B.flags &= -257, mu(B, a, d, i, t), B.mode & 1 && pu(i, C, t), t = B, p = C;
              var Q = t.updateQueue;
              if (Q === null) {
                var Y = /* @__PURE__ */ new Set();
                Y.add(p), t.updateQueue = Y;
              } else Q.add(p);
              break e;
            } else {
              if ((t & 1) === 0) {
                pu(i, C, t), bo();
                break e;
              }
              p = Error(s(426));
            }
          } else if (Te && d.mode & 1) {
            var $e = hu(a);
            if ($e !== null) {
              ($e.flags & 65536) === 0 && ($e.flags |= 256), mu($e, a, d, i, t), Xi(Xn(p, d));
              break e;
            }
          }
          i = p = Xn(p, d), Ue !== 4 && (Ue = 2), $r === null ? $r = [i] : $r.push(i), i = a;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var w = du(i, p, t);
                Aa(i, w);
                break e;
              case 1:
                d = p;
                var g = i.type, k = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof g.getDerivedStateFromError == "function" || k !== null && typeof k.componentDidCatch == "function" && (on === null || !on.has(k)))) {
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
      } catch (G) {
        t = G, Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Vu() {
    var e = Al.current;
    return Al.current = Ml, e === null ? Ml : e;
  }
  function bo() {
    (Ue === 0 || Ue === 3 || Ue === 2) && (Ue = 4), Be === null || (Sn & 268435455) === 0 && (Ol & 268435455) === 0 || un(Be, Qe);
  }
  function Wl(e, t) {
    var n = pe;
    pe |= 2;
    var r = Vu();
    (Be !== e || Qe !== t) && (Bt = null, Nn(e, t));
    do
      try {
        xf();
        break;
      } catch (l) {
        Bu(e, l);
      }
    while (!0);
    if (qi(), pe = n, Al.current = r, Ae !== null) throw Error(s(261));
    return Be = null, Qe = 0, Ue;
  }
  function xf() {
    for (; Ae !== null; ) Wu(Ae);
  }
  function wf() {
    for (; Ae !== null && !Vc(); ) Wu(Ae);
  }
  function Wu(e) {
    var t = Gu(e.alternate, e, ct);
    e.memoizedProps = e.pendingProps, t === null ? Qu(e) : Ae = t, Lo.current = null;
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
      yt.transition = null, xe = 1, kf(e, t, n, r);
    } finally {
      yt.transition = l, xe = r;
    }
    return null;
  }
  function kf(e, t, n, r) {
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
    if (ed(e, i), e === Be && (Ae = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ul || (Ul = !0, Xu(Gr, function() {
      return er(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = yt.transition, yt.transition = null;
      var a = xe;
      xe = 1;
      var d = pe;
      pe |= 4, Lo.current = null, mf(e, n), Fu(n, e), bd(Oi), nl = !!Ai, Oi = Ai = null, e.current = n, gf(n), Wc(), pe = d, xe = a, yt.transition = i;
    } else e.current = n;
    if (Ul && (Ul = !1, sn = e, Hl = l), i = e.pendingLanes, i === 0 && (on = null), Yc(n.stateNode), it(e, Fe()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (bl) throw bl = !1, e = Ro, Ro = null, e;
    return (Hl & 1) !== 0 && e.tag !== 0 && er(), i = e.pendingLanes, (i & 1) !== 0 ? e === Io ? Ar++ : (Ar = 0, Io = e) : Ar = 0, tn(), null;
  }
  function er() {
    if (sn !== null) {
      var e = Rs(Hl), t = yt.transition, n = xe;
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
                      if (Lu(R), R === C) {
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
  function Ku(e, t, n) {
    t = Xn(n, t), t = du(e, t, 1), e = rn(e, t, 1), t = Je(), e !== null && (ar(e, 1, t), it(e, t));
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
          e = Xn(n, e), e = fu(t, e, 1), t = rn(t, e, 1), e = Je(), t !== null && (ar(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Sf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (Ue === 4 || Ue === 3 && (Qe & 130023424) === Qe && 500 > Fe() - Do ? Nn(e, 0) : Mo |= n), it(e, t);
  }
  function Yu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qr, qr <<= 1, (qr & 130023424) === 0 && (qr = 4194304)));
    var n = Je();
    e = bt(e, t), e !== null && (ar(e, t, n), it(e, n));
  }
  function jf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Yu(e, n);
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
    r !== null && r.delete(t), Yu(e, n);
  }
  var Gu;
  Gu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || tt.current) rt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return rt = !1, df(e, t, n);
      rt = (e.flags & 131072) !== 0;
    }
    else rt = !1, Te && (t.flags & 1048576) !== 0 && za(t, wl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Il(e, t), e = t.pendingProps;
        var l = Hn(t, Ye.current);
        Yn(t, n), l = uo(null, t, r, e, l, n);
        var i = co();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, nt(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, no(t), l.updater = Dl, t.stateNode = l, l._reactInternals = t, vo(t, r, e, n), t = ko(null, t, r, !0, i, n)) : (t.tag = 0, Te && i && Qi(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Il(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Cf(r), e = Et(r, e), l) {
            case 0:
              t = wo(null, t, r, e, n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), wo(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), ku(e, t, r, l, n);
      case 3:
        e: {
          if (Su(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, $a(e, t), Cl(t, r, null, n);
          var a = t.memoizedState;
          if (r = a.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: a.cache, pendingSuspenseBoundaries: a.pendingSuspenseBoundaries, transitions: a.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Xn(Error(s(423)), t), t = ju(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Xn(Error(s(424)), t), t = ju(e, t, r, n, l);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), at = t, Te = !0, Nt = null, n = Ia(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Wn(), r === l) {
              t = Ht(e, t, n);
              break e;
            }
            qe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ba(t), e === null && Gi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = l.children, bi(r, l) ? a = null : i !== null && bi(r, i) && (t.flags |= 32), wu(e, t), qe(e, t, a, n), t.child;
      case 6:
        return e === null && Gi(t), null;
      case 13:
        return Nu(e, t, n);
      case 4:
        return ro(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : qe(e, t, r, n), t.child;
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
                  i.lanes |= n, p = i.alternate, p !== null && (p.lanes |= n), eo(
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
              a.lanes |= n, d = a.alternate, d !== null && (d.lanes |= n), eo(a, n, t), a = i.sibling;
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
        return l = t.type, r = t.pendingProps.children, Yn(t, n), l = gt(l), r = r(l), t.flags |= 1, qe(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = Et(r, t.pendingProps), l = Et(r.type, l), vu(e, t, r, l, n);
      case 15:
        return yu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Il(e, t), t.tag = 1, nt(r) ? (e = !0, vl(t)) : e = !1, Yn(t, n), uu(t, r, l), vo(t, r, l, n), ko(null, t, r, !0, e, n);
      case 19:
        return Cu(e, t, n);
      case 22:
        return xu(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Xu(e, t) {
    return Ts(e, t);
  }
  function Ef(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, n, r) {
    return new Ef(e, t, n, r);
  }
  function Uo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Cf(e) {
    if (typeof e == "function") return Uo(e) ? 1 : 0;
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
    if (r = e, typeof e == "function") Uo(e) && (a = 1);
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
  function Ho(e, t, n) {
    return e = xt(6, e, null, t), e.lanes = n, e;
  }
  function Bo(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function _f(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mi(0), this.expirationTimes = mi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Vo(e, t, n, r, l, i, a, d, p) {
    return e = new _f(e, t, n, d, p), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = xt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, no(i), e;
  }
  function zf(e, t, n) {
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
  function qu(e, t, n, r, l, i, a, d, p) {
    return e = Vo(n, r, !0, e, l, i, a, d, p), e.context = Zu(null), n = e.current, r = Je(), l = an(n), i = Ut(r, l), i.callback = t ?? null, rn(n, i, l), e.current.lanes = l, ar(e, l, r), it(e, r), e;
  }
  function Yl(e, t, n, r) {
    var l = t.current, i = Je(), a = an(l);
    return n = Zu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ut(i, a), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, a), e !== null && (zt(e, l, a, i), El(e, l, a)), a;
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
  function Ju(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Wo(e, t) {
    Ju(e, t), (e = e.alternate) && Ju(e, t);
  }
  function Tf() {
    return null;
  }
  var ec = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Qo(e) {
    this._internalRoot = e;
  }
  Xl.prototype.render = Qo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    Yl(e, t, null, null);
  }, Xl.prototype.unmount = Qo.prototype.unmount = function() {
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
      var t = $s();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gt.length && t !== 0 && t < Gt[n].priority; n++) ;
      Gt.splice(n, 0, e), n === 0 && bs(e);
    }
  };
  function Ko(e) {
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
          var C = Gl(a);
          i.call(C);
        };
      }
      var a = qu(t, r, e, 0, null, !1, !1, "", tc);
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
    var p = Vo(e, 0, !1, null, null, !1, !1, "", tc);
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
    } else a = Pf(n, t, e, l, r);
    return Gl(a);
  }
  Is = function(e) {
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
          var r = bt(e, 1);
          if (r !== null) {
            var l = Je();
            zt(r, e, 1, l);
          }
        }), Wo(e, 1);
    }
  }, vi = function(e) {
    if (e.tag === 13) {
      var t = bt(e, 134217728);
      if (t !== null) {
        var n = Je();
        zt(t, e, 134217728, n);
      }
      Wo(e, 134217728);
    }
  }, Fs = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = bt(e, t);
      if (n !== null) {
        var r = Je();
        zt(n, e, t, r);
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
  }, ui = function(e, t, n) {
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
        ps(e, n);
        break;
      case "select":
        t = n.value, t != null && Pn(e, !!n.multiple, t, !1);
    }
  }, Ss = Ao, js = jn;
  var Lf = { usingClientEntryPoint: !1, Events: [Er, bn, ml, ws, ks, Ao] }, Or = { findFiberByHostInstance: mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Mf = { bundleType: Or.bundleType, version: Or.version, rendererPackageName: Or.rendererPackageName, rendererConfig: Or.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: we.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = _s(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Or.findFiberByHostInstance || Tf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Jl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jl.isDisabled && Jl.supportsFiber) try {
      Xr = Jl.inject(Mf), Pt = Jl;
    } catch {
    }
  }
  return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lf, ot.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ko(t)) throw Error(s(200));
    return zf(e, t, null, n);
  }, ot.createRoot = function(e, t) {
    if (!Ko(e)) throw Error(s(299));
    var n = !1, r = "", l = ec;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Vo(e, 1, !1, null, null, n, !1, r, l), e[Ft] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Qo(t);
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
    if (!Ko(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", a = ec;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (a = n.onRecoverableError)), t = qu(t, null, e, 1, n ?? null, l, !1, i, a), e[Ft] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
  }, ot.unstable_batchedUpdates = Ao, ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Zl(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return ql(e, t, n, !1, r);
  }, ot.version = "18.3.1-next-f1338f8080-20240426", ot;
}
var uc;
function Hf() {
  if (uc) return Xo.exports;
  uc = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return u(), Xo.exports = Uf(), Xo.exports;
}
var cc;
function Bf() {
  if (cc) return ei;
  cc = 1;
  var u = Hf();
  return ei.createRoot = u.createRoot, ei.hydrateRoot = u.hydrateRoot, ei;
}
var Vf = Bf();
const Wf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}', ns = (u) => `faith.hub.${u}`, Ec = (u) => {
  if (u)
    try {
      return localStorage.getItem(ns(u)) || void 0;
    } catch {
      return;
    }
};
function os(u, c) {
  try {
    c ? localStorage.setItem(ns(u), c) : localStorage.removeItem(ns(u));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: u } }));
}
const Cc = (u) => `faith.device.${u}`, Qf = (u) => {
  if (u)
    try {
      return localStorage.getItem(Cc(u)) || void 0;
    } catch {
      return;
    }
};
function Kf(u, c) {
  try {
    localStorage.setItem(Cc(u), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: u } }));
}
function Yf(u, c) {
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
      const v = Ec(c.screen), j = Qf(c.screen);
      try {
        return await h.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...v ? { hub_session: v } : {}, ...j ? { device_token: j } : {} } });
      } catch (E) {
        throw new Error((E == null ? void 0 : E.message) || (E == null ? void 0 : E.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Hr = (1 + Math.sqrt(5)) / 2, dt = Math.PI * 2, rs = (() => {
  const u = Math.hypot(1, Hr), c = [];
  for (const s of [-1, 1]) for (const x of [-Hr, Hr]) c.push([0, s / u, x / u], [s / u, x / u, 0], [x / u, 0, s / u]);
  return c;
})(), Gf = (u, c) => (u[0] - c[0]) ** 2 + (u[1] - c[1]) ** 2 + (u[2] - c[2]) ** 2, Xf = 4 / (1 + Hr * Hr), ss = [];
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) Math.abs(Gf(rs[u], rs[c]) - Xf) < 0.01 && ss.push([u, c]);
const _c = [], Jo = (u, c) => ss.some(([s, x]) => s === u && x === c || s === c && x === u);
for (let u = 0; u < 12; u++) for (let c = u + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) Jo(u, c) && Jo(c, s) && Jo(u, s) && _c.push([u, c, s]);
const Br = 7, fn = (u) => {
  const c = Math.sin(u * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, dc = Array.from({ length: Br }, (u, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * fn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * fn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => dt * fn(c * 9 + s + 6)),
  flap: dt * fn(c * 3 + 100)
})), zc = -1, Vr = [];
for (let u = 0; u < Br; u++) Vr.push({ a: zc, b: u, kind: "core", seed: fn(u + 40) });
for (let u = 0; u < Br; u++) Vr.push({ a: u, b: (u + 1) % Br, kind: "bee", seed: fn(u + 60) });
for (const [u, c] of [[0, 3], [2, 5], [4, 6]]) Vr.push({ a: u, b: c, kind: "bee", seed: fn(u * 7 + c) });
for (const [u, c] of [[1, 0], [3, 7], [5, 10]]) Vr.push({ a: u, b: c, kind: "shell", seed: fn(u + c * 3) });
const Zf = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], fc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u, c * h - s * v, c * v + s * h];
}, pc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u * h + s * v, c, -u * v + s * h];
}, hc = ([u, c, s], x) => {
  const h = Math.cos(x), v = Math.sin(x);
  return [u * h - c * v, u * v + c * h, s];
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
}, _e = (u, c) => `rgba(${u[0]},${u[1]},${u[2]},${Math.max(0, Math.min(1, c))})`, ti = {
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
    const { ctx: c, w: s, h: x } = this, h = qf[this.opts.tone], v = s / 2, j = x / 2, E = Math.min(s, x) / 2 / 1.86, y = 5, _ = this.level(), S = this.acc.spin, L = 0.38 + 0.12 * Math.sin(this.t * 0.31), D = 0.08 * Math.sin(this.t * 0.23), m = (N) => fc(hc(pc(N, S), D), L), b = (N) => {
      const P = y / (y - N[2]);
      return { x: v + N[0] * E * P, y: j - N[1] * E * P, z: N[2], s: P };
    }, W = (N) => (N + 1) / 2;
    c.clearRect(0, 0, s, x);
    const X = this.cur.glow + _ * 0.5, ve = c.createRadialGradient(v, j, 0, v, j, E * 1.6);
    ve.addColorStop(0, _e(h.glow, 0.26 * X)), ve.addColorStop(0.45, _e(h.glow, 0.1 * X)), ve.addColorStop(1, _e(h.glow, 0)), c.fillStyle = ve, c.fillRect(0, 0, s, x);
    const ke = [], Pe = [], we = [];
    Zf.forEach((N, P) => {
      const f = N.phase + this.acc.rings * N.precess, T = (Z, le = N.r) => pc(hc(fc([Math.cos(Z) * le, 0, Math.sin(Z) * le], N.tiltX), N.tiltZ), f), H = 96, q = [];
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
    const he = rs.map(m), ae = he.map(b), Re = (N) => {
      for (const [P, f] of ss) {
        const T = (he[P][2] + he[f][2]) / 2;
        T >= -0.05 === N && (c.strokeStyle = N ? _e(h.edge, 0.55 + 0.45 * W(T)) : _e(h.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (N ? 1 : 0.6), E * (N ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(ae[P].x, ae[P].y), c.lineTo(ae[f].x, ae[f].y), c.stroke());
      }
    };
    Re(!1);
    const oe = 1 - this.cur.gather, A = dc.map((N) => {
      const P = (H) => [N.a[0] * Math.sin(N.w[0] * H + N.p[0]) * oe, N.a[1] * Math.sin(N.w[1] * H + N.p[1]) * oe, N.a[2] * Math.cos(N.w[2] * H + N.p[2]) * oe], f = m(P(this.acc.bees)), T = b(m(P(this.acc.bees + 0.05)));
      return { v: f, p: b(f), next: T };
    }), K = b([0, 0, 0]), fe = (N, P, f) => f === "a" && N === zc ? K : P === "shell" && f === "b" ? ae[N] : A[N].p, ie = Vr.map((N) => ({ l: N, A: fe(N.a, N.kind, "a"), B: fe(N.b, N.kind, "b") })), ge = (N, P) => {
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
      const H = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + dc[N].flap));
      this.bee(P.p.x, P.p.y, E * 0.15 * P.p.s, this.heading[N], H, 0.55 + 0.45 * W(P.v[2]), h);
    }
    const O = [-0.4, 0.6, 0.7];
    for (const [N, P, f] of _c) {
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
const mc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function ni({ size: u = 160, state: c = "idle", level: s, tone: x = "dark", still: h, className: v }) {
  const j = I.useRef(null), E = I.useRef();
  return I.useEffect(() => (E.current = new Jf(j.current, { state: c, level: s, tone: x, still: h ?? mc() }), () => {
    var y;
    return (y = E.current) == null ? void 0 : y.destroy();
  }), []), I.useEffect(() => {
    var y;
    (y = E.current) == null || y.set({ state: c, level: s, tone: x, still: h ?? mc() });
  }, [c, s, x, h]), /* @__PURE__ */ o.jsx("canvas", { ref: j, className: v, style: { width: u, height: u, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const gc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], vc = (u) => String(u).padStart(2, "0"), Tt = (u) => `${u.getFullYear()}-${vc(u.getMonth() + 1)}-${vc(u.getDate())}`, Vt = (u) => /* @__PURE__ */ new Date(`${u}T00:00:00`), pn = (u, c) => {
  const s = new Date(u);
  return s.setDate(s.getDate() + c), s;
}, wt = (u) => /^\d{4}-\d{2}-\d{2}$/.test(u) ? Vt(u) : new Date(u), Tn = (u) => u.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), yc = (u, c) => pn(u, -((u.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function ep(u, c, s) {
  const x = Vt(c);
  return u === "day" ? { start: c, days: 1 } : u === "week" ? { start: Tt(yc(x, s)), days: 7 } : { start: Tt(yc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function es(u, c) {
  const s = wt(u.start), x = wt(u.end), h = pn(c, 1);
  return u.all_day ? s < h && x > c : s < h && (x > c || s >= c);
}
const xc = (u, c, s, x) => {
  const h = Vt(c), v = pn(h, s - 1);
  if (u === "day") return h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (u === "month") return Vt(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const j = h.getMonth() === v.getMonth();
  return `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${v.toLocaleDateString([], j ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, tp = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, np = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function rp({ api: u, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, h] = I.useState(/* @__PURE__ */ new Date()), v = Tt(x), [j, E] = I.useState(s), [y, _] = I.useState(v), [S, L] = I.useState(c.week_starts === "monday" ? "monday" : "sunday"), D = ep(j, y, S), { data: m, err: b, load: W } = Wr(u, "/api/ha/wall", D, 6e4), [X, ve] = I.useState([]), [ke, Pe] = I.useState(null), [we, De] = I.useState(!1), [he, ae] = I.useState(!1), [Re, oe] = I.useState(!1), [A, K] = I.useState(null), [fe, ie] = I.useState(!1), [ge, Oe] = I.useState(""), ze = I.useRef(Date.now());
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
    return ((m == null ? void 0 : m.people) ?? []).forEach((U, ce) => z.set(U.id, U.color || gc[ce % gc.length])), z;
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
      style: { "--c": f(z), ...z.all_day && ls(f(z)) ? { color: ls(f(z)), textShadow: "none" } : {} },
      onClick: () => Pe(z),
      "aria-label": `${z.title}, ${z.all_day ? "all day" : Tn(wt(z.start))}${z.people.length ? `, ${z.people.map((ce) => {
        var Se;
        return ((Se = P(ce)) == null ? void 0 : Se.name) ?? ce;
      }).join(" and ")}` : ""}`,
      children: [
        !z.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: Tn(wt(z.start)) }),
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
    Z = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": xc(j, D.start, D.days, y), children: [
      te.slice(0, 7).map((U) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: U.toLocaleDateString([], { weekday: "short" }) }, `h${U.getDay()}`)),
      te.map((U) => {
        const ce = Tt(U), Se = H.filter((de) => es(de, U));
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
                !de.all_day && /* @__PURE__ */ o.jsx("b", { children: Tn(wt(de.start)) }),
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
    const z = te[0], U = H.filter((de) => es(de, z)), ce = [...m.people.filter((de) => U.some((pt) => pt.people.includes(de.id))).map((de) => ({ id: de.id, p: de })), ...U.some((de) => !de.people.length) ? [{ id: "", p: null }] : []], Se = ne(Tt(z));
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
      const U = Tt(z), ce = H.filter((de) => es(de, z)), Se = ne(U);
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
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Previous ${j}`, onClick: () => q(-1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ o.jsx("button", { onClick: () => {
          _(v);
        }, disabled: y === v && j !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${j}`, onClick: () => q(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: xc(j, D.start, D.days, y) })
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
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => us(u).then(W), children: "Sign out" })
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
            Wt < 60 ? `in ${Wt} min` : `at ${Tn(wt(le.start))}`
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
              z ? /* @__PURE__ */ o.jsx(wc, { c: N.get(z.id), done: ce, total: U.length, children: /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: N.get(z.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(wc, { c: "var(--fc-accent)", done: ce, total: U.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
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
    he && /* @__PURE__ */ o.jsx(op, { onSave: (z) => O({ text: z }), onClose: () => ae(!1) }),
    Re && m && /* @__PURE__ */ o.jsx(sp, { data: m, color: N, onStart: (z) => {
      oe(!1), K(z), ye("start", z);
    }, onClose: () => oe(!1) }),
    A && /* @__PURE__ */ o.jsx(
      ap,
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
    fe && m && !A && /* @__PURE__ */ o.jsx(up, { api: u, seconds: m.photos.seconds, now: x, next: le, onWake: () => {
      ze.current = Date.now(), ie(!1);
    } }),
    ke && /* @__PURE__ */ o.jsx(lp, { e: ke, color: f(ke), who: ke.people.map((z) => P(z)).filter(Boolean).map((z) => ({ ...z, color: N.get(z.id) })), onClose: () => Pe(null) }),
    we && /* @__PURE__ */ o.jsx(ip, { api: u, onClose: () => {
      De(!1), W();
    } })
  ] });
}
function wc({ c: u, done: c, total: s, children: x }) {
  const h = s ? c / s : 0, v = 25, j = 2 * Math.PI * v;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: v, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: v, style: { stroke: u }, strokeDasharray: `${j * h} ${j}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function lp({ e: u, color: c, who: s, onClose: x }) {
  const h = wt(u.start), v = wt(u.end), j = u.all_day ? Tt(pn(v, -1)) === Tt(h) ? h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(v, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(h)} – ${Tn(v)}`;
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
function ip({ api: u, onClose: c }) {
  const s = cs(u, !1, "Add this to the family calendar:"), [x, h] = I.useState(""), [v, j] = I.useState(!1), E = v ? [...s.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, y = v ? s.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], _ = () => {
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
      E && !s.busy && /* @__PURE__ */ o.jsx(as, { text: E.text })
    ] }),
    y.map((S, L) => /* @__PURE__ */ o.jsx(ds, { l: S, answer: s.answer }, L)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function op({ onSave: u, onClose: c }) {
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
function sp({ data: u, color: c, onStart: s, onClose: x }) {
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
function ap({ z: u, c, onDone: s, onStop: x }) {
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
function up({ api: u, seconds: c, now: s, next: x, onWake: h }) {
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
        Tn(wt(x.start))
      ] }),
      m && (m.place || m.taken) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [m.place, m.taken ? Vt(m.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      L && /* @__PURE__ */ o.jsx("div", { className: "meta", children: L })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "ghost wake", onClick: h, children: "Back to the calendar" })
  ] });
}
const cp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, dp = (u) => u.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), kt = ({ p: u, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: u.color || "var(--fc-accent)", color: ls(u.color) }, children: dp(u.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function ls(u) {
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
function as({ text: u }) {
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
const fp = (u, c = /* @__PURE__ */ new Date()) => {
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
function pp({ api: u, items: c, can: s, onDone: x, say: h }) {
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
function hp({ c: u, api: c, can: s, reload: x, say: h }) {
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
  ] }, S.entity_id)) }) : u.kind === "approvals" ? E = /* @__PURE__ */ o.jsx(pp, { api: c, items: u.approvals ?? [], can: s, onDone: x, say: h }) : E = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: u.text });
  const y = u.kind === "checklist" ? j.length : u.kind === "approvals" ? (_ = u.approvals) == null ? void 0 : _.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: cp[u.id] || "mdi:note-text-outline" }),
      u.title,
      y ? /* @__PURE__ */ o.jsx("span", { className: "count", children: y }) : null
    ] }),
    E
  ] });
}
function mp({ api: u, layout: c, onDone: s }) {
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
function gp({ api: u, config: c }) {
  var S;
  const { data: s, err: x, load: h } = Wr(u, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [v, j] = I.useState(!1), [E, y] = I.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const _ = s.person ? `${s.person.name}'s` : "The family's";
  return v && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(mp, { api: u, layout: s.layout, onDone: () => {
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
    s.cards.map((L) => /* @__PURE__ */ o.jsx(hp, { c: L, api: u, can: s.can_approve, reload: h, say: y }, L.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: E })
  ] });
}
const Tc = (u) => u.call("/api/ha/hub/people");
function Pc({ api: u, people: c, pick: s, onBack: x, onDone: h }) {
  const [v, j] = I.useState(""), [E, y] = I.useState(""), _ = async (L) => {
    y("");
    try {
      const D = await u.call("/api/ha/hub/signin", L);
      os(u.screen, D.hub_session), h();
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
function Lc({ api: u }) {
  const [c, s] = I.useState(""), [x, h] = I.useState(""), [v, j] = I.useState(!1), E = (_) => {
    _.length !== 6 || v || (j(!0), h(""), u.call("/api/ha/hub/pair", { code: _ }).then((S) => Kf(u.screen, S.device_token)).catch((S) => {
      h(S.message), s("");
    }).finally(() => j(!1)));
  }, y = (_) => {
    const S = _.replace(/\D/g, "").slice(0, 6);
    s(S), S.length === 6 && E(S);
  };
  return /* @__PURE__ */ o.jsxs("form", { className: "pair", onSubmit: (_) => {
    _.preventDefault(), E(c);
  }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(ni, { size: 64, tone: u.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ o.jsx("b", { children: u.screen }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (_, S) => /* @__PURE__ */ o.jsx("span", { className: S < c.length ? "on" : S === c.length ? "next" : "", children: c[S] ?? "" }, S)),
      /* @__PURE__ */ o.jsx("input", { value: c, onChange: (_) => y(_.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: v })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "primary pair-go", type: "submit", disabled: c.length !== 6 || v, children: v ? "Pairing…" : "Pair" }),
    x ? /* @__PURE__ */ o.jsx("div", { className: "pair-err", role: "alert", children: x }) : /* @__PURE__ */ o.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Mc(u, c) {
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
    c && !c.hub && c.household && u.screen && Ec(u.screen) && os(u.screen, null);
  }, [c]);
}
function Dc(u, c, s) {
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
const us = async (u) => {
  await u.call("/api/ha/hub/signout").catch(() => {
  }), os(u.screen, null);
};
function vp({ api: u }) {
  const { data: c, err: s, load: x } = Wr(u, "/api/ha/view", { cards: [] }, 1e4), [h, v] = I.useState(null), [j, E] = I.useState(null), [y, _] = I.useState("");
  Mc(u, c);
  const S = Dc(u, c, x);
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
      /* @__PURE__ */ o.jsx("button", { onClick: () => us(u), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Lc, { api: u }) }) : j ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Pc, { api: u, people: h, pick: j, onBack: () => E(null), onDone: () => {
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
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => Tc(u).then((L) => {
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
const yp = [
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
], xp = (u) => {
  var c;
  return ((c = yp.find(([s]) => s.test(u))) == null ? void 0 : c[1]) ?? u.replace(/_/g, " ");
};
let wp;
const _n = () => wp ?? (wp = new AudioContext()), kp = (u) => {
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
function cs(u, c, s = "") {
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
        Pe({ audio: Rc(new Uint8Array(await ie.arrayBuffer())), mime: ie.type.split(";")[0] }, "");
      }, K.start(), y(K);
    } catch {
      h((A) => [...A, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, De = (oe, A) => u.call(`/api/ha/confirm/${oe}`, { approve: A }).then((K) => h((fe) => fe.map((ie) => {
    var ge;
    return ((ge = ie.confirm) == null ? void 0 : ge.id) === oe ? { ...ie, confirm: { ...ie.confirm, done: K.text } } : ie;
  }))).catch((K) => h((fe) => [...fe, { text: K.message }])), he = I.useCallback(() => b.current ? kp(b.current) : void 0, []), ae = E ? "listening" : v ? "thinking" : _ || !c && Date.now() - L < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: v, rec: E, state: ae, level: he, send: Pe, mic: we, answer: De, fresh: () => {
    m.current = null, h([]);
  } };
}
function Ic({ api: u, photos: c }) {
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
function ds({ l: u, answer: c }) {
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
const Sp = 28e6;
async function jp(u) {
  var h;
  const c = await createImageBitmap(u), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (h = c.close) == null || h.call(c), x.toDataURL("image/jpeg", 0.85);
}
function Fc({ c: u, placeholder: c = "Ask FAITH" }) {
  const [s, x] = I.useState(""), [h, v] = I.useState(null), [j, E] = I.useState(""), y = I.useRef(null), _ = async (L) => {
    if (E(""), !!L)
      try {
        if (L.type.startsWith("video/")) {
          if (L.size > Sp) {
            E("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          v({ kind: "video", data: Rc(new Uint8Array(await L.arrayBuffer())), mime: L.type, name: L.name });
        } else v({ kind: "photo", data: await jp(L) });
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
function Np({ api: u, config: c }) {
  const s = cs(u, c.speak === !0), x = I.useRef(null);
  return I.useEffect(() => {
    var h;
    (h = x.current) == null || h.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(ni, { className: "emblem", size: 56, tone: u.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((h, v) => {
        var j, E;
        return h.confirm || h.waiting ? /* @__PURE__ */ o.jsx(ds, { l: h, answer: s.answer }, v) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: h.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${h.me ? "me" : "faith"}`, children: h.me ? h.text : /* @__PURE__ */ o.jsx(as, { text: h.text }) }),
          !!((j = h.photos) != null && j.length) && /* @__PURE__ */ o.jsx(Ic, { api: u, photos: h.photos }),
          !!((E = h.tools) != null && E.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(h.tools.map(xp))].map((y) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: y }, y)) })
        ] }, v);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx(Fc, { c: s })
  ] });
}
const Ep = (u) => u.getHours() < 5 ? "Good night" : u.getHours() < 12 ? "Good morning" : u.getHours() < 18 ? "Good afternoon" : "Good evening";
function Cp({ api: u, config: c }) {
  var De, he, ae, Re, oe;
  const { data: s, err: x, load: h } = Wr(u, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), v = cs(u, c.speak !== !1), [j, E] = I.useState(/* @__PURE__ */ new Date()), [y, _] = I.useState(null), [S, L] = I.useState(null);
  I.useEffect(() => {
    const A = setInterval(() => E(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(A);
  }, []), Mc(u, s);
  const D = Dc(u, s, h), m = !!u.screen && !!s && !s.person;
  I.useEffect(() => {
    m && (s != null && s.can_sign_in) && Tc(u).then(_).catch(() => {
    });
  }, [m, s == null ? void 0 : s.can_sign_in, (De = s == null ? void 0 : s.hub) == null ? void 0 : De.person.id]);
  const b = ((he = s == null ? void 0 : s.hub) == null ? void 0 : he.person) ?? (s == null ? void 0 : s.person) ?? null, W = [...v.lines].reverse().find((A) => !A.me && !A.confirm && !A.waiting), X = [...v.lines].reverse().find((A) => A.me), ve = v.lines.filter((A) => A.confirm && !A.confirm.done || A.waiting).slice(-2), ke = s == null ? void 0 : s.cards.flatMap((A) => A.kind === "schedule" ? A.items ?? [] : []).find((A) => !A.done && fp(A.time, j)), Pe = Number(c.size) || 300, we = v.rec ? "Listening… tap FAITH to send" : v.busy ? "Thinking…" : v.state === "speaking" ? "" : "Tap FAITH to talk";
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
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => us(u).then(h), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        Ep(j),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: b ? b.name : "Everyone" }),
        "."
      ] }),
      (ke || !!((ae = s == null ? void 0 : s.home) != null && ae.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [ke ? `Next: ${Ur(ke.time)} ${ke.title}` : "", (Re = s == null ? void 0 : s.home) != null && Re.length ? `Home now: ${s.home.map((A) => A.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: v.mic, disabled: v.busy, "aria-label": v.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(ni, { size: Pe, tone: u.dark ? "dark" : "light", state: v.state, level: v.level }) }),
      we && /* @__PURE__ */ o.jsx("div", { className: "hint", children: we }),
      X && !v.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        X.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: W && W.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(as, { text: W.text }),
        !!((oe = W.photos) != null && oe.length) && /* @__PURE__ */ o.jsx(Ic, { api: u, photos: W.photos.slice(0, 6) })
      ] }) }),
      ve.map((A, K) => /* @__PURE__ */ o.jsx(ds, { l: A, answer: v.answer }, K))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx(Fc, { c: v, placeholder: "Or type to FAITH" }),
    m && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Lc, { api: u }) }),
    m && y && !(s != null && s.hub) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: y.people.map((A) => /* @__PURE__ */ o.jsxs("button", { className: `face ${y.suggested === A.id ? "on" : ""}`, onClick: () => L(A), children: [
      /* @__PURE__ */ o.jsx(kt, { p: A, size: 56, ring: y.suggested === A.id }),
      A.name
    ] }, A.id)) }),
    S && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Pc, { api: u, people: y, pick: S, onBack: () => L(null), onDone: () => {
      L(null), h();
    } }) })
  ] });
}
const kc = (u) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: u.currency || "USD" }).format(u.amount);
  } catch {
    return `${u.amount.toFixed(2)} ${u.currency}`;
  }
};
function _p({ api: u, config: c }) {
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
            /* @__PURE__ */ o.jsx("b", { children: kc(s.me.card) })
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
            kc(_.card)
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
const Sc = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function zp({ api: u, config: c }) {
  const s = c.quote ?? Sc[Math.floor(Date.now() / 864e5) % Sc.length], x = I.useRef(null), h = () => {
    var v;
    return (v = x.current) == null ? void 0 : v.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: c.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { ref: x, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: h, onKeyDown: (v) => {
    (v.key === "Enter" || v.key === " ") && h();
  }, children: [
    /* @__PURE__ */ o.jsx(ni, { size: c.size ?? 72, tone: u.dark ? "dark" : "light", state: "idle" }),
    /* @__PURE__ */ o.jsx("div", { className: "talk-quote", children: s })
  ] }) });
}
function zn(u, c, s, x, h) {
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
          _.textContent = Wf, y.appendChild(_);
          const S = document.createElement("div");
          y.appendChild(S), this._root = Vf.createRoot(S);
        }
        this._api ?? (this._api = Yf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(u, v), (window.customCards ?? (window.customCards = [])).push({ type: u, name: c, description: s, preview: !1 });
}
let jc = !1;
function ts() {
  if (!jc) {
    jc = !0, zn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", gp, 6), zn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", vp, 2), zn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Np, 6), zn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Cp, 9), zn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", rp, 12), zn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", zp, 2), zn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", _p, 4);
    for (const u of [0, 500, 2e3, 6e3]) setTimeout(Tp, u);
  }
}
const Nc = () => !!customElements.get("home-assistant");
if (Nc()) ts();
else {
  const u = setInterval(() => {
    Nc() && (clearInterval(u), ts());
  }, 50);
  setTimeout(() => {
    clearInterval(u), ts();
  }, 2e4);
}
function Tp() {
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
  ds as Held,
  as as Md,
  ls as inkOn,
  ft as plain,
  us as signOut,
  cs as useChat,
  Wr as useView
};
