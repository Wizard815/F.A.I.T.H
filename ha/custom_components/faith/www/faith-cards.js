var Nh = Object.defineProperty;
var Ch = (o, c, a) => c in o ? Nh(o, c, { enumerable: !0, configurable: !0, writable: !0, value: a }) : o[c] = a;
var Fe = (o, c, a) => Ch(o, typeof c != "symbol" ? c + "" : c, a);
var co = { exports: {} }, Kr = {}, uo = { exports: {} }, ge = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mu;
function Eh() {
  if (Mu) return ge;
  Mu = 1;
  var o = Symbol.for("react.element"), c = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), x = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), k = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), w = Symbol.iterator;
  function M(p) {
    return p === null || typeof p != "object" ? null : (p = w && p[w] || p["@@iterator"], typeof p == "function" ? p : null);
  }
  var y = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, L = Object.assign, D = {};
  function P(p, E, F) {
    this.props = p, this.context = E, this.refs = D, this.updater = F || y;
  }
  P.prototype.isReactComponent = {}, P.prototype.setState = function(p, E) {
    if (typeof p != "object" && typeof p != "function" && p != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, p, E, "setState");
  }, P.prototype.forceUpdate = function(p) {
    this.updater.enqueueForceUpdate(this, p, "forceUpdate");
  };
  function V() {
  }
  V.prototype = P.prototype;
  function q(p, E, F) {
    this.props = p, this.context = E, this.refs = D, this.updater = F || y;
  }
  var Se = q.prototype = new V();
  Se.constructor = q, L(Se, P.prototype), Se.isPureReactComponent = !0;
  var ve = Array.isArray, Ce = Object.prototype.hasOwnProperty, xe = { current: null }, oe = { key: !0, ref: !0, __self: !0, __source: !0 };
  function de(p, E, F) {
    var B, Y = {}, te = null, ue = null;
    if (E != null) for (B in E.ref !== void 0 && (ue = E.ref), E.key !== void 0 && (te = "" + E.key), E) Ce.call(E, B) && !oe.hasOwnProperty(B) && (Y[B] = E[B]);
    var ce = arguments.length - 2;
    if (ce === 1) Y.children = F;
    else if (1 < ce) {
      for (var fe = Array(ce), Le = 0; Le < ce; Le++) fe[Le] = arguments[Le + 2];
      Y.children = fe;
    }
    if (p && p.defaultProps) for (B in ce = p.defaultProps, ce) Y[B] === void 0 && (Y[B] = ce[B]);
    return { $$typeof: o, type: p, key: te, ref: ue, props: Y, _owner: xe.current };
  }
  function Ee(p, E) {
    return { $$typeof: o, type: p.type, key: E, ref: p.ref, props: p.props, _owner: p._owner };
  }
  function he(p) {
    return typeof p == "object" && p !== null && p.$$typeof === o;
  }
  function ne(p) {
    var E = { "=": "=0", ":": "=2" };
    return "$" + p.replace(/[=:]/g, function(F) {
      return E[F];
    });
  }
  var ee = /\/+/g;
  function H(p, E) {
    return typeof p == "object" && p !== null && p.key != null ? ne("" + p.key) : E.toString(36);
  }
  function le(p, E, F, B, Y) {
    var te = typeof p;
    (te === "undefined" || te === "boolean") && (p = null);
    var ue = !1;
    if (p === null) ue = !0;
    else switch (te) {
      case "string":
      case "number":
        ue = !0;
        break;
      case "object":
        switch (p.$$typeof) {
          case o:
          case c:
            ue = !0;
        }
    }
    if (ue) return ue = p, Y = Y(ue), p = B === "" ? "." + H(ue, 0) : B, ve(Y) ? (F = "", p != null && (F = p.replace(ee, "$&/") + "/"), le(Y, E, F, "", function(Le) {
      return Le;
    })) : Y != null && (he(Y) && (Y = Ee(Y, F + (!Y.key || ue && ue.key === Y.key ? "" : ("" + Y.key).replace(ee, "$&/") + "/") + p)), E.push(Y)), 1;
    if (ue = 0, B = B === "" ? "." : B + ":", ve(p)) for (var ce = 0; ce < p.length; ce++) {
      te = p[ce];
      var fe = B + H(te, ce);
      ue += le(te, E, F, fe, Y);
    }
    else if (fe = M(p), typeof fe == "function") for (p = fe.call(p), ce = 0; !(te = p.next()).done; ) te = te.value, fe = B + H(te, ce++), ue += le(te, E, F, fe, Y);
    else if (te === "object") throw E = String(p), Error("Objects are not valid as a React child (found: " + (E === "[object Object]" ? "object with keys {" + Object.keys(p).join(", ") + "}" : E) + "). If you meant to render a collection of children, use an array instead.");
    return ue;
  }
  function ae(p, E, F) {
    if (p == null) return p;
    var B = [], Y = 0;
    return le(p, B, "", "", function(te) {
      return E.call(F, te, Y++);
    }), B;
  }
  function me(p) {
    if (p._status === -1) {
      var E = p._result;
      E = E(), E.then(function(F) {
        (p._status === 0 || p._status === -1) && (p._status = 1, p._result = F);
      }, function(F) {
        (p._status === 0 || p._status === -1) && (p._status = 2, p._result = F);
      }), p._status === -1 && (p._status = 0, p._result = E);
    }
    if (p._status === 1) return p._result.default;
    throw p._result;
  }
  var we = { current: null }, U = { transition: null }, G = { ReactCurrentDispatcher: we, ReactCurrentBatchConfig: U, ReactCurrentOwner: xe };
  function I() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ge.Children = { map: ae, forEach: function(p, E, F) {
    ae(p, function() {
      E.apply(this, arguments);
    }, F);
  }, count: function(p) {
    var E = 0;
    return ae(p, function() {
      E++;
    }), E;
  }, toArray: function(p) {
    return ae(p, function(E) {
      return E;
    }) || [];
  }, only: function(p) {
    if (!he(p)) throw Error("React.Children.only expected to receive a single React element child.");
    return p;
  } }, ge.Component = P, ge.Fragment = a, ge.Profiler = d, ge.PureComponent = q, ge.StrictMode = h, ge.Suspense = m, ge.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = G, ge.act = I, ge.cloneElement = function(p, E, F) {
    if (p == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + p + ".");
    var B = L({}, p.props), Y = p.key, te = p.ref, ue = p._owner;
    if (E != null) {
      if (E.ref !== void 0 && (te = E.ref, ue = xe.current), E.key !== void 0 && (Y = "" + E.key), p.type && p.type.defaultProps) var ce = p.type.defaultProps;
      for (fe in E) Ce.call(E, fe) && !oe.hasOwnProperty(fe) && (B[fe] = E[fe] === void 0 && ce !== void 0 ? ce[fe] : E[fe]);
    }
    var fe = arguments.length - 2;
    if (fe === 1) B.children = F;
    else if (1 < fe) {
      ce = Array(fe);
      for (var Le = 0; Le < fe; Le++) ce[Le] = arguments[Le + 2];
      B.children = ce;
    }
    return { $$typeof: o, type: p.type, key: Y, ref: te, props: B, _owner: ue };
  }, ge.createContext = function(p) {
    return p = { $$typeof: x, _currentValue: p, _currentValue2: p, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, p.Provider = { $$typeof: f, _context: p }, p.Consumer = p;
  }, ge.createElement = de, ge.createFactory = function(p) {
    var E = de.bind(null, p);
    return E.type = p, E;
  }, ge.createRef = function() {
    return { current: null };
  }, ge.forwardRef = function(p) {
    return { $$typeof: v, render: p };
  }, ge.isValidElement = he, ge.lazy = function(p) {
    return { $$typeof: S, _payload: { _status: -1, _result: p }, _init: me };
  }, ge.memo = function(p, E) {
    return { $$typeof: k, type: p, compare: E === void 0 ? null : E };
  }, ge.startTransition = function(p) {
    var E = U.transition;
    U.transition = {};
    try {
      p();
    } finally {
      U.transition = E;
    }
  }, ge.unstable_act = I, ge.useCallback = function(p, E) {
    return we.current.useCallback(p, E);
  }, ge.useContext = function(p) {
    return we.current.useContext(p);
  }, ge.useDebugValue = function() {
  }, ge.useDeferredValue = function(p) {
    return we.current.useDeferredValue(p);
  }, ge.useEffect = function(p, E) {
    return we.current.useEffect(p, E);
  }, ge.useId = function() {
    return we.current.useId();
  }, ge.useImperativeHandle = function(p, E, F) {
    return we.current.useImperativeHandle(p, E, F);
  }, ge.useInsertionEffect = function(p, E) {
    return we.current.useInsertionEffect(p, E);
  }, ge.useLayoutEffect = function(p, E) {
    return we.current.useLayoutEffect(p, E);
  }, ge.useMemo = function(p, E) {
    return we.current.useMemo(p, E);
  }, ge.useReducer = function(p, E, F) {
    return we.current.useReducer(p, E, F);
  }, ge.useRef = function(p) {
    return we.current.useRef(p);
  }, ge.useState = function(p) {
    return we.current.useState(p);
  }, ge.useSyncExternalStore = function(p, E, F) {
    return we.current.useSyncExternalStore(p, E, F);
  }, ge.useTransition = function() {
    return we.current.useTransition();
  }, ge.version = "18.3.1", ge;
}
var Pu;
function _o() {
  return Pu || (Pu = 1, uo.exports = Eh()), uo.exports;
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
var Lu;
function bh() {
  if (Lu) return Kr;
  Lu = 1;
  var o = _o(), c = Symbol.for("react.element"), a = Symbol.for("react.fragment"), h = Object.prototype.hasOwnProperty, d = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function x(v, m, k) {
    var S, w = {}, M = null, y = null;
    k !== void 0 && (M = "" + k), m.key !== void 0 && (M = "" + m.key), m.ref !== void 0 && (y = m.ref);
    for (S in m) h.call(m, S) && !f.hasOwnProperty(S) && (w[S] = m[S]);
    if (v && v.defaultProps) for (S in m = v.defaultProps, m) w[S] === void 0 && (w[S] = m[S]);
    return { $$typeof: c, type: v, key: M, ref: y, props: w, _owner: d.current };
  }
  return Kr.Fragment = a, Kr.jsx = x, Kr.jsxs = x, Kr;
}
var Du;
function _h() {
  return Du || (Du = 1, co.exports = bh()), co.exports;
}
var l = _h(), z = _o(), sl = {}, fo = { exports: {} }, ct = {}, ho = { exports: {} }, po = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Iu;
function Th() {
  return Iu || (Iu = 1, (function(o) {
    function c(U, G) {
      var I = U.length;
      U.push(G);
      e: for (; 0 < I; ) {
        var p = I - 1 >>> 1, E = U[p];
        if (0 < d(E, G)) U[p] = G, U[I] = E, I = p;
        else break e;
      }
    }
    function a(U) {
      return U.length === 0 ? null : U[0];
    }
    function h(U) {
      if (U.length === 0) return null;
      var G = U[0], I = U.pop();
      if (I !== G) {
        U[0] = I;
        e: for (var p = 0, E = U.length, F = E >>> 1; p < F; ) {
          var B = 2 * (p + 1) - 1, Y = U[B], te = B + 1, ue = U[te];
          if (0 > d(Y, I)) te < E && 0 > d(ue, Y) ? (U[p] = ue, U[te] = I, p = te) : (U[p] = Y, U[B] = I, p = B);
          else if (te < E && 0 > d(ue, I)) U[p] = ue, U[te] = I, p = te;
          else break e;
        }
      }
      return G;
    }
    function d(U, G) {
      var I = U.sortIndex - G.sortIndex;
      return I !== 0 ? I : U.id - G.id;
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
    var m = [], k = [], S = 1, w = null, M = 3, y = !1, L = !1, D = !1, P = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Se(U) {
      for (var G = a(k); G !== null; ) {
        if (G.callback === null) h(k);
        else if (G.startTime <= U) h(k), G.sortIndex = G.expirationTime, c(m, G);
        else break;
        G = a(k);
      }
    }
    function ve(U) {
      if (D = !1, Se(U), !L) if (a(m) !== null) L = !0, me(Ce);
      else {
        var G = a(k);
        G !== null && we(ve, G.startTime - U);
      }
    }
    function Ce(U, G) {
      L = !1, D && (D = !1, V(de), de = -1), y = !0;
      var I = M;
      try {
        for (Se(G), w = a(m); w !== null && (!(w.expirationTime > G) || U && !ne()); ) {
          var p = w.callback;
          if (typeof p == "function") {
            w.callback = null, M = w.priorityLevel;
            var E = p(w.expirationTime <= G);
            G = o.unstable_now(), typeof E == "function" ? w.callback = E : w === a(m) && h(m), Se(G);
          } else h(m);
          w = a(m);
        }
        if (w !== null) var F = !0;
        else {
          var B = a(k);
          B !== null && we(ve, B.startTime - G), F = !1;
        }
        return F;
      } finally {
        w = null, M = I, y = !1;
      }
    }
    var xe = !1, oe = null, de = -1, Ee = 5, he = -1;
    function ne() {
      return !(o.unstable_now() - he < Ee);
    }
    function ee() {
      if (oe !== null) {
        var U = o.unstable_now();
        he = U;
        var G = !0;
        try {
          G = oe(!0, U);
        } finally {
          G ? H() : (xe = !1, oe = null);
        }
      } else xe = !1;
    }
    var H;
    if (typeof q == "function") H = function() {
      q(ee);
    };
    else if (typeof MessageChannel < "u") {
      var le = new MessageChannel(), ae = le.port2;
      le.port1.onmessage = ee, H = function() {
        ae.postMessage(null);
      };
    } else H = function() {
      P(ee, 0);
    };
    function me(U) {
      oe = U, xe || (xe = !0, H());
    }
    function we(U, G) {
      de = P(function() {
        U(o.unstable_now());
      }, G);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, o.unstable_continueExecution = function() {
      L || y || (L = !0, me(Ce));
    }, o.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Ee = 0 < U ? Math.floor(1e3 / U) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return M;
    }, o.unstable_getFirstCallbackNode = function() {
      return a(m);
    }, o.unstable_next = function(U) {
      switch (M) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = M;
      }
      var I = M;
      M = G;
      try {
        return U();
      } finally {
        M = I;
      }
    }, o.unstable_pauseExecution = function() {
    }, o.unstable_requestPaint = function() {
    }, o.unstable_runWithPriority = function(U, G) {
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
      var I = M;
      M = U;
      try {
        return G();
      } finally {
        M = I;
      }
    }, o.unstable_scheduleCallback = function(U, G, I) {
      var p = o.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? p + I : p) : I = p, U) {
        case 1:
          var E = -1;
          break;
        case 2:
          E = 250;
          break;
        case 5:
          E = 1073741823;
          break;
        case 4:
          E = 1e4;
          break;
        default:
          E = 5e3;
      }
      return E = I + E, U = { id: S++, callback: G, priorityLevel: U, startTime: I, expirationTime: E, sortIndex: -1 }, I > p ? (U.sortIndex = I, c(k, U), a(m) === null && U === a(k) && (D ? (V(de), de = -1) : D = !0, we(ve, I - p))) : (U.sortIndex = E, c(m, U), L || y || (L = !0, me(Ce))), U;
    }, o.unstable_shouldYield = ne, o.unstable_wrapCallback = function(U) {
      var G = M;
      return function() {
        var I = M;
        M = G;
        try {
          return U.apply(this, arguments);
        } finally {
          M = I;
        }
      };
    };
  })(po)), po;
}
var Ru;
function zh() {
  return Ru || (Ru = 1, ho.exports = Th()), ho.exports;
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
var Au;
function Mh() {
  if (Au) return ct;
  Au = 1;
  var o = _o(), c = zh();
  function a(e) {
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
  var v = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, k = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, S = {}, w = {};
  function M(e) {
    return m.call(w, e) ? !0 : m.call(S, e) ? !1 : k.test(e) ? w[e] = !0 : (S[e] = !0, !1);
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
  function D(e, t, n, r, i, s, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = u;
  }
  var P = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    P[e] = new D(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    P[t] = new D(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    P[e] = new D(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    P[e] = new D(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    P[e] = new D(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    P[e] = new D(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    P[e] = new D(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    P[e] = new D(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    P[e] = new D(e, 5, !1, e.toLowerCase(), null, !1, !1);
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
    P[t] = new D(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(V, q);
    P[t] = new D(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(V, q);
    P[t] = new D(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    P[e] = new D(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), P.xlinkHref = new D("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    P[e] = new D(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Se(e, t, n, r) {
    var i = P.hasOwnProperty(t) ? P[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (L(t, n, i, r) && (n = null), r || i === null ? M(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var ve = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ce = Symbol.for("react.element"), xe = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), de = Symbol.for("react.strict_mode"), Ee = Symbol.for("react.profiler"), he = Symbol.for("react.provider"), ne = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), H = Symbol.for("react.suspense"), le = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), me = Symbol.for("react.lazy"), we = Symbol.for("react.offscreen"), U = Symbol.iterator;
  function G(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var I = Object.assign, p;
  function E(e) {
    if (p === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      p = t && t[1] || "";
    }
    return `
` + p + e;
  }
  var F = !1;
  function B(e, t) {
    if (!e || F) return "";
    F = !0;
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
      F = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? E(e) : "";
  }
  function Y(e) {
    switch (e.tag) {
      case 5:
        return E(e.type);
      case 16:
        return E("Lazy");
      case 13:
        return E("Suspense");
      case 19:
        return E("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = B(e.type, !1), e;
      case 11:
        return e = B(e.type.render, !1), e;
      case 1:
        return e = B(e.type, !0), e;
      default:
        return "";
    }
  }
  function te(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case xe:
        return "Portal";
      case Ee:
        return "Profiler";
      case de:
        return "StrictMode";
      case H:
        return "Suspense";
      case le:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ne:
        return (e.displayName || "Context") + ".Consumer";
      case he:
        return (e._context.displayName || "Context") + ".Provider";
      case ee:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case ae:
        return t = e.displayName || null, t !== null ? t : te(e.type) || "Memo";
      case me:
        t = e._payload, e = e._init;
        try {
          return te(e(t));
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
        return te(t);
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
  function ce(e) {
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
  function W(e, t) {
    var n = t.checked;
    return I({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function pe(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = ce(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function be(e, t) {
    t = t.checked, t != null && Se(e, "checked", t, !1);
  }
  function ye(e, t) {
    be(e, t);
    var n = ce(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? At(e, t.type, n) : t.hasOwnProperty("defaultValue") && At(e, t.type, ce(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
      for (n = "" + ce(n), t = null, i = 0; i < e.length; i++) {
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
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return I({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ho(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(a(92));
        if (ar(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: ce(n) };
  }
  function Uo(e, t) {
    var n = ce(t.value), r = ce(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Bo(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Wo(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Wo(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var qr, Vo = (function(e) {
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
  }, bd = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ur).forEach(function(e) {
    bd.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), ur[t] = ur[e];
    });
  });
  function Qo(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ur.hasOwnProperty(e) && ur[e] ? ("" + t).trim() : t + "px";
  }
  function Ko(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, i = Qo(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
    }
  }
  var _d = I({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function kl(e, t) {
    if (t) {
      if (_d[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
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
  var Cl = null, Ln = null, Dn = null;
  function Go(e) {
    if (e = Pr(e)) {
      if (typeof Cl != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = ki(t), Cl(e.stateNode, e.type, t));
    }
  }
  function Yo(e) {
    Ln ? Dn ? Dn.push(e) : Dn = [e] : Ln = e;
  }
  function Xo() {
    if (Ln) {
      var e = Ln, t = Dn;
      if (Dn = Ln = null, Go(e), t) for (e = 0; e < t.length; e++) Go(t[e]);
    }
  }
  function Zo(e, t) {
    return e(t);
  }
  function qo() {
  }
  var El = !1;
  function Jo(e, t, n) {
    if (El) return e(t, n);
    El = !0;
    try {
      return Zo(e, t, n);
    } finally {
      El = !1, (Ln !== null || Dn !== null) && (qo(), Xo());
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
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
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
  function Td(e, t, n, r, i, s, u, g, j) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (A) {
      this.onError(A);
    }
  }
  var hr = !1, Jr = null, ei = !1, _l = null, zd = { onError: function(e) {
    hr = !0, Jr = e;
  } };
  function Md(e, t, n, r, i, s, u, g, j) {
    hr = !1, Jr = null, Td.apply(zd, arguments);
  }
  function Pd(e, t, n, r, i, s, u, g, j) {
    if (Md.apply(this, arguments), hr) {
      if (hr) {
        var T = Jr;
        hr = !1, Jr = null;
      } else throw Error(a(198));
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
  function ea(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function ta(e) {
    if (gn(e) !== e) throw Error(a(188));
  }
  function Ld(e) {
    var t = e.alternate;
    if (!t) {
      if (t = gn(e), t === null) throw Error(a(188));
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
          if (s === n) return ta(i), e;
          if (s === r) return ta(i), t;
          s = s.sibling;
        }
        throw Error(a(188));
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
          if (!u) throw Error(a(189));
        }
      }
      if (n.alternate !== r) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function na(e) {
    return e = Ld(e), e !== null ? ra(e) : null;
  }
  function ra(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ra(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ia = c.unstable_scheduleCallback, la = c.unstable_cancelCallback, Dd = c.unstable_shouldYield, Id = c.unstable_requestPaint, $e = c.unstable_now, Rd = c.unstable_getCurrentPriorityLevel, Tl = c.unstable_ImmediatePriority, sa = c.unstable_UserBlockingPriority, ti = c.unstable_NormalPriority, Ad = c.unstable_LowPriority, oa = c.unstable_IdlePriority, ni = null, Pt = null;
  function Fd(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(ni, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var Nt = Math.clz32 ? Math.clz32 : Hd, $d = Math.log, Od = Math.LN2;
  function Hd(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - ($d(e) / Od | 0) | 0;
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
  function Ud(e, t) {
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
  function Bd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var u = 31 - Nt(s), g = 1 << u, j = i[u];
      j === -1 ? ((g & n) === 0 || (g & r) !== 0) && (i[u] = Ud(g, t)) : j <= t && (e.expiredLanes |= g), s &= ~g;
    }
  }
  function zl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function aa() {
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
  function Wd(e, t) {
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
  var Ne = 0;
  function ca(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ua, Ll, da, fa, ha, Dl = !1, si = [], Kt = null, Gt = null, Yt = null, gr = /* @__PURE__ */ new Map(), vr = /* @__PURE__ */ new Map(), Xt = [], Vd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function pa(e, t) {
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
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = Pr(t), t !== null && Ll(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function Qd(e, t, n, r, i) {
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
  function ma(e) {
    var t = vn(e.target);
    if (t !== null) {
      var n = gn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = ea(n), t !== null) {
            e.blockedOn = t, ha(e.priority, function() {
              da(n);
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
  function ga(e, t, n) {
    oi(e) && n.delete(t);
  }
  function Kd() {
    Dl = !1, Kt !== null && oi(Kt) && (Kt = null), Gt !== null && oi(Gt) && (Gt = null), Yt !== null && oi(Yt) && (Yt = null), gr.forEach(ga), vr.forEach(ga);
  }
  function yr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Dl || (Dl = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, Kd)));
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
    for (; 0 < Xt.length && (n = Xt[0], n.blockedOn === null); ) ma(n), n.blockedOn === null && Xt.shift();
  }
  var In = ve.ReactCurrentBatchConfig, ai = !0;
  function Gd(e, t, n, r) {
    var i = Ne, s = In.transition;
    In.transition = null;
    try {
      Ne = 1, Il(e, t, n, r);
    } finally {
      Ne = i, In.transition = s;
    }
  }
  function Yd(e, t, n, r) {
    var i = Ne, s = In.transition;
    In.transition = null;
    try {
      Ne = 4, Il(e, t, n, r);
    } finally {
      Ne = i, In.transition = s;
    }
  }
  function Il(e, t, n, r) {
    if (ai) {
      var i = Rl(e, t, n, r);
      if (i === null) Jl(e, t, r, ci, n), pa(e, r);
      else if (Qd(i, e, t, n, r)) r.stopPropagation();
      else if (pa(e, r), t & 4 && -1 < Vd.indexOf(e)) {
        for (; i !== null; ) {
          var s = Pr(i);
          if (s !== null && ua(s), s = Rl(e, t, n, r), s === null && Jl(e, t, r, ci, n), s === i) break;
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
      if (e = ea(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ci = e, null;
  }
  function va(e) {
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
        switch (Rd()) {
          case Tl:
            return 1;
          case sa:
            return 4;
          case ti:
          case Ad:
            return 16;
          case oa:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Zt = null, Al = null, ui = null;
  function xa() {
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
  function ya() {
    return !1;
  }
  function ut(e) {
    function t(n, r, i, s, u) {
      this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = u, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(s) : s[g]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? fi : ya, this.isPropagationStopped = ya, this;
    }
    return I(t.prototype, { preventDefault: function() {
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
  }, defaultPrevented: 0, isTrusted: 0 }, Fl = ut(Rn), kr = I({}, Rn, { view: 0, detail: 0 }), Xd = ut(kr), $l, Ol, jr, hi = I({}, kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ul, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== jr && (jr && e.type === "mousemove" ? ($l = e.screenX - jr.screenX, Ol = e.screenY - jr.screenY) : Ol = $l = 0, jr = e), $l);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ol;
  } }), wa = ut(hi), Zd = I({}, hi, { dataTransfer: 0 }), qd = ut(Zd), Jd = I({}, kr, { relatedTarget: 0 }), Hl = ut(Jd), ef = I({}, Rn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), tf = ut(ef), nf = I({}, Rn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), rf = ut(nf), lf = I({}, Rn, { data: 0 }), ka = ut(lf), sf = {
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
  }, of = {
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
  }, af = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function cf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = af[e]) ? !!t[e] : !1;
  }
  function Ul() {
    return cf;
  }
  var uf = I({}, kr, { key: function(e) {
    if (e.key) {
      var t = sf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = di(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? of[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ul, charCode: function(e) {
    return e.type === "keypress" ? di(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), df = ut(uf), ff = I({}, hi, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ja = ut(ff), hf = I({}, kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ul }), pf = ut(hf), mf = I({}, Rn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), gf = ut(mf), vf = I({}, hi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), xf = ut(vf), yf = [9, 13, 27, 32], Bl = v && "CompositionEvent" in window, Sr = null;
  v && "documentMode" in document && (Sr = document.documentMode);
  var wf = v && "TextEvent" in window && !Sr, Sa = v && (!Bl || Sr && 8 < Sr && 11 >= Sr), Na = " ", Ca = !1;
  function Ea(e, t) {
    switch (e) {
      case "keyup":
        return yf.indexOf(t.keyCode) !== -1;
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
  function ba(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var An = !1;
  function kf(e, t) {
    switch (e) {
      case "compositionend":
        return ba(t);
      case "keypress":
        return t.which !== 32 ? null : (Ca = !0, Na);
      case "textInput":
        return e = t.data, e === Na && Ca ? null : e;
      default:
        return null;
    }
  }
  function jf(e, t) {
    if (An) return e === "compositionend" || !Bl && Ea(e, t) ? (e = xa(), ui = Al = Zt = null, An = !1, e) : null;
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
        return Sa && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Sf = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function _a(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Sf[e.type] : t === "textarea";
  }
  function Ta(e, t, n, r) {
    Yo(r), t = xi(t, "onChange"), 0 < t.length && (n = new Fl("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Nr = null, Cr = null;
  function Nf(e) {
    Ka(e, 0);
  }
  function pi(e) {
    var t = Un(e);
    if (Xe(t)) return e;
  }
  function Cf(e, t) {
    if (e === "change") return t;
  }
  var za = !1;
  if (v) {
    var Wl;
    if (v) {
      var Vl = "oninput" in document;
      if (!Vl) {
        var Ma = document.createElement("div");
        Ma.setAttribute("oninput", "return;"), Vl = typeof Ma.oninput == "function";
      }
      Wl = Vl;
    } else Wl = !1;
    za = Wl && (!document.documentMode || 9 < document.documentMode);
  }
  function Pa() {
    Nr && (Nr.detachEvent("onpropertychange", La), Cr = Nr = null);
  }
  function La(e) {
    if (e.propertyName === "value" && pi(Cr)) {
      var t = [];
      Ta(t, Cr, e, Nl(e)), Jo(Nf, t);
    }
  }
  function Ef(e, t, n) {
    e === "focusin" ? (Pa(), Nr = t, Cr = n, Nr.attachEvent("onpropertychange", La)) : e === "focusout" && Pa();
  }
  function bf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return pi(Cr);
  }
  function _f(e, t) {
    if (e === "click") return pi(t);
  }
  function Tf(e, t) {
    if (e === "input" || e === "change") return pi(t);
  }
  function zf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ct = typeof Object.is == "function" ? Object.is : zf;
  function Er(e, t) {
    if (Ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!m.call(t, i) || !Ct(e[i], t[i])) return !1;
    }
    return !0;
  }
  function Da(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ia(e, t) {
    var n = Da(e);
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
      n = Da(n);
    }
  }
  function Ra(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ra(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Aa() {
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
  function Mf(e) {
    var t = Aa(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ra(n.ownerDocument.documentElement, n)) {
      if (r !== null && Ql(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = n.textContent.length, s = Math.min(r.start, i);
          r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = Ia(n, s);
          var u = Ia(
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
  var Pf = v && "documentMode" in document && 11 >= document.documentMode, Fn = null, Kl = null, br = null, Gl = !1;
  function Fa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Gl || Fn == null || Fn !== _(r) || (r = Fn, "selectionStart" in r && Ql(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), br && Er(br, r) || (br = r, r = xi(Kl, "onSelect"), 0 < r.length && (t = new Fl("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Fn)));
  }
  function mi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var $n = { animationend: mi("Animation", "AnimationEnd"), animationiteration: mi("Animation", "AnimationIteration"), animationstart: mi("Animation", "AnimationStart"), transitionend: mi("Transition", "TransitionEnd") }, Yl = {}, $a = {};
  v && ($a = document.createElement("div").style, "AnimationEvent" in window || (delete $n.animationend.animation, delete $n.animationiteration.animation, delete $n.animationstart.animation), "TransitionEvent" in window || delete $n.transitionend.transition);
  function gi(e) {
    if (Yl[e]) return Yl[e];
    if (!$n[e]) return e;
    var t = $n[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in $a) return Yl[e] = t[n];
    return e;
  }
  var Oa = gi("animationend"), Ha = gi("animationiteration"), Ua = gi("animationstart"), Ba = gi("transitionend"), Wa = /* @__PURE__ */ new Map(), Va = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function qt(e, t) {
    Wa.set(e, t), f(t, [e]);
  }
  for (var Xl = 0; Xl < Va.length; Xl++) {
    var Zl = Va[Xl], Lf = Zl.toLowerCase(), Df = Zl[0].toUpperCase() + Zl.slice(1);
    qt(Lf, "on" + Df);
  }
  qt(Oa, "onAnimationEnd"), qt(Ha, "onAnimationIteration"), qt(Ua, "onAnimationStart"), qt("dblclick", "onDoubleClick"), qt("focusin", "onFocus"), qt("focusout", "onBlur"), qt(Ba, "onTransitionEnd"), x("onMouseEnter", ["mouseout", "mouseover"]), x("onMouseLeave", ["mouseout", "mouseover"]), x("onPointerEnter", ["pointerout", "pointerover"]), x("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), If = new Set("cancel close invalid load scroll toggle".split(" ").concat(_r));
  function Qa(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Pd(r, t, void 0, e), e.currentTarget = null;
  }
  function Ka(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], i = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var g = r[u], j = g.instance, T = g.currentTarget;
          if (g = g.listener, j !== s && i.isPropagationStopped()) break e;
          Qa(i, g, T), s = j;
        }
        else for (u = 0; u < r.length; u++) {
          if (g = r[u], j = g.instance, T = g.currentTarget, g = g.listener, j !== s && i.isPropagationStopped()) break e;
          Qa(i, g, T), s = j;
        }
      }
    }
    if (ei) throw e = _l, ei = !1, _l = null, e;
  }
  function Me(e, t) {
    var n = t[ls];
    n === void 0 && (n = t[ls] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ga(t, e, 2, !1), n.add(r));
  }
  function ql(e, t, n) {
    var r = 0;
    t && (r |= 4), Ga(n, e, r, t);
  }
  var vi = "_reactListening" + Math.random().toString(36).slice(2);
  function Tr(e) {
    if (!e[vi]) {
      e[vi] = !0, h.forEach(function(n) {
        n !== "selectionchange" && (If.has(n) || ql(n, !1, e), ql(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vi] || (t[vi] = !0, ql("selectionchange", !1, t));
    }
  }
  function Ga(e, t, n, r) {
    switch (va(t)) {
      case 1:
        var i = Gd;
        break;
      case 4:
        i = Yd;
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
    Jo(function() {
      var T = s, A = Nl(n), $ = [];
      e: {
        var R = Wa.get(e);
        if (R !== void 0) {
          var Q = Fl, X = e;
          switch (e) {
            case "keypress":
              if (di(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = df;
              break;
            case "focusin":
              X = "focus", Q = Hl;
              break;
            case "focusout":
              X = "blur", Q = Hl;
              break;
            case "beforeblur":
            case "afterblur":
              Q = Hl;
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
              Q = wa;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = qd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = pf;
              break;
            case Oa:
            case Ha:
            case Ua:
              Q = tf;
              break;
            case Ba:
              Q = gf;
              break;
            case "scroll":
              Q = Xd;
              break;
            case "wheel":
              Q = xf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = rf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = ja;
          }
          var Z = (t & 4) !== 0, Oe = !Z && e === "scroll", C = Z ? R !== null ? R + "Capture" : null : R;
          Z = [];
          for (var N = T, b; N !== null; ) {
            b = N;
            var O = b.stateNode;
            if (b.tag === 5 && O !== null && (b = O, C !== null && (O = dr(N, C), O != null && Z.push(zr(N, O, b)))), Oe) break;
            N = N.return;
          }
          0 < Z.length && (R = new Q(R, X, null, n, A), $.push({ event: R, listeners: Z }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (R = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", R && n !== Sl && (X = n.relatedTarget || n.fromElement) && (vn(X) || X[Ft])) break e;
          if ((Q || R) && (R = A.window === A ? A : (R = A.ownerDocument) ? R.defaultView || R.parentWindow : window, Q ? (X = n.relatedTarget || n.toElement, Q = T, X = X ? vn(X) : null, X !== null && (Oe = gn(X), X !== Oe || X.tag !== 5 && X.tag !== 6) && (X = null)) : (Q = null, X = T), Q !== X)) {
            if (Z = wa, O = "onMouseLeave", C = "onMouseEnter", N = "mouse", (e === "pointerout" || e === "pointerover") && (Z = ja, O = "onPointerLeave", C = "onPointerEnter", N = "pointer"), Oe = Q == null ? R : Un(Q), b = X == null ? R : Un(X), R = new Z(O, N + "leave", Q, n, A), R.target = Oe, R.relatedTarget = b, O = null, vn(A) === T && (Z = new Z(C, N + "enter", X, n, A), Z.target = b, Z.relatedTarget = Oe, O = Z), Oe = O, Q && X) t: {
              for (Z = Q, C = X, N = 0, b = Z; b; b = On(b)) N++;
              for (b = 0, O = C; O; O = On(O)) b++;
              for (; 0 < N - b; ) Z = On(Z), N--;
              for (; 0 < b - N; ) C = On(C), b--;
              for (; N--; ) {
                if (Z === C || C !== null && Z === C.alternate) break t;
                Z = On(Z), C = On(C);
              }
              Z = null;
            }
            else Z = null;
            Q !== null && Ya($, R, Q, Z, !1), X !== null && Oe !== null && Ya($, Oe, X, Z, !0);
          }
        }
        e: {
          if (R = T ? Un(T) : window, Q = R.nodeName && R.nodeName.toLowerCase(), Q === "select" || Q === "input" && R.type === "file") var J = Cf;
          else if (_a(R)) if (za) J = Tf;
          else {
            J = bf;
            var re = Ef;
          }
          else (Q = R.nodeName) && Q.toLowerCase() === "input" && (R.type === "checkbox" || R.type === "radio") && (J = _f);
          if (J && (J = J(e, T))) {
            Ta($, J, n, A);
            break e;
          }
          re && re(e, R, T), e === "focusout" && (re = R._wrapperState) && re.controlled && R.type === "number" && At(R, "number", R.value);
        }
        switch (re = T ? Un(T) : window, e) {
          case "focusin":
            (_a(re) || re.contentEditable === "true") && (Fn = re, Kl = T, br = null);
            break;
          case "focusout":
            br = Kl = Fn = null;
            break;
          case "mousedown":
            Gl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gl = !1, Fa($, n, A);
            break;
          case "selectionchange":
            if (Pf) break;
          case "keydown":
          case "keyup":
            Fa($, n, A);
        }
        var ie;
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
        else An ? Ea(e, n) && (se = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (se = "onCompositionStart");
        se && (Sa && n.locale !== "ko" && (An || se !== "onCompositionStart" ? se === "onCompositionEnd" && An && (ie = xa()) : (Zt = A, Al = "value" in Zt ? Zt.value : Zt.textContent, An = !0)), re = xi(T, se), 0 < re.length && (se = new ka(se, e, null, n, A), $.push({ event: se, listeners: re }), ie ? se.data = ie : (ie = ba(n), ie !== null && (se.data = ie)))), (ie = wf ? kf(e, n) : jf(e, n)) && (T = xi(T, "onBeforeInput"), 0 < T.length && (A = new ka("onBeforeInput", "beforeinput", null, n, A), $.push({ event: A, listeners: T }), A.data = ie));
      }
      Ka($, t);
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
  function Ya(e, t, n, r, i) {
    for (var s = t._reactName, u = []; n !== null && n !== r; ) {
      var g = n, j = g.alternate, T = g.stateNode;
      if (j !== null && j === r) break;
      g.tag === 5 && T !== null && (g = T, i ? (j = dr(n, s), j != null && u.unshift(zr(n, j, g))) : i || (j = dr(n, s), j != null && u.push(zr(n, j, g)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Rf = /\r\n?/g, Af = /\u0000|\uFFFD/g;
  function Xa(e) {
    return (typeof e == "string" ? e : "" + e).replace(Rf, `
`).replace(Af, "");
  }
  function yi(e, t, n) {
    if (t = Xa(t), Xa(e) !== t && n) throw Error(a(425));
  }
  function wi() {
  }
  var es = null, ts = null;
  function ns(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var rs = typeof setTimeout == "function" ? setTimeout : void 0, Ff = typeof clearTimeout == "function" ? clearTimeout : void 0, Za = typeof Promise == "function" ? Promise : void 0, $f = typeof queueMicrotask == "function" ? queueMicrotask : typeof Za < "u" ? function(e) {
    return Za.resolve(null).then(e).catch(Of);
  } : rs;
  function Of(e) {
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
  var Hn = Math.random().toString(36).slice(2), Lt = "__reactFiber$" + Hn, Mr = "__reactProps$" + Hn, Ft = "__reactContainer$" + Hn, ls = "__reactEvents$" + Hn, Hf = "__reactListeners$" + Hn, Uf = "__reactHandles$" + Hn;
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
  function Un(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function ki(e) {
    return e[Mr] || null;
  }
  var ss = [], Bn = -1;
  function en(e) {
    return { current: e };
  }
  function Pe(e) {
    0 > Bn || (e.current = ss[Bn], ss[Bn] = null, Bn--);
  }
  function _e(e, t) {
    Bn++, ss[Bn] = e.current, e.current = t;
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
  function Ja(e, t, n) {
    if (Ze.current !== tn) throw Error(a(168));
    _e(Ze, t), _e(it, n);
  }
  function ec(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(a(108, ue(e) || "Unknown", i));
    return I({}, n, r);
  }
  function Si(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || tn, xn = Ze.current, _e(Ze, e), _e(it, it.current), !0;
  }
  function tc(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(a(169));
    n ? (e = ec(e, t, xn), r.__reactInternalMemoizedMergedChildContext = e, Pe(it), Pe(Ze), _e(Ze, e)) : Pe(it), _e(it, n);
  }
  var $t = null, Ni = !1, os = !1;
  function nc(e) {
    $t === null ? $t = [e] : $t.push(e);
  }
  function Bf(e) {
    Ni = !0, nc(e);
  }
  function nn() {
    if (!os && $t !== null) {
      os = !0;
      var e = 0, t = Ne;
      try {
        var n = $t;
        for (Ne = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        $t = null, Ni = !1;
      } catch (i) {
        throw $t !== null && ($t = $t.slice(e + 1)), ia(Tl, nn), i;
      } finally {
        Ne = t, os = !1;
      }
    }
    return null;
  }
  var Vn = [], Qn = 0, Ci = null, Ei = 0, vt = [], xt = 0, yn = null, Ot = 1, Ht = "";
  function wn(e, t) {
    Vn[Qn++] = Ei, Vn[Qn++] = Ci, Ci = e, Ei = t;
  }
  function rc(e, t, n) {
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
    e.return !== null && (wn(e, 1), rc(e, 1, 0));
  }
  function cs(e) {
    for (; e === Ci; ) Ci = Vn[--Qn], Vn[Qn] = null, Ei = Vn[--Qn], Vn[Qn] = null;
    for (; e === yn; ) yn = vt[--xt], vt[xt] = null, Ht = vt[--xt], vt[xt] = null, Ot = vt[--xt], vt[xt] = null;
  }
  var dt = null, ft = null, De = !1, Et = null;
  function ic(e, t) {
    var n = jt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function lc(e, t) {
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
  function us(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function ds(e) {
    if (De) {
      var t = ft;
      if (t) {
        var n = t;
        if (!lc(e, t)) {
          if (us(e)) throw Error(a(418));
          t = Jt(n.nextSibling);
          var r = dt;
          t && lc(e, t) ? ic(r, n) : (e.flags = e.flags & -4097 | 2, De = !1, dt = e);
        }
      } else {
        if (us(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, De = !1, dt = e;
      }
    }
  }
  function sc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    dt = e;
  }
  function bi(e) {
    if (e !== dt) return !1;
    if (!De) return sc(e), De = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ns(e.type, e.memoizedProps)), t && (t = ft)) {
      if (us(e)) throw oc(), Error(a(418));
      for (; t; ) ic(e, t), t = Jt(t.nextSibling);
    }
    if (sc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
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
  function oc() {
    for (var e = ft; e; ) e = Jt(e.nextSibling);
  }
  function Kn() {
    ft = dt = null, De = !1;
  }
  function fs(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  var Wf = ve.ReactCurrentBatchConfig;
  function Lr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(a(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(a(147, e));
        var i = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(u) {
          var g = i.refs;
          u === null ? delete g[s] : g[s] = u;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function _i(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function ac(e) {
    var t = e._init;
    return t(e._payload);
  }
  function cc(e) {
    function t(C, N) {
      if (e) {
        var b = C.deletions;
        b === null ? (C.deletions = [N], C.flags |= 16) : b.push(N);
      }
    }
    function n(C, N) {
      if (!e) return null;
      for (; N !== null; ) t(C, N), N = N.sibling;
      return null;
    }
    function r(C, N) {
      for (C = /* @__PURE__ */ new Map(); N !== null; ) N.key !== null ? C.set(N.key, N) : C.set(N.index, N), N = N.sibling;
      return C;
    }
    function i(C, N) {
      return C = dn(C, N), C.index = 0, C.sibling = null, C;
    }
    function s(C, N, b) {
      return C.index = b, e ? (b = C.alternate, b !== null ? (b = b.index, b < N ? (C.flags |= 2, N) : b) : (C.flags |= 2, N)) : (C.flags |= 1048576, N);
    }
    function u(C) {
      return e && C.alternate === null && (C.flags |= 2), C;
    }
    function g(C, N, b, O) {
      return N === null || N.tag !== 6 ? (N = ro(b, C.mode, O), N.return = C, N) : (N = i(N, b), N.return = C, N);
    }
    function j(C, N, b, O) {
      var J = b.type;
      return J === oe ? A(C, N, b.props.children, O, b.key) : N !== null && (N.elementType === J || typeof J == "object" && J !== null && J.$$typeof === me && ac(J) === N.type) ? (O = i(N, b.props), O.ref = Lr(C, N, b), O.return = C, O) : (O = qi(b.type, b.key, b.props, null, C.mode, O), O.ref = Lr(C, N, b), O.return = C, O);
    }
    function T(C, N, b, O) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== b.containerInfo || N.stateNode.implementation !== b.implementation ? (N = io(b, C.mode, O), N.return = C, N) : (N = i(N, b.children || []), N.return = C, N);
    }
    function A(C, N, b, O, J) {
      return N === null || N.tag !== 7 ? (N = _n(b, C.mode, O, J), N.return = C, N) : (N = i(N, b), N.return = C, N);
    }
    function $(C, N, b) {
      if (typeof N == "string" && N !== "" || typeof N == "number") return N = ro("" + N, C.mode, b), N.return = C, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Ce:
            return b = qi(N.type, N.key, N.props, null, C.mode, b), b.ref = Lr(C, null, N), b.return = C, b;
          case xe:
            return N = io(N, C.mode, b), N.return = C, N;
          case me:
            var O = N._init;
            return $(C, O(N._payload), b);
        }
        if (ar(N) || G(N)) return N = _n(N, C.mode, b, null), N.return = C, N;
        _i(C, N);
      }
      return null;
    }
    function R(C, N, b, O) {
      var J = N !== null ? N.key : null;
      if (typeof b == "string" && b !== "" || typeof b == "number") return J !== null ? null : g(C, N, "" + b, O);
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ce:
            return b.key === J ? j(C, N, b, O) : null;
          case xe:
            return b.key === J ? T(C, N, b, O) : null;
          case me:
            return J = b._init, R(
              C,
              N,
              J(b._payload),
              O
            );
        }
        if (ar(b) || G(b)) return J !== null ? null : A(C, N, b, O, null);
        _i(C, b);
      }
      return null;
    }
    function Q(C, N, b, O, J) {
      if (typeof O == "string" && O !== "" || typeof O == "number") return C = C.get(b) || null, g(N, C, "" + O, J);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Ce:
            return C = C.get(O.key === null ? b : O.key) || null, j(N, C, O, J);
          case xe:
            return C = C.get(O.key === null ? b : O.key) || null, T(N, C, O, J);
          case me:
            var re = O._init;
            return Q(C, N, b, re(O._payload), J);
        }
        if (ar(O) || G(O)) return C = C.get(b) || null, A(N, C, O, J, null);
        _i(N, O);
      }
      return null;
    }
    function X(C, N, b, O) {
      for (var J = null, re = null, ie = N, se = N = 0, Qe = null; ie !== null && se < b.length; se++) {
        ie.index > se ? (Qe = ie, ie = null) : Qe = ie.sibling;
        var je = R(C, ie, b[se], O);
        if (je === null) {
          ie === null && (ie = Qe);
          break;
        }
        e && ie && je.alternate === null && t(C, ie), N = s(je, N, se), re === null ? J = je : re.sibling = je, re = je, ie = Qe;
      }
      if (se === b.length) return n(C, ie), De && wn(C, se), J;
      if (ie === null) {
        for (; se < b.length; se++) ie = $(C, b[se], O), ie !== null && (N = s(ie, N, se), re === null ? J = ie : re.sibling = ie, re = ie);
        return De && wn(C, se), J;
      }
      for (ie = r(C, ie); se < b.length; se++) Qe = Q(ie, C, se, b[se], O), Qe !== null && (e && Qe.alternate !== null && ie.delete(Qe.key === null ? se : Qe.key), N = s(Qe, N, se), re === null ? J = Qe : re.sibling = Qe, re = Qe);
      return e && ie.forEach(function(fn) {
        return t(C, fn);
      }), De && wn(C, se), J;
    }
    function Z(C, N, b, O) {
      var J = G(b);
      if (typeof J != "function") throw Error(a(150));
      if (b = J.call(b), b == null) throw Error(a(151));
      for (var re = J = null, ie = N, se = N = 0, Qe = null, je = b.next(); ie !== null && !je.done; se++, je = b.next()) {
        ie.index > se ? (Qe = ie, ie = null) : Qe = ie.sibling;
        var fn = R(C, ie, je.value, O);
        if (fn === null) {
          ie === null && (ie = Qe);
          break;
        }
        e && ie && fn.alternate === null && t(C, ie), N = s(fn, N, se), re === null ? J = fn : re.sibling = fn, re = fn, ie = Qe;
      }
      if (je.done) return n(
        C,
        ie
      ), De && wn(C, se), J;
      if (ie === null) {
        for (; !je.done; se++, je = b.next()) je = $(C, je.value, O), je !== null && (N = s(je, N, se), re === null ? J = je : re.sibling = je, re = je);
        return De && wn(C, se), J;
      }
      for (ie = r(C, ie); !je.done; se++, je = b.next()) je = Q(ie, C, se, je.value, O), je !== null && (e && je.alternate !== null && ie.delete(je.key === null ? se : je.key), N = s(je, N, se), re === null ? J = je : re.sibling = je, re = je);
      return e && ie.forEach(function(Sh) {
        return t(C, Sh);
      }), De && wn(C, se), J;
    }
    function Oe(C, N, b, O) {
      if (typeof b == "object" && b !== null && b.type === oe && b.key === null && (b = b.props.children), typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case Ce:
            e: {
              for (var J = b.key, re = N; re !== null; ) {
                if (re.key === J) {
                  if (J = b.type, J === oe) {
                    if (re.tag === 7) {
                      n(C, re.sibling), N = i(re, b.props.children), N.return = C, C = N;
                      break e;
                    }
                  } else if (re.elementType === J || typeof J == "object" && J !== null && J.$$typeof === me && ac(J) === re.type) {
                    n(C, re.sibling), N = i(re, b.props), N.ref = Lr(C, re, b), N.return = C, C = N;
                    break e;
                  }
                  n(C, re);
                  break;
                } else t(C, re);
                re = re.sibling;
              }
              b.type === oe ? (N = _n(b.props.children, C.mode, O, b.key), N.return = C, C = N) : (O = qi(b.type, b.key, b.props, null, C.mode, O), O.ref = Lr(C, N, b), O.return = C, C = O);
            }
            return u(C);
          case xe:
            e: {
              for (re = b.key; N !== null; ) {
                if (N.key === re) if (N.tag === 4 && N.stateNode.containerInfo === b.containerInfo && N.stateNode.implementation === b.implementation) {
                  n(C, N.sibling), N = i(N, b.children || []), N.return = C, C = N;
                  break e;
                } else {
                  n(C, N);
                  break;
                }
                else t(C, N);
                N = N.sibling;
              }
              N = io(b, C.mode, O), N.return = C, C = N;
            }
            return u(C);
          case me:
            return re = b._init, Oe(C, N, re(b._payload), O);
        }
        if (ar(b)) return X(C, N, b, O);
        if (G(b)) return Z(C, N, b, O);
        _i(C, b);
      }
      return typeof b == "string" && b !== "" || typeof b == "number" ? (b = "" + b, N !== null && N.tag === 6 ? (n(C, N.sibling), N = i(N, b), N.return = C, C = N) : (n(C, N), N = ro(b, C.mode, O), N.return = C, C = N), u(C)) : n(C, N);
    }
    return Oe;
  }
  var Gn = cc(!0), uc = cc(!1), Ti = en(null), zi = null, Yn = null, hs = null;
  function ps() {
    hs = Yn = zi = null;
  }
  function ms(e) {
    var t = Ti.current;
    Pe(Ti), e._currentValue = t;
  }
  function gs(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Xn(e, t) {
    zi = e, hs = Yn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (st = !0), e.firstContext = null);
  }
  function yt(e) {
    var t = e._currentValue;
    if (hs !== e) if (e = { context: e, memoizedValue: t, next: null }, Yn === null) {
      if (zi === null) throw Error(a(308));
      Yn = e, zi.dependencies = { lanes: 0, firstContext: e };
    } else Yn = Yn.next = e;
    return t;
  }
  var kn = null;
  function vs(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  function dc(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n, vs(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ut(e, r);
  }
  function Ut(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var rn = !1;
  function xs(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function fc(e, t) {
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
    return i = r.interleaved, i === null ? (t.next = t, vs(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ut(e, n);
  }
  function Mi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Pl(e, n);
    }
  }
  function hc(e, t) {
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
      var A = e.alternate;
      A !== null && (A = A.updateQueue, g = A.lastBaseUpdate, g !== u && (g === null ? A.firstBaseUpdate = T : g.next = T, A.lastBaseUpdate = j));
    }
    if (s !== null) {
      var $ = i.baseState;
      u = 0, A = T = j = null, g = s;
      do {
        var R = g.lane, Q = g.eventTime;
        if ((r & R) === R) {
          A !== null && (A = A.next = {
            eventTime: Q,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var X = e, Z = g;
            switch (R = t, Q = n, Z.tag) {
              case 1:
                if (X = Z.payload, typeof X == "function") {
                  $ = X.call(Q, $, R);
                  break e;
                }
                $ = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = Z.payload, R = typeof X == "function" ? X.call(Q, $, R) : X, R == null) break e;
                $ = I({}, $, R);
                break e;
              case 2:
                rn = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, R = i.effects, R === null ? i.effects = [g] : R.push(g));
        } else Q = { eventTime: Q, lane: R, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, A === null ? (T = A = Q, j = $) : A = A.next = Q, u |= R;
        if (g = g.next, g === null) {
          if (g = i.shared.pending, g === null) break;
          R = g, g = R.next, R.next = null, i.lastBaseUpdate = R, i.shared.pending = null;
        }
      } while (!0);
      if (A === null && (j = $), i.baseState = j, i.firstBaseUpdate = T, i.lastBaseUpdate = A, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          u |= i.lane, i = i.next;
        while (i !== t);
      } else s === null && (i.shared.lanes = 0);
      Nn |= u, e.lanes = u, e.memoizedState = $;
    }
  }
  function pc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = n, typeof i != "function") throw Error(a(191, i));
        i.call(r);
      }
    }
  }
  var Dr = {}, Dt = en(Dr), Ir = en(Dr), Rr = en(Dr);
  function jn(e) {
    if (e === Dr) throw Error(a(174));
    return e;
  }
  function ys(e, t) {
    switch (_e(Rr, t), _e(Ir, e), _e(Dt, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : wl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = wl(t, e);
    }
    Pe(Dt), _e(Dt, t);
  }
  function Zn() {
    Pe(Dt), Pe(Ir), Pe(Rr);
  }
  function mc(e) {
    jn(Rr.current);
    var t = jn(Dt.current), n = wl(t, e.type);
    t !== n && (_e(Ir, e), _e(Dt, n));
  }
  function ws(e) {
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
  var ks = [];
  function js() {
    for (var e = 0; e < ks.length; e++) ks[e]._workInProgressVersionPrimary = null;
    ks.length = 0;
  }
  var Di = ve.ReactCurrentDispatcher, Ss = ve.ReactCurrentBatchConfig, Sn = 0, Re = null, Ue = null, We = null, Ii = !1, Ar = !1, Fr = 0, Vf = 0;
  function qe() {
    throw Error(a(321));
  }
  function Ns(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!Ct(e[n], t[n])) return !1;
    return !0;
  }
  function Cs(e, t, n, r, i, s) {
    if (Sn = s, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Di.current = e === null || e.memoizedState === null ? Yf : Xf, e = n(r, i), Ar) {
      s = 0;
      do {
        if (Ar = !1, Fr = 0, 25 <= s) throw Error(a(301));
        s += 1, We = Ue = null, t.updateQueue = null, Di.current = Zf, e = n(r, i);
      } while (Ar);
    }
    if (Di.current = Fi, t = Ue !== null && Ue.next !== null, Sn = 0, We = Ue = Re = null, Ii = !1, t) throw Error(a(300));
    return e;
  }
  function Es() {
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
      if (e === null) throw Error(a(310));
      Ue = e, e = { memoizedState: Ue.memoizedState, baseState: Ue.baseState, baseQueue: Ue.baseQueue, queue: Ue.queue, next: null }, We === null ? Re.memoizedState = We = e : We = We.next = e;
    }
    return We;
  }
  function $r(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function bs(e) {
    var t = wt(), n = t.queue;
    if (n === null) throw Error(a(311));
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
        var A = T.lane;
        if ((Sn & A) === A) j !== null && (j = j.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var $ = {
            lane: A,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          j === null ? (g = j = $, u = r) : j = j.next = $, Re.lanes |= A, Nn |= A;
        }
        T = T.next;
      } while (T !== null && T !== s);
      j === null ? u = r : j.next = g, Ct(r, t.memoizedState) || (st = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = j, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      i = e;
      do
        s = i.lane, Re.lanes |= s, Nn |= s, i = i.next;
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function _s(e) {
    var t = wt(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, i = n.pending, s = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var u = i = i.next;
      do
        s = e(s, u.action), u = u.next;
      while (u !== i);
      Ct(s, t.memoizedState) || (st = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, r];
  }
  function gc() {
  }
  function vc(e, t) {
    var n = Re, r = wt(), i = t(), s = !Ct(r.memoizedState, i);
    if (s && (r.memoizedState = i, st = !0), r = r.queue, Ts(wc.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || We !== null && We.memoizedState.tag & 1) {
      if (n.flags |= 2048, Or(9, yc.bind(null, n, r, i, t), void 0, null), Ve === null) throw Error(a(349));
      (Sn & 30) !== 0 || xc(n, t, i);
    }
    return i;
  }
  function xc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function yc(e, t, n, r) {
    t.value = n, t.getSnapshot = r, kc(t) && jc(e);
  }
  function wc(e, t, n) {
    return n(function() {
      kc(t) && jc(e);
    });
  }
  function kc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ct(e, n);
    } catch {
      return !0;
    }
  }
  function jc(e) {
    var t = Ut(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Sc(e) {
    var t = It();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $r, lastRenderedState: e }, t.queue = e, e = e.dispatch = Gf.bind(null, Re, e), [t.memoizedState, e];
  }
  function Or(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Nc() {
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
      if (s = u.destroy, r !== null && Ns(r, u.deps)) {
        i.memoizedState = Or(t, n, s, r);
        return;
      }
    }
    Re.flags |= e, i.memoizedState = Or(1 | t, n, s, r);
  }
  function Cc(e, t) {
    return Ri(8390656, 8, e, t);
  }
  function Ts(e, t) {
    return Ai(2048, 8, e, t);
  }
  function Ec(e, t) {
    return Ai(4, 2, e, t);
  }
  function bc(e, t) {
    return Ai(4, 4, e, t);
  }
  function _c(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Tc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ai(4, 4, _c.bind(null, t, e), n);
  }
  function zs() {
  }
  function zc(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ns(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Mc(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Ns(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Pc(e, t, n) {
    return (Sn & 21) === 0 ? (e.baseState && (e.baseState = !1, st = !0), e.memoizedState = n) : (Ct(n, t) || (n = aa(), Re.lanes |= n, Nn |= n, e.baseState = !0), t);
  }
  function Qf(e, t) {
    var n = Ne;
    Ne = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ss.transition;
    Ss.transition = {};
    try {
      e(!1), t();
    } finally {
      Ne = n, Ss.transition = r;
    }
  }
  function Lc() {
    return wt().memoizedState;
  }
  function Kf(e, t, n) {
    var r = cn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Dc(e)) Ic(t, n);
    else if (n = dc(e, t, n, r), n !== null) {
      var i = nt();
      zt(n, e, r, i), Rc(n, t, r);
    }
  }
  function Gf(e, t, n) {
    var r = cn(e), i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Dc(e)) Ic(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var u = t.lastRenderedState, g = s(u, n);
        if (i.hasEagerState = !0, i.eagerState = g, Ct(g, u)) {
          var j = t.interleaved;
          j === null ? (i.next = i, vs(t)) : (i.next = j.next, j.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      n = dc(e, t, i, r), n !== null && (i = nt(), zt(n, e, r, i), Rc(n, t, r));
    }
  }
  function Dc(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Ic(e, t) {
    Ar = Ii = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Rc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Pl(e, n);
    }
  }
  var Fi = { readContext: yt, useCallback: qe, useContext: qe, useEffect: qe, useImperativeHandle: qe, useInsertionEffect: qe, useLayoutEffect: qe, useMemo: qe, useReducer: qe, useRef: qe, useState: qe, useDebugValue: qe, useDeferredValue: qe, useTransition: qe, useMutableSource: qe, useSyncExternalStore: qe, useId: qe, unstable_isNewReconciler: !1 }, Yf = { readContext: yt, useCallback: function(e, t) {
    return It().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: yt, useEffect: Cc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ri(
      4194308,
      4,
      _c.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Kf.bind(null, Re, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = It();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Sc, useDebugValue: zs, useDeferredValue: function(e) {
    return It().memoizedState = e;
  }, useTransition: function() {
    var e = Sc(!1), t = e[0];
    return e = Qf.bind(null, e[1]), It().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Re, i = It();
    if (De) {
      if (n === void 0) throw Error(a(407));
      n = n();
    } else {
      if (n = t(), Ve === null) throw Error(a(349));
      (Sn & 30) !== 0 || xc(r, t, n);
    }
    i.memoizedState = n;
    var s = { value: n, getSnapshot: t };
    return i.queue = s, Cc(wc.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, Or(9, yc.bind(null, r, s, n, t), void 0, null), n;
  }, useId: function() {
    var e = It(), t = Ve.identifierPrefix;
    if (De) {
      var n = Ht, r = Ot;
      n = (r & ~(1 << 32 - Nt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Fr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Vf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Xf = {
    readContext: yt,
    useCallback: zc,
    useContext: yt,
    useEffect: Ts,
    useImperativeHandle: Tc,
    useInsertionEffect: Ec,
    useLayoutEffect: bc,
    useMemo: Mc,
    useReducer: bs,
    useRef: Nc,
    useState: function() {
      return bs($r);
    },
    useDebugValue: zs,
    useDeferredValue: function(e) {
      var t = wt();
      return Pc(t, Ue.memoizedState, e);
    },
    useTransition: function() {
      var e = bs($r)[0], t = wt().memoizedState;
      return [e, t];
    },
    useMutableSource: gc,
    useSyncExternalStore: vc,
    useId: Lc,
    unstable_isNewReconciler: !1
  }, Zf = { readContext: yt, useCallback: zc, useContext: yt, useEffect: Ts, useImperativeHandle: Tc, useInsertionEffect: Ec, useLayoutEffect: bc, useMemo: Mc, useReducer: _s, useRef: Nc, useState: function() {
    return _s($r);
  }, useDebugValue: zs, useDeferredValue: function(e) {
    var t = wt();
    return Ue === null ? t.memoizedState = e : Pc(t, Ue.memoizedState, e);
  }, useTransition: function() {
    var e = _s($r)[0], t = wt().memoizedState;
    return [e, t];
  }, useMutableSource: gc, useSyncExternalStore: vc, useId: Lc, unstable_isNewReconciler: !1 };
  function bt(e, t) {
    if (e && e.defaultProps) {
      t = I({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ms(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : I({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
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
  function Ac(e, t, n, r, i, s, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, u) : t.prototype && t.prototype.isPureReactComponent ? !Er(n, r) || !Er(i, s) : !0;
  }
  function Fc(e, t, n) {
    var r = !1, i = tn, s = t.contextType;
    return typeof s == "object" && s !== null ? s = yt(s) : (i = lt(t) ? xn : Ze.current, r = t.contextTypes, s = (r = r != null) ? Wn(e, i) : tn), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = $i, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function $c(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && $i.enqueueReplaceState(t, t.state, null);
  }
  function Ps(e, t, n, r) {
    var i = e.stateNode;
    i.props = n, i.state = e.memoizedState, i.refs = {}, xs(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = yt(s) : (s = lt(t) ? xn : Ze.current, i.context = Wn(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ms(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && $i.enqueueReplaceState(i, i.state, null), Pi(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function qn(e, t) {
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
  var qf = typeof WeakMap == "function" ? WeakMap : Map;
  function Oc(e, t, n) {
    n = Bt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Qi || (Qi = !0, Ys = r), Ds(e, t);
    }, n;
  }
  function Hc(e, t, n) {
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
      Ds(e, t), typeof r != "function" && (on === null ? on = /* @__PURE__ */ new Set([this]) : on.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Uc(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new qf();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(n) || (i.add(n), e = fh.bind(null, e, t, n), t.then(e, e));
  }
  function Bc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Wc(e, t, n, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Bt(-1, 1), t.tag = 2, ln(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Jf = ve.ReactCurrentOwner, st = !1;
  function tt(e, t, n, r) {
    t.child = e === null ? uc(t, null, n, r) : Gn(t, e.child, n, r);
  }
  function Vc(e, t, n, r, i) {
    n = n.render;
    var s = t.ref;
    return Xn(t, i), r = Cs(e, t, n, r, s, i), n = Es(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (De && n && as(t), t.flags |= 1, tt(e, t, r, i), t.child);
  }
  function Qc(e, t, n, r, i) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !no(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, Kc(e, t, s, r, i)) : (e = qi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & i) === 0) {
      var u = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Er, n(u, r) && e.ref === t.ref) return Wt(e, t, i);
    }
    return t.flags |= 1, e = dn(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Kc(e, t, n, r, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Er(s, r) && e.ref === t.ref) if (st = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (st = !0);
      else return t.lanes = e.lanes, Wt(e, t, i);
    }
    return Is(e, t, n, r, i);
  }
  function Gc(e, t, n) {
    var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, _e(er, ht), ht |= n;
    else {
      if ((n & 1073741824) === 0) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, _e(er, ht), ht |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, _e(er, ht), ht |= r;
    }
    else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, _e(er, ht), ht |= r;
    return tt(e, t, i, n), t.child;
  }
  function Yc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Is(e, t, n, r, i) {
    var s = lt(n) ? xn : Ze.current;
    return s = Wn(t, s), Xn(t, i), n = Cs(e, t, n, r, s, i), r = Es(), e !== null && !st ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Wt(e, t, i)) : (De && r && as(t), t.flags |= 1, tt(e, t, n, i), t.child);
  }
  function Xc(e, t, n, r, i) {
    if (lt(n)) {
      var s = !0;
      Si(t);
    } else s = !1;
    if (Xn(t, i), t.stateNode === null) Hi(e, t), Fc(t, n, r), Ps(t, n, r, i), r = !0;
    else if (e === null) {
      var u = t.stateNode, g = t.memoizedProps;
      u.props = g;
      var j = u.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = yt(T) : (T = lt(n) ? xn : Ze.current, T = Wn(t, T));
      var A = n.getDerivedStateFromProps, $ = typeof A == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      $ || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g !== r || j !== T) && $c(t, u, r, T), rn = !1;
      var R = t.memoizedState;
      u.state = R, Pi(t, r, u, i), j = t.memoizedState, g !== r || R !== j || it.current || rn ? (typeof A == "function" && (Ms(t, n, A, r), j = t.memoizedState), (g = rn || Ac(t, n, g, r, R, j, T)) ? ($ || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = j), u.props = r, u.state = j, u.context = T, r = g) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, fc(e, t), g = t.memoizedProps, T = t.type === t.elementType ? g : bt(t.type, g), u.props = T, $ = t.pendingProps, R = u.context, j = n.contextType, typeof j == "object" && j !== null ? j = yt(j) : (j = lt(n) ? xn : Ze.current, j = Wn(t, j));
      var Q = n.getDerivedStateFromProps;
      (A = typeof Q == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g !== $ || R !== j) && $c(t, u, r, j), rn = !1, R = t.memoizedState, u.state = R, Pi(t, r, u, i);
      var X = t.memoizedState;
      g !== $ || R !== X || it.current || rn ? (typeof Q == "function" && (Ms(t, n, Q, r), X = t.memoizedState), (T = rn || Ac(t, n, T, r, R, X, j) || !1) ? (A || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, X, j), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, X, j)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || g === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = X), u.props = r, u.state = X, u.context = j, r = T) : (typeof u.componentDidUpdate != "function" || g === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Rs(e, t, n, r, s, i);
  }
  function Rs(e, t, n, r, i, s) {
    Yc(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return i && tc(t, n, !1), Wt(e, t, s);
    r = t.stateNode, Jf.current = t;
    var g = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Gn(t, e.child, null, s), t.child = Gn(t, null, g, s)) : tt(e, t, g, s), t.memoizedState = r.state, i && tc(t, n, !0), t.child;
  }
  function Zc(e) {
    var t = e.stateNode;
    t.pendingContext ? Ja(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ja(e, t.context, !1), ys(e, t.containerInfo);
  }
  function qc(e, t, n, r, i) {
    return Kn(), fs(i), t.flags |= 256, tt(e, t, n, r), t.child;
  }
  var As = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Fs(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Jc(e, t, n) {
    var r = t.pendingProps, i = Ie.current, s = !1, u = (t.flags & 128) !== 0, g;
    if ((g = u) || (g = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), g ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), _e(Ie, i & 1), e === null)
      return ds(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = u) : s = Ji(u, r, 0, null), e = _n(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Fs(n), t.memoizedState = As, e) : $s(t, u));
    if (i = e.memoizedState, i !== null && (g = i.dehydrated, g !== null)) return eh(e, t, u, r, g, i, n);
    if (s) {
      s = r.fallback, u = t.mode, i = e.child, g = i.sibling;
      var j = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = j, t.deletions = null) : (r = dn(i, j), r.subtreeFlags = i.subtreeFlags & 14680064), g !== null ? s = dn(g, s) : (s = _n(s, u, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, u = e.child.memoizedState, u = u === null ? Fs(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, s.memoizedState = u, s.childLanes = e.childLanes & ~n, t.memoizedState = As, r;
    }
    return s = e.child, e = s.sibling, r = dn(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function $s(e, t) {
    return t = Ji({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Oi(e, t, n, r) {
    return r !== null && fs(r), Gn(t, e.child, null, n), e = $s(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function eh(e, t, n, r, i, s, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ls(Error(a(422))), Oi(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Ji({ mode: "visible", children: r.children }, i, 0, null), s = _n(s, i, u, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && Gn(t, e.child, null, u), t.child.memoizedState = Fs(u), t.memoizedState = As, s);
    if ((t.mode & 1) === 0) return Oi(e, t, u, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var g = r.dgst;
      return r = g, s = Error(a(419)), r = Ls(s, r, void 0), Oi(e, t, u, r);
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
      return to(), r = Ls(Error(a(421))), Oi(e, t, u, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = hh.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, ft = Jt(i.nextSibling), dt = t, De = !0, Et = null, e !== null && (vt[xt++] = Ot, vt[xt++] = Ht, vt[xt++] = yn, Ot = e.id, Ht = e.overflow, yn = t), t = $s(t, r.children), t.flags |= 4096, t);
  }
  function eu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), gs(e.return, t, n);
  }
  function Os(e, t, n, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
  }
  function tu(e, t, n) {
    var r = t.pendingProps, i = r.revealOrder, s = r.tail;
    if (tt(e, t, r.children, n), r = Ie.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && eu(e, n, t);
        else if (e.tag === 19) eu(e, n, t);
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
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, n = dn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function th(e, t, n) {
    switch (t.tag) {
      case 3:
        Zc(t), Kn();
        break;
      case 5:
        mc(t);
        break;
      case 1:
        lt(t.type) && Si(t);
        break;
      case 4:
        ys(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        _e(Ti, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (_e(Ie, Ie.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Jc(e, t, n) : (_e(Ie, Ie.current & 1), e = Wt(e, t, n), e !== null ? e.sibling : null);
        _e(Ie, Ie.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return tu(e, t, n);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), _e(Ie, Ie.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Gc(e, t, n);
    }
    return Wt(e, t, n);
  }
  var nu, Hs, ru, iu;
  nu = function(e, t) {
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
  }, ru = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, jn(Dt.current);
      var s = null;
      switch (n) {
        case "input":
          i = W(e, i), r = W(e, r), s = [];
          break;
        case "select":
          i = I({}, i, { value: void 0 }), r = I({}, r, { value: void 0 }), s = [];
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
  }, iu = function(e, t, n, r) {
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
  function nh(e, t, n) {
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
        return r = t.stateNode, Zn(), Pe(it), Pe(Ze), js(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Et !== null && (qs(Et), Et = null))), Hs(e, t), Je(t), null;
      case 5:
        ws(t);
        var i = jn(Rr.current);
        if (n = t.type, e !== null && t.stateNode != null) ru(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(a(166));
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
                pe(r, s), Me("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, Me("invalid", r);
                break;
              case "textarea":
                Ho(r, s), Me("invalid", r);
            }
            kl(n, s), i = null;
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
                ze(r), Bo(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = wi);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Wo(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Lt] = t, e[Mr] = r, nu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = jl(n, r), n) {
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
                  pe(e, r), i = W(e, r), Me("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = I({}, r, { value: void 0 }), Me("invalid", e);
                  break;
                case "textarea":
                  Ho(e, r), i = yl(e, r), Me("invalid", e);
                  break;
                default:
                  i = r;
              }
              kl(n, i), g = i;
              for (s in g) if (g.hasOwnProperty(s)) {
                var j = g[s];
                s === "style" ? Ko(e, j) : s === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && Vo(e, j)) : s === "children" ? typeof j == "string" ? (n !== "textarea" || j !== "") && cr(e, j) : typeof j == "number" && cr(e, "" + j) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (d.hasOwnProperty(s) ? j != null && s === "onScroll" && Me("scroll", e) : j != null && Se(e, s, j, u));
              }
              switch (n) {
                case "input":
                  ze(e), gt(e, r, !1);
                  break;
                case "textarea":
                  ze(e), Bo(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + ce(r.value));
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
        if (e && t.stateNode != null) iu(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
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
          if (De && ft !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) oc(), Kn(), t.flags |= 98560, s = !1;
          else if (s = bi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(a(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(a(317));
              s[Lt] = t;
            } else Kn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Je(t), s = !1;
          } else Et !== null && (qs(Et), Et = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ie.current & 1) !== 0 ? Be === 0 && (Be = 3) : to())), t.updateQueue !== null && (t.flags |= 4), Je(t), null);
      case 4:
        return Zn(), Hs(e, t), e === null && Tr(t.stateNode.containerInfo), Je(t), null;
      case 10:
        return ms(t.type._context), Je(t), null;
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
        return eo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (ht & 1073741824) !== 0 && (Je(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Je(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function rh(e, t) {
    switch (cs(t), t.tag) {
      case 1:
        return lt(t.type) && ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zn(), Pe(it), Pe(Ze), js(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return ws(t), null;
      case 13:
        if (Pe(Ie), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          Kn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Pe(Ie), null;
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
  var Ui = !1, et = !1, ih = typeof WeakSet == "function" ? WeakSet : Set, K = null;
  function Jn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ae(e, t, r);
    }
    else n.current = null;
  }
  function Us(e, t, n) {
    try {
      n();
    } catch (r) {
      Ae(e, t, r);
    }
  }
  var lu = !1;
  function lh(e, t) {
    if (es = ai, e = Aa(), Ql(e)) {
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
          var u = 0, g = -1, j = -1, T = 0, A = 0, $ = e, R = null;
          t: for (; ; ) {
            for (var Q; $ !== n || i !== 0 && $.nodeType !== 3 || (g = u + i), $ !== s || r !== 0 && $.nodeType !== 3 || (j = u + r), $.nodeType === 3 && (u += $.nodeValue.length), (Q = $.firstChild) !== null; )
              R = $, $ = Q;
            for (; ; ) {
              if ($ === e) break t;
              if (R === n && ++T === i && (g = u), R === s && ++A === r && (j = u), (Q = $.nextSibling) !== null) break;
              $ = R, R = $.parentNode;
            }
            $ = Q;
          }
          n = g === -1 || j === -1 ? null : { start: g, end: j };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ts = { focusedElem: e, selectionRange: n }, ai = !1, K = t; K !== null; ) if (t = K, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, K = e;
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
              var Z = X.memoizedProps, Oe = X.memoizedState, C = t.stateNode, N = C.getSnapshotBeforeUpdate(t.elementType === t.type ? Z : bt(t.type, Z), Oe);
              C.__reactInternalSnapshotBeforeUpdate = N;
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
            throw Error(a(163));
        }
      } catch (O) {
        Ae(t, t.return, O);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, K = e;
        break;
      }
      K = t.return;
    }
    return X = lu, lu = !1, X;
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
  function su(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, su(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Lt], delete t[Mr], delete t[ls], delete t[Hf], delete t[Uf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ou(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function au(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ou(e.return)) return null;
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
  function sn(e, t, n) {
    for (n = n.child; n !== null; ) cu(e, t, n), n = n.sibling;
  }
  function cu(e, t, n) {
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
        Ke !== null && (_t ? (e = Ke, n = n.stateNode, e.nodeType === 8 ? is(e.parentNode, n) : e.nodeType === 1 && is(e, n), wr(e)) : is(Ke, n.stateNode));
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
            s = s.tag, u !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && Us(n, t, u), i = i.next;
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
  function uu(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new ih()), t.forEach(function(r) {
        var i = ph.bind(null, e, r);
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
        if (Ke === null) throw Error(a(160));
        cu(s, u, i), Ke = null, _t = !1;
        var j = i.alternate;
        j !== null && (j.return = null), i.return = null;
      } catch (T) {
        Ae(i, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) du(t, e), t = t.sibling;
  }
  function du(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Tt(t, e), Rt(e), r & 4) {
          try {
            Ur(3, e, e.return), Bi(3, e);
          } catch (Z) {
            Ae(e, e.return, Z);
          }
          try {
            Ur(5, e, e.return);
          } catch (Z) {
            Ae(e, e.return, Z);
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
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var s = e.memoizedProps, u = n !== null ? n.memoizedProps : s, g = e.type, j = e.updateQueue;
          if (e.updateQueue = null, j !== null) try {
            g === "input" && s.type === "radio" && s.name != null && be(i, s), jl(g, u);
            var T = jl(g, s);
            for (u = 0; u < j.length; u += 2) {
              var A = j[u], $ = j[u + 1];
              A === "style" ? Ko(i, $) : A === "dangerouslySetInnerHTML" ? Vo(i, $) : A === "children" ? cr(i, $) : Se(i, A, $, T);
            }
            switch (g) {
              case "input":
                ye(i, s);
                break;
              case "textarea":
                Uo(i, s);
                break;
              case "select":
                var R = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var Q = s.value;
                Q != null ? Pn(i, !!s.multiple, Q, !1) : R !== !!s.multiple && (s.defaultValue != null ? Pn(
                  i,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : Pn(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[Mr] = s;
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        break;
      case 6:
        if (Tt(t, e), Rt(e), r & 4) {
          if (e.stateNode === null) throw Error(a(162));
          i = e.stateNode, s = e.memoizedProps;
          try {
            i.nodeValue = s;
          } catch (Z) {
            Ae(e, e.return, Z);
          }
        }
        break;
      case 3:
        if (Tt(t, e), Rt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          wr(t.containerInfo);
        } catch (Z) {
          Ae(e, e.return, Z);
        }
        break;
      case 4:
        Tt(t, e), Rt(e);
        break;
      case 13:
        Tt(t, e), Rt(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (Gs = $e())), r & 4 && uu(e);
        break;
      case 22:
        if (A = n !== null && n.memoizedState !== null, e.mode & 1 ? (et = (T = et) || A, Tt(t, e), et = T) : Tt(t, e), Rt(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !A && (e.mode & 1) !== 0) for (K = e, A = e.child; A !== null; ) {
            for ($ = K = A; K !== null; ) {
              switch (R = K, Q = R.child, R.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ur(4, R, R.return);
                  break;
                case 1:
                  Jn(R, R.return);
                  var X = R.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    r = R, n = R.return;
                    try {
                      t = r, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (Z) {
                      Ae(r, n, Z);
                    }
                  }
                  break;
                case 5:
                  Jn(R, R.return);
                  break;
                case 22:
                  if (R.memoizedState !== null) {
                    pu($);
                    continue;
                  }
              }
              Q !== null ? (Q.return = R, K = Q) : pu($);
            }
            A = A.sibling;
          }
          e: for (A = null, $ = e; ; ) {
            if ($.tag === 5) {
              if (A === null) {
                A = $;
                try {
                  i = $.stateNode, T ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (g = $.stateNode, j = $.memoizedProps.style, u = j != null && j.hasOwnProperty("display") ? j.display : null, g.style.display = Qo("display", u));
                } catch (Z) {
                  Ae(e, e.return, Z);
                }
              }
            } else if ($.tag === 6) {
              if (A === null) try {
                $.stateNode.nodeValue = T ? "" : $.memoizedProps;
              } catch (Z) {
                Ae(e, e.return, Z);
              }
            } else if (($.tag !== 22 && $.tag !== 23 || $.memoizedState === null || $ === e) && $.child !== null) {
              $.child.return = $, $ = $.child;
              continue;
            }
            if ($ === e) break e;
            for (; $.sibling === null; ) {
              if ($.return === null || $.return === e) break e;
              A === $ && (A = null), $ = $.return;
            }
            A === $ && (A = null), $.sibling.return = $.return, $ = $.sibling;
          }
        }
        break;
      case 19:
        Tt(t, e), Rt(e), r & 4 && uu(e);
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
            if (ou(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (cr(i, ""), r.flags &= -33);
            var s = au(e);
            Vs(e, s, i);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, g = au(e);
            Ws(e, g, u);
            break;
          default:
            throw Error(a(161));
        }
      } catch (j) {
        Ae(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function sh(e, t, n) {
    K = e, fu(e);
  }
  function fu(e, t, n) {
    for (var r = (e.mode & 1) !== 0; K !== null; ) {
      var i = K, s = i.child;
      if (i.tag === 22 && r) {
        var u = i.memoizedState !== null || Ui;
        if (!u) {
          var g = i.alternate, j = g !== null && g.memoizedState !== null || et;
          g = Ui;
          var T = et;
          if (Ui = u, (et = j) && !T) for (K = i; K !== null; ) u = K, j = u.child, u.tag === 22 && u.memoizedState !== null ? mu(i) : j !== null ? (j.return = u, K = j) : mu(i);
          for (; s !== null; ) K = s, fu(s), s = s.sibling;
          K = i, Ui = g, et = T;
        }
        hu(e);
      } else (i.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = i, K = s) : hu(e);
    }
  }
  function hu(e) {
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
              s !== null && pc(t, s, r);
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
                pc(t, u, n);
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
                  var A = T.memoizedState;
                  if (A !== null) {
                    var $ = A.dehydrated;
                    $ !== null && wr($);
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
              throw Error(a(163));
          }
          et || t.flags & 512 && Bs(t);
        } catch (R) {
          Ae(t, t.return, R);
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
  function pu(e) {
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
  function mu(e) {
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
              Bs(t);
            } catch (j) {
              Ae(t, s, j);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Bs(t);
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
  var oh = Math.ceil, Wi = ve.ReactCurrentDispatcher, Qs = ve.ReactCurrentOwner, kt = ve.ReactCurrentBatchConfig, ke = 0, Ve = null, He = null, Ge = 0, ht = 0, er = en(0), Be = 0, Br = null, Nn = 0, Vi = 0, Ks = 0, Wr = null, ot = null, Gs = 0, tr = 1 / 0, Vt = null, Qi = !1, Ys = null, on = null, Ki = !1, an = null, Gi = 0, Vr = 0, Xs = null, Yi = -1, Xi = 0;
  function nt() {
    return (ke & 6) !== 0 ? $e() : Yi !== -1 ? Yi : Yi = $e();
  }
  function cn(e) {
    return (e.mode & 1) === 0 ? 1 : (ke & 2) !== 0 && Ge !== 0 ? Ge & -Ge : Wf.transition !== null ? (Xi === 0 && (Xi = aa()), Xi) : (e = Ne, e !== 0 || (e = window.event, e = e === void 0 ? 16 : va(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Vr) throw Vr = 0, Xs = null, Error(a(185));
    mr(e, n, r), ((ke & 2) === 0 || e !== Ve) && (e === Ve && ((ke & 2) === 0 && (Vi |= n), Be === 4 && un(e, Ge)), at(e, r), n === 1 && ke === 0 && (t.mode & 1) === 0 && (tr = $e() + 500, Ni && nn()));
  }
  function at(e, t) {
    var n = e.callbackNode;
    Bd(e, t);
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) n !== null && la(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && la(n), t === 1) e.tag === 0 ? Bf(vu.bind(null, e)) : nc(vu.bind(null, e)), $f(function() {
        (ke & 6) === 0 && nn();
      }), n = null;
      else {
        switch (ca(r)) {
          case 1:
            n = Tl;
            break;
          case 4:
            n = sa;
            break;
          case 16:
            n = ti;
            break;
          case 536870912:
            n = oa;
            break;
          default:
            n = ti;
        }
        n = Cu(n, gu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function gu(e, t) {
    if (Yi = -1, Xi = 0, (ke & 6) !== 0) throw Error(a(327));
    var n = e.callbackNode;
    if (nr() && e.callbackNode !== n) return null;
    var r = li(e, e === Ve ? Ge : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Zi(e, r);
    else {
      t = r;
      var i = ke;
      ke |= 2;
      var s = yu();
      (Ve !== e || Ge !== t) && (Vt = null, tr = $e() + 500, En(e, t));
      do
        try {
          uh();
          break;
        } catch (g) {
          xu(e, g);
        }
      while (!0);
      ps(), Wi.current = s, ke = i, He !== null ? t = 0 : (Ve = null, Ge = 0, t = Be);
    }
    if (t !== 0) {
      if (t === 2 && (i = zl(e), i !== 0 && (r = i, t = Zs(e, i))), t === 1) throw n = Br, En(e, 0), un(e, r), at(e, $e()), n;
      if (t === 6) un(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !ah(i) && (t = Zi(e, r), t === 2 && (s = zl(e), s !== 0 && (r = s, t = Zs(e, s))), t === 1)) throw n = Br, En(e, 0), un(e, r), at(e, $e()), n;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            bn(e, ot, Vt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Gs + 500 - $e(), 10 < t)) {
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
            if (un(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var u = 31 - Nt(r);
              s = 1 << u, u = t[u], u > i && (i = u), r &= ~s;
            }
            if (r = i, r = $e() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * oh(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = rs(bn.bind(null, e, ot, Vt), r);
              break;
            }
            bn(e, ot, Vt);
            break;
          case 5:
            bn(e, ot, Vt);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return at(e, $e()), e.callbackNode === n ? gu.bind(null, e) : null;
  }
  function Zs(e, t) {
    var n = Wr;
    return e.current.memoizedState.isDehydrated && (En(e, t).flags |= 256), e = Zi(e, t), e !== 2 && (t = ot, ot = n, t !== null && qs(t)), e;
  }
  function qs(e) {
    ot === null ? ot = e : ot.push.apply(ot, e);
  }
  function ah(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var i = n[r], s = i.getSnapshot;
          i = i.value;
          try {
            if (!Ct(s(), i)) return !1;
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
    for (t &= ~Ks, t &= ~Vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - Nt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function vu(e) {
    if ((ke & 6) !== 0) throw Error(a(327));
    nr();
    var t = li(e, 0);
    if ((t & 1) === 0) return at(e, $e()), null;
    var n = Zi(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = zl(e);
      r !== 0 && (t = r, n = Zs(e, r));
    }
    if (n === 1) throw n = Br, En(e, 0), un(e, t), at(e, $e()), n;
    if (n === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, bn(e, ot, Vt), at(e, $e()), null;
  }
  function Js(e, t) {
    var n = ke;
    ke |= 1;
    try {
      return e(t);
    } finally {
      ke = n, ke === 0 && (tr = $e() + 500, Ni && nn());
    }
  }
  function Cn(e) {
    an !== null && an.tag === 0 && (ke & 6) === 0 && nr();
    var t = ke;
    ke |= 1;
    var n = kt.transition, r = Ne;
    try {
      if (kt.transition = null, Ne = 1, e) return e();
    } finally {
      Ne = r, kt.transition = n, ke = t, (ke & 6) === 0 && nn();
    }
  }
  function eo() {
    ht = er.current, Pe(er);
  }
  function En(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Ff(n)), He !== null) for (n = He.return; n !== null; ) {
      var r = n;
      switch (cs(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && ji();
          break;
        case 3:
          Zn(), Pe(it), Pe(Ze), js();
          break;
        case 5:
          ws(r);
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
          ms(r.type._context);
          break;
        case 22:
        case 23:
          eo();
      }
      n = n.return;
    }
    if (Ve = e, He = e = dn(e.current, null), Ge = ht = t, Be = 0, Br = null, Ks = Vi = Nn = 0, ot = Wr = null, kn !== null) {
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
  function xu(e, t) {
    do {
      var n = He;
      try {
        if (ps(), Di.current = Fi, Ii) {
          for (var r = Re.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          Ii = !1;
        }
        if (Sn = 0, We = Ue = Re = null, Ar = !1, Fr = 0, Qs.current = null, n === null || n.return === null) {
          Be = 1, Br = t, He = null;
          break;
        }
        e: {
          var s = e, u = n.return, g = n, j = t;
          if (t = Ge, g.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
            var T = j, A = g, $ = A.tag;
            if ((A.mode & 1) === 0 && ($ === 0 || $ === 11 || $ === 15)) {
              var R = A.alternate;
              R ? (A.updateQueue = R.updateQueue, A.memoizedState = R.memoizedState, A.lanes = R.lanes) : (A.updateQueue = null, A.memoizedState = null);
            }
            var Q = Bc(u);
            if (Q !== null) {
              Q.flags &= -257, Wc(Q, u, g, s, t), Q.mode & 1 && Uc(s, T, t), t = Q, j = T;
              var X = t.updateQueue;
              if (X === null) {
                var Z = /* @__PURE__ */ new Set();
                Z.add(j), t.updateQueue = Z;
              } else X.add(j);
              break e;
            } else {
              if ((t & 1) === 0) {
                Uc(s, T, t), to();
                break e;
              }
              j = Error(a(426));
            }
          } else if (De && g.mode & 1) {
            var Oe = Bc(u);
            if (Oe !== null) {
              (Oe.flags & 65536) === 0 && (Oe.flags |= 256), Wc(Oe, u, g, s, t), fs(qn(j, g));
              break e;
            }
          }
          s = j = qn(j, g), Be !== 4 && (Be = 2), Wr === null ? Wr = [s] : Wr.push(s), s = u;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var C = Oc(s, j, t);
                hc(s, C);
                break e;
              case 1:
                g = j;
                var N = s.type, b = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof N.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (on === null || !on.has(b)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var O = Hc(s, g, t);
                  hc(s, O);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        ku(n);
      } catch (J) {
        t = J, He === n && n !== null && (He = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function yu() {
    var e = Wi.current;
    return Wi.current = Fi, e === null ? Fi : e;
  }
  function to() {
    (Be === 0 || Be === 3 || Be === 2) && (Be = 4), Ve === null || (Nn & 268435455) === 0 && (Vi & 268435455) === 0 || un(Ve, Ge);
  }
  function Zi(e, t) {
    var n = ke;
    ke |= 2;
    var r = yu();
    (Ve !== e || Ge !== t) && (Vt = null, En(e, t));
    do
      try {
        ch();
        break;
      } catch (i) {
        xu(e, i);
      }
    while (!0);
    if (ps(), ke = n, Wi.current = r, He !== null) throw Error(a(261));
    return Ve = null, Ge = 0, Be;
  }
  function ch() {
    for (; He !== null; ) wu(He);
  }
  function uh() {
    for (; He !== null && !Dd(); ) wu(He);
  }
  function wu(e) {
    var t = Nu(e.alternate, e, ht);
    e.memoizedProps = e.pendingProps, t === null ? ku(e) : He = t, Qs.current = null;
  }
  function ku(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = nh(n, t, ht), n !== null) {
          He = n;
          return;
        }
      } else {
        if (n = rh(n, t), n !== null) {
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
    var r = Ne, i = kt.transition;
    try {
      kt.transition = null, Ne = 1, dh(e, t, n, r);
    } finally {
      kt.transition = i, Ne = r;
    }
    return null;
  }
  function dh(e, t, n, r) {
    do
      nr();
    while (an !== null);
    if ((ke & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = n.lanes | n.childLanes;
    if (Wd(e, s), e === Ve && (He = Ve = null, Ge = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ki || (Ki = !0, Cu(ti, function() {
      return nr(), null;
    })), s = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || s) {
      s = kt.transition, kt.transition = null;
      var u = Ne;
      Ne = 1;
      var g = ke;
      ke |= 4, Qs.current = null, lh(e, n), du(n, e), Mf(ts), ai = !!es, ts = es = null, e.current = n, sh(n), Id(), ke = g, Ne = u, kt.transition = s;
    } else e.current = n;
    if (Ki && (Ki = !1, an = e, Gi = i), s = e.pendingLanes, s === 0 && (on = null), Fd(n.stateNode), at(e, $e()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Qi) throw Qi = !1, e = Ys, Ys = null, e;
    return (Gi & 1) !== 0 && e.tag !== 0 && nr(), s = e.pendingLanes, (s & 1) !== 0 ? e === Xs ? Vr++ : (Vr = 0, Xs = e) : Vr = 0, nn(), null;
  }
  function nr() {
    if (an !== null) {
      var e = ca(Gi), t = kt.transition, n = Ne;
      try {
        if (kt.transition = null, Ne = 16 > e ? 16 : e, an === null) var r = !1;
        else {
          if (e = an, an = null, Gi = 0, (ke & 6) !== 0) throw Error(a(331));
          var i = ke;
          for (ke |= 4, K = e.current; K !== null; ) {
            var s = K, u = s.child;
            if ((K.flags & 16) !== 0) {
              var g = s.deletions;
              if (g !== null) {
                for (var j = 0; j < g.length; j++) {
                  var T = g[j];
                  for (K = T; K !== null; ) {
                    var A = K;
                    switch (A.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ur(8, A, s);
                    }
                    var $ = A.child;
                    if ($ !== null) $.return = A, K = $;
                    else for (; K !== null; ) {
                      A = K;
                      var R = A.sibling, Q = A.return;
                      if (su(A), A === T) {
                        K = null;
                        break;
                      }
                      if (R !== null) {
                        R.return = Q, K = R;
                        break;
                      }
                      K = Q;
                    }
                  }
                }
                var X = s.alternate;
                if (X !== null) {
                  var Z = X.child;
                  if (Z !== null) {
                    X.child = null;
                    do {
                      var Oe = Z.sibling;
                      Z.sibling = null, Z = Oe;
                    } while (Z !== null);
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
              var C = s.sibling;
              if (C !== null) {
                C.return = s.return, K = C;
                break e;
              }
              K = s.return;
            }
          }
          var N = e.current;
          for (K = N; K !== null; ) {
            u = K;
            var b = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && b !== null) b.return = u, K = b;
            else e: for (u = N; K !== null; ) {
              if (g = K, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bi(9, g);
                }
              } catch (J) {
                Ae(g, g.return, J);
              }
              if (g === u) {
                K = null;
                break e;
              }
              var O = g.sibling;
              if (O !== null) {
                O.return = g.return, K = O;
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
        Ne = n, kt.transition = t;
      }
    }
    return !1;
  }
  function ju(e, t, n) {
    t = qn(n, t), t = Oc(e, t, 1), e = ln(e, t, 1), t = nt(), e !== null && (mr(e, 1, t), at(e, t));
  }
  function Ae(e, t, n) {
    if (e.tag === 3) ju(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ju(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = qn(n, e), e = Hc(t, e, 1), t = ln(t, e, 1), e = nt(), t !== null && (mr(t, 1, e), at(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function fh(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = nt(), e.pingedLanes |= e.suspendedLanes & n, Ve === e && (Ge & n) === n && (Be === 4 || Be === 3 && (Ge & 130023424) === Ge && 500 > $e() - Gs ? En(e, 0) : Ks |= n), at(e, t);
  }
  function Su(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ii, ii <<= 1, (ii & 130023424) === 0 && (ii = 4194304)));
    var n = nt();
    e = Ut(e, t), e !== null && (mr(e, t, n), at(e, n));
  }
  function hh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Su(e, n);
  }
  function ph(e, t) {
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
        throw Error(a(314));
    }
    r !== null && r.delete(t), Su(e, n);
  }
  var Nu;
  Nu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || it.current) st = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return st = !1, th(e, t, n);
      st = (e.flags & 131072) !== 0;
    }
    else st = !1, De && (t.flags & 1048576) !== 0 && rc(t, Ei, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Hi(e, t), e = t.pendingProps;
        var i = Wn(t, Ze.current);
        Xn(t, n), i = Cs(null, t, r, e, i, n);
        var s = Es();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, lt(r) ? (s = !0, Si(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, xs(t), i.updater = $i, t.stateNode = i, i._reactInternals = t, Ps(t, r, e, n), t = Rs(null, t, r, !0, s, n)) : (t.tag = 0, De && s && as(t), tt(null, t, i, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Hi(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = gh(r), e = bt(r, e), i) {
            case 0:
              t = Is(null, t, r, e, n);
              break e;
            case 1:
              t = Xc(null, t, r, e, n);
              break e;
            case 11:
              t = Vc(null, t, r, e, n);
              break e;
            case 14:
              t = Qc(null, t, r, bt(r.type, e), n);
              break e;
          }
          throw Error(a(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Is(e, t, r, i, n);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Xc(e, t, r, i, n);
      case 3:
        e: {
          if (Zc(t), e === null) throw Error(a(387));
          r = t.pendingProps, s = t.memoizedState, i = s.element, fc(e, t), Pi(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            i = qn(Error(a(423)), t), t = qc(e, t, r, n, i);
            break e;
          } else if (r !== i) {
            i = qn(Error(a(424)), t), t = qc(e, t, r, n, i);
            break e;
          } else for (ft = Jt(t.stateNode.containerInfo.firstChild), dt = t, De = !0, Et = null, n = uc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return mc(t), e === null && ds(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, u = i.children, ns(r, i) ? u = null : s !== null && ns(r, s) && (t.flags |= 32), Yc(e, t), tt(e, t, u, n), t.child;
      case 6:
        return e === null && ds(t), null;
      case 13:
        return Jc(e, t, n);
      case 4:
        return ys(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Gn(t, null, r, n) : tt(e, t, r, n), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Vc(e, t, r, i, n);
      case 7:
        return tt(e, t, t.pendingProps, n), t.child;
      case 8:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return tt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, u = i.value, _e(Ti, r._currentValue), r._currentValue = u, s !== null) if (Ct(s.value, u)) {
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
                      var A = T.pending;
                      A === null ? j.next = j : (j.next = A.next, A.next = j), T.pending = j;
                    }
                  }
                  s.lanes |= n, j = s.alternate, j !== null && (j.lanes |= n), gs(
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
              if (u = s.return, u === null) throw Error(a(341));
              u.lanes |= n, g = u.alternate, g !== null && (g.lanes |= n), gs(u, n, t), u = s.sibling;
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
        return r = t.type, i = bt(r, t.pendingProps), i = bt(r.type, i), Qc(e, t, r, i, n);
      case 15:
        return Kc(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : bt(r, i), Hi(e, t), t.tag = 1, lt(r) ? (e = !0, Si(t)) : e = !1, Xn(t, n), Fc(t, r, i), Ps(t, r, i, n), Rs(null, t, r, !0, e, n);
      case 19:
        return tu(e, t, n);
      case 22:
        return Gc(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function Cu(e, t) {
    return ia(e, t);
  }
  function mh(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, n, r) {
    return new mh(e, t, n, r);
  }
  function no(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function gh(e) {
    if (typeof e == "function") return no(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === ee) return 11;
      if (e === ae) return 14;
    }
    return 2;
  }
  function dn(e, t) {
    var n = e.alternate;
    return n === null ? (n = jt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function qi(e, t, n, r, i, s) {
    var u = 2;
    if (r = e, typeof e == "function") no(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case oe:
        return _n(n.children, i, s, t);
      case de:
        u = 8, i |= 8;
        break;
      case Ee:
        return e = jt(12, n, t, i | 2), e.elementType = Ee, e.lanes = s, e;
      case H:
        return e = jt(13, n, t, i), e.elementType = H, e.lanes = s, e;
      case le:
        return e = jt(19, n, t, i), e.elementType = le, e.lanes = s, e;
      case we:
        return Ji(n, i, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case he:
            u = 10;
            break e;
          case ne:
            u = 9;
            break e;
          case ee:
            u = 11;
            break e;
          case ae:
            u = 14;
            break e;
          case me:
            u = 16, r = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = jt(u, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function _n(e, t, n, r) {
    return e = jt(7, e, r, t), e.lanes = n, e;
  }
  function Ji(e, t, n, r) {
    return e = jt(22, e, r, t), e.elementType = we, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ro(e, t, n) {
    return e = jt(6, e, null, t), e.lanes = n, e;
  }
  function io(e, t, n) {
    return t = jt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function vh(e, t, n, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ml(0), this.expirationTimes = Ml(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ml(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function lo(e, t, n, r, i, s, u, g, j) {
    return e = new vh(e, t, n, g, j), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = jt(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, xs(s), e;
  }
  function xh(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: xe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Eu(e) {
    if (!e) return tn;
    e = e._reactInternals;
    e: {
      if (gn(e) !== e || e.tag !== 1) throw Error(a(170));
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
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (lt(n)) return ec(e, n, t);
    }
    return t;
  }
  function bu(e, t, n, r, i, s, u, g, j) {
    return e = lo(n, r, !0, e, i, s, u, g, j), e.context = Eu(null), n = e.current, r = nt(), i = cn(n), s = Bt(r, i), s.callback = t ?? null, ln(n, s, i), e.current.lanes = i, mr(e, i, r), at(e, r), e;
  }
  function el(e, t, n, r) {
    var i = t.current, s = nt(), u = cn(i);
    return n = Eu(n), t.context === null ? t.context = n : t.pendingContext = n, t = Bt(s, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = ln(i, t, u), e !== null && (zt(e, i, u, s), Mi(e, i, u)), u;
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
  function _u(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function so(e, t) {
    _u(e, t), (e = e.alternate) && _u(e, t);
  }
  function yh() {
    return null;
  }
  var Tu = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function oo(e) {
    this._internalRoot = e;
  }
  nl.prototype.render = oo.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    el(e, t, null, null);
  }, nl.prototype.unmount = oo.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Cn(function() {
        el(null, e, null, null);
      }), t[Ft] = null;
    }
  };
  function nl(e) {
    this._internalRoot = e;
  }
  nl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = fa();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Xt.length && t !== 0 && t < Xt[n].priority; n++) ;
      Xt.splice(n, 0, e), n === 0 && ma(e);
    }
  };
  function ao(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function rl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function zu() {
  }
  function wh(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var T = tl(u);
          s.call(T);
        };
      }
      var u = bu(t, r, e, 0, null, !1, !1, "", zu);
      return e._reactRootContainer = u, e[Ft] = u.current, Tr(e.nodeType === 8 ? e.parentNode : e), Cn(), u;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var g = r;
      r = function() {
        var T = tl(j);
        g.call(T);
      };
    }
    var j = lo(e, 0, !1, null, null, !1, !1, "", zu);
    return e._reactRootContainer = j, e[Ft] = j.current, Tr(e.nodeType === 8 ? e.parentNode : e), Cn(function() {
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
    } else u = wh(n, t, e, i, r);
    return tl(u);
  }
  ua = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = pr(t.pendingLanes);
          n !== 0 && (Pl(t, n | 1), at(t, $e()), (ke & 6) === 0 && (tr = $e() + 500, nn()));
        }
        break;
      case 13:
        Cn(function() {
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
  }, da = function(e) {
    if (e.tag === 13) {
      var t = cn(e), n = Ut(e, t);
      if (n !== null) {
        var r = nt();
        zt(n, e, t, r);
      }
      so(e, t);
    }
  }, fa = function() {
    return Ne;
  }, ha = function(e, t) {
    var n = Ne;
    try {
      return Ne = e, t();
    } finally {
      Ne = n;
    }
  }, Cl = function(e, t, n) {
    switch (t) {
      case "input":
        if (ye(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = ki(r);
              if (!i) throw Error(a(90));
              Xe(r), ye(r, i);
            }
          }
        }
        break;
      case "textarea":
        Uo(e, n);
        break;
      case "select":
        t = n.value, t != null && Pn(e, !!n.multiple, t, !1);
    }
  }, Zo = Js, qo = Cn;
  var kh = { usingClientEntryPoint: !1, Events: [Pr, Un, ki, Yo, Xo, Js] }, Qr = { findFiberByHostInstance: vn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, jh = { bundleType: Qr.bundleType, version: Qr.version, rendererPackageName: Qr.rendererPackageName, rendererConfig: Qr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ve.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = na(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Qr.findFiberByHostInstance || yh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ll = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ll.isDisabled && ll.supportsFiber) try {
      ni = ll.inject(jh), Pt = ll;
    } catch {
    }
  }
  return ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = kh, ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ao(t)) throw Error(a(200));
    return xh(e, t, null, n);
  }, ct.createRoot = function(e, t) {
    if (!ao(e)) throw Error(a(299));
    var n = !1, r = "", i = Tu;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = lo(e, 1, !1, null, null, n, !1, r, i), e[Ft] = t.current, Tr(e.nodeType === 8 ? e.parentNode : e), new oo(t);
  }, ct.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = na(t), e = e === null ? null : e.stateNode, e;
  }, ct.flushSync = function(e) {
    return Cn(e);
  }, ct.hydrate = function(e, t, n) {
    if (!rl(t)) throw Error(a(200));
    return il(null, e, t, !0, n);
  }, ct.hydrateRoot = function(e, t, n) {
    if (!ao(e)) throw Error(a(405));
    var r = n != null && n.hydratedSources || null, i = !1, s = "", u = Tu;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = bu(t, null, e, 1, n ?? null, i, !1, s, u), e[Ft] = t.current, Tr(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(
      n,
      i
    );
    return new nl(t);
  }, ct.render = function(e, t, n) {
    if (!rl(t)) throw Error(a(200));
    return il(null, e, t, !1, n);
  }, ct.unmountComponentAtNode = function(e) {
    if (!rl(e)) throw Error(a(40));
    return e._reactRootContainer ? (Cn(function() {
      il(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Ft] = null;
      });
    }), !0) : !1;
  }, ct.unstable_batchedUpdates = Js, ct.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!rl(n)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return il(e, t, n, !1, r);
  }, ct.version = "18.3.1-next-f1338f8080-20240426", ct;
}
var Fu;
function Ph() {
  if (Fu) return fo.exports;
  Fu = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (c) {
        console.error(c);
      }
  }
  return o(), fo.exports = Mh(), fo.exports;
}
var $u;
function Lh() {
  if ($u) return sl;
  $u = 1;
  var o = Ph();
  return sl.createRoot = o.createRoot, sl.hydrateRoot = o.hydrateRoot, sl;
}
var Dh = Lh();
const Ih = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}.home{display:flex;flex-direction:column;gap:10px}.home-bar{display:flex;justify-content:flex-end}ha-card.home{padding:18px 20px;container-type:inline-size}.home-top{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:12px}.home-top .hello{margin:0}.home-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.home-switch{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--fc-bg2)}.home-switch button{min-height:44px;border:0;background:none;border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px;font-size:.85rem}.home-switch button.on{background:var(--fc-soft);color:var(--fc-ink);font-weight:700}@container (max-width: 760px){.home-switch span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}button.face.small{flex-direction:row;gap:6px;font-size:.85rem;min-height:44px}.home-panels{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin:8px 0 12px}.home-panel{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line);min-height:110px;font:inherit;color:inherit;cursor:pointer}.home-panel .v{font-family:var(--fc-serif);font-size:1.25rem;font-weight:600;line-height:1.2}.ptitle{display:flex;align-items:center;gap:6px;font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted);font-weight:700}.ptitle ha-icon{--mdc-icon-size: 18px}.home-dash{display:grid;grid-template-columns:minmax(280px,1fr) 2fr;gap:16px;align-items:start}@container (max-width: 860px){.home-dash{grid-template-columns:1fr}}.home-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}.home-box{padding:12px 16px;border-radius:16px;background:var(--fc-bg2);border:1px solid var(--fc-line)}.home-box .section{border-top:0;padding:0}.home-chat{display:flex;flex-direction:column;gap:8px;position:sticky;top:8px}.home-chat h3{display:flex;align-items:center;gap:8px;margin:0;font-family:var(--fc-serif)}.home-chat .chat{max-height:52vh;overflow:auto}.wb{display:flex;flex-direction:column;gap:8px}.wb .row-between button{min-height:44px;display:inline-flex;align-items:center;gap:4px}button.wb-small{display:block;width:100%;aspect-ratio:4 / 3;padding:0;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden;background:#fff;min-height:0}.wb-canvas{display:block;width:100%;height:100%;background:#fff}.wb-canvas.draw{touch-action:none;cursor:crosshair}.wb-big{position:fixed;top:0;right:0;bottom:0;left:0;z-index:10;display:flex;flex-direction:column;background:var(--fc-card, var(--card-background-color, #fbf6ee))}.wb-tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--fc-line)}.wb-tools h2{margin:0 8px 0 0;font-family:var(--fc-serif);font-size:1.3rem}.wb-tools button{min-height:44px;display:inline-flex;align-items:center;gap:4px}.wb-tools button.on{background:var(--fc-soft);color:var(--fc-ink);border-color:var(--fc-accent)}.wb-pens{display:flex;gap:4px;align-items:center}.wb-pens .pen{width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;border:2px solid transparent;background:none}.wb-pens .pen.on{border-color:var(--fc-accent);background:none}.wb-pens .pen span{width:28px;height:28px;border-radius:50%}.wb-right{margin-left:auto;display:flex;gap:4px}.wb-area{flex:1;min-height:0;display:grid;place-items:center;padding:12px}.wb-frame{width:min(100%,calc((100vh - 120px) * 4 / 3));aspect-ratio:4 / 3;border:1px solid var(--fc-line);border-radius:12px;overflow:hidden}', ko = (o) => `faith.hub.${o}`, ld = (o) => {
  if (o)
    try {
      return localStorage.getItem(ko(o)) || void 0;
    } catch {
      return;
    }
};
function To(o, c) {
  try {
    c ? localStorage.setItem(ko(o), c) : localStorage.removeItem(ko(o));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: o } }));
}
const sd = (o) => `faith.device.${o}`, Rh = (o) => {
  if (o)
    try {
      return localStorage.getItem(sd(o)) || void 0;
    } catch {
      return;
    }
};
function Ah(o, c) {
  try {
    localStorage.setItem(sd(o), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: o } }));
}
const jo = "faith-data-changed", Fh = "sensor.house_data_changed";
let mo;
function $h(o) {
  var h, d;
  const c = (d = (h = o.states) == null ? void 0 : h[Fh]) == null ? void 0 : d.state;
  if (!c || c === "unavailable" || c === mo) return;
  const a = mo === void 0;
  mo = c, a || window.dispatchEvent(new Event(jo));
}
function Oh(o, c) {
  return {
    screen: c.screen,
    get user() {
      var a;
      return (a = o()) == null ? void 0 : a.user;
    },
    get dark() {
      var a, h;
      return !!((h = (a = o()) == null ? void 0 : a.themes) != null && h.darkMode);
    },
    call: async (a, h = {}) => {
      const d = o();
      if (!d) throw new Error("Home Assistant isn't ready yet.");
      const f = ld(c.screen), x = Rh(c.screen);
      try {
        return await d.callWS({ type: "faith/call", path: a, body: { ...h, ...c.screen ? { screen: c.screen } : {}, ...f ? { hub_session: f } : {}, ...x ? { device_token: x } : {} } });
      } catch (v) {
        throw new Error((v == null ? void 0 : v.message) || (v == null ? void 0 : v.code) || "FAITH didn't answer.");
      }
    }
  };
}
const od = {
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
}, Te = (o, c) => `rgba(${o[0]},${o[1]},${o[2]},${Math.max(0, Math.min(1, c))})`;
function ad(o, c, a, h, d, f, x, v) {
  o.save(), o.translate(c, a), o.rotate(d), o.scale(h, h), o.globalAlpha = x;
  const m = (w) => {
    o.beginPath(), w.forEach(([M, y], L) => L ? o.lineTo(M, y) : o.moveTo(M, y)), o.closePath();
  };
  o.fillStyle = Te(v.head, 1), m([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), o.fill();
  const k = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], S = [-0.3, 0];
  for (let w = 0; w < k.length; w++)
    o.fillStyle = Te(v.bee[w % 3], 1), m([S, k[w], k[(w + 1) % k.length]]), o.fill();
  o.save(), m(k), o.clip(), o.fillStyle = Te(v.stripe, 0.92), m([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), o.fill(), m([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), o.fill(), o.restore(), o.fillStyle = Te(v.head, 1), m([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), o.fill(), o.fillStyle = Te(v.bee[1], 0.9), m([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), o.fill(), m([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), o.fill(), o.strokeStyle = Te(v.head, 1), o.lineWidth = 0.06, o.lineCap = "round", o.beginPath(), o.moveTo(0.9, -0.1), o.lineTo(1.08, -0.2), o.lineTo(1.2, -0.4), o.moveTo(0.9, 0.1), o.lineTo(1.08, 0.2), o.lineTo(1.2, 0.4), o.stroke();
  for (const w of [-1, 1]) {
    const M = w * f, y = [[0.22, 0.16 * w], [0.05, 1.08 * M], [-0.5, 0.92 * M], [-0.22, 0.24 * w]];
    o.fillStyle = Te(v.wing, 0.38), m(y), o.fill(), o.strokeStyle = Te(v.bee[1], 0.85), o.lineWidth = 0.04, o.stroke(), o.beginPath(), o.moveTo(0.05, 0.2 * w), o.lineTo(-0.22, 0.95 * M), o.stroke();
  }
  o.restore();
}
const So = 0.35, Hh = 0.3, Uh = 0.12, Bh = 0.9, Ou = 2.2, cd = (o) => 0.55 * Math.hypot(o.w, o.h);
function pl(o, c, a, h, d) {
  const f = Math.cos(a), x = Math.sin(a), v = f > 1e-9 ? (h.w + d - o) / f : f < -1e-9 ? (-d - o) / f : 1 / 0, m = x > 1e-9 ? (h.h + d - c) / x : x < -1e-9 ? (-d - c) / x : 1 / 0;
  return Math.max(0, Math.min(v, m));
}
const hl = (o, c) => o <= 0 ? 0 : c * (o - So * (1 - Math.exp(-o / So)));
function ol(o, c) {
  if (o <= 0) return 0;
  let a = 0, h = o / c + So;
  for (let d = 0; d < 40; d++) {
    const f = (a + h) / 2;
    hl(f, c) < o ? a = f : h = f;
  }
  return h;
}
function Wh(o, c, a, h, d, f) {
  const x = cd(d), v = x / (Math.hypot(d.w, d.h) / 2), m = o.map((w, M) => {
    const y = w.start + ol(pl(a, h, w.ang, d, f), x), L = Math.max(c, y + Hh), D = w.ang + w.turn * v * (L - y), P = pl(a, h, D, d, f);
    return { i: M, ang: D, turnAt: L, far: P, easy: L + ol(P, x), soonest: L + ol(P, x * Ou) };
  }), k = Math.max(...m.map((w) => w.soonest), Math.min(c + Bh, Math.max(...m.map((w) => w.easy)))), S = [];
  return [...m].sort((w, M) => w.easy - M.easy).forEach((w, M) => {
    const y = k + M * Uh;
    let L = x, D = x * Ou;
    if (w.easy <= y) D = x;
    else for (let P = 0; P < 30; P++) {
      const V = (L + D) / 2;
      w.turnAt + ol(w.far, V) > y ? L = V : D = V;
    }
    S[w.i] = { ang: w.ang, land: y, v: D };
  }), S;
}
const Hu = Math.PI * 2, Vh = 2.39996;
let ir = [], Qh = 0, rt, lr = 0, al = [];
const zo = () => performance.now() / 1e3, ud = () => ({ w: innerWidth, h: innerHeight }), dd = (o) => Math.max(11, Math.min(24, Math.min(o.w, o.h) * 0.02)), fd = (o) => Math.min(o.w, o.h) * 0.018, No = (o) => dd(o) * 1.4 + fd(o);
function Kh(o, c = 0) {
  if (document.hidden) return;
  const a = o.leave();
  if (a === void 0) return;
  const h = Qh++;
  ir.push({ nest: o, n: a, ang: -0.9 + h * Vh, turn: h % 2 ? -1 : 1, start: zo() + c }), lr || (lr = requestAnimationFrame(Po));
}
function Gh(o) {
  const c = ir.filter((d) => d.nest === o && !d.home), a = ud(), h = c.length ? o.place(c[0].n) : void 0;
  if (!h) {
    c.forEach(Mo);
    return;
  }
  Wh(c, zo(), h.x, h.y, a, No(a)).forEach((d, f) => {
    c[f].home = d;
  }), lr || (lr = requestAnimationFrame(Po));
}
function Uu(o) {
  ir.filter((c) => c.nest === o).forEach(Mo);
}
function Mo(o) {
  ir = ir.filter((c) => c !== o), o.nest.back(o.n);
}
function Po() {
  lr = 0;
  const o = ud(), c = zo(), a = Yh(o).getContext("2d"), h = cd(o), d = dd(o), f = fd(o), x = Math.hypot(o.w, o.h) * 0.24;
  for (const [m, k, S, w] of al) a.clearRect(m, k, S, w);
  al = [];
  let v = !1;
  for (const m of [...ir]) {
    const k = m.nest.place(m.n);
    if (!k || m.home && c >= m.home.land) {
      Mo(m);
      continue;
    }
    const S = pl(k.x, k.y, m.ang, o, No(o)), w = hl(c - m.start, h) < S;
    if (!w && !m.home || (v = !0, c < m.start)) continue;
    const M = w ? m.ang : m.home.ang, y = w ? S : pl(k.x, k.y, M, o, No(o)), L = (ne) => w ? hl(ne - m.start, h) : hl(m.home.land - ne, m.home.v), D = (ne) => {
      const ee = L(ne), H = f * Math.sin(Hu * ee / x) * Math.min(1, ee / (f * 4));
      return [k.x + ee * Math.cos(M) - H * Math.sin(M), k.y + ee * Math.sin(M) + H * Math.cos(M), ee];
    }, [P, V, q] = D(c);
    if (q >= y) continue;
    const [Se, ve] = D(c + 0.02), Ce = od[m.nest.tone], xe = k.k + (d - k.k) * Math.min(1, q / (d * 5));
    let oe = P - xe * 1.6, de = V - xe * 1.6, Ee = P + xe * 1.6, he = V + xe * 1.6;
    for (let ne = 1; ne <= 10; ne++) {
      const ee = c - ne * 0.035;
      if (w && ee < m.start) break;
      const [H, le] = D(ee), ae = Math.max(1, xe * 0.11 * (1 - ne / 14));
      a.fillStyle = Te(Ce.spark, 0.7 * (1 - ne / 11)), a.beginPath(), a.arc(H, le, ae, 0, Hu), a.fill(), oe = Math.min(oe, H - 3), de = Math.min(de, le - 3), Ee = Math.max(Ee, H + 3), he = Math.max(he, le + 3);
    }
    ad(a, P, V, xe, Math.atan2(ve - V, Se - P), 0.35 + 0.65 * Math.abs(Math.sin(c * 30 + m.n)), 1, Ce), al.push([Math.floor(oe) - 1, Math.floor(de) - 1, Math.ceil(Ee - oe) + 3, Math.ceil(he - de) + 3]);
  }
  v ? lr = requestAnimationFrame(Po) : (rt == null || rt.remove(), rt = void 0, al = []);
}
function Yh(o) {
  const c = Math.min(2, devicePixelRatio || 1), a = Math.round(o.w * c), h = Math.round(o.h * c);
  return rt || (rt = document.createElement("canvas"), rt.setAttribute("aria-hidden", "true"), rt.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000", document.body.append(rt)), (rt.width !== a || rt.height !== h) && (rt.width = a, rt.height = h, rt.getContext("2d").scale(c, c)), rt;
}
const Gr = (1 + Math.sqrt(5)) / 2, pt = Math.PI * 2, Co = (() => {
  const o = Math.hypot(1, Gr), c = [];
  for (const a of [-1, 1]) for (const h of [-Gr, Gr]) c.push([0, a / o, h / o], [a / o, h / o, 0], [h / o, 0, a / o]);
  return c;
})(), Xh = (o, c) => (o[0] - c[0]) ** 2 + (o[1] - c[1]) ** 2 + (o[2] - c[2]) ** 2, Zh = 4 / (1 + Gr * Gr), Lo = [];
for (let o = 0; o < 12; o++) for (let c = o + 1; c < 12; c++) Math.abs(Xh(Co[o], Co[c]) - Zh) < 0.01 && Lo.push([o, c]);
const hd = [], go = (o, c) => Lo.some(([a, h]) => a === o && h === c || a === c && h === o);
for (let o = 0; o < 12; o++) for (let c = o + 1; c < 12; c++) for (let a = c + 1; a < 12; a++) go(o, c) && go(c, a) && go(o, a) && hd.push([o, c, a]);
const Mn = 7, pn = (o) => {
  const c = Math.sin(o * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, vo = Array.from({ length: Mn }, (o, c) => ({
  a: [0, 1, 2].map((a) => 0.3 + 0.16 * pn(c * 9 + a)),
  w: [0, 1, 2].map((a) => 0.22 + 0.3 * pn(c * 9 + a + 3)),
  p: [0, 1, 2].map((a) => pt * pn(c * 9 + a + 6)),
  flap: pt * pn(c * 3 + 100)
})), Eo = -1, Yr = [];
for (let o = 0; o < Mn; o++) Yr.push({ a: Eo, b: o, kind: "core", seed: pn(o + 40) });
for (let o = 0; o < Mn; o++) Yr.push({ a: o, b: (o + 1) % Mn, kind: "bee", seed: pn(o + 60) });
for (const [o, c] of [[0, 3], [2, 5], [4, 6]]) Yr.push({ a: o, b: c, kind: "bee", seed: pn(o * 7 + c) });
for (const [o, c] of [[1, 0], [3, 7], [5, 10]]) Yr.push({ a: o, b: c, kind: "shell", seed: pn(o + c * 3) });
const xo = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.02, ticks: 0 },
  { r: 1.66, tiltX: 0.86, tiltZ: 1.02, precess: 0.27, phase: 2.2, width: 0.026, ticks: 0 }
], Bu = ([o, c, a], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o, c * d - a * f, c * f + a * d];
}, Wu = ([o, c, a], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o * d + a * f, c, -o * f + a * d];
}, Vu = ([o, c, a], h) => {
  const d = Math.cos(h), f = Math.sin(h);
  return [o * d - c * f, o * f + c * d, a];
}, cl = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
}, Qu = (o) => Object.fromEntries(Object.entries(o).filter(([, c]) => c !== void 0)), ul = /* @__PURE__ */ new Set();
class qh {
  constructor(c, a = {}) {
    Fe(this, "ctx");
    Fe(this, "opts");
    Fe(this, "raf", 0);
    Fe(this, "last", 0);
    Fe(this, "t", 0);
    Fe(this, "acc", { spin: 0.6, bees: 3, rings: 1.2, sparks: 0 });
    Fe(this, "cur", { ...cl.idle });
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
    this.canvas = c, this.ctx = c.getContext("2d"), this.opts = { state: "idle", tone: "dark", still: !1, rings: 1, jobs: 0, busy: !1, ...Qu(a) }, this.follows = a.jobs !== void 0, this.shown = xo.map((h, d) => d < this.opts.rings ? 1 : 0), this.cur = { ...cl[this.opts.state] }, this.resize(), typeof ResizeObserver < "u" && (this.ro = new ResizeObserver(() => {
      this.resize(), this.opts.still && this.frame(0);
    }), this.ro.observe(c)), this.opts.still ? this.frame(0) : this.loop();
  }
  set(c) {
    const a = this.opts.still, h = this.opts.jobs, d = this.opts.busy;
    if (this.opts = { ...this.opts, ...Qu(c) }, c.jobs !== void 0 && (this.follows = !0), this.follows && !this.opts.still ? ul.add(this) : ul.delete(this), this.opts.jobs > h && this.sends()) for (let f = h; f < this.opts.jobs; f++) Kh(this, (f - h) * 0.25);
    !this.opts.busy && (d || this.opts.jobs > h) && Gh(this), this.opts.still ? (cancelAnimationFrame(this.raf), this.raf = 0, this.cur = { ...cl[this.opts.state] }, Uu(this), this.away.clear(), this.inside.fill(1), this.shown = xo.map((f, x) => x < this.opts.rings ? 1 : 0), this.frame(0)) : (a || !this.raf) && this.loop();
  }
  destroy() {
    var c;
    cancelAnimationFrame(this.raf), this.raf = 0, (c = this.ro) == null || c.disconnect(), ul.delete(this), Uu(this);
  }
  // ---- the nest: what the flight needs to know (flight.ts) ----
  box() {
    const c = this.canvas.getBoundingClientRect(), a = c.left + c.width / 2, h = c.top + c.height / 2;
    return c.width > 0 && a > 0 && h > 0 && a < innerWidth && h < innerHeight ? c : void 0;
  }
  sends() {
    const c = (a) => {
      var h;
      return ((h = a.box()) == null ? void 0 : h.width) ?? 0;
    };
    return c(this) > 0 && ![...ul].some((a) => a !== this && c(a) > c(this));
  }
  get tone() {
    return this.opts.tone;
  }
  /** A bee from the hive for the next task, or undefined when enough are out. */
  leave() {
    const c = this.away.size < Mn - 2 ? vo.findIndex((a, h) => !this.away.has(h)) : -1;
    if (!(c < 0))
      return this.away.add(c), c;
  }
  back(c) {
    this.away.delete(c);
  }
  /** Where that bee's place is on the screen now, and how big it is there. */
  place(c) {
    const a = this.box(), h = this.at[c];
    return a && h ? { x: a.left + h.x / this.w * a.width, y: a.top + h.y / this.h * a.height, k: h.k / this.w * a.width } : void 0;
  }
  resize() {
    this.dpr = Math.min(2, typeof devicePixelRatio == "number" && devicePixelRatio || 1);
    const c = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, Math.round((c.width || this.canvas.width) * this.dpr)), this.h = Math.max(1, Math.round((c.height || this.canvas.height) * this.dpr)), this.canvas.width !== this.w && (this.canvas.width = this.w), this.canvas.height !== this.h && (this.canvas.height = this.h);
  }
  loop() {
    this.last = performance.now();
    const c = (a) => {
      const h = Math.min(0.05, (a - this.last) / 1e3);
      this.last = a, this.frame(h), this.raf = requestAnimationFrame(c);
    };
    this.raf = requestAnimationFrame(c);
  }
  frame(c) {
    const a = cl[this.opts.state], h = Math.min(1, c * 2.5);
    for (const d of Object.keys(a)) this.cur[d] += (a[d] - this.cur[d]) * h;
    this.t += c, this.shown = this.shown.map((d, f) => {
      const x = f < this.opts.rings ? 1 : 0;
      return Math.abs(x - d) < 0.01 ? x : d + (x - d) * Math.min(1, c * 5);
    }), this.inside = this.inside.map((d, f) => {
      const x = this.away.has(f) ? 0 : 1;
      return Math.abs(x - d) < 0.02 ? x : d + (x - d) * Math.min(1, c * 12);
    }), this.acc.spin += this.cur.spin * c, this.acc.bees += this.cur.bees * c, this.acc.rings += this.cur.rings * c, this.acc.sparks += (0.25 + this.cur.sparks * 0.9) * c, this.draw();
  }
  level() {
    const c = this.opts.state;
    if (c !== "listening" && c !== "speaking") return 0;
    const a = typeof this.opts.level == "function" ? this.opts.level() : this.opts.level;
    if (typeof a == "number") return Math.max(0, Math.min(1, a));
    const h = this.t;
    return c === "speaking" ? 0.5 + 0.5 * Math.sin(h * 9) * Math.sin(h * 2.3) : 0.3 + 0.2 * Math.sin(h * 3);
  }
  draw() {
    const { ctx: c, w: a, h } = this, d = od[this.opts.tone], f = a / 2, x = h / 2, v = Math.min(a, h) / 2 / 1.86, m = 5, k = this.level(), S = this.acc.spin, w = 0.38 + 0.12 * Math.sin(this.t * 0.31), M = 0.08 * Math.sin(this.t * 0.23), y = (p) => Bu(Vu(Wu(p, S), M), w), L = (p) => {
      const E = m / (m - p[2]);
      return { x: f + p[0] * v * E, y: x - p[1] * v * E, z: p[2], s: E };
    }, D = (p) => (p + 1) / 2;
    c.clearRect(0, 0, a, h);
    const P = this.cur.glow + k * 0.5, V = c.createRadialGradient(f, x, 0, f, x, v * 1.6);
    V.addColorStop(0, Te(d.glow, 0.26 * P)), V.addColorStop(0.45, Te(d.glow, 0.1 * P)), V.addColorStop(1, Te(d.glow, 0)), c.fillStyle = V, c.fillRect(0, 0, a, h);
    const q = [], Se = [], ve = [], Ce = (p) => p < 2 ? 0 : p - 1;
    xo.forEach((p, E) => {
      const F = { ...p, r: p.r - 0.16 * (1 - this.shown[E]) }, B = F.phase + this.acc.rings * F.precess, Y = (ze, Xe = F.r) => Wu(Vu(Bu([Math.cos(ze) * Xe, 0, Math.sin(ze) * Xe], F.tiltX), F.tiltZ), B), te = 96, ue = [];
      let ce = L(Y(0));
      for (let ze = 1; ze <= te; ze++) {
        const Xe = Y(ze / te * pt), _ = L(Xe);
        ue.push({ a: ce, b: _, z: (ce.z + _.z) / 2, wd: F.width }), ce = _;
      }
      q.push(ue);
      const fe = [], Le = this.acc.rings * 0.35 * (E ? -1 : 1);
      for (let ze = 0; ze < F.ticks; ze++) {
        const Xe = ze / F.ticks * pt + Le, _ = ze % 3 === 0 ? 0.07 : 0.035, W = L(Y(Xe, F.r - _)), pe = L(Y(Xe, F.r + _));
        fe.push({ a: W, b: pe, z: (W.z + pe.z) / 2 });
      }
      if (Se.push(fe), E === 0) for (const ze of [0, Math.PI]) ve.push(L(Y(Le * 1.6 + ze)));
      else ve.push(L(Y((E === 1 ? -1.2 : 1.4) * Le + E)));
    });
    const xe = (p) => {
      c.lineCap = "round", q.forEach((E, F) => {
        if (this.shown[F])
          for (const B of E) {
            if (B.z >= 0 !== p) continue;
            const Y = D(B.z);
            c.strokeStyle = `rgb(${d.ringLo.map((te, ue) => Math.round(te + (d.ringHi[ue] - te) * Y)).join(",")})`, c.globalAlpha = (p ? 1 : 0.55) * this.shown[F], c.lineWidth = Math.max(this.dpr * 1.2, v * B.wd * B.a.s), c.beginPath(), c.moveTo(B.a.x, B.a.y), c.lineTo(B.b.x, B.b.y), c.stroke();
          }
      }), c.lineWidth = v * 8e-3;
      for (const E of Se) for (const F of E)
        F.z >= 0 === p && (c.strokeStyle = Te(d.ringHi, (p ? 0.9 : 0.35) * (0.4 + 0.6 * D(F.z))), c.beginPath(), c.moveTo(F.a.x, F.a.y), c.lineTo(F.b.x, F.b.y), c.stroke());
      for (const [E, F] of ve.entries()) {
        if (F.z >= 0 !== p || !this.shown[Ce(E)]) continue;
        c.globalAlpha = (p ? 1 : 0.5) * this.shown[Ce(E)];
        const B = v * 0.034 * F.s, Y = c.createRadialGradient(F.x - B * 0.3, F.y - B * 0.3, B * 0.1, F.x, F.y, B);
        Y.addColorStop(0, Te(d.spark, 1)), Y.addColorStop(1, Te(d.ringLo, 1)), c.fillStyle = Y, c.beginPath(), c.arc(F.x, F.y, B, 0, pt), c.fill();
      }
      c.globalAlpha = 1;
    };
    xe(!1);
    const oe = Co.map(y), de = oe.map(L), Ee = (p) => {
      for (const [E, F] of Lo) {
        const B = (oe[E][2] + oe[F][2]) / 2;
        B >= -0.05 === p && (c.strokeStyle = p ? Te(d.edge, 0.55 + 0.45 * D(B)) : Te(d.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (p ? 1 : 0.6), v * (p ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(de[E].x, de[E].y), c.lineTo(de[F].x, de[F].y), c.stroke());
      }
    };
    Ee(!1);
    const he = 1 - this.cur.gather, ne = vo.map((p) => {
      const E = (Y) => [p.a[0] * Math.sin(p.w[0] * Y + p.p[0]) * he, p.a[1] * Math.sin(p.w[1] * Y + p.p[1]) * he, p.a[2] * Math.cos(p.w[2] * Y + p.p[2]) * he], F = y(E(this.acc.bees)), B = L(y(E(this.acc.bees + 0.05)));
      return { v: F, p: L(F), next: B };
    }), ee = L([0, 0, 0]), H = (p, E, F) => F === "a" && p === Eo ? ee : E === "shell" && F === "b" ? de[p] : ne[p].p, le = (p) => (p.a === Eo ? 1 : this.inside[p.a]) * (p.kind === "shell" ? 1 : this.inside[p.b]), ae = Yr.map((p) => ({ l: p, on: le(p), A: H(p.a, p.kind, "a"), B: H(p.b, p.kind, "b") })), me = (p, E) => {
      const F = Math.hypot(E.x - p.x, E.y - p.y);
      return { mx: (p.x + E.x) / 2, my: (p.y + E.y) / 2 + F * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: p, on: E, A: F, B } of ae) {
      if (!E) continue;
      const { mx: Y, my: te } = me(F, B), ue = (F.z + B.z) / 2;
      c.strokeStyle = Te(d.thread, (p.kind === "core" ? 0.6 : p.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * D(ue)) * E), c.lineWidth = Math.max(this.dpr * 0.6, v * (p.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(F.x, F.y), c.quadraticCurveTo(Y, te, B.x, B.y), c.stroke();
    }
    for (const { l: p, on: E, A: F, B } of ae) {
      if (p.kind === "shell" || E < 1) continue;
      const Y = this.cur.sparks;
      if (p.seed > Y + 0.15) continue;
      const te = (this.acc.sparks * (0.6 + p.seed) + p.seed * 7) % 1, { mx: ue, my: ce } = me(F, B), fe = 1 - te, Le = fe * fe * F.x + 2 * fe * te * ue + te * te * B.x, ze = fe * fe * F.y + 2 * fe * te * ce + te * te * B.y, Xe = v * 0.018 * (0.6 + Y * 0.6), _ = Math.sin(te * Math.PI), W = c.createRadialGradient(Le, ze, 0, Le, ze, Xe * 2.4);
      W.addColorStop(0, Te(d.spark, 0.95 * _)), W.addColorStop(1, Te(d.spark, 0)), c.fillStyle = W, c.beginPath(), c.arc(Le, ze, Xe * 2.4, 0, pt), c.fill();
    }
    const we = v * (0.085 + 0.035 * k + 0.01 * Math.sin(this.t * 2)), U = c.createRadialGradient(ee.x, ee.y, 0, ee.x, ee.y, we * 3.2);
    U.addColorStop(0, Te(d.core, 0.55 * P)), U.addColorStop(1, Te(d.core, 0)), c.fillStyle = U, c.beginPath(), c.arc(ee.x, ee.y, we * 3.2, 0, pt), c.fill(), this.hex(ee.x, ee.y, we, this.acc.spin * 0.5, d);
    const G = ne.map((p, E) => E).sort((p, E) => ne[p].v[2] - ne[E].v[2]);
    for (const p of G) {
      const E = ne[p];
      let B = Math.atan2(E.next.y - E.p.y, E.next.x - E.p.x) - this.heading[p];
      B = ((B + Math.PI) % pt + pt) % pt - Math.PI, this.heading[p] += this.opts.still ? B : B * 0.15;
      const Y = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + vo[p].flap));
      this.at[p] = { x: E.p.x, y: E.p.y, k: v * 0.15 * E.p.s }, this.inside[p] && ad(c, E.p.x, E.p.y, v * 0.15 * E.p.s, this.heading[p], Y, (0.55 + 0.45 * D(E.v[2])) * this.inside[p], d);
    }
    const I = [-0.4, 0.6, 0.7];
    for (const [p, E, F] of hd) {
      const B = oe[p], Y = oe[E], te = oe[F], ue = [(B[0] + Y[0] + te[0]) / 3, (B[1] + Y[1] + te[1]) / 3, (B[2] + Y[2] + te[2]) / 3];
      if (ue[2] <= 0) continue;
      const ce = Math.max(0, (ue[0] * I[0] + ue[1] * I[1] + ue[2] * I[2]) / Math.hypot(...ue));
      c.fillStyle = Te(d.face, 0.03 + 0.07 * ce * ce), c.beginPath(), c.moveTo(de[p].x, de[p].y), c.lineTo(de[E].x, de[E].y), c.lineTo(de[F].x, de[F].y), c.closePath(), c.fill();
    }
    Ee(!0);
    for (let p = 0; p < 12; p++)
      oe[p][2] < -0.05 || (c.fillStyle = Te(d.edge, 0.6 + 0.4 * D(oe[p][2])), c.beginPath(), c.arc(de[p].x, de[p].y, v * 0.02 * de[p].s, 0, pt), c.fill());
    xe(!0);
  }
  hex(c, a, h, d, f) {
    const { ctx: x } = this, v = Array.from({ length: 6 }, (m, k) => [c + h * Math.cos(d + k * pt / 6), a + h * Math.sin(d + k * pt / 6)]);
    for (let m = 0; m < 6; m++) {
      const [k, S] = v[m], [w, M] = v[(m + 1) % 6];
      x.fillStyle = Te(f.bee[m % 3], 1), x.beginPath(), x.moveTo(c, a), x.lineTo(k, S), x.lineTo(w, M), x.closePath(), x.fill();
    }
    x.strokeStyle = Te(f.spark, 0.9), x.lineWidth = h * 0.12, x.beginPath(), v.forEach(([m, k], S) => S ? x.lineTo(m, k) : x.moveTo(m, k)), x.closePath(), x.stroke();
  }
}
const Ku = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, pd = { 1: "", 2: ", small model", 3: ", big model" };
function sr({ size: o = 160, state: c = "idle", level: a, tone: h = "dark", still: d, className: f, rings: x = 1, jobs: v, busy: m }) {
  const k = z.useRef(null), S = z.useRef();
  return z.useEffect(() => (S.current = new qh(k.current, { state: c, level: a, tone: h, rings: x, jobs: v, busy: m, still: d ?? Ku() }), () => {
    var w;
    return (w = S.current) == null ? void 0 : w.destroy();
  }), []), z.useEffect(() => {
    var w;
    (w = S.current) == null || w.set({ state: c, level: a, tone: h, rings: x, jobs: v, busy: m, still: d ?? Ku() });
  }, [c, a, h, d, x, v, m]), /* @__PURE__ */ l.jsx("canvas", { ref: k, className: f, style: { width: o, height: o, display: "block" }, role: "img", "aria-label": `FAITH (${c}${c === "thinking" ? pd[x] : ""})` });
}
const Gu = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], Yu = (o) => String(o).padStart(2, "0"), Mt = (o) => `${o.getFullYear()}-${Yu(o.getMonth() + 1)}-${Yu(o.getDate())}`, Qt = (o) => /* @__PURE__ */ new Date(`${o}T00:00:00`), mn = (o, c) => {
  const a = new Date(o);
  return a.setDate(a.getDate() + c), a;
}, St = (o) => /^\d{4}-\d{2}-\d{2}$/.test(o) ? Qt(o) : new Date(o), zn = (o) => o.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, a) => a.toLowerCase() + "m"), Xu = (o, c) => mn(o, -((o.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function Jh(o, c, a) {
  const h = Qt(c);
  return o === "day" ? { start: c, days: 1 } : o === "week" ? { start: Mt(Xu(h, a)), days: 7 } : { start: Mt(Xu(new Date(h.getFullYear(), h.getMonth(), 1), a)), days: 42 };
}
function yo(o, c) {
  const a = St(o.start), h = St(o.end), d = mn(c, 1);
  return o.all_day ? a < d && h > c : a < d && (h > c || a >= c);
}
const Zu = (o, c, a, h) => {
  const d = Qt(c), f = mn(d, a - 1);
  if (o === "day") return d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (o === "month") return Qt(h).toLocaleDateString([], { month: "long", year: "numeric" });
  const x = d.getMonth() === f.getMonth();
  return `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${f.toLocaleDateString([], x ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, ep = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, tp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function np({ api: o, config: c }) {
  const a = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [h, d] = z.useState(/* @__PURE__ */ new Date()), f = Mt(h), [x, v] = z.useState(a), [m, k] = z.useState(f), [S, w] = z.useState(c.week_starts === "monday" ? "monday" : "sunday"), M = Jh(x, m, S), { data: y, err: L, load: D } = or(o, "/api/ha/wall", M, 6e4), [P, V] = z.useState([]), [q, Se] = z.useState(null), [ve, Ce] = z.useState(!1), [xe, oe] = z.useState(!1), [de, Ee] = z.useState(!1), [he, ne] = z.useState(null), [ee, H] = z.useState(!1), [le, ae] = z.useState(""), me = z.useRef(Date.now());
  z.useEffect(() => {
    const _ = setInterval(() => d(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(_);
  }, []), z.useEffect(() => {
    y && y.week_starts !== S && w(y.week_starts);
  }, [y == null ? void 0 : y.week_starts]), z.useEffect(() => {
    if (ve || q || xe || de || he) {
      me.current = Date.now();
      return;
    }
    const _ = Date.now() - me.current;
    _ > 12e4 && (x !== a || m !== f || P.length) && (v(a), k(f), V([])), y != null && y.photos.enabled && !ee && _ > y.photos.after_minutes * 6e4 && H(!0);
  }, [h]);
  const we = (_, W) => o.call("/api/ha/wall/zone", { phase: _, chore: W.chore, minutes: W.minutes, ...W.person ? { person: W.person.id } : {} }).then((pe) => {
    pe != null && pe.note && ae(pe.note);
  }).catch((pe) => ae(Ye(pe.message)));
  z.useEffect(() => {
    if (!he || he.over) return;
    const _ = setInterval(() => {
      Date.now() >= he.ends && (ne((W) => W && { ...W, over: !0 }), we("end", he));
    }, 500);
    return () => clearInterval(_);
  }, [he]);
  const U = (_) => o.call("/api/ha/wall/note", _).then(() => (D(), "")).catch((W) => Ye(W.message)), G = z.useMemo(() => {
    const _ = /* @__PURE__ */ new Map();
    return ((y == null ? void 0 : y.people) ?? []).forEach((W, pe) => _.set(W.id, W.color || Gu[pe % Gu.length])), _;
  }, [y == null ? void 0 : y.people]), I = (_) => y == null ? void 0 : y.people.find((W) => W.id === _), p = (_) => {
    var W;
    return (_.people.length ? G.get(_.people[0]) : (W = y == null ? void 0 : y.calendars.find((pe) => pe.entity === _.calendar)) == null ? void 0 : W.color) || "var(--fc-accent)";
  }, E = (_) => !P.length || _.people.some((W) => P.includes(W)) || P.includes("") && !_.people.length, F = ((y == null ? void 0 : y.events) ?? []).filter(E), B = (_) => {
    const W = Qt(m);
    k(Mt(x === "day" ? mn(W, _) : x === "week" ? mn(W, 7 * _) : new Date(W.getFullYear(), W.getMonth() + _, 1)));
  }, Y = Array.from({ length: M.days }, (_, W) => mn(Qt(M.start), W)), te = (_) => (y == null ? void 0 : y.meals.find((W) => W.date === _ && /dinner|supper/i.test(W.meal))) ?? (y == null ? void 0 : y.meals.find((W) => W.date === _)), ue = ({ e: _, compact: W }) => /* @__PURE__ */ l.jsxs(
    "button",
    {
      className: `ev ${_.all_day ? "allday" : ""} ${W ? "compact" : ""}`,
      style: { "--c": p(_), ..._.all_day && bo(p(_)) ? { color: bo(p(_)), textShadow: "none" } : {} },
      onClick: () => Se(_),
      "aria-label": `${_.title}, ${_.all_day ? "all day" : zn(St(_.start))}${_.people.length ? `, ${_.people.map((pe) => {
        var be;
        return ((be = I(pe)) == null ? void 0 : be.name) ?? pe;
      }).join(" and ")}` : ""}`,
      children: [
        !_.all_day && /* @__PURE__ */ l.jsx("span", { className: "t", children: zn(St(_.start)) }),
        /* @__PURE__ */ l.jsx("span", { className: "n", children: _.title }),
        !W && _.people.length > 1 && /* @__PURE__ */ l.jsx("span", { className: "who", children: _.people.slice(0, 3).map((pe) => I(pe) && /* @__PURE__ */ l.jsx(mt, { p: { ...I(pe), color: G.get(pe) }, size: 18 }, pe)) })
      ]
    }
  );
  let ce;
  if (!y) ce = /* @__PURE__ */ l.jsx("div", { className: "empty", role: "status", children: L ? "" : "Loading the calendar…" });
  else if (!y.calendars.length) ce = /* @__PURE__ */ l.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ l.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (x === "month") {
    const _ = Qt(m).getMonth();
    ce = /* @__PURE__ */ l.jsxs("div", { className: "month", role: "grid", "aria-label": Zu(x, M.start, M.days, m), children: [
      Y.slice(0, 7).map((W) => /* @__PURE__ */ l.jsx("div", { className: "mhead", role: "columnheader", children: W.toLocaleDateString([], { weekday: "short" }) }, `h${W.getDay()}`)),
      Y.map((W) => {
        const pe = Mt(W), be = F.filter((ye) => yo(ye, W));
        return /* @__PURE__ */ l.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${pe === f ? "today" : ""} ${W.getMonth() !== _ ? "other" : ""}`,
            onClick: () => {
              k(pe), v("day");
            },
            "aria-label": `${W.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${be.length ? `${be.length} event${be.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ l.jsx("span", { className: "num", children: W.getDate() }),
              be.slice(0, 3).map((ye) => /* @__PURE__ */ l.jsxs("span", { className: "mev", style: { "--c": p(ye) }, children: [
                !ye.all_day && /* @__PURE__ */ l.jsx("b", { children: zn(St(ye.start)) }),
                " ",
                ye.title
              ] }, ye.id)),
              be.length > 3 && /* @__PURE__ */ l.jsxs("span", { className: "more", children: [
                "+",
                be.length - 3,
                " more"
              ] })
            ]
          },
          pe
        );
      })
    ] });
  } else if (x === "day") {
    const _ = Y[0], W = F.filter((ye) => yo(ye, _)), pe = [...y.people.filter((ye) => W.some((gt) => gt.people.includes(ye.id))).map((ye) => ({ id: ye.id, p: ye })), ...W.some((ye) => !ye.people.length) ? [{ id: "", p: null }] : []], be = te(Mt(_));
    ce = /* @__PURE__ */ l.jsxs("div", { className: "dayview", children: [
      !W.length && /* @__PURE__ */ l.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Mt(_) === f ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ l.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "dcols", style: { "--n": Math.max(1, pe.length) }, children: pe.map(({ id: ye, p: gt }) => /* @__PURE__ */ l.jsxs("section", { className: "dcol", "aria-label": gt ? gt.name : "Everyone", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          gt ? /* @__PURE__ */ l.jsx(mt, { p: { ...gt, color: G.get(gt.id) }, size: 30 }) : /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }),
          gt ? gt.name : "Everyone"
        ] }),
        W.filter((At) => ye ? At.people.includes(ye) : !At.people.length).map((At) => /* @__PURE__ */ l.jsx(ue, { e: At }, At.id))
      ] }, ye || "family")) }),
      be && /* @__PURE__ */ l.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ l.jsx("span", { className: "label", children: be.meal }),
        /* @__PURE__ */ l.jsx("span", { className: "what", children: be.what })
      ] })
    ] });
  } else
    ce = /* @__PURE__ */ l.jsx("div", { className: "week", children: Y.map((_) => {
      const W = Mt(_), pe = F.filter((ye) => yo(ye, _)), be = te(W);
      return /* @__PURE__ */ l.jsxs("section", { className: `col ${W === f ? "today" : ""} ${W < f ? "past" : ""}`, "aria-label": _.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ l.jsxs("button", { className: "dhead", onClick: () => {
          k(W), v("day");
        }, "aria-label": `Open ${_.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ l.jsx("span", { className: "wd", children: _.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ l.jsx("span", { className: "dn", children: _.getDate() })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { className: "evs", children: [
          pe.map((ye) => /* @__PURE__ */ l.jsx(ue, { e: ye }, ye.id)),
          !pe.length && /* @__PURE__ */ l.jsx("span", { className: "free", children: "Free" })
        ] }),
        be && /* @__PURE__ */ l.jsxs("div", { className: "meal", title: `${be.meal}: ${be.what}`, children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ l.jsx("span", { children: be.what })
        ] })
      ] }, W);
    }) });
  const fe = ((y == null ? void 0 : y.events) ?? []).filter(E).filter((_) => !_.all_day && St(_.start) > h && Mt(St(_.start)) === f)[0], Le = te(f), ze = y != null && y.chores ? [
    ...y.people.filter((_) => y.chores.some((W) => W.people.includes(_.id)) || _.points !== void 0).map((_) => ({ p: _, list: y.chores.filter((W) => W.people.includes(_.id)) })),
    ...y.chores.some((_) => !_.people.length) ? [{ p: null, list: y.chores.filter((_) => !_.people.length) }] : []
  ] : [], Xe = fe ? Math.round((St(fe.start).getTime() - h.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    me.current = Date.now();
  }, onKeyDown: () => {
    me.current = Date.now();
  }, children: [
    /* @__PURE__ */ l.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: c.title ?? `${(y == null ? void 0 : y.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ l.jsxs("div", { className: "today-big", children: [
          h.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ l.jsx("em", { children: h.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (y == null ? void 0 : y.weather) && /* @__PURE__ */ l.jsxs("div", { className: "weather", "aria-label": `Weather: ${y.weather.condition}, ${y.weather.temperature}${y.weather.unit}`, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: tp[y.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ l.jsxs("span", { className: "deg", children: [
          y.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ l.jsxs("span", { className: "cond", children: [
          ep[y.weather.condition] ?? y.weather.condition,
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
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Previous ${x}`, onClick: () => B(-1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-left" }) }),
        /* @__PURE__ */ l.jsx("button", { onClick: () => {
          k(f);
        }, disabled: m === f && x !== "month", children: "Today" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Next ${x}`, onClick: () => B(1), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ l.jsx("h2", { className: "range", children: Zu(x, M.start, M.days, m) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((_) => /* @__PURE__ */ l.jsx("button", { "aria-pressed": x === _, onClick: () => v(_), children: _[0].toUpperCase() + _.slice(1) }, _)) }),
      y && y.people.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !P.length, onClick: () => V([]), children: "Everyone" }),
        y.people.map((_) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": P.includes(_.id), onClick: () => V((W) => W.includes(_.id) ? W.filter((pe) => pe !== _.id) : [...W, _.id]), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: G.get(_.id) }, size: 26 }),
          _.name
        ] }, _.id))
      ] }),
      (y == null ? void 0 : y.can_add) && /* @__PURE__ */ l.jsxs("button", { className: "primary add", onClick: () => Ce(!0), children: [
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
      /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => ml(o).then(D), children: "Sign out" })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ l.jsx("main", { className: "cal", children: ce }),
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
          /* @__PURE__ */ l.jsx("button", { className: "next", onClick: () => Se(fe), style: { "--c": p(fe) }, children: fe.title })
        ] }),
        ze.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow row-between", children: [
            "Chores today",
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => Ee(!0), children: [
              /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:timer-outline" }),
              "Zone Mode"
            ] })
          ] }),
          /* @__PURE__ */ l.jsx("ul", { className: "chores", children: ze.map(({ p: _, list: W }) => {
            const pe = W.filter((ye) => ye.done).length, be = W.filter((ye) => !ye.done);
            return /* @__PURE__ */ l.jsxs("li", { children: [
              _ ? /* @__PURE__ */ l.jsx(qu, { c: G.get(_.id), done: pe, total: W.length, children: /* @__PURE__ */ l.jsx(mt, { p: { ..._, color: G.get(_.id) }, size: 38 }) }) : /* @__PURE__ */ l.jsx(qu, { c: "var(--fc-accent)", done: pe, total: W.length, children: /* @__PURE__ */ l.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ l.jsxs("div", { className: "nm", children: [
                  _ ? _.name : "Anyone",
                  " ",
                  /* @__PURE__ */ l.jsx("span", { className: "meta", children: W.length ? `${pe} of ${W.length}` : "no chores" })
                ] }),
                be.length > 0 && /* @__PURE__ */ l.jsxs("div", { className: "meta left", children: [
                  be.slice(0, 2).map((ye) => ye.title).join(" · "),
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
            /* @__PURE__ */ l.jsxs("button", { className: "ghost small", onClick: () => oe(!0), children: [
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
            /* @__PURE__ */ l.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${_.text}`, onClick: () => U({ done: _.id }).then(ae), children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, _.id)) })
        ] }),
        !!(y != null && y.countdowns.length) && /* @__PURE__ */ l.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ l.jsx("ul", { className: "counts", children: y.countdowns.slice(0, 4).map((_) => /* @__PURE__ */ l.jsxs("li", { children: [
            /* @__PURE__ */ l.jsxs("span", { className: "days", style: { "--c": _.people[0] ? G.get(_.people[0]) : "var(--fc-accent)" }, children: [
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
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: le }),
    le && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", onClick: () => ae(""), children: le }),
    xe && /* @__PURE__ */ l.jsx(lp, { onSave: (_) => U({ text: _ }), onClose: () => oe(!1) }),
    de && y && /* @__PURE__ */ l.jsx(sp, { data: y, color: G, onStart: (_) => {
      Ee(!1), ne(_), we("start", _);
    }, onClose: () => Ee(!1) }),
    he && /* @__PURE__ */ l.jsx(
      op,
      {
        z: he,
        c: he.person ? G.get(he.person.id) : "var(--fc-accent)",
        now: h,
        onDone: () => {
          he.over || we("end", he), ne(null);
        },
        onStop: () => {
          we("stop", he), ne(null);
        }
      }
    ),
    ee && y && !he && /* @__PURE__ */ l.jsx(ap, { api: o, seconds: y.photos.seconds, now: h, next: fe, onWake: () => {
      me.current = Date.now(), H(!1);
    } }),
    q && /* @__PURE__ */ l.jsx(rp, { e: q, color: p(q), who: q.people.map((_) => I(_)).filter(Boolean).map((_) => ({ ..._, color: G.get(_.id) })), onClose: () => Se(null) }),
    ve && /* @__PURE__ */ l.jsx(ip, { api: o, onClose: () => {
      Ce(!1), D();
    } })
  ] });
}
function qu({ c: o, done: c, total: a, children: h }) {
  const d = a ? c / a : 0, f = 25, x = 2 * Math.PI * f;
  return /* @__PURE__ */ l.jsxs("span", { className: "ring", role: "img", "aria-label": a ? `${c} of ${a} done` : "no chores", children: [
    /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, className: "track" }),
      /* @__PURE__ */ l.jsx("circle", { cx: "28", cy: "28", r: f, style: { stroke: o }, strokeDasharray: `${x * d} ${x}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ l.jsx("span", { className: "in", children: h })
  ] });
}
function rp({ e: o, color: c, who: a, onClose: h }) {
  const d = St(o.start), f = St(o.end), x = o.all_day ? Mt(mn(f, -1)) === Mt(d) ? d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${d.toLocaleDateString([], { month: "short", day: "numeric" })} – ${mn(f, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${zn(d)} – ${zn(f)}`;
  return z.useEffect(() => {
    const v = (m) => m.key === "Escape" && h();
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": o.title, onClick: (v) => v.target === v.currentTarget && h(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", style: { "--c": c }, children: [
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
    a.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "row", children: a.map((v) => /* @__PURE__ */ l.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ l.jsx(mt, { p: v, size: 26 }),
      v.name
    ] }, v.id)) }),
    /* @__PURE__ */ l.jsx("button", { className: "primary", autoFocus: !0, onClick: h, children: "Done" })
  ] }) });
}
function ip({ api: o, onClose: c }) {
  const a = gl(o, !1, "Add this to the family calendar:"), [h, d] = z.useState(""), [f, x] = z.useState(!1), v = f ? [...a.lines].reverse().find((S) => !S.me && !S.confirm && !S.waiting && S.text !== "…") : void 0, m = f ? a.lines.filter((S) => S.confirm && !S.confirm.done || S.waiting).slice(-2) : [], k = () => {
    const S = h.trim();
    !S || a.busy || (x(!0), a.send({ text: S }, S), d(""));
  };
  return z.useEffect(() => {
    const S = (w) => w.key === "Escape" && c();
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, []), /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (S) => S.target === S.currentTarget && c(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet add-sheet", children: [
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
      /* @__PURE__ */ l.jsx("button", { type: "button", className: a.rec ? "rec" : "", "aria-label": a.rec ? "Stop and send" : "Say it", "aria-pressed": !!a.rec, disabled: a.busy, onClick: () => {
        x(!0), a.mic();
      }, children: /* @__PURE__ */ l.jsx("ha-icon", { icon: a.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, value: h, onChange: (S) => d(S.target.value), "aria-label": "What's happening?", placeholder: a.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: a.busy || !h.trim(), "aria-label": "Add", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      a.busy && /* @__PURE__ */ l.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      v && !a.busy && /* @__PURE__ */ l.jsx(Xr, { text: v.text })
    ] }),
    m.map((S, w) => /* @__PURE__ */ l.jsx(Zr, { l: S, answer: a.answer }, w)),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function lp({ onSave: o, onClose: c }) {
  const [a, h] = z.useState(""), [d, f] = z.useState(""), [x, v] = z.useState(!1);
  z.useEffect(() => {
    const k = (S) => S.key === "Escape" && c();
    return window.addEventListener("keydown", k), () => window.removeEventListener("keydown", k);
  }, []);
  const m = async () => {
    if (!a.trim() || x) return;
    v(!0);
    const k = await o(a.trim());
    v(!1), k ? f(k) : c();
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Leave a note", onClick: (k) => k.target === k.currentTarget && c(), children: /* @__PURE__ */ l.jsxs("div", { className: "sheet", children: [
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
      /* @__PURE__ */ l.jsx("input", { autoFocus: !0, maxLength: 200, value: a, onChange: (k) => h(k.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: x || !a.trim(), children: "Put it up" })
    ] }),
    d && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: d }),
    /* @__PURE__ */ l.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ l.jsx("button", { onClick: c, children: "Cancel" }) })
  ] }) });
}
function sp({ data: o, color: c, onStart: a, onClose: h }) {
  var w, M;
  const d = (o.chores ?? []).filter((y) => !y.done), [f, x] = z.useState(((w = d[0]) == null ? void 0 : w.title) ?? ""), [v, m] = z.useState(((M = d[0]) == null ? void 0 : M.people[0]) ?? ""), [k, S] = z.useState(o.zone.minutes[0]);
  return z.useEffect(() => {
    const y = (L) => L.key === "Escape" && h();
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
        const L = d.find((D) => D.title === y.target.value);
        L != null && L.people[0] && m(L.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ l.jsx("datalist", { id: "faith-zone-chores", children: d.map((y) => /* @__PURE__ */ l.jsx("option", { value: y.title }, y.title)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ l.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ l.jsx("button", { className: "pchip", "aria-pressed": !v, onClick: () => m(""), children: "Everyone" }),
        o.people.map((y) => /* @__PURE__ */ l.jsxs("button", { className: "pchip", "aria-pressed": v === y.id, onClick: () => m(y.id), children: [
          /* @__PURE__ */ l.jsx(mt, { p: { ...y, color: c.get(y.id) }, size: 26 }),
          y.name
        ] }, y.id))
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ l.jsx("div", { className: "seg", children: o.zone.minutes.map((y) => /* @__PURE__ */ l.jsxs("button", { "aria-pressed": k === y, onClick: () => S(y), children: [
        y,
        " min"
      ] }, y)) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ l.jsx("button", { onClick: h, children: "Cancel" }),
      /* @__PURE__ */ l.jsxs("button", { className: "primary", disabled: !f.trim(), onClick: () => a({ chore: f.trim(), person: o.people.find((y) => y.id === v), minutes: k, ends: Date.now() + k * 6e4 }), children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function op({ z: o, c, onDone: a, onStop: h }) {
  const [, d] = z.useState(0);
  z.useEffect(() => {
    const M = setInterval(() => d((y) => y + 1), 1e3);
    return () => clearInterval(M);
  }, []);
  const f = Math.max(0, o.ends - Date.now()), x = o.minutes * 6e4, v = 1 - f / x, m = 120, k = 2 * Math.PI * m, S = Math.floor(f / 6e4), w = Math.floor(f % 6e4 / 1e3);
  return /* @__PURE__ */ l.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${o.chore}`, style: { "--c": c }, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      o.person ? ` · ${o.person.name}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("h2", { children: o.chore }),
    /* @__PURE__ */ l.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ l.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: m, className: "track" }),
        /* @__PURE__ */ l.jsx("circle", { cx: "140", cy: "140", r: m, style: { stroke: c }, strokeDasharray: `${k * v} ${k}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: o.over ? "Time!" : `${S}:${String(w).padStart(2, "0")}` })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "sr-only", role: "status", "aria-live": "assertive", children: o.over ? `Time's up for ${o.chore}.` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsxs("button", { className: "primary big", onClick: a, children: [
        /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:check-bold" }),
        o.over ? "Finished" : "Done!"
      ] }),
      !o.over && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: h, children: "Stop the timer" })
    ] })
  ] });
}
function ap({ api: o, seconds: c, now: a, next: h, onWake: d }) {
  const [f, x] = z.useState(null), [v, m] = z.useState(0), [k, S] = z.useState(""), [w, M] = z.useState("");
  z.useEffect(() => {
    o.call("/api/ha/wall/photos", {}).then((L) => {
      x(L.photos || []), L.error && M(L.error);
    }).catch((L) => {
      x([]), M(Ye(L.message));
    });
  }, []), z.useEffect(() => {
    if (!(f != null && f.length)) return;
    const L = setInterval(() => m((D) => (D + 1) % f.length), c * 1e3);
    return () => clearInterval(L);
  }, [f]), z.useEffect(() => {
    const L = f == null ? void 0 : f[v];
    L && o.call("/api/ha/wall/photo", { id: L.id }).then((D) => S(D.data)).catch(() => m((D) => (D + 1) % (f.length || 1)));
  }, [v, f]), z.useEffect(() => {
    f && !f.length && !w && d();
  }, [f]);
  const y = f == null ? void 0 : f[v];
  return /* @__PURE__ */ l.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: d, onKeyDown: d, tabIndex: -1, children: [
    k && /* @__PURE__ */ l.jsx("img", { src: k, alt: y ? `A family photo${y.place ? ` in ${y.place}` : ""}${y.taken ? `, ${y.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ l.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ l.jsx("div", { className: "clock", children: a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ l.jsx("div", { className: "date", children: a.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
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
function cp(o, c, a) {
  const h = o.getBoundingClientRect(), d = window.devicePixelRatio || 1, f = Math.max(1, Math.round(h.width * d)), x = Math.max(1, Math.round(h.height * d));
  (o.width !== f || o.height !== x) && (o.width = f, o.height = x);
  const v = o.getContext("2d");
  v.clearRect(0, 0, f, x), v.lineCap = "round", v.lineJoin = "round";
  for (const m of a ? [...c, a] : c) {
    v.globalCompositeOperation = m.c === "erase" ? "destination-out" : "source-over", v.strokeStyle = m.c === "erase" ? "#000" : m.c, v.lineWidth = Math.max(1, m.w * f / 1e3), v.beginPath(), v.moveTo(m.p[0] * f / 1e3, m.p[1] * x / 1e3), m.p.length === 2 && v.lineTo(m.p[0] * f / 1e3 + 0.1, m.p[1] * x / 1e3);
    for (let k = 2; k < m.p.length; k += 2) v.lineTo(m.p[k] * f / 1e3, m.p[k + 1] * x / 1e3);
    v.stroke();
  }
  v.globalCompositeOperation = "source-over";
}
function up(o, c, a) {
  const h = o.getBoundingClientRect(), d = (f) => Math.max(0, Math.min(1e3, Math.round(f)));
  return [d((c - h.left) / h.width * 1e3), d((a - h.top) / h.height * 1e3)];
}
const md = [["focus", "Voice focus", "mdi:account-voice"], ["panel", "Voice panel", "mdi:view-dashboard-variant-outline"], ["dashboard", "Voice dashboard", "mdi:view-grid-outline"]], Ju = (o) => md.some(([c]) => c === o);
function dp({ api: o, config: c }) {
  const a = `faith.home.layout.${o.screen || "mine"}`, [h, d] = z.useState(() => {
    let v = null;
    try {
      v = localStorage.getItem(a);
    } catch {
    }
    return Ju(v) ? v : Ju(c.layout) ? c.layout : "dashboard";
  }), f = (v) => {
    d(v);
    try {
      localStorage.setItem(a, v);
    } catch {
    }
  }, x = c.show_switch === !1 ? null : /* @__PURE__ */ l.jsx("div", { className: "home-switch", role: "group", "aria-label": "Layout", children: md.map(([v, m, k]) => /* @__PURE__ */ l.jsxs("button", { className: h === v ? "on" : "", "aria-pressed": h === v, onClick: () => f(v), title: m, children: [
    /* @__PURE__ */ l.jsx("ha-icon", { icon: k }),
    /* @__PURE__ */ l.jsx("span", { children: m })
  ] }, v)) });
  return h === "focus" ? /* @__PURE__ */ l.jsxs("div", { className: "home", children: [
    x && /* @__PURE__ */ l.jsx("div", { className: "home-bar", children: x }),
    /* @__PURE__ */ l.jsx(Ed, { api: o, config: { ...c, cards: ["today"] } })
  ] }) : /* @__PURE__ */ l.jsx(hp, { api: o, config: c, mode: h, switcher: x });
}
function fp() {
  const [o, c] = z.useState(/* @__PURE__ */ new Date());
  return z.useEffect(() => {
    const a = setInterval(() => c(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(a);
  }, []), o;
}
function hp({ api: o, config: c, mode: a, switcher: h }) {
  var xe, oe, de, Ee, he, ne, ee;
  const { data: d, err: f, load: x } = or(o, "/api/ha/view", {}, 3e4), v = gl(o, a === "panel" ? c.speak !== !1 : c.speak === !0), m = fp(), [k, S] = z.useState(null), [w, M] = z.useState(null), [y, L] = z.useState(!1), [D, P] = z.useState(!1);
  z.useEffect(() => {
    d != null && d.hub || L(!1), P(!1);
  }, [(xe = d == null ? void 0 : d.hub) == null ? void 0 : xe.person.id]), Fo(o, d);
  const V = $o(o, d, x), q = !!o.screen && !!d && !d.person;
  z.useEffect(() => {
    q && (d != null && d.can_sign_in) && Do(o).then(S).catch(() => {
    });
  }, [q, d == null ? void 0 : d.can_sign_in, (oe = d == null ? void 0 : d.hub) == null ? void 0 : oe.person.id]);
  const Se = wd(o, !!(q && (k != null && k.face_scan) && !w && !y && !D), (H) => S((le) => le && le.suggested !== H ? { ...le, suggested: H } : le)), ve = ((de = d == null ? void 0 : d.hub) == null ? void 0 : de.person) ?? (d == null ? void 0 : d.person) ?? null, Ce = (H) => {
    v.busy || v.send({ text: H }, H);
  };
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "home", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "home-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: m.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: m.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Cd(m),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: ve ? ve.name : "Everyone" }),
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
        ((Ee = d == null ? void 0 : d.hub) == null ? void 0 : Ee.money) && /* @__PURE__ */ l.jsx("button", { onClick: () => P(!0), children: "Money" }),
        ((he = d == null ? void 0 : d.hub) == null ? void 0 : he.teach) && (d.hub.teach.face || d.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => L(!0), children: "Teach FAITH me" }),
        (d == null ? void 0 : d.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ml(o).then(x), children: [
          "Sign out ",
          d.hub.person.name
        ] }),
        q && k && !(d != null && d.hub) && k.people.map((H) => /* @__PURE__ */ l.jsxs("button", { className: `face small ${k.suggested === H.id ? "on" : ""}`, "aria-label": `Sign in as ${H.name}`, "aria-current": k.suggested === H.id ? "true" : void 0, onClick: () => M(H), children: [
          /* @__PURE__ */ l.jsx(mt, { p: H, size: 40, ring: k.suggested === H.id }),
          /* @__PURE__ */ l.jsx("span", { children: k.suggested === H.id ? `${H.name}? Tap` : H.name })
        ] }, H.id)),
        h
      ] })
    ] }),
    f && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(f) }),
    Se && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: Se }),
    q && (d == null ? void 0 : d.pair_needed) && /* @__PURE__ */ l.jsx(Ro, { api: o }),
    a === "panel" ? /* @__PURE__ */ l.jsx(pp, { api: o, c: v, data: d, now: m, ask: Ce }) : /* @__PURE__ */ l.jsx(mp, { api: o, c: v, data: d, reload: x }),
    D && ((ne = d == null ? void 0 : d.hub) == null ? void 0 : ne.money) && /* @__PURE__ */ l.jsx(jd, { api: o, camera: d.hub.money.camera, name: d.hub.person.name, onClose: () => P(!1) }),
    y && ((ee = d == null ? void 0 : d.hub) == null ? void 0 : ee.teach) && /* @__PURE__ */ l.jsx(kd, { api: o, teach: d.hub.teach, name: d.hub.person.name, onClose: () => L(!1) }),
    w && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Io, { api: o, people: k, pick: w, onBack: () => M(null), onDone: () => {
      M(null), x();
    } }) })
  ] });
}
const dl = (o, c, a) => o == null ? void 0 : o.cards.find((h) => a ? h.id === a : h.kind === c);
function pp({ api: o, c, data: a, now: h, ask: d }) {
  var L, D, P, V;
  const f = [...c.lines].reverse().find((q) => !q.me && !q.confirm && !q.waiting), x = [...c.lines].reverse().find((q) => q.me), v = c.lines.filter((q) => q.confirm && !q.confirm.done || q.waiting).slice(-2), m = a == null ? void 0 : a.cards.flatMap((q) => q.kind === "schedule" ? q.items ?? [] : []).find((q) => !q.done && xd(q.time, h)), k = ((L = dl(a, "meals")) == null ? void 0 : L.items) ?? [], S = k.find((q) => /dinner/i.test(q.label ?? "")) ?? k[0], w = dl(a, "", "shopping") ?? dl(a, "checklist"), M = dl(a, "entities"), y = c.rec ? "Listening… tap FAITH to send" : c.state === "thinking" ? c.thinking : c.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: c.mic, disabled: c.busy, "aria-label": c.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(sr, { size: 200, tone: o.dark ? "dark" : "light", state: c.state, rings: c.rings, jobs: c.jobs, busy: c.out, level: c.level }) }),
      y && /* @__PURE__ */ l.jsx("div", { className: "hint", children: y }),
      x && !c.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        x.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: f && f.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: f.text }),
        !!((D = f.photos) != null && D.length) && /* @__PURE__ */ l.jsx(vl, { api: o, photos: f.photos.slice(0, 6) })
      ] }) }),
      v.map((q, Se) => /* @__PURE__ */ l.jsx(Zr, { l: q, answer: c.answer }, Se))
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-panels", children: [
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:calendar-clock", title: "Next up", onAsk: () => d("What's next today?"), children: m ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        /* @__PURE__ */ l.jsx("div", { className: "v", children: m.title }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          rr(m.time),
          m.meta ? ` · ${m.meta}` : ""
        ] })
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Nothing else today." }) }),
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:silverware-fork-knife", title: "Dinner", onAsk: () => d("What's for dinner?"), children: S ? /* @__PURE__ */ l.jsx("div", { className: "v", children: S.title }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Not planned yet." }) }),
      /* @__PURE__ */ l.jsx(fl, { icon: "mdi:cart-outline", title: `Shopping${(P = w == null ? void 0 : w.items) != null && P.length ? ` (${w.items.length})` : ""}`, onAsk: () => d("What's on the shopping list?"), children: (V = w == null ? void 0 : w.items) != null && V.length ? /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        w.items.slice(0, 4).map((q) => q.title).join(", "),
        w.items.length > 4 ? "…" : ""
      ] }) : /* @__PURE__ */ l.jsx("div", { className: "meta", children: "The list is empty." }) }),
      M && /* @__PURE__ */ l.jsx(fl, { icon: "mdi:home-outline", title: "The house", onAsk: () => d("How's the house?"), children: (M.entities ?? []).slice(0, 3).map((q) => /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
        q.name,
        ": ",
        /* @__PURE__ */ l.jsx("strong", { children: q.state })
      ] }, q.entity_id)) }),
      /* @__PURE__ */ l.jsx(vd, { api: o, small: !0 })
    ] }),
    /* @__PURE__ */ l.jsx(xl, { c, placeholder: "Or type to FAITH" })
  ] });
}
function fl({ icon: o, title: c, onAsk: a, children: h }) {
  return /* @__PURE__ */ l.jsxs("button", { className: "home-panel", onClick: a, "aria-label": `${c}: ask FAITH`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: o }),
      c
    ] }),
    h
  ] });
}
function mp({ api: o, c, data: a, reload: h }) {
  const [d, f] = z.useState(""), x = z.useRef(null);
  return z.useEffect(() => {
    var v;
    (v = x.current) == null || v.scrollIntoView({ block: "nearest" });
  }, [c.lines]), /* @__PURE__ */ l.jsxs("div", { className: "home-dash", children: [
    /* @__PURE__ */ l.jsxs("section", { className: "home-box home-chat", "aria-label": "Ask FAITH", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("h3", { children: [
          /* @__PURE__ */ l.jsx(sr, { size: 36, tone: o.dark ? "dark" : "light", state: c.state, rings: c.rings, jobs: c.jobs, busy: c.out, level: c.level }),
          "Ask FAITH"
        ] }),
        c.lines.length > 0 && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: c.fresh, children: "New" })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
        !c.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list." }),
        c.lines.slice(-12).map((v, m) => {
          var k, S;
          return v.confirm || v.waiting ? /* @__PURE__ */ l.jsx(Zr, { l: v, answer: c.answer }, m) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: v.me ? "flex-end" : "flex-start" }, children: [
            /* @__PURE__ */ l.jsx("div", { className: `msg ${v.me ? "me" : "faith"}`, children: v.me ? v.text : /* @__PURE__ */ l.jsx(Xr, { text: v.text }) }),
            !!((k = v.photos) != null && k.length) && /* @__PURE__ */ l.jsx(vl, { api: o, photos: v.photos }),
            !!((S = v.tools) != null && S.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(v.tools.map(Sd))].map((w) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: w }, w)) })
          ] }, m);
        }),
        /* @__PURE__ */ l.jsx("div", { ref: x })
      ] }),
      /* @__PURE__ */ l.jsx(xl, { c })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "home-grid", children: [
      ((a == null ? void 0 : a.cards) ?? []).map((v) => /* @__PURE__ */ l.jsx("div", { className: "home-box", children: /* @__PURE__ */ l.jsx(yd, { c: v, api: o, can: !!(a != null && a.can_approve), reload: h, say: f }) }, v.id)),
      /* @__PURE__ */ l.jsx(vd, { api: o }),
      a && !a.cards.length && /* @__PURE__ */ l.jsx("div", { className: "home-box empty", children: "Nothing on the board yet." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: d })
  ] });
}
const ed = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
function gp(o, c) {
  const [a, h] = z.useState(null), [d, f] = z.useState(""), x = z.useRef(void 0), v = z.useRef(void 0), m = z.useCallback(async (k = !1) => {
    try {
      const S = !k && v.current === c, w = await o.call("/api/ha/whiteboard", { ...c ? { board: c } : {}, ...S && x.current !== void 0 ? { since: x.current } : {} });
      if (f(""), w.board.unchanged) return;
      x.current = w.board.version, v.current = c, h({ boards: w.boards, board: { ...w.board, strokes: w.board.strokes ?? [] } });
    } catch (S) {
      f(Ye(S.message));
    }
  }, [o, c]);
  return z.useEffect(() => {
    m(!0);
    const k = setInterval(() => {
      document.hidden || m();
    }, 4e3);
    return () => clearInterval(k);
  }, [m]), { view: a, setView: h, err: d, load: m, ver: x };
}
function gd({ strokes: o, draw: c, label: a }) {
  const h = z.useRef(null), d = z.useRef(null), f = z.useCallback(() => {
    h.current && cp(h.current, o, d.current);
  }, [o]);
  z.useEffect(() => {
    f();
    const m = new ResizeObserver(f);
    return h.current && m.observe(h.current), () => m.disconnect();
  }, [f]);
  const x = (m) => up(h.current, m.clientX, m.clientY), v = c ? {
    onPointerDown: (m) => {
      m.currentTarget.setPointerCapture(m.pointerId), d.current = { c: c.pen, w: c.pen === "erase" ? c.size * 3 : c.size, p: x(m) }, f();
    },
    onPointerMove: (m) => {
      const k = d.current;
      if (!k) return;
      const [S, w] = x(m), M = k.p.length;
      Math.abs(S - k.p[M - 2]) + Math.abs(w - k.p[M - 1]) < 3 || M >= 8e3 || (k.p.push(S, w), f());
    },
    onPointerUp: () => {
      const m = d.current;
      d.current = null, m && c.onLine(m);
    },
    onPointerCancel: () => {
      d.current = null, f();
    }
  } : {};
  return /* @__PURE__ */ l.jsx("canvas", { ref: h, className: `wb-canvas ${c ? "draw" : ""}`, role: "img", "aria-label": a, ...v });
}
function vd({ api: o, small: c }) {
  var k;
  const [a, h] = z.useState(!1), [d, f] = z.useState(), x = gp(o, d);
  if (x.err && !x.view) return null;
  const v = (k = x.view) == null ? void 0 : k.board, m = (v == null ? void 0 : v.strokes) ?? [];
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsxs("div", { className: `home-box wb ${c ? "home-panel" : ""}`, children: [
      /* @__PURE__ */ l.jsxs("div", { className: "row-between", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "ptitle", children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:draw" }),
          x.view && x.view.boards.length > 1 ? `Whiteboard: ${v == null ? void 0 : v.name}` : "Whiteboard"
        ] }),
        !c && /* @__PURE__ */ l.jsxs("button", { onClick: () => h(!0), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:arrow-expand" }),
          "Draw"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "wb-small", onClick: () => h(!0), "aria-label": "Open the whiteboard to draw", children: /* @__PURE__ */ l.jsx(gd, { strokes: m, label: m.length ? `The whiteboard, ${m.length} lines` : "The whiteboard, empty" }) })
    ] }),
    a && /* @__PURE__ */ l.jsx(vp, { api: o, b: x, pick: d, setPick: f, onClose: () => h(!1) })
  ] });
}
function vp({ api: o, b: c, pick: a, setPick: h, onClose: d }) {
  var D;
  const [f, x] = z.useState(ed[0][0]), [v, m] = z.useState(4), [k, S] = z.useState(""), w = (D = c.view) == null ? void 0 : D.board, M = (w == null ? void 0 : w.strokes) ?? [], y = async (P, V) => {
    if (w)
      try {
        await o.call(`/api/ha/whiteboard/${P}`, { board: w.id }), S(V), await c.load(!0);
      } catch (q) {
        S(Ye(q.message));
      }
  }, L = async (P) => {
    if (w) {
      c.setView((V) => V && { ...V, board: { ...V.board, strokes: [...V.board.strokes ?? [], P] } });
      try {
        const V = await o.call("/api/ha/whiteboard/strokes", { board: w.id, stroke: P });
        c.ver.current = V.version;
      } catch (V) {
        S(Ye(V.message)), await c.load(!0);
      }
    }
  };
  return /* @__PURE__ */ l.jsxs("div", { className: "wb-big", role: "dialog", "aria-modal": "true", "aria-label": "Whiteboard", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "wb-tools", children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Whiteboard" }),
      c.view && c.view.boards.length > 1 && /* @__PURE__ */ l.jsx("select", { "aria-label": "Which whiteboard", value: a ?? (w == null ? void 0 : w.id), onChange: (P) => h(P.target.value), children: c.view.boards.map((P) => /* @__PURE__ */ l.jsx("option", { value: P.id, children: P.name }, P.id)) }),
      /* @__PURE__ */ l.jsxs("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen", children: [
        ed.map(([P, V]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": f === P, "aria-label": V, className: `pen ${f === P ? "on" : ""}`, onClick: () => x(P), children: /* @__PURE__ */ l.jsx("span", { style: { background: P } }) }, P)),
        /* @__PURE__ */ l.jsxs("button", { role: "radio", "aria-checked": f === "erase", className: f === "erase" ? "on" : "", onClick: () => x("erase"), children: [
          /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:eraser" }),
          "Eraser"
        ] })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "wb-pens", role: "radiogroup", "aria-label": "Pen size", children: [[4, "Thin"], [10, "Thick"]].map(([P, V]) => /* @__PURE__ */ l.jsx("button", { role: "radio", "aria-checked": v === P, className: v === P ? "on" : "", onClick: () => m(P), children: V }, P)) }),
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
    c.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: c.err }),
    /* @__PURE__ */ l.jsx("div", { className: "wb-area", children: /* @__PURE__ */ l.jsx("div", { className: "wb-frame", children: w && /* @__PURE__ */ l.jsx(gd, { strokes: M, draw: { pen: f, size: v, onLine: L }, label: "The whiteboard. Draw with a finger, pen or mouse." }) }) })
  ] });
}
const xp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, yp = (o) => o.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), mt = ({ p: o, size: c = 40, ring: a }) => {
  const h = /* @__PURE__ */ l.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: o.color || "var(--fc-accent)", color: bo(o.color) }, children: yp(o.name) });
  return a ? /* @__PURE__ */ l.jsx("span", { className: "hexring", children: h }) : h;
};
function bo(o) {
  const c = /^#?([0-9a-f]{6})$/i.exec(o || "");
  if (!c) return;
  const a = (d) => {
    const f = parseInt(c[1].slice(d, d + 2), 16) / 255;
    return f <= 0.03928 ? f / 12.92 : ((f + 0.055) / 1.055) ** 2.4;
  }, h = 0.2126 * a(0) + 0.7152 * a(2) + 0.0722 * a(4);
  return (h + 0.05) / 0.0625 > 1.05 / (h + 0.05) ? "#2b1e15" : "#fffaf0";
}
const Ye = (o) => /couldn.t reach|cannot connect|econnrefused|timed out|failed to fetch|networkerror/i.test(o) ? "FAITH isn't answering. Check that its container is running." : o;
function rr(o) {
  if (!o) return "";
  if (/^\d{2}:\d{2}$/.test(o)) {
    const [c, a] = o.split(":").map(Number);
    return new Date(2e3, 0, 1, c, a).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(o)) {
    const c = /* @__PURE__ */ new Date(`${o}T12:00:00`), a = Math.round((new Date(c.toDateString()).getTime() - new Date((/* @__PURE__ */ new Date()).toDateString()).getTime()) / 864e5);
    return a === 0 ? "Today" : a === 1 ? "Tomorrow" : c.toLocaleDateString([], { weekday: "short", day: "numeric" });
  }
  return o;
}
function Xr({ text: o }) {
  const c = (f) => f.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((x, v) => /^(\*\*|__).+\1$/.test(x) ? /* @__PURE__ */ l.jsx("b", { children: x.slice(2, -2) }, v) : /^\*.+\*$/.test(x) ? /* @__PURE__ */ l.jsx("i", { children: x.slice(1, -1) }, v) : /^`.+`$/.test(x) ? /* @__PURE__ */ l.jsx("code", { children: x.slice(1, -1) }, v) : x), a = [];
  let h = [];
  const d = () => {
    h.length && a.push(/* @__PURE__ */ l.jsx("ul", { className: "md-list", children: h }, `l${a.length}`)), h = [];
  };
  return o.split(`
`).forEach((f, x) => {
    const v = f.replace(/^#{1,6}\s+/, ""), m = v.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) {
      h.push(/* @__PURE__ */ l.jsx("li", { children: c(m[1]) }, x));
      return;
    }
    d(), a.push(/* @__PURE__ */ l.jsxs("span", { className: "md-line", children: [
      c(v),
      `
`
    ] }, x));
  }), d(), /* @__PURE__ */ l.jsx(l.Fragment, { children: a });
}
const xd = (o, c = /* @__PURE__ */ new Date()) => {
  if (!o || !/^\d{2}:\d{2}$/.test(o)) return !0;
  const [a, h] = o.split(":").map(Number);
  return a * 60 + h >= c.getHours() * 60 + c.getMinutes();
};
function or(o, c, a = {}, h = 6e4) {
  const [d, f] = z.useState(null), [x, v] = z.useState(""), m = z.useCallback(() => o.call(c, a).then((k) => {
    f(k), v("");
  }).catch((k) => v(k.message)), [o, c, JSON.stringify(a)]);
  return z.useEffect(() => {
    m();
    const k = setInterval(m, h), S = (w) => {
      var y;
      const M = (y = w.detail) == null ? void 0 : y.screen;
      (!M || M === o.screen) && m();
    };
    return window.addEventListener("faith-hub-changed", S), window.addEventListener(jo, m), () => {
      clearInterval(k), window.removeEventListener("faith-hub-changed", S), window.removeEventListener(jo, m);
    };
  }, [m, h]), { data: d, err: x, load: m };
}
function wp({ api: o, items: c, can: a, onDone: h, say: d }) {
  const f = (x, v) => o.call(`/api/ha/approvals/${x}`, { approve: v }).then((m) => {
    d(m.text), h();
  }).catch((m) => d(Ye(m.message)));
  return /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
    /* @__PURE__ */ l.jsx("ul", { children: c.map((x) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
        /* @__PURE__ */ l.jsx("div", { children: x.summary }),
        /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
          "Asked by ",
          x.requested_by.replace(/^household on /, "the ")
        ] })
      ] }),
      a && /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
        /* @__PURE__ */ l.jsx("button", { className: "primary", "aria-label": `Approve: ${x.summary}`, onClick: () => f(x.id, !0), children: "Approve" }),
        /* @__PURE__ */ l.jsx("button", { "aria-label": `Deny: ${x.summary}`, onClick: () => f(x.id, !1), children: "Deny" })
      ] })
    ] }, x.id)) }),
    !a && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function yd({ c: o, api: c, can: a, reload: h, say: d }) {
  var k;
  const f = (S) => c.call("/api/ha/shopping/done", { args: { item: S } }).then((w) => {
    d(w.approval ? `Asked a grown-up to tick ${S} off.` : `Ticked ${S} off.`), h();
  }).catch((w) => d(Ye(w.message))), x = o.items ?? [];
  let v;
  o.error ? v = /* @__PURE__ */ l.jsx("div", { className: "err", children: Ye(o.error) }) : o.empty ? v = /* @__PURE__ */ l.jsx("div", { className: "empty", children: o.empty }) : o.kind === "schedule" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsx("span", { className: "time", children: rr(S.time) }),
    /* @__PURE__ */ l.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ l.jsx("div", { children: S.title }),
      S.meta && /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.meta })
    ] })
  ] }, w)) }) : o.kind === "meals" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ l.jsxs("span", { className: "label grow", children: [
      S.label,
      S.time && rr(S.time) !== "Today" ? ` · ${rr(S.time)}` : ""
    ] }),
    /* @__PURE__ */ l.jsx("span", { children: S.title })
  ] }, w)) }) : o.kind === "checklist" || o.kind === "list" ? v = /* @__PURE__ */ l.jsx("ul", { children: x.map((S, w) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
    o.kind === "checklist" && /* @__PURE__ */ l.jsx("button", { className: "tick", "aria-label": `Tick ${S.title} off the list`, onClick: () => f(S.title), children: /* @__PURE__ */ l.jsx("span", { className: `check ${S.done ? "done" : ""}` }) }),
    /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
      S.label && /* @__PURE__ */ l.jsxs("span", { className: "label", children: [
        S.label,
        " "
      ] }),
      S.title
    ] }),
    (S.meta || S.time) && /* @__PURE__ */ l.jsx("span", { className: "meta", children: S.meta || rr(S.time) })
  ] }, w)) }) : o.kind === "entities" ? v = /* @__PURE__ */ l.jsx("div", { className: "tiles", children: (o.entities ?? []).map((S) => /* @__PURE__ */ l.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ l.jsx("div", { className: "meta", children: S.name }),
    /* @__PURE__ */ l.jsx("div", { className: "v", children: S.state })
  ] }, S.entity_id)) }) : o.kind === "approvals" ? v = /* @__PURE__ */ l.jsx(wp, { api: c, items: o.approvals ?? [], can: a, onDone: h, say: d }) : v = /* @__PURE__ */ l.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: o.text });
  const m = o.kind === "checklist" ? x.length : o.kind === "approvals" ? (k = o.approvals) == null ? void 0 : k.length : void 0;
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsxs("h3", { children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: xp[o.id] || "mdi:note-text-outline" }),
      o.title,
      m ? /* @__PURE__ */ l.jsx("span", { className: "count", children: m }) : null
    ] }),
    v
  ] });
}
function kp({ api: o, layout: c, onDone: a }) {
  const h = c.available, [d, f] = z.useState([...c.order, ...h.map((y) => y.id).filter((y) => !c.order.includes(y))]), [x, v] = z.useState(c.hidden), [m, k] = z.useState(""), S = (y) => {
    var L;
    return ((L = h.find((D) => D.id === y)) == null ? void 0 : L.title) ?? y;
  }, w = (y, L) => f((D) => {
    const P = [...D], V = y + L;
    return V < 0 || V >= P.length ? D : ([P[y], P[V]] = [P[V], P[y]], P);
  }), M = (y) => o.call("/api/ha/prefs/cards", y).then(a).catch((L) => k(L.message));
  return /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ l.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ l.jsx("ul", { "aria-label": "Sections, in order", children: d.map((y, L) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ l.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ l.jsx("input", { type: "checkbox", checked: !x.includes(y), onChange: (D) => v((P) => D.target.checked ? P.filter((V) => V !== y) : [...P, y]) }),
        "Show ",
        S(y)
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} up`, disabled: L === 0, onClick: () => w(L, -1), children: "↑" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", "aria-label": `Move ${S(y)} down`, disabled: L === d.length - 1, onClick: () => w(L, 1), children: "↓" })
    ] }, y)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => M({ order: d, hidden: x }), children: "Save" }),
      /* @__PURE__ */ l.jsx("button", { onClick: a, children: "Cancel" }),
      c.saved && /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => M({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: m })
  ] });
}
function jp({ api: o, config: c }) {
  var S;
  const { data: a, err: h, load: d } = or(o, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [f, x] = z.useState(!1), [v, m] = z.useState("");
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!a) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  const k = a.person ? `${a.person.name}'s` : "The family's";
  return f && a.layout ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(kp, { api: o, layout: a.layout, onDone: () => {
    x(!1), d();
  } }) }) : /* @__PURE__ */ l.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((S = a.layout) == null ? void 0 : S.can_arrange) && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: () => x(!0), children: "Arrange" }) })
      ] }),
      /* @__PURE__ */ l.jsx("div", { className: "hello", children: c.title ?? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
        k,
        " ",
        /* @__PURE__ */ l.jsx("em", { children: "day" }),
        ", at a glance."
      ] }) })
    ] }),
    c.show_apps !== !1 && a.apps.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "section", children: /* @__PURE__ */ l.jsx("div", { className: "apps", children: a.apps.map((w) => /* @__PURE__ */ l.jsxs("a", { href: w.url, target: "_blank", rel: "noreferrer", children: [
      /* @__PURE__ */ l.jsx("span", { children: w.icon || "↗" }),
      w.name
    ] }, w.id)) }) }),
    a.cards.map((w) => /* @__PURE__ */ l.jsx(yd, { c: w, api: o, can: a.can_approve, reload: d, say: m }, w.id)),
    !a.cards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: v })
  ] });
}
const Do = (o) => o.call("/api/ha/hub/people");
function Io({ api: o, people: c, pick: a, onBack: h, onDone: d }) {
  const [f, x] = z.useState(""), [v, m] = z.useState(""), k = async (w) => {
    m("");
    try {
      const M = await o.call("/api/ha/hub/signin", w);
      To(o.screen, M.hub_session), d();
    } catch (M) {
      m(M.message), x("");
    }
  }, S = (w) => x((M) => (M + w).slice(0, 8));
  return z.useEffect(() => {
    const w = (M) => {
      const y = M.composedPath()[0];
      if (!(y && /^(INPUT|TEXTAREA|SELECT)$/.test(y.tagName))) {
        if (/^[0-9]$/.test(M.key)) S(M.key);
        else if (M.key === "Backspace") x((L) => L.slice(0, -1));
        else if (M.key === "Enter")
          f.length >= 4 && k({ person: a.id, pin: f });
        else if (M.key === "Escape") h();
        else return;
        M.preventDefault();
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [f, a.id]), /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${a.name}`, children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx(mt, { p: a, size: 44 }),
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Hi, ",
        a.name
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: h, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === a.id && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k({ person: a.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ l.jsx("div", { className: "dots", role: "status", "aria-label": `${f.length} digit${f.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, f.length) }, (w, M) => /* @__PURE__ */ l.jsx("span", { className: M < f.length ? "on" : "" }, M)) }),
    /* @__PURE__ */ l.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((w) => /* @__PURE__ */ l.jsx("button", { onClick: () => S(w), children: w }, w)),
      /* @__PURE__ */ l.jsx("button", { onClick: () => x(f.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => S("0"), children: "0" }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: f.length < 4, onClick: () => k({ person: a.id, pin: f }), children: "OK" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: v })
  ] });
}
function Ro({ api: o }) {
  const [c, a] = z.useState(""), [h, d] = z.useState(""), [f, x] = z.useState(!1), v = (k) => {
    k.length !== 6 || f || (x(!0), d(""), o.call("/api/ha/hub/pair", { code: k }).then((S) => Ah(o.screen, S.device_token)).catch((S) => {
      d(S.message), a("");
    }).finally(() => x(!1)));
  }, m = (k) => {
    const S = k.replace(/\D/g, "").slice(0, 6);
    a(S), S.length === 6 && v(S);
  };
  return /* @__PURE__ */ l.jsxs("form", { className: "pair", onSubmit: (k) => {
    k.preventDefault(), v(c);
  }, children: [
    /* @__PURE__ */ l.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ l.jsx(sr, { size: 64, tone: o.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ l.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ l.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ l.jsx("b", { children: o.screen }),
      "."
    ] }),
    /* @__PURE__ */ l.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (k, S) => /* @__PURE__ */ l.jsx("span", { className: S < c.length ? "on" : S === c.length ? "next" : "", children: c[S] ?? "" }, S)),
      /* @__PURE__ */ l.jsx("input", { value: c, onChange: (k) => m(k.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: f })
    ] }),
    /* @__PURE__ */ l.jsx("button", { className: "primary pair-go", type: "submit", disabled: c.length !== 6 || f, children: f ? "Pairing…" : "Pair" }),
    h ? /* @__PURE__ */ l.jsx("div", { className: "pair-err", role: "alert", children: h }) : /* @__PURE__ */ l.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Ao(o) {
  const c = z.useRef(null), [a, h] = z.useState("");
  return z.useEffect(() => {
    var v;
    if (!o) return;
    let f = null, x = !1;
    return (v = navigator.mediaDevices) == null || v.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((m) => {
      if (x) {
        m.getTracks().forEach((S) => S.stop());
        return;
      }
      f = m;
      const k = document.createElement("video");
      k.muted = !0, k.playsInline = !0, k.srcObject = m, k.play().catch(() => {
      }), c.current = k, h("");
    }).catch(() => h("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      x = !0, f == null || f.getTracks().forEach((m) => m.stop()), c.current = null;
    };
  }, [o]), { grab: z.useCallback(() => {
    const f = c.current;
    if (!f || !f.videoWidth) return null;
    const x = Math.min(1, 640 / f.videoWidth), v = document.createElement("canvas");
    return v.width = Math.round(f.videoWidth * x), v.height = Math.round(f.videoHeight * x), v.getContext("2d").drawImage(f, 0, 0, v.width, v.height), v.toDataURL("image/jpeg", 0.8);
  }, []), err: a };
}
function wd(o, c, a) {
  const h = Ao(c);
  return z.useEffect(() => {
    if (!c) return;
    let d = !1;
    const x = setInterval(async () => {
      if (d || document.hidden) return;
      const v = h.grab();
      if (v) {
        d = !0;
        try {
          const m = await o.call("/api/ha/hub/face", { image: v });
          a(m.suggested ?? null);
        } catch {
        }
        d = !1;
      }
    }, 4e3);
    return () => clearInterval(x);
  }, [c, h.grab]), h.err;
}
function kd({ api: o, teach: c, name: a, onClose: h }) {
  const [d, f] = z.useState(""), [x, v] = z.useState(null), [m, k] = z.useState(!1), S = Ao(c.face), w = async () => {
    f("Look at the screen…"), k(!0);
    let y = 0;
    try {
      for (let L = 0; L < 3; L++) {
        await new Promise((P) => setTimeout(P, 900));
        const D = S.grab();
        if (!D) {
          f("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          y = (await o.call("/api/ha/hub/teach", { kind: "face", image: D })).samples, f(`Got it (${L + 1} of 3). Turn your head a little.`);
        } catch (P) {
          f(P.message);
          return;
        }
      }
      f(`Thanks, ${a}. FAITH has ${y} pictures of your face (only numbers, never the photo).`);
    } finally {
      k(!1);
    }
  }, M = async () => {
    if (x) {
      x.stop(), v(null);
      return;
    }
    try {
      const y = await navigator.mediaDevices.getUserMedia({ audio: !0 }), L = new MediaRecorder(y), D = [];
      L.ondataavailable = (P) => P.data.size && D.push(P.data), L.onstop = async () => {
        y.getTracks().forEach((V) => V.stop());
        const P = new Blob(D, { type: L.mimeType || "audio/webm" });
        try {
          const V = await o.call("/api/ha/hub/teach", { kind: "voice", audio: Oo(new Uint8Array(await P.arrayBuffer())), mime: P.type.split(";")[0] });
          f(`Saved. FAITH has ${V.samples} recording${V.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (V) {
          f(V.message);
        }
      }, L.start(), v(L), f("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      f("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsxs("h2", { children: [
        "Teach FAITH ",
        a
      ] }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        x == null || x.stop(), v(null), h();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    c.face && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: w, disabled: !!x || m, children: m ? "Taking photos…" : "Teach my face" }),
    c.face && S.err && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: S.err }),
    c.voice && /* @__PURE__ */ l.jsx("button", { onClick: M, disabled: m, children: x ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: d })
  ] }) });
}
function jd({ api: o, camera: c, name: a, onClose: h }) {
  const [d, f] = z.useState("Look at the camera…"), [x, v] = z.useState(!1), [m, k] = z.useState(0), S = Ao(c), w = z.useRef(h);
  return w.current = h, z.useEffect(() => {
    let M = !1;
    const y = (L) => new Promise((D) => setTimeout(D, L));
    return v(!1), f("Look at the camera…"), (async () => {
      let L = "The camera isn't ready. Try again in a moment.";
      for (let D = 0; D < 4 && !M; D++) {
        await y(D || m ? 1700 : 1e3);
        const P = c ? S.grab() : void 0;
        if (!(M || P === null))
          try {
            const V = await o.call("/api/ha/money", c ? { image: P } : {});
            if (M) return;
            w.current(), window.location.assign(V.url);
            return;
          } catch (V) {
            if (L = V.message, !/can't see|wait a moment/.test(L)) break;
          }
      }
      M || (f(L), v(!0));
    })(), () => {
      M = !0;
    };
  }, [m]), /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Open your money", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ l.jsx("h2", { children: "Money" }),
      /* @__PURE__ */ l.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: h, children: "Cancel" })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: x ? "err" : "meta", role: "status", "aria-live": "polite", children: S.err || d }),
    x && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => k((M) => M + 1), children: "Try again" }),
    /* @__PURE__ */ l.jsxs("div", { className: "meta", children: [
      "Only ",
      a,
      "'s face opens this, every time. It's for looking only, and it closes when you go back or walk away."
    ] })
  ] }) });
}
function Fo(o, c) {
  var h;
  const a = z.useRef(0);
  z.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const d = () => {
      Date.now() - a.current > 15e3 && (a.current = Date.now(), o.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", d, !0), () => window.removeEventListener("pointerdown", d, !0);
  }, [(h = c == null ? void 0 : c.hub) == null ? void 0 : h.person.id]), z.useEffect(() => {
    c && !c.hub && c.household && o.screen && ld(o.screen) && To(o.screen, null);
  }, [c]);
}
function $o(o, c, a) {
  var v, m;
  const [h, d] = z.useState(0), [, f] = z.useState(0);
  z.useEffect(() => {
    d(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(v = c == null ? void 0 : c.hub) == null ? void 0 : v.remaining_seconds, (m = c == null ? void 0 : c.hub) == null ? void 0 : m.person.id]), z.useEffect(() => {
    if (!h) return;
    const k = setInterval(() => f((S) => S + 1), 1e3);
    return () => clearInterval(k);
  }, [h]);
  const x = h ? Math.max(0, Math.round((h - Date.now()) / 1e3)) : 1 / 0;
  return { soon: x <= 20, left: x, stay: () => o.call("/api/ha/hub/activity").then(a).catch(() => {
  }) };
}
const ml = async (o) => {
  await o.call("/api/ha/hub/signout").catch(() => {
  }), To(o.screen, null);
};
function Sp({ api: o }) {
  const { data: c, err: a, load: h } = or(o, "/api/ha/view", { cards: [] }, 1e4), [d, f] = z.useState(null), [x, v] = z.useState(null), [m, k] = z.useState("");
  Fo(o, c);
  const S = $o(o, c, h);
  return o.screen ? a ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(a) }) }) : c ? c.hub ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ l.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        S.soon ? ` · signing out in ${S.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
      S.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: S.stay, children: "Stay" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => ml(o), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ l.jsx(mt, { p: c.person, size: 44 }),
    /* @__PURE__ */ l.jsxs("div", { children: [
      /* @__PURE__ */ l.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ l.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Ro, { api: o }) }) : x ? /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx(Io, { api: o, people: d, pick: x, onBack: () => v(null), onDone: () => {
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
      /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => Do(o).then((w) => {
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
const Np = [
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
], Sd = (o) => {
  var c;
  return ((c = Np.find(([a]) => a.test(o))) == null ? void 0 : c[1]) ?? o.replace(/_/g, " ");
};
function Nd(o) {
  const [c, a] = z.useState(!1), [h, d] = z.useState(1), [f, x] = z.useState(0);
  return z.useEffect(() => {
    let v = !0, m = 0, k, S, w, M;
    const y = (D) => new Promise((P) => {
      const V = setTimeout(P, D);
      M = () => {
        clearTimeout(V), P();
      };
    }), L = () => {
      document.hidden || M == null || M();
    };
    return document.addEventListener("visibilitychange", L), (async () => {
      for (; v; ) {
        if (document.hidden) {
          k = S = void 0, await y(6e4);
          continue;
        }
        try {
          const D = await o.call("/api/ha/activity", S === void 0 ? {} : { since: S });
          if (!v) return;
          if (m = 0, !D.version) {
            await y(6e4);
            continue;
          }
          (k === void 0 || D.jobs < k) && (k = D.jobs), S = D.version, a(D.busy), x(D.jobs - k), clearTimeout(w), D.busy ? d(D.level) : w = setTimeout(() => d(1), 4e3);
        } catch (D) {
          if (!v || /can't call|not found/i.test((D == null ? void 0 : D.message) ?? "")) return;
          a(!1), d(1), k = S = void 0, await y(Math.min(15e3, 1e3 * 2 ** m++));
        }
      }
    })(), () => {
      v = !1, clearTimeout(w), M == null || M(), document.removeEventListener("visibilitychange", L);
    };
  }, [o]), { busy: c, rings: h, jobs: f };
}
let Cp;
const Tn = () => Cp ?? (Cp = new AudioContext()), Ep = (o) => {
  const c = new Uint8Array(o.fftSize);
  o.getByteTimeDomainData(c);
  let a = 0;
  for (const h of c) a += ((h - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(a / c.length) * 4);
}, Oo = (o) => {
  let c = "";
  for (let a = 0; a < o.length; a += 32768) c += String.fromCharCode(...o.subarray(a, a + 32768));
  return btoa(c);
};
function gl(o, c, a = "") {
  const [h, d] = z.useState([]), [f, x] = z.useState(!1), [v, m] = z.useState(null), [k, S] = z.useState(!1), [w, M] = z.useState(0), y = z.useRef(null), L = z.useRef(null), D = z.useRef(null), P = z.useCallback(() => {
    y.current = null, o.call("/api/ha/chat/history").then((ne) => {
      y.current = ne.conversation_id, d(ne.messages.map((ee) => ({ me: ee.role === "user", text: ee.content })));
    }).catch(() => d([]));
  }, [o]);
  z.useEffect(() => {
    P();
    const ne = (ee) => {
      var H;
      ((H = ee.detail) == null ? void 0 : H.screen) === o.screen && P();
    };
    return window.addEventListener("faith-hub-changed", ne), () => window.removeEventListener("faith-hub-changed", ne);
  }, [P]);
  const [, V] = z.useState(0);
  z.useEffect(() => {
    if (!w) return;
    const ne = setTimeout(() => V((ee) => ee + 1), 3100);
    return () => clearTimeout(ne);
  }, [w]), z.useEffect(() => () => {
    var ne;
    (ne = D.current) == null || ne.pause();
  }, []);
  const q = async (ne) => {
    var ee;
    try {
      const H = await o.call("/api/ha/speak", { text: ne });
      (ee = D.current) == null || ee.pause();
      const le = new Audio(`data:${H.mime};base64,${H.audio}`), ae = Tn().createAnalyser();
      ae.fftSize = 512, Tn().createMediaElementSource(le).connect(ae), ae.connect(Tn().destination), D.current = le, L.current = ae, S(!0);
      const me = () => {
        D.current === le && (L.current = null, S(!1));
      };
      le.onended = me, le.onerror = me, await Tn().resume(), await le.play();
    } catch {
      L.current = null, S(!1);
    }
  }, Se = async (ne, ee) => {
    x(!0), d((H) => [...H, ...ee ? [{ me: !0, text: ee }] : [], { text: "…" }]);
    try {
      const H = await o.call("/api/ha/chat", { ...ne, ...a ? { lead: a } : {}, conversation_id: y.current });
      y.current = H.conversation_id, d((le) => {
        var ae;
        return [
          ...le.slice(0, -1),
          ...H.heard ? [{ me: !0, text: H.heard + (H.speaker ? ` (${H.speaker.name}${H.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...H.confirms.map((me) => ({ text: "", confirm: me })),
          ...H.approvals.map((me) => ({ text: "", waiting: me.summary })),
          { text: H.text, tools: H.tools, photos: (ae = H.photos) != null && ae.length ? H.photos : void 0 }
        ];
      }), M(Date.now()), c && H.text && q(H.text);
    } catch (H) {
      d((le) => [...le.slice(0, -1), { text: Ye(H.message) === H.message ? `Sorry, that didn't work: ${H.message}` : Ye(H.message) }]);
    } finally {
      x(!1);
    }
  }, ve = async () => {
    var ne;
    if (v) {
      v.stop(), m(null);
      return;
    }
    (ne = D.current) == null || ne.pause(), L.current = null, S(!1);
    try {
      const ee = await navigator.mediaDevices.getUserMedia({ audio: !0 }), H = new MediaRecorder(ee), le = [];
      try {
        const ae = Tn().createAnalyser();
        ae.fftSize = 512, Tn().createMediaStreamSource(ee).connect(ae), L.current = ae, Tn().resume();
      } catch {
      }
      H.ondataavailable = (ae) => ae.data.size && le.push(ae.data), H.onstop = async () => {
        ee.getTracks().forEach((me) => me.stop()), L.current = null;
        const ae = new Blob(le, { type: H.mimeType || "audio/webm" });
        Se({ audio: Oo(new Uint8Array(await ae.arrayBuffer())), mime: ae.type.split(";")[0] }, "");
      }, H.start(), m(H);
    } catch {
      d((ee) => [...ee, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, Ce = (ne, ee) => o.call(`/api/ha/confirm/${ne}`, { approve: ee }).then((H) => d((le) => le.map((ae) => {
    var me;
    return ((me = ae.confirm) == null ? void 0 : me.id) === ne ? { ...ae, confirm: { ...ae.confirm, done: H.text } } : ae;
  }))).catch((H) => d((le) => [...le, { text: H.message }])), xe = z.useCallback(() => L.current ? Ep(L.current) : void 0, []), oe = Nd(o), de = v ? "listening" : f || oe.busy ? "thinking" : k || !c && Date.now() - w < 3e3 ? "speaking" : "idle", Ee = `Thinking…${de === "thinking" && oe.busy ? pd[oe.rings].replace(", ", " ") : ""}`, he = () => {
    y.current = null, d([]);
  };
  return { lines: h, busy: f, rec: v, state: de, rings: oe.rings, jobs: oe.jobs, out: oe.busy, thinking: Ee, level: xe, send: Se, mic: ve, answer: Ce, fresh: he };
}
function vl({ api: o, photos: c }) {
  const [a, h] = z.useState({});
  z.useEffect(() => {
    let f = !0;
    for (const x of c) o.call("/api/ha/photo", { source: x.source, id: x.id }).then((v) => f && h((m) => ({ ...m, [x.id]: v.data_url }))).catch(() => {
    });
    return () => {
      f = !1;
    };
  }, [c.map((f) => f.id).join()]);
  const d = (f) => {
    var x;
    return [f.kind === "video" ? "Video" : "Photo", f.taken && `from ${f.taken.slice(0, 10)}`, f.place && `in ${f.place}`, ((x = f.people) == null ? void 0 : x.length) && `with ${f.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ l.jsx("div", { className: "photos", children: c.map((f) => /* @__PURE__ */ l.jsxs("a", { href: f.link, target: "_blank", rel: "noreferrer", "aria-label": `${d(f)}. Opens in Immich.`, title: d(f), children: [
    a[f.id] ? /* @__PURE__ */ l.jsx("img", { src: a[f.id], alt: "" }) : /* @__PURE__ */ l.jsx("span", { className: "ph" }),
    f.kind === "video" && /* @__PURE__ */ l.jsx("span", { className: "vid", children: "Video" })
  ] }, f.id)) });
}
function Zr({ l: o, answer: c }) {
  return o.confirm ? /* @__PURE__ */ l.jsxs("div", { className: "box", children: [
    /* @__PURE__ */ l.jsxs("div", { children: [
      "Do this? ",
      /* @__PURE__ */ l.jsx("b", { children: o.confirm.summary })
    ] }),
    o.confirm.done ? /* @__PURE__ */ l.jsx("div", { className: "meta", children: o.confirm.done }) : /* @__PURE__ */ l.jsxs("div", { className: "btns", children: [
      /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: () => c(o.confirm.id, !0), children: "Yes" }),
      /* @__PURE__ */ l.jsx("button", { onClick: () => c(o.confirm.id, !1), children: "No" })
    ] })
  ] }) : /* @__PURE__ */ l.jsx("div", { className: "box wait", children: /* @__PURE__ */ l.jsxs("div", { children: [
    "Waiting for a grown-up: ",
    /* @__PURE__ */ l.jsx("b", { children: o.waiting })
  ] }) });
}
const bp = 28e6;
async function _p(o) {
  var d;
  const c = await createImageBitmap(o), a = Math.min(1, 1600 / Math.max(c.width, c.height)), h = document.createElement("canvas");
  return h.width = Math.round(c.width * a), h.height = Math.round(c.height * a), h.getContext("2d").drawImage(c, 0, 0, h.width, h.height), (d = c.close) == null || d.call(c), h.toDataURL("image/jpeg", 0.85);
}
function xl({ c: o, placeholder: c = "Ask FAITH" }) {
  const [a, h] = z.useState(""), [d, f] = z.useState(null), [x, v] = z.useState(""), m = z.useRef(null), k = async (w) => {
    if (v(""), !!w)
      try {
        if (w.type.startsWith("video/")) {
          if (w.size > bp) {
            v("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          f({ kind: "video", data: Oo(new Uint8Array(await w.arrayBuffer())), mime: w.type, name: w.name });
        } else f({ kind: "photo", data: await _p(w) });
      } catch {
        v("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, S = () => {
    const w = a.trim();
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
      w.preventDefault(), S();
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
      /* @__PURE__ */ l.jsx("input", { value: a, onChange: (w) => h(w.target.value), "aria-label": "Message to FAITH", placeholder: o.rec ? "Listening… tap stop when done" : d ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ l.jsx("button", { className: "primary", type: "submit", disabled: o.busy || !a.trim() && !d, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Tp({ api: o, config: c }) {
  const a = gl(o, c.speak === !0), h = z.useRef(null);
  return z.useEffect(() => {
    var d;
    (d = h.current) == null || d.scrollIntoView({ block: "nearest" });
  }, [a.lines]), /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx(sr, { className: "emblem", size: 56, tone: o.dark ? "dark" : "light", state: a.state, rings: a.rings, jobs: a.jobs, busy: a.out, level: a.level }),
      /* @__PURE__ */ l.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      a.lines.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "right", children: /* @__PURE__ */ l.jsx("button", { className: "ghost", onClick: a.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ l.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !a.lines.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      a.lines.map((d, f) => {
        var x, v;
        return d.confirm || d.waiting ? /* @__PURE__ */ l.jsx(Zr, { l: d, answer: a.answer }, f) : /* @__PURE__ */ l.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: d.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ l.jsx("div", { className: `msg ${d.me ? "me" : "faith"}`, children: d.me ? d.text : /* @__PURE__ */ l.jsx(Xr, { text: d.text }) }),
          !!((x = d.photos) != null && x.length) && /* @__PURE__ */ l.jsx(vl, { api: o, photos: d.photos }),
          !!((v = d.tools) != null && v.length) && /* @__PURE__ */ l.jsx("div", { className: "chips", children: [...new Set(d.tools.map(Sd))].map((m) => /* @__PURE__ */ l.jsx("span", { className: "chip", children: m }, m)) })
        ] }, f);
      }),
      /* @__PURE__ */ l.jsx("div", { ref: h })
    ] }),
    /* @__PURE__ */ l.jsx(xl, { c: a })
  ] });
}
const Cd = (o) => o.getHours() < 5 ? "Good night" : o.getHours() < 12 ? "Good morning" : o.getHours() < 18 ? "Good afternoon" : "Good evening";
function Ed({ api: o, config: c }) {
  var he, ne, ee, H, le, ae, me, we, U, G;
  const { data: a, err: h, load: d } = or(o, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), f = gl(o, c.speak !== !1), [x, v] = z.useState(/* @__PURE__ */ new Date()), [m, k] = z.useState(null), [S, w] = z.useState(null), [M, y] = z.useState(!1), [L, D] = z.useState(!1);
  z.useEffect(() => {
    const I = setInterval(() => v(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(I);
  }, []), z.useEffect(() => {
    a != null && a.hub || y(!1), D(!1);
  }, [(he = a == null ? void 0 : a.hub) == null ? void 0 : he.person.id]), Fo(o, a);
  const P = $o(o, a, d), V = !!o.screen && !!a && !a.person;
  z.useEffect(() => {
    V && (a != null && a.can_sign_in) && Do(o).then(k).catch(() => {
    });
  }, [V, a == null ? void 0 : a.can_sign_in, (ne = a == null ? void 0 : a.hub) == null ? void 0 : ne.person.id]);
  const q = wd(o, !!(V && (m != null && m.face_scan) && !S && !M && !L), (I) => k((p) => p && p.suggested !== I ? { ...p, suggested: I } : p)), Se = ((ee = a == null ? void 0 : a.hub) == null ? void 0 : ee.person) ?? (a == null ? void 0 : a.person) ?? null, ve = [...f.lines].reverse().find((I) => !I.me && !I.confirm && !I.waiting), Ce = [...f.lines].reverse().find((I) => I.me), xe = f.lines.filter((I) => I.confirm && !I.confirm.done || I.waiting).slice(-2), oe = a == null ? void 0 : a.cards.flatMap((I) => I.kind === "schedule" ? I.items ?? [] : []).find((I) => !I.done && xd(I.time, x)), de = Number(c.size) || 300, Ee = f.rec ? "Listening… tap FAITH to send" : f.state === "thinking" ? f.thinking : f.state === "speaking" ? "" : "Tap FAITH to talk";
  return /* @__PURE__ */ l.jsxs("ha-card", { class: "hub", children: [
    /* @__PURE__ */ l.jsxs("div", { className: "hub-top", children: [
      /* @__PURE__ */ l.jsxs("div", { children: [
        /* @__PURE__ */ l.jsx("div", { className: "clock", children: x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
        /* @__PURE__ */ l.jsx("div", { className: "eyebrow", children: x.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "right", children: [
        !!(a != null && a.pending_approvals) && /* @__PURE__ */ l.jsxs("span", { className: "pill", children: [
          a.pending_approvals,
          " waiting for approval"
        ] }),
        (a == null ? void 0 : a.hub) && P.soon && /* @__PURE__ */ l.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          a.hub.person.name,
          " in ",
          P.left,
          "s"
        ] }),
        (a == null ? void 0 : a.hub) && P.soon && /* @__PURE__ */ l.jsx("button", { className: "primary", onClick: P.stay, children: "Stay" }),
        ((H = a == null ? void 0 : a.hub) == null ? void 0 : H.money) && /* @__PURE__ */ l.jsx("button", { onClick: () => D(!0), children: "Money" }),
        ((le = a == null ? void 0 : a.hub) == null ? void 0 : le.teach) && (a.hub.teach.face || a.hub.teach.voice) && /* @__PURE__ */ l.jsx("button", { onClick: () => y(!0), children: "Teach FAITH me" }),
        (a == null ? void 0 : a.hub) && /* @__PURE__ */ l.jsxs("button", { onClick: () => ml(o).then(d), children: [
          "Sign out ",
          a.hub.person.name
        ] })
      ] })
    ] }),
    h && /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }),
    /* @__PURE__ */ l.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ l.jsxs("div", { className: "hello", children: [
        Cd(x),
        ", ",
        /* @__PURE__ */ l.jsx("em", { children: Se ? Se.name : "Everyone" }),
        "."
      ] }),
      (oe || !!((ae = a == null ? void 0 : a.home) != null && ae.length)) && /* @__PURE__ */ l.jsx("div", { className: "meta", children: [oe ? `Next: ${rr(oe.time)} ${oe.title}` : "", (me = a == null ? void 0 : a.home) != null && me.length ? `Home now: ${a.home.map((I) => I.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ l.jsx("button", { className: "orb", onClick: f.mic, disabled: f.busy, "aria-label": f.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ l.jsx(sr, { size: de, tone: o.dark ? "dark" : "light", state: f.state, rings: f.rings, jobs: f.jobs, busy: f.out, level: f.level }) }),
      Ee && /* @__PURE__ */ l.jsx("div", { className: "hint", children: Ee }),
      Ce && !f.rec && /* @__PURE__ */ l.jsxs("div", { className: "heard", children: [
        "“",
        Ce.text,
        "”"
      ] }),
      /* @__PURE__ */ l.jsx("div", { "aria-live": "polite", children: ve && ve.text !== "…" && /* @__PURE__ */ l.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ l.jsx(Xr, { text: ve.text }),
        !!((we = ve.photos) != null && we.length) && /* @__PURE__ */ l.jsx(vl, { api: o, photos: ve.photos.slice(0, 6) })
      ] }) }),
      xe.map((I, p) => /* @__PURE__ */ l.jsx(Zr, { l: I, answer: f.answer }, p))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ l.jsx(xl, { c: f, placeholder: "Or type to FAITH" }),
    V && (a == null ? void 0 : a.pair_needed) && /* @__PURE__ */ l.jsx("div", { className: "faces", children: /* @__PURE__ */ l.jsx(Ro, { api: o }) }),
    V && m && !(a != null && a.hub) && /* @__PURE__ */ l.jsxs("div", { className: "faces", children: [
      m.people.map((I) => /* @__PURE__ */ l.jsxs("button", { className: `face ${m.suggested === I.id ? "on" : ""}`, "aria-current": m.suggested === I.id ? "true" : void 0, onClick: () => w(I), children: [
        /* @__PURE__ */ l.jsx(mt, { p: I, size: 56, ring: m.suggested === I.id }),
        I.name,
        m.suggested === I.id && /* @__PURE__ */ l.jsx("span", { className: "pill", children: "I see you" })
      ] }, I.id)),
      q && /* @__PURE__ */ l.jsx("div", { className: "meta", role: "status", children: q })
    ] }),
    L && ((U = a == null ? void 0 : a.hub) == null ? void 0 : U.money) && /* @__PURE__ */ l.jsx(jd, { api: o, camera: a.hub.money.camera, name: a.hub.person.name, onClose: () => D(!1) }),
    M && ((G = a == null ? void 0 : a.hub) == null ? void 0 : G.teach) && /* @__PURE__ */ l.jsx(kd, { api: o, teach: a.hub.teach, name: a.hub.person.name, onClose: () => y(!1) }),
    S && /* @__PURE__ */ l.jsx("div", { className: "overlay", children: /* @__PURE__ */ l.jsx(Io, { api: o, people: m, pick: S, onBack: () => w(null), onDone: () => {
      w(null), d();
    } }) })
  ] });
}
const td = (o) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: o.currency || "USD" }).format(o.amount);
  } catch {
    return `${o.amount.toFixed(2)} ${o.currency}`;
  }
};
function zp({ api: o, config: c }) {
  const { data: a, err: h, load: d } = or(o, "/api/ha/rewards"), [f, x] = z.useState(""), v = (k, S, w) => o.call(k, { args: S }).then((M) => {
    x(M.approval ? `${w} A grown-up will approve it.` : w), d();
  }).catch((M) => x(M.message));
  if (h) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "err", role: "alert", children: Ye(h) }) });
  if (!a) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Loading…" }) });
  if (a.off) return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsx("div", { className: "empty", children: "Points and rewards are switched off for now. You can take this card off the dashboard." }) });
  const m = (k) => `${k} pt${k === 1 ? "" : "s"}`;
  return /* @__PURE__ */ l.jsxs("ha-card", { children: [
    /* @__PURE__ */ l.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:star-circle-outline" }),
      /* @__PURE__ */ l.jsx("h2", { children: c.title ?? "Points & rewards" })
    ] }),
    a.me ? /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      /* @__PURE__ */ l.jsxs("div", { className: "section mine", children: [
        /* @__PURE__ */ l.jsxs("div", { className: "honey", children: [
          /* @__PURE__ */ l.jsx("span", { className: "big", children: a.me.points }),
          /* @__PURE__ */ l.jsx("span", { className: "label", children: "points" })
        ] }),
        /* @__PURE__ */ l.jsxs("div", { children: [
          /* @__PURE__ */ l.jsxs("div", { className: "eyebrow", children: [
            a.me.name,
            "'s points"
          ] }),
          /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Do jobs, ask a grown-up, and spend them on rewards." }),
          a.me.card && /* @__PURE__ */ l.jsxs("div", { className: "cardbal", children: [
            /* @__PURE__ */ l.jsx("ha-icon", { icon: "mdi:credit-card-outline" }),
            "My card: ",
            /* @__PURE__ */ l.jsx("b", { children: td(a.me.card) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ l.jsxs("div", { className: "section", children: [
        /* @__PURE__ */ l.jsx("h3", { children: "Jobs" }),
        !a.activities.some((k) => k.kids_can_claim) && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No jobs to claim yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: a.activities.filter((k) => k.kids_can_claim).map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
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
        !a.rewards.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No rewards yet. A grown-up adds them in FAITH's admin page." }),
        /* @__PURE__ */ l.jsx("ul", { children: a.rewards.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
          /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
            k.name,
            k.kind === "money" && k.amount && a.me.card && !/card/i.test(k.name) ? /* @__PURE__ */ l.jsx("span", { className: "meta", children: " · onto your card" }) : null
          ] }),
          /* @__PURE__ */ l.jsx("span", { className: "pill", children: m(k.cost) }),
          /* @__PURE__ */ l.jsx("button", { className: "primary", disabled: a.me.points < k.cost, onClick: () => v("/api/ha/rewards/redeem", { reward: k.id }, `Asked for "${k.name}".`), children: "Get it" })
        ] }, k.id)) })
      ] })
    ] }) : /* @__PURE__ */ l.jsxs(l.Fragment, { children: [
      !a.kids.length && /* @__PURE__ */ l.jsx("div", { className: "empty", children: "No children in FAITH's family list yet." }),
      /* @__PURE__ */ l.jsx("ul", { children: a.kids.map((k) => /* @__PURE__ */ l.jsxs("li", { className: "row", children: [
        /* @__PURE__ */ l.jsx(mt, { p: k, size: 34 }),
        /* @__PURE__ */ l.jsxs("span", { className: "grow", children: [
          k.name,
          k.card && /* @__PURE__ */ l.jsxs("span", { className: "meta", children: [
            " · card ",
            td(k.card)
          ] })
        ] }),
        /* @__PURE__ */ l.jsx("span", { className: "pill", children: m(k.points) }),
        a.can_give && /* @__PURE__ */ l.jsx("div", { className: "btns", children: a.allowed_points.map((S) => /* @__PURE__ */ l.jsxs("button", { "aria-label": `Give ${k.name} ${m(S)}`, onClick: () => v("/api/ha/rewards/award", { person: k.id, points: S, reason: "Well done (from the dashboard)" }, `Gave ${k.name} ${m(S)}.`), children: [
          "+",
          S
        ] }, S)) })
      ] }, k.id)) }),
      !a.can_give && a.kids.length > 0 && /* @__PURE__ */ l.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ l.jsx("div", { className: "toast", role: "status", children: f })
  ] });
}
const nd = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Mp({ api: o, config: c }) {
  const a = c.quote ?? nd[Math.floor(Date.now() / 864e5) % nd.length], h = z.useRef(null), d = Nd(o), f = () => {
    var x;
    return (x = h.current) == null ? void 0 : x.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: c.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ l.jsx("ha-card", { children: /* @__PURE__ */ l.jsxs("div", { ref: h, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: f, onKeyDown: (x) => {
    (x.key === "Enter" || x.key === " ") && f();
  }, children: [
    /* @__PURE__ */ l.jsx(sr, { size: c.size ?? 96, tone: o.dark ? "dark" : "light", state: d.busy ? "thinking" : "idle", rings: d.rings, jobs: d.jobs, busy: d.busy }),
    /* @__PURE__ */ l.jsx("div", { className: "talk-quote", children: a })
  ] }) });
}
function hn(o, c, a, h, d) {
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
      this._hass = m, $h(m), k && this.render();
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
          k.textContent = Ih, m.appendChild(k);
          const S = document.createElement("div");
          m.appendChild(S), this._root = Dh.createRoot(S);
        }
        this._api ?? (this._api = Oh(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ l.jsx(h, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(o, f), (window.customCards ?? (window.customCards = [])).push({ type: o, name: c, description: a, preview: !1 });
}
let rd = !1;
function wo() {
  if (!rd) {
    rd = !0, hn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", jp, 6), hn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", Sp, 2), hn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Tp, 6), hn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Ed, 9), hn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", np, 12), hn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Mp, 2), hn("faith-home-card", "FAITH: home", "One FAITH tab: the board, the whiteboard, asking, who's here, in three layouts (Voice focus, Voice panel, Voice dashboard).", dp, 12), hn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", zp, 4);
    for (const o of [0, 500, 2e3, 6e3]) setTimeout(Pp, o);
  }
}
const id = () => !!customElements.get("home-assistant");
if (id()) wo();
else {
  const o = setInterval(() => {
    id() && (clearInterval(o), wo());
  }, 50);
  setTimeout(() => {
    clearInterval(o), wo();
  }, 2e4);
}
function Pp() {
  const o = [], c = (a) => a.querySelectorAll("*").forEach((h) => {
    var d;
    if (h.tagName === "HUI-ERROR-CARD") {
      const f = h._config ?? h.config ?? {};
      /faith-[a-z-]*card/.test(`${((d = f.origConfig) == null ? void 0 : d.type) ?? ""} ${f.message ?? ""} ${f.error ?? ""}`) && o.push(h);
    }
    h.shadowRoot && c(h.shadowRoot);
  });
  c(document);
  for (const a of o) a.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return o.length;
}
export {
  xl as AskBar,
  mt as Avatar,
  Zr as Held,
  Ed as HubCard,
  Xr as Md,
  jd as Money,
  Ro as PairForm,
  vl as Photos,
  Io as PinPad,
  yd as Section,
  kd as Teach,
  Sd as friendly,
  Cd as greeting,
  bo as inkOn,
  Do as loadPeople,
  rr as niceTime,
  Ye as plain,
  ml as signOut,
  xd as upcoming,
  gl as useChat,
  Nd as useDoing,
  wd as useFaceScan,
  Fo as useHubKeepAlive,
  $o as useSignOutIn,
  or as useView
};
