var Af = Object.defineProperty;
var Ff = (a, c, s) => c in a ? Af(a, c, { enumerable: !0, configurable: !0, writable: !0, value: s }) : a[c] = s;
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
var ic;
function $f() {
  if (ic) return ae;
  ic = 1;
  var a = Symbol.for("react.element"), c = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), x = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), p = Symbol.for("react.provider"), w = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), E = Symbol.for("react.memo"), j = Symbol.for("react.lazy"), M = Symbol.iterator;
  function I(f) {
    return f === null || typeof f != "object" ? null : (f = M && f[M] || f["@@iterator"], typeof f == "function" ? f : null);
  }
  var v = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, H = {};
  function W(f, T, U) {
    this.props = f, this.context = T, this.refs = H, this.updater = U || v;
  }
  W.prototype.isReactComponent = {}, W.prototype.setState = function(f, T) {
    if (typeof f != "object" && typeof f != "function" && f != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, f, T, "setState");
  }, W.prototype.forceUpdate = function(f) {
    this.updater.enqueueForceUpdate(this, f, "forceUpdate");
  };
  function ue() {
  }
  ue.prototype = W.prototype;
  function ke(f, T, U) {
    this.props = f, this.context = T, this.refs = H, this.updater = U || v;
  }
  var Te = ke.prototype = new ue();
  Te.constructor = ke, A(Te, W.prototype), Te.isPureReactComponent = !0;
  var Se = Array.isArray, Pe = Object.prototype.hasOwnProperty, xe = { current: null }, ce = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ie(f, T, U) {
    var J, ne = {}, re = null, fe = null;
    if (T != null) for (J in T.ref !== void 0 && (fe = T.ref), T.key !== void 0 && (re = "" + T.key), T) Pe.call(T, J) && !ce.hasOwnProperty(J) && (ne[J] = T[J]);
    var q = arguments.length - 2;
    if (q === 1) ne.children = U;
    else if (1 < q) {
      for (var oe = Array(q), Ee = 0; Ee < q; Ee++) oe[Ee] = arguments[Ee + 2];
      ne.children = oe;
    }
    if (f && f.defaultProps) for (J in q = f.defaultProps, q) ne[J] === void 0 && (ne[J] = q[J]);
    return { $$typeof: a, type: f, key: re, ref: fe, props: ne, _owner: xe.current };
  }
  function se(f, T) {
    return { $$typeof: a, type: f.type, key: T, ref: f.ref, props: f.props, _owner: f._owner };
  }
  function Z(f) {
    return typeof f == "object" && f !== null && f.$$typeof === a;
  }
  function K(f) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + f.replace(/[=:]/g, function(U) {
      return T[U];
    });
  }
  var de = /\/+/g;
  function ie(f, T) {
    return typeof f == "object" && f !== null && f.key != null ? K("" + f.key) : T.toString(36);
  }
  function ge(f, T, U, J, ne) {
    var re = typeof f;
    (re === "undefined" || re === "boolean") && (f = null);
    var fe = !1;
    if (f === null) fe = !0;
    else switch (re) {
      case "string":
      case "number":
        fe = !0;
        break;
      case "object":
        switch (f.$$typeof) {
          case a:
          case c:
            fe = !0;
        }
    }
    if (fe) return fe = f, ne = ne(fe), f = J === "" ? "." + ie(fe, 0) : J, Se(ne) ? (U = "", f != null && (U = f.replace(de, "$&/") + "/"), ge(ne, T, U, "", function(Ee) {
      return Ee;
    })) : ne != null && (Z(ne) && (ne = se(ne, U + (!ne.key || fe && fe.key === ne.key ? "" : ("" + ne.key).replace(de, "$&/") + "/") + f)), T.push(ne)), 1;
    if (fe = 0, J = J === "" ? "." : J + ":", Se(f)) for (var q = 0; q < f.length; q++) {
      re = f[q];
      var oe = J + ie(re, q);
      fe += ge(re, T, U, oe, ne);
    }
    else if (oe = I(f), typeof oe == "function") for (f = oe.call(f), q = 0; !(re = f.next()).done; ) re = re.value, oe = J + ie(re, q++), fe += ge(re, T, U, oe, ne);
    else if (re === "object") throw T = String(f), Error("Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(f).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead.");
    return fe;
  }
  function Re(f, T, U) {
    if (f == null) return f;
    var J = [], ne = 0;
    return ge(f, J, "", "", function(re) {
      return T.call(U, re, ne++);
    }), J;
  }
  function X(f) {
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
  var he = { current: null }, $ = { transition: null }, C = { ReactCurrentDispatcher: he, ReactCurrentBatchConfig: $, ReactCurrentOwner: xe };
  function P() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return ae.Children = { map: Re, forEach: function(f, T, U) {
    Re(f, function() {
      T.apply(this, arguments);
    }, U);
  }, count: function(f) {
    var T = 0;
    return Re(f, function() {
      T++;
    }), T;
  }, toArray: function(f) {
    return Re(f, function(T) {
      return T;
    }) || [];
  }, only: function(f) {
    if (!Z(f)) throw Error("React.Children.only expected to receive a single React element child.");
    return f;
  } }, ae.Component = W, ae.Fragment = s, ae.Profiler = h, ae.PureComponent = ke, ae.StrictMode = x, ae.Suspense = g, ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = C, ae.act = P, ae.cloneElement = function(f, T, U) {
    if (f == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + f + ".");
    var J = A({}, f.props), ne = f.key, re = f.ref, fe = f._owner;
    if (T != null) {
      if (T.ref !== void 0 && (re = T.ref, fe = xe.current), T.key !== void 0 && (ne = "" + T.key), f.type && f.type.defaultProps) var q = f.type.defaultProps;
      for (oe in T) Pe.call(T, oe) && !ce.hasOwnProperty(oe) && (J[oe] = T[oe] === void 0 && q !== void 0 ? q[oe] : T[oe]);
    }
    var oe = arguments.length - 2;
    if (oe === 1) J.children = U;
    else if (1 < oe) {
      q = Array(oe);
      for (var Ee = 0; Ee < oe; Ee++) q[Ee] = arguments[Ee + 2];
      J.children = q;
    }
    return { $$typeof: a, type: f.type, key: ne, ref: re, props: J, _owner: fe };
  }, ae.createContext = function(f) {
    return f = { $$typeof: w, _currentValue: f, _currentValue2: f, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, f.Provider = { $$typeof: p, _context: f }, f.Consumer = f;
  }, ae.createElement = Ie, ae.createFactory = function(f) {
    var T = Ie.bind(null, f);
    return T.type = f, T;
  }, ae.createRef = function() {
    return { current: null };
  }, ae.forwardRef = function(f) {
    return { $$typeof: S, render: f };
  }, ae.isValidElement = Z, ae.lazy = function(f) {
    return { $$typeof: j, _payload: { _status: -1, _result: f }, _init: X };
  }, ae.memo = function(f, T) {
    return { $$typeof: E, type: f, compare: T === void 0 ? null : T };
  }, ae.startTransition = function(f) {
    var T = $.transition;
    $.transition = {};
    try {
      f();
    } finally {
      $.transition = T;
    }
  }, ae.unstable_act = P, ae.useCallback = function(f, T) {
    return he.current.useCallback(f, T);
  }, ae.useContext = function(f) {
    return he.current.useContext(f);
  }, ae.useDebugValue = function() {
  }, ae.useDeferredValue = function(f) {
    return he.current.useDeferredValue(f);
  }, ae.useEffect = function(f, T) {
    return he.current.useEffect(f, T);
  }, ae.useId = function() {
    return he.current.useId();
  }, ae.useImperativeHandle = function(f, T, U) {
    return he.current.useImperativeHandle(f, T, U);
  }, ae.useInsertionEffect = function(f, T) {
    return he.current.useInsertionEffect(f, T);
  }, ae.useLayoutEffect = function(f, T) {
    return he.current.useLayoutEffect(f, T);
  }, ae.useMemo = function(f, T) {
    return he.current.useMemo(f, T);
  }, ae.useReducer = function(f, T, U) {
    return he.current.useReducer(f, T, U);
  }, ae.useRef = function(f) {
    return he.current.useRef(f);
  }, ae.useState = function(f) {
    return he.current.useState(f);
  }, ae.useSyncExternalStore = function(f, T, U) {
    return he.current.useSyncExternalStore(f, T, U);
  }, ae.useTransition = function() {
    return he.current.useTransition();
  }, ae.version = "18.3.1", ae;
}
var oc;
function ss() {
  return oc || (oc = 1, Yo.exports = $f()), Yo.exports;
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
var sc;
function Of() {
  if (sc) return Or;
  sc = 1;
  var a = ss(), c = Symbol.for("react.element"), s = Symbol.for("react.fragment"), x = Object.prototype.hasOwnProperty, h = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: !0, ref: !0, __self: !0, __source: !0 };
  function w(S, g, E) {
    var j, M = {}, I = null, v = null;
    E !== void 0 && (I = "" + E), g.key !== void 0 && (I = "" + g.key), g.ref !== void 0 && (v = g.ref);
    for (j in g) x.call(g, j) && !p.hasOwnProperty(j) && (M[j] = g[j]);
    if (S && S.defaultProps) for (j in g = S.defaultProps, g) M[j] === void 0 && (M[j] = g[j]);
    return { $$typeof: c, type: S, key: I, ref: v, props: M, _owner: h.current };
  }
  return Or.Fragment = s, Or.jsx = w, Or.jsxs = w, Or;
}
var ac;
function Hf() {
  return ac || (ac = 1, Go.exports = Of()), Go.exports;
}
var o = Hf(), L = ss(), ei = {}, Xo = { exports: {} }, ot = {}, Zo = { exports: {} }, qo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var uc;
function Uf() {
  return uc || (uc = 1, (function(a) {
    function c($, C) {
      var P = $.length;
      $.push(C);
      e: for (; 0 < P; ) {
        var f = P - 1 >>> 1, T = $[f];
        if (0 < h(T, C)) $[f] = C, $[P] = T, P = f;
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
          var J = 2 * (f + 1) - 1, ne = $[J], re = J + 1, fe = $[re];
          if (0 > h(ne, P)) re < T && 0 > h(fe, ne) ? ($[f] = fe, $[re] = P, f = re) : ($[f] = ne, $[J] = P, f = J);
          else if (re < T && 0 > h(fe, P)) $[f] = fe, $[re] = P, f = re;
          else break e;
        }
      }
      return C;
    }
    function h($, C) {
      var P = $.sortIndex - C.sortIndex;
      return P !== 0 ? P : $.id - C.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var p = performance;
      a.unstable_now = function() {
        return p.now();
      };
    } else {
      var w = Date, S = w.now();
      a.unstable_now = function() {
        return w.now() - S;
      };
    }
    var g = [], E = [], j = 1, M = null, I = 3, v = !1, A = !1, H = !1, W = typeof setTimeout == "function" ? setTimeout : null, ue = typeof clearTimeout == "function" ? clearTimeout : null, ke = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Te($) {
      for (var C = s(E); C !== null; ) {
        if (C.callback === null) x(E);
        else if (C.startTime <= $) x(E), C.sortIndex = C.expirationTime, c(g, C);
        else break;
        C = s(E);
      }
    }
    function Se($) {
      if (H = !1, Te($), !A) if (s(g) !== null) A = !0, X(Pe);
      else {
        var C = s(E);
        C !== null && he(Se, C.startTime - $);
      }
    }
    function Pe($, C) {
      A = !1, H && (H = !1, ue(Ie), Ie = -1), v = !0;
      var P = I;
      try {
        for (Te(C), M = s(g); M !== null && (!(M.expirationTime > C) || $ && !K()); ) {
          var f = M.callback;
          if (typeof f == "function") {
            M.callback = null, I = M.priorityLevel;
            var T = f(M.expirationTime <= C);
            C = a.unstable_now(), typeof T == "function" ? M.callback = T : M === s(g) && x(g), Te(C);
          } else x(g);
          M = s(g);
        }
        if (M !== null) var U = !0;
        else {
          var J = s(E);
          J !== null && he(Se, J.startTime - C), U = !1;
        }
        return U;
      } finally {
        M = null, I = P, v = !1;
      }
    }
    var xe = !1, ce = null, Ie = -1, se = 5, Z = -1;
    function K() {
      return !(a.unstable_now() - Z < se);
    }
    function de() {
      if (ce !== null) {
        var $ = a.unstable_now();
        Z = $;
        var C = !0;
        try {
          C = ce(!0, $);
        } finally {
          C ? ie() : (xe = !1, ce = null);
        }
      } else xe = !1;
    }
    var ie;
    if (typeof ke == "function") ie = function() {
      ke(de);
    };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), Re = ge.port2;
      ge.port1.onmessage = de, ie = function() {
        Re.postMessage(null);
      };
    } else ie = function() {
      W(de, 0);
    };
    function X($) {
      ce = $, xe || (xe = !0, ie());
    }
    function he($, C) {
      Ie = W(function() {
        $(a.unstable_now());
      }, C);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function($) {
      $.callback = null;
    }, a.unstable_continueExecution = function() {
      A || v || (A = !0, X(Pe));
    }, a.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : se = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return I;
    }, a.unstable_getFirstCallbackNode = function() {
      return s(g);
    }, a.unstable_next = function($) {
      switch (I) {
        case 1:
        case 2:
        case 3:
          var C = 3;
          break;
        default:
          C = I;
      }
      var P = I;
      I = C;
      try {
        return $();
      } finally {
        I = P;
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
      var P = I;
      I = $;
      try {
        return C();
      } finally {
        I = P;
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
      return T = P + T, $ = { id: j++, callback: C, priorityLevel: $, startTime: P, expirationTime: T, sortIndex: -1 }, P > f ? ($.sortIndex = P, c(E, $), s(g) === null && $ === s(E) && (H ? (ue(Ie), Ie = -1) : H = !0, he(Se, P - f))) : ($.sortIndex = T, c(g, $), A || v || (A = !0, X(Pe))), $;
    }, a.unstable_shouldYield = K, a.unstable_wrapCallback = function($) {
      var C = I;
      return function() {
        var P = I;
        I = C;
        try {
          return $.apply(this, arguments);
        } finally {
          I = P;
        }
      };
    };
  })(qo)), qo;
}
var cc;
function Bf() {
  return cc || (cc = 1, Zo.exports = Uf()), Zo.exports;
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
var dc;
function Wf() {
  if (dc) return ot;
  dc = 1;
  var a = ss(), c = Bf();
  function s(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var x = /* @__PURE__ */ new Set(), h = {};
  function p(e, t) {
    w(e, t), w(e + "Capture", t);
  }
  function w(e, t) {
    for (h[e] = t, e = 0; e < t.length; e++) x.add(t[e]);
  }
  var S = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, E = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, M = {};
  function I(e) {
    return g.call(M, e) ? !0 : g.call(j, e) ? !1 : E.test(e) ? M[e] = !0 : (j[e] = !0, !1);
  }
  function v(e, t, n, r) {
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
    if (t === null || typeof t > "u" || v(e, t, n, r)) return !0;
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
  var W = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    W[e] = new H(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    W[t] = new H(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    W[e] = new H(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    W[e] = new H(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    W[e] = new H(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    W[e] = new H(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    W[e] = new H(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    W[e] = new H(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    W[e] = new H(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ue = /[\-:]([a-z])/g;
  function ke(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ue,
      ke
    );
    W[t] = new H(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ue, ke);
    W[t] = new H(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ue, ke);
    W[t] = new H(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    W[e] = new H(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), W.xlinkHref = new H("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    W[e] = new H(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Te(e, t, n, r) {
    var l = W.hasOwnProperty(t) ? W[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, l, r) && (n = null), r || l === null ? I(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Se = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Pe = Symbol.for("react.element"), xe = Symbol.for("react.portal"), ce = Symbol.for("react.fragment"), Ie = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), K = Symbol.for("react.context"), de = Symbol.for("react.forward_ref"), ie = Symbol.for("react.suspense"), ge = Symbol.for("react.suspense_list"), Re = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), he = Symbol.for("react.offscreen"), $ = Symbol.iterator;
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
                var m = `
` + l[u].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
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
  function ne(e) {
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
  function re(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ce:
        return "Fragment";
      case xe:
        return "Portal";
      case se:
        return "Profiler";
      case Ie:
        return "StrictMode";
      case ie:
        return "Suspense";
      case ge:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case K:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case de:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Re:
        return t = e.displayName || null, t !== null ? t : re(e.type) || "Memo";
      case X:
        t = e._payload, e = e._init;
        try {
          return re(e(t));
        } catch {
        }
    }
    return null;
  }
  function fe(e) {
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
        return re(t);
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
  function Ee(e) {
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
    e._valueTracker || (e._valueTracker = Ee(e));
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
  function pe(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = q(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function je(e, t) {
    t = t.checked, t != null && Te(e, "checked", t, !1);
  }
  function me(e, t) {
    je(e, t);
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
  function ms(e, t) {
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
  function gs(e, t) {
    var n = q(t.value), r = q(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function vs(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function ys(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ys(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Qr, xs = (function(e) {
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
  }, Oc = ["Webkit", "ms", "Moz", "O"];
  Object.keys(rr).forEach(function(e) {
    Oc.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), rr[t] = rr[e];
    });
  });
  function ws(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || rr.hasOwnProperty(e) && rr[e] ? ("" + t).trim() : t + "px";
  }
  function ks(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = ws(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Hc = P({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ii(e, t) {
    if (t) {
      if (Hc[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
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
  function Ss(e) {
    if (e = Er(e)) {
      if (typeof ui != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = ml(t), ui(e.stateNode, e.type, t));
    }
  }
  function js(e) {
    Mn ? Ln ? Ln.push(e) : Ln = [e] : Mn = e;
  }
  function Ns() {
    if (Mn) {
      var e = Mn, t = Ln;
      if (Ln = Mn = null, Ss(e), t) for (e = 0; e < t.length; e++) Ss(t[e]);
    }
  }
  function Es(e, t) {
    return e(t);
  }
  function Cs() {
  }
  var ci = !1;
  function _s(e, t, n) {
    if (ci) return e(t, n);
    ci = !0;
    try {
      return Es(e, t, n);
    } finally {
      ci = !1, (Mn !== null || Ln !== null) && (Cs(), Ns());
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
  if (S) try {
    var ir = {};
    Object.defineProperty(ir, "passive", { get: function() {
      di = !0;
    } }), window.addEventListener("test", ir, ir), window.removeEventListener("test", ir, ir);
  } catch {
    di = !1;
  }
  function Uc(e, t, n, r, l, i, u, d, m) {
    var _ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, _);
    } catch (R) {
      this.onError(R);
    }
  }
  var or = !1, Kr = null, Gr = !1, fi = null, Bc = { onError: function(e) {
    or = !0, Kr = e;
  } };
  function Wc(e, t, n, r, l, i, u, d, m) {
    or = !1, Kr = null, Uc.apply(Bc, arguments);
  }
  function Vc(e, t, n, r, l, i, u, d, m) {
    if (Wc.apply(this, arguments), or) {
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
  function zs(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ts(e) {
    if (hn(e) !== e) throw Error(s(188));
  }
  function Qc(e) {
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
          if (i === n) return Ts(l), e;
          if (i === r) return Ts(l), t;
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
  function Ps(e) {
    return e = Qc(e), e !== null ? Ms(e) : null;
  }
  function Ms(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ms(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Ls = c.unstable_scheduleCallback, Ds = c.unstable_cancelCallback, Kc = c.unstable_shouldYield, Gc = c.unstable_requestPaint, Ae = c.unstable_now, Yc = c.unstable_getCurrentPriorityLevel, pi = c.unstable_ImmediatePriority, Is = c.unstable_UserBlockingPriority, Yr = c.unstable_NormalPriority, Xc = c.unstable_LowPriority, Rs = c.unstable_IdlePriority, Xr = null, Pt = null;
  function Zc(e) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Xr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : ed, qc = Math.log, Jc = Math.LN2;
  function ed(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (qc(e) / Jc | 0) | 0;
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
  function td(e, t) {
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
  function nd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
      var u = 31 - St(i), d = 1 << u, m = l[u];
      m === -1 ? ((d & n) === 0 || (d & r) !== 0) && (l[u] = td(d, t)) : m <= t && (e.expiredLanes |= d), i &= ~d;
    }
  }
  function hi(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function bs() {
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
  function rd(e, t) {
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
  var we = 0;
  function As(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Fs, vi, $s, Os, Hs, yi = !1, el = [], Qt = null, Kt = null, Gt = null, ur = /* @__PURE__ */ new Map(), cr = /* @__PURE__ */ new Map(), Yt = [], ld = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Us(e, t) {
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
  function id(e, t, n, r, l) {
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
  function Bs(e) {
    var t = mn(e.target);
    if (t !== null) {
      var n = hn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zs(n), t !== null) {
            e.blockedOn = t, Hs(e.priority, function() {
              $s(n);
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
  function Ws(e, t, n) {
    tl(e) && n.delete(t);
  }
  function od() {
    yi = !1, Qt !== null && tl(Qt) && (Qt = null), Kt !== null && tl(Kt) && (Kt = null), Gt !== null && tl(Gt) && (Gt = null), ur.forEach(Ws), cr.forEach(Ws);
  }
  function fr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, yi || (yi = !0, c.unstable_scheduleCallback(c.unstable_NormalPriority, od)));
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
    for (; 0 < Yt.length && (n = Yt[0], n.blockedOn === null); ) Bs(n), n.blockedOn === null && Yt.shift();
  }
  var Dn = Se.ReactCurrentBatchConfig, nl = !0;
  function sd(e, t, n, r) {
    var l = we, i = Dn.transition;
    Dn.transition = null;
    try {
      we = 1, xi(e, t, n, r);
    } finally {
      we = l, Dn.transition = i;
    }
  }
  function ad(e, t, n, r) {
    var l = we, i = Dn.transition;
    Dn.transition = null;
    try {
      we = 4, xi(e, t, n, r);
    } finally {
      we = l, Dn.transition = i;
    }
  }
  function xi(e, t, n, r) {
    if (nl) {
      var l = wi(e, t, n, r);
      if (l === null) Ai(e, t, r, rl, n), Us(e, r);
      else if (id(l, e, t, n, r)) r.stopPropagation();
      else if (Us(e, r), t & 4 && -1 < ld.indexOf(e)) {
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
      if (e = zs(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return rl = e, null;
  }
  function Vs(e) {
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
        switch (Yc()) {
          case pi:
            return 1;
          case Is:
            return 4;
          case Yr:
          case Xc:
            return 16;
          case Rs:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Xt = null, ki = null, ll = null;
  function Qs() {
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
  function Ks() {
    return !1;
  }
  function st(e) {
    function t(n, r, l, i, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var d in e) e.hasOwnProperty(d) && (n = e[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ol : Ks, this.isPropagationStopped = Ks, this;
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
  }, defaultPrevented: 0, isTrusted: 0 }, Si = st(In), hr = P({}, In, { view: 0, detail: 0 }), ud = st(hr), ji, Ni, mr, sl = P({}, hr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ci, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== mr && (mr && e.type === "mousemove" ? (ji = e.screenX - mr.screenX, Ni = e.screenY - mr.screenY) : Ni = ji = 0, mr = e), ji);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ni;
  } }), Gs = st(sl), cd = P({}, sl, { dataTransfer: 0 }), dd = st(cd), fd = P({}, hr, { relatedTarget: 0 }), Ei = st(fd), pd = P({}, In, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), hd = st(pd), md = P({}, In, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), gd = st(md), vd = P({}, In, { data: 0 }), Ys = st(vd), yd = {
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
  }, xd = {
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
  }, wd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function kd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = wd[e]) ? !!t[e] : !1;
  }
  function Ci() {
    return kd;
  }
  var Sd = P({}, hr, { key: function(e) {
    if (e.key) {
      var t = yd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = il(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ci, charCode: function(e) {
    return e.type === "keypress" ? il(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? il(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), jd = st(Sd), Nd = P({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Xs = st(Nd), Ed = P({}, hr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ci }), Cd = st(Ed), _d = P({}, In, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zd = st(_d), Td = P({}, sl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Pd = st(Td), Md = [9, 13, 27, 32], _i = S && "CompositionEvent" in window, gr = null;
  S && "documentMode" in document && (gr = document.documentMode);
  var Ld = S && "TextEvent" in window && !gr, Zs = S && (!_i || gr && 8 < gr && 11 >= gr), qs = " ", Js = !1;
  function ea(e, t) {
    switch (e) {
      case "keyup":
        return Md.indexOf(t.keyCode) !== -1;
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
  function ta(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rn = !1;
  function Dd(e, t) {
    switch (e) {
      case "compositionend":
        return ta(t);
      case "keypress":
        return t.which !== 32 ? null : (Js = !0, qs);
      case "textInput":
        return e = t.data, e === qs && Js ? null : e;
      default:
        return null;
    }
  }
  function Id(e, t) {
    if (Rn) return e === "compositionend" || !_i && ea(e, t) ? (e = Qs(), ll = ki = Xt = null, Rn = !1, e) : null;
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
        return Zs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function na(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Rd[e.type] : t === "textarea";
  }
  function ra(e, t, n, r) {
    js(r), t = fl(t, "onChange"), 0 < t.length && (n = new Si("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var vr = null, yr = null;
  function bd(e) {
    ka(e, 0);
  }
  function al(e) {
    var t = On(e);
    if (Vt(t)) return e;
  }
  function Ad(e, t) {
    if (e === "change") return t;
  }
  var la = !1;
  if (S) {
    var zi;
    if (S) {
      var Ti = "oninput" in document;
      if (!Ti) {
        var ia = document.createElement("div");
        ia.setAttribute("oninput", "return;"), Ti = typeof ia.oninput == "function";
      }
      zi = Ti;
    } else zi = !1;
    la = zi && (!document.documentMode || 9 < document.documentMode);
  }
  function oa() {
    vr && (vr.detachEvent("onpropertychange", sa), yr = vr = null);
  }
  function sa(e) {
    if (e.propertyName === "value" && al(yr)) {
      var t = [];
      ra(t, yr, e, ai(e)), _s(bd, t);
    }
  }
  function Fd(e, t, n) {
    e === "focusin" ? (oa(), vr = t, yr = n, vr.attachEvent("onpropertychange", sa)) : e === "focusout" && oa();
  }
  function $d(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(yr);
  }
  function Od(e, t) {
    if (e === "click") return al(t);
  }
  function Hd(e, t) {
    if (e === "input" || e === "change") return al(t);
  }
  function Ud(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var jt = typeof Object.is == "function" ? Object.is : Ud;
  function xr(e, t) {
    if (jt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!g.call(t, l) || !jt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function aa(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ua(e, t) {
    var n = aa(e);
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
      n = aa(n);
    }
  }
  function ca(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ca(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function da() {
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
  function Bd(e) {
    var t = da(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ca(n.ownerDocument.documentElement, n)) {
      if (r !== null && Pi(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, i = Math.min(r.start, l);
          r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = ua(n, i);
          var u = ua(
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
  var Wd = S && "documentMode" in document && 11 >= document.documentMode, bn = null, Mi = null, wr = null, Li = !1;
  function fa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Li || bn == null || bn !== z(r) || (r = bn, "selectionStart" in r && Pi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), wr && xr(wr, r) || (wr = r, r = fl(Mi, "onSelect"), 0 < r.length && (t = new Si("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = bn)));
  }
  function ul(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var An = { animationend: ul("Animation", "AnimationEnd"), animationiteration: ul("Animation", "AnimationIteration"), animationstart: ul("Animation", "AnimationStart"), transitionend: ul("Transition", "TransitionEnd") }, Di = {}, pa = {};
  S && (pa = document.createElement("div").style, "AnimationEvent" in window || (delete An.animationend.animation, delete An.animationiteration.animation, delete An.animationstart.animation), "TransitionEvent" in window || delete An.transitionend.transition);
  function cl(e) {
    if (Di[e]) return Di[e];
    if (!An[e]) return e;
    var t = An[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in pa) return Di[e] = t[n];
    return e;
  }
  var ha = cl("animationend"), ma = cl("animationiteration"), ga = cl("animationstart"), va = cl("transitionend"), ya = /* @__PURE__ */ new Map(), xa = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Zt(e, t) {
    ya.set(e, t), p(t, [e]);
  }
  for (var Ii = 0; Ii < xa.length; Ii++) {
    var Ri = xa[Ii], Vd = Ri.toLowerCase(), Qd = Ri[0].toUpperCase() + Ri.slice(1);
    Zt(Vd, "on" + Qd);
  }
  Zt(ha, "onAnimationEnd"), Zt(ma, "onAnimationIteration"), Zt(ga, "onAnimationStart"), Zt("dblclick", "onDoubleClick"), Zt("focusin", "onFocus"), Zt("focusout", "onBlur"), Zt(va, "onTransitionEnd"), w("onMouseEnter", ["mouseout", "mouseover"]), w("onMouseLeave", ["mouseout", "mouseover"]), w("onPointerEnter", ["pointerout", "pointerover"]), w("onPointerLeave", ["pointerout", "pointerover"]), p("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), p("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), p("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), p("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), p("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Kd = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
  function wa(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Vc(r, t, void 0, e), e.currentTarget = null;
  }
  function ka(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var i = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var d = r[u], m = d.instance, _ = d.currentTarget;
          if (d = d.listener, m !== i && l.isPropagationStopped()) break e;
          wa(l, d, _), i = m;
        }
        else for (u = 0; u < r.length; u++) {
          if (d = r[u], m = d.instance, _ = d.currentTarget, d = d.listener, m !== i && l.isPropagationStopped()) break e;
          wa(l, d, _), i = m;
        }
      }
    }
    if (Gr) throw e = fi, Gr = !1, fi = null, e;
  }
  function Ce(e, t) {
    var n = t[Bi];
    n === void 0 && (n = t[Bi] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Sa(t, e, 2, !1), n.add(r));
  }
  function bi(e, t, n) {
    var r = 0;
    t && (r |= 4), Sa(n, e, r, t);
  }
  var dl = "_reactListening" + Math.random().toString(36).slice(2);
  function Sr(e) {
    if (!e[dl]) {
      e[dl] = !0, x.forEach(function(n) {
        n !== "selectionchange" && (Kd.has(n) || bi(n, !1, e), bi(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[dl] || (t[dl] = !0, bi("selectionchange", !1, t));
    }
  }
  function Sa(e, t, n, r) {
    switch (Vs(t)) {
      case 1:
        var l = sd;
        break;
      case 4:
        l = ad;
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
          var m = u.tag;
          if ((m === 3 || m === 4) && (m = u.stateNode.containerInfo, m === l || m.nodeType === 8 && m.parentNode === l)) return;
          u = u.return;
        }
        for (; d !== null; ) {
          if (u = mn(d), u === null) return;
          if (m = u.tag, m === 5 || m === 6) {
            r = i = u;
            continue e;
          }
          d = d.parentNode;
        }
      }
      r = r.return;
    }
    _s(function() {
      var _ = i, R = ai(n), b = [];
      e: {
        var D = ya.get(e);
        if (D !== void 0) {
          var B = Si, Q = e;
          switch (e) {
            case "keypress":
              if (il(n) === 0) break e;
            case "keydown":
            case "keyup":
              B = jd;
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
              B = Gs;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = dd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = Cd;
              break;
            case ha:
            case ma:
            case ga:
              B = hd;
              break;
            case va:
              B = zd;
              break;
            case "scroll":
              B = ud;
              break;
            case "wheel":
              B = Pd;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = gd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Xs;
          }
          var G = (t & 4) !== 0, Fe = !G && e === "scroll", k = G ? D !== null ? D + "Capture" : null : D;
          G = [];
          for (var y = _, N; y !== null; ) {
            N = y;
            var F = N.stateNode;
            if (N.tag === 5 && F !== null && (N = F, k !== null && (F = lr(y, k), F != null && G.push(jr(y, F, N)))), Fe) break;
            y = y.return;
          }
          0 < G.length && (D = new B(D, Q, null, n, R), b.push({ event: D, listeners: G }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (D = e === "mouseover" || e === "pointerover", B = e === "mouseout" || e === "pointerout", D && n !== si && (Q = n.relatedTarget || n.fromElement) && (mn(Q) || Q[bt])) break e;
          if ((B || D) && (D = R.window === R ? R : (D = R.ownerDocument) ? D.defaultView || D.parentWindow : window, B ? (Q = n.relatedTarget || n.toElement, B = _, Q = Q ? mn(Q) : null, Q !== null && (Fe = hn(Q), Q !== Fe || Q.tag !== 5 && Q.tag !== 6) && (Q = null)) : (B = null, Q = _), B !== Q)) {
            if (G = Gs, F = "onMouseLeave", k = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (G = Xs, F = "onPointerLeave", k = "onPointerEnter", y = "pointer"), Fe = B == null ? D : On(B), N = Q == null ? D : On(Q), D = new G(F, y + "leave", B, n, R), D.target = Fe, D.relatedTarget = N, F = null, mn(R) === _ && (G = new G(k, y + "enter", Q, n, R), G.target = N, G.relatedTarget = Fe, F = G), Fe = F, B && Q) t: {
              for (G = B, k = Q, y = 0, N = G; N; N = Fn(N)) y++;
              for (N = 0, F = k; F; F = Fn(F)) N++;
              for (; 0 < y - N; ) G = Fn(G), y--;
              for (; 0 < N - y; ) k = Fn(k), N--;
              for (; y--; ) {
                if (G === k || k !== null && G === k.alternate) break t;
                G = Fn(G), k = Fn(k);
              }
              G = null;
            }
            else G = null;
            B !== null && ja(b, D, B, G, !1), Q !== null && Fe !== null && ja(b, Fe, Q, G, !0);
          }
        }
        e: {
          if (D = _ ? On(_) : window, B = D.nodeName && D.nodeName.toLowerCase(), B === "select" || B === "input" && D.type === "file") var Y = Ad;
          else if (na(D)) if (la) Y = Hd;
          else {
            Y = $d;
            var ee = Fd;
          }
          else (B = D.nodeName) && B.toLowerCase() === "input" && (D.type === "checkbox" || D.type === "radio") && (Y = Od);
          if (Y && (Y = Y(e, _))) {
            ra(b, Y, n, R);
            break e;
          }
          ee && ee(e, D, _), e === "focusout" && (ee = D._wrapperState) && ee.controlled && D.type === "number" && Rt(D, "number", D.value);
        }
        switch (ee = _ ? On(_) : window, e) {
          case "focusin":
            (na(ee) || ee.contentEditable === "true") && (bn = ee, Mi = _, wr = null);
            break;
          case "focusout":
            wr = Mi = bn = null;
            break;
          case "mousedown":
            Li = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Li = !1, fa(b, n, R);
            break;
          case "selectionchange":
            if (Wd) break;
          case "keydown":
          case "keyup":
            fa(b, n, R);
        }
        var te;
        if (_i) e: {
          switch (e) {
            case "compositionstart":
              var le = "onCompositionStart";
              break e;
            case "compositionend":
              le = "onCompositionEnd";
              break e;
            case "compositionupdate":
              le = "onCompositionUpdate";
              break e;
          }
          le = void 0;
        }
        else Rn ? ea(e, n) && (le = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (le = "onCompositionStart");
        le && (Zs && n.locale !== "ko" && (Rn || le !== "onCompositionStart" ? le === "onCompositionEnd" && Rn && (te = Qs()) : (Xt = R, ki = "value" in Xt ? Xt.value : Xt.textContent, Rn = !0)), ee = fl(_, le), 0 < ee.length && (le = new Ys(le, e, null, n, R), b.push({ event: le, listeners: ee }), te ? le.data = te : (te = ta(n), te !== null && (le.data = te)))), (te = Ld ? Dd(e, n) : Id(e, n)) && (_ = fl(_, "onBeforeInput"), 0 < _.length && (R = new Ys("onBeforeInput", "beforeinput", null, n, R), b.push({ event: R, listeners: _ }), R.data = te));
      }
      ka(b, t);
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
  function Fn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ja(e, t, n, r, l) {
    for (var i = t._reactName, u = []; n !== null && n !== r; ) {
      var d = n, m = d.alternate, _ = d.stateNode;
      if (m !== null && m === r) break;
      d.tag === 5 && _ !== null && (d = _, l ? (m = lr(n, i), m != null && u.unshift(jr(n, m, d))) : l || (m = lr(n, i), m != null && u.push(jr(n, m, d)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var Gd = /\r\n?/g, Yd = /\u0000|\uFFFD/g;
  function Na(e) {
    return (typeof e == "string" ? e : "" + e).replace(Gd, `
`).replace(Yd, "");
  }
  function pl(e, t, n) {
    if (t = Na(t), Na(e) !== t && n) throw Error(s(425));
  }
  function hl() {
  }
  var Fi = null, $i = null;
  function Oi(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Hi = typeof setTimeout == "function" ? setTimeout : void 0, Xd = typeof clearTimeout == "function" ? clearTimeout : void 0, Ea = typeof Promise == "function" ? Promise : void 0, Zd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ea < "u" ? function(e) {
    return Ea.resolve(null).then(e).catch(qd);
  } : Hi;
  function qd(e) {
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
  function Ca(e) {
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
  var $n = Math.random().toString(36).slice(2), Mt = "__reactFiber$" + $n, Nr = "__reactProps$" + $n, bt = "__reactContainer$" + $n, Bi = "__reactEvents$" + $n, Jd = "__reactListeners$" + $n, ef = "__reactHandles$" + $n;
  function mn(e) {
    var t = e[Mt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bt] || n[Mt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ca(e); e !== null; ) {
          if (n = e[Mt]) return n;
          e = Ca(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Er(e) {
    return e = e[Mt] || e[bt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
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
  function _e(e) {
    0 > Hn || (e.current = Wi[Hn], Wi[Hn] = null, Hn--);
  }
  function Ne(e, t) {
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
    _e(tt), _e(Ge);
  }
  function _a(e, t, n) {
    if (Ge.current !== en) throw Error(s(168));
    Ne(Ge, t), Ne(tt, n);
  }
  function za(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(s(108, fe(e) || "Unknown", l));
    return P({}, n, r);
  }
  function vl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || en, gn = Ge.current, Ne(Ge, e), Ne(tt, tt.current), !0;
  }
  function Ta(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(s(169));
    n ? (e = za(e, t, gn), r.__reactInternalMemoizedMergedChildContext = e, _e(tt), _e(Ge), Ne(Ge, e)) : _e(tt), Ne(tt, n);
  }
  var At = null, yl = !1, Vi = !1;
  function Pa(e) {
    At === null ? At = [e] : At.push(e);
  }
  function tf(e) {
    yl = !0, Pa(e);
  }
  function tn() {
    if (!Vi && At !== null) {
      Vi = !0;
      var e = 0, t = we;
      try {
        var n = At;
        for (we = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        At = null, yl = !1;
      } catch (l) {
        throw At !== null && (At = At.slice(e + 1)), Ls(pi, tn), l;
      } finally {
        we = t, Vi = !1;
      }
    }
    return null;
  }
  var Bn = [], Wn = 0, xl = null, wl = 0, ht = [], mt = 0, vn = null, Ft = 1, $t = "";
  function yn(e, t) {
    Bn[Wn++] = wl, Bn[Wn++] = xl, xl = e, wl = t;
  }
  function Ma(e, t, n) {
    ht[mt++] = Ft, ht[mt++] = $t, ht[mt++] = vn, vn = e;
    var r = Ft;
    e = $t;
    var l = 32 - St(r) - 1;
    r &= ~(1 << l), n += 1;
    var i = 32 - St(t) + l;
    if (30 < i) {
      var u = l - l % 5;
      i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, Ft = 1 << 32 - St(t) + l | n << l | r, $t = i + e;
    } else Ft = 1 << i | n << l | r, $t = e;
  }
  function Qi(e) {
    e.return !== null && (yn(e, 1), Ma(e, 1, 0));
  }
  function Ki(e) {
    for (; e === xl; ) xl = Bn[--Wn], Bn[Wn] = null, wl = Bn[--Wn], Bn[Wn] = null;
    for (; e === vn; ) vn = ht[--mt], ht[mt] = null, $t = ht[--mt], ht[mt] = null, Ft = ht[--mt], ht[mt] = null;
  }
  var at = null, ut = null, Me = !1, Nt = null;
  function La(e, t) {
    var n = xt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Da(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, at = e, ut = qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, at = e, ut = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = vn !== null ? { id: Ft, overflow: $t } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = xt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, at = e, ut = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Gi(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Yi(e) {
    if (Me) {
      var t = ut;
      if (t) {
        var n = t;
        if (!Da(e, t)) {
          if (Gi(e)) throw Error(s(418));
          t = qt(n.nextSibling);
          var r = at;
          t && Da(e, t) ? La(r, n) : (e.flags = e.flags & -4097 | 2, Me = !1, at = e);
        }
      } else {
        if (Gi(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, Me = !1, at = e;
      }
    }
  }
  function Ia(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    at = e;
  }
  function kl(e) {
    if (e !== at) return !1;
    if (!Me) return Ia(e), Me = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Oi(e.type, e.memoizedProps)), t && (t = ut)) {
      if (Gi(e)) throw Ra(), Error(s(418));
      for (; t; ) La(e, t), t = qt(t.nextSibling);
    }
    if (Ia(e), e.tag === 13) {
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
  function Ra() {
    for (var e = ut; e; ) e = qt(e.nextSibling);
  }
  function Vn() {
    ut = at = null, Me = !1;
  }
  function Xi(e) {
    Nt === null ? Nt = [e] : Nt.push(e);
  }
  var nf = Se.ReactCurrentBatchConfig;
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
  function ba(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Aa(e) {
    function t(k, y) {
      if (e) {
        var N = k.deletions;
        N === null ? (k.deletions = [y], k.flags |= 16) : N.push(y);
      }
    }
    function n(k, y) {
      if (!e) return null;
      for (; y !== null; ) t(k, y), y = y.sibling;
      return null;
    }
    function r(k, y) {
      for (k = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? k.set(y.key, y) : k.set(y.index, y), y = y.sibling;
      return k;
    }
    function l(k, y) {
      return k = cn(k, y), k.index = 0, k.sibling = null, k;
    }
    function i(k, y, N) {
      return k.index = N, e ? (N = k.alternate, N !== null ? (N = N.index, N < y ? (k.flags |= 2, y) : N) : (k.flags |= 2, y)) : (k.flags |= 1048576, y);
    }
    function u(k) {
      return e && k.alternate === null && (k.flags |= 2), k;
    }
    function d(k, y, N, F) {
      return y === null || y.tag !== 6 ? (y = Uo(N, k.mode, F), y.return = k, y) : (y = l(y, N), y.return = k, y);
    }
    function m(k, y, N, F) {
      var Y = N.type;
      return Y === ce ? R(k, y, N.props.children, F, N.key) : y !== null && (y.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === X && ba(Y) === y.type) ? (F = l(y, N.props), F.ref = Cr(k, y, N), F.return = k, F) : (F = Ql(N.type, N.key, N.props, null, k.mode, F), F.ref = Cr(k, y, N), F.return = k, F);
    }
    function _(k, y, N, F) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== N.containerInfo || y.stateNode.implementation !== N.implementation ? (y = Bo(N, k.mode, F), y.return = k, y) : (y = l(y, N.children || []), y.return = k, y);
    }
    function R(k, y, N, F, Y) {
      return y === null || y.tag !== 7 ? (y = Cn(N, k.mode, F, Y), y.return = k, y) : (y = l(y, N), y.return = k, y);
    }
    function b(k, y, N) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = Uo("" + y, k.mode, N), y.return = k, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case Pe:
            return N = Ql(y.type, y.key, y.props, null, k.mode, N), N.ref = Cr(k, null, y), N.return = k, N;
          case xe:
            return y = Bo(y, k.mode, N), y.return = k, y;
          case X:
            var F = y._init;
            return b(k, F(y._payload), N);
        }
        if (tr(y) || C(y)) return y = Cn(y, k.mode, N, null), y.return = k, y;
        Sl(k, y);
      }
      return null;
    }
    function D(k, y, N, F) {
      var Y = y !== null ? y.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number") return Y !== null ? null : d(k, y, "" + N, F);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Pe:
            return N.key === Y ? m(k, y, N, F) : null;
          case xe:
            return N.key === Y ? _(k, y, N, F) : null;
          case X:
            return Y = N._init, D(
              k,
              y,
              Y(N._payload),
              F
            );
        }
        if (tr(N) || C(N)) return Y !== null ? null : R(k, y, N, F, null);
        Sl(k, N);
      }
      return null;
    }
    function B(k, y, N, F, Y) {
      if (typeof F == "string" && F !== "" || typeof F == "number") return k = k.get(N) || null, d(y, k, "" + F, Y);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Pe:
            return k = k.get(F.key === null ? N : F.key) || null, m(y, k, F, Y);
          case xe:
            return k = k.get(F.key === null ? N : F.key) || null, _(y, k, F, Y);
          case X:
            var ee = F._init;
            return B(k, y, N, ee(F._payload), Y);
        }
        if (tr(F) || C(F)) return k = k.get(N) || null, R(y, k, F, Y, null);
        Sl(y, F);
      }
      return null;
    }
    function Q(k, y, N, F) {
      for (var Y = null, ee = null, te = y, le = y = 0, We = null; te !== null && le < N.length; le++) {
        te.index > le ? (We = te, te = null) : We = te.sibling;
        var ye = D(k, te, N[le], F);
        if (ye === null) {
          te === null && (te = We);
          break;
        }
        e && te && ye.alternate === null && t(k, te), y = i(ye, y, le), ee === null ? Y = ye : ee.sibling = ye, ee = ye, te = We;
      }
      if (le === N.length) return n(k, te), Me && yn(k, le), Y;
      if (te === null) {
        for (; le < N.length; le++) te = b(k, N[le], F), te !== null && (y = i(te, y, le), ee === null ? Y = te : ee.sibling = te, ee = te);
        return Me && yn(k, le), Y;
      }
      for (te = r(k, te); le < N.length; le++) We = B(te, k, le, N[le], F), We !== null && (e && We.alternate !== null && te.delete(We.key === null ? le : We.key), y = i(We, y, le), ee === null ? Y = We : ee.sibling = We, ee = We);
      return e && te.forEach(function(dn) {
        return t(k, dn);
      }), Me && yn(k, le), Y;
    }
    function G(k, y, N, F) {
      var Y = C(N);
      if (typeof Y != "function") throw Error(s(150));
      if (N = Y.call(N), N == null) throw Error(s(151));
      for (var ee = Y = null, te = y, le = y = 0, We = null, ye = N.next(); te !== null && !ye.done; le++, ye = N.next()) {
        te.index > le ? (We = te, te = null) : We = te.sibling;
        var dn = D(k, te, ye.value, F);
        if (dn === null) {
          te === null && (te = We);
          break;
        }
        e && te && dn.alternate === null && t(k, te), y = i(dn, y, le), ee === null ? Y = dn : ee.sibling = dn, ee = dn, te = We;
      }
      if (ye.done) return n(
        k,
        te
      ), Me && yn(k, le), Y;
      if (te === null) {
        for (; !ye.done; le++, ye = N.next()) ye = b(k, ye.value, F), ye !== null && (y = i(ye, y, le), ee === null ? Y = ye : ee.sibling = ye, ee = ye);
        return Me && yn(k, le), Y;
      }
      for (te = r(k, te); !ye.done; le++, ye = N.next()) ye = B(te, k, le, ye.value, F), ye !== null && (e && ye.alternate !== null && te.delete(ye.key === null ? le : ye.key), y = i(ye, y, le), ee === null ? Y = ye : ee.sibling = ye, ee = ye);
      return e && te.forEach(function(bf) {
        return t(k, bf);
      }), Me && yn(k, le), Y;
    }
    function Fe(k, y, N, F) {
      if (typeof N == "object" && N !== null && N.type === ce && N.key === null && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Pe:
            e: {
              for (var Y = N.key, ee = y; ee !== null; ) {
                if (ee.key === Y) {
                  if (Y = N.type, Y === ce) {
                    if (ee.tag === 7) {
                      n(k, ee.sibling), y = l(ee, N.props.children), y.return = k, k = y;
                      break e;
                    }
                  } else if (ee.elementType === Y || typeof Y == "object" && Y !== null && Y.$$typeof === X && ba(Y) === ee.type) {
                    n(k, ee.sibling), y = l(ee, N.props), y.ref = Cr(k, ee, N), y.return = k, k = y;
                    break e;
                  }
                  n(k, ee);
                  break;
                } else t(k, ee);
                ee = ee.sibling;
              }
              N.type === ce ? (y = Cn(N.props.children, k.mode, F, N.key), y.return = k, k = y) : (F = Ql(N.type, N.key, N.props, null, k.mode, F), F.ref = Cr(k, y, N), F.return = k, k = F);
            }
            return u(k);
          case xe:
            e: {
              for (ee = N.key; y !== null; ) {
                if (y.key === ee) if (y.tag === 4 && y.stateNode.containerInfo === N.containerInfo && y.stateNode.implementation === N.implementation) {
                  n(k, y.sibling), y = l(y, N.children || []), y.return = k, k = y;
                  break e;
                } else {
                  n(k, y);
                  break;
                }
                else t(k, y);
                y = y.sibling;
              }
              y = Bo(N, k.mode, F), y.return = k, k = y;
            }
            return u(k);
          case X:
            return ee = N._init, Fe(k, y, ee(N._payload), F);
        }
        if (tr(N)) return Q(k, y, N, F);
        if (C(N)) return G(k, y, N, F);
        Sl(k, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" ? (N = "" + N, y !== null && y.tag === 6 ? (n(k, y.sibling), y = l(y, N), y.return = k, k = y) : (n(k, y), y = Uo(N, k.mode, F), y.return = k, k = y), u(k)) : n(k, y);
    }
    return Fe;
  }
  var Qn = Aa(!0), Fa = Aa(!1), jl = Jt(null), Nl = null, Kn = null, Zi = null;
  function qi() {
    Zi = Kn = Nl = null;
  }
  function Ji(e) {
    var t = jl.current;
    _e(jl), e._currentValue = t;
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
  function $a(e, t, n, r) {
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
  function Oa(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ht(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function rn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ve & 2) !== 0) {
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
  function Ha(e, t) {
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
      var m = d, _ = m.next;
      m.next = null, u === null ? i = _ : u.next = _, u = m;
      var R = e.alternate;
      R !== null && (R = R.updateQueue, d = R.lastBaseUpdate, d !== u && (d === null ? R.firstBaseUpdate = _ : d.next = _, R.lastBaseUpdate = m));
    }
    if (i !== null) {
      var b = l.baseState;
      u = 0, R = _ = m = null, d = i;
      do {
        var D = d.lane, B = d.eventTime;
        if ((r & D) === D) {
          R !== null && (R = R.next = {
            eventTime: B,
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          });
          e: {
            var Q = e, G = d;
            switch (D = t, B = n, G.tag) {
              case 1:
                if (Q = G.payload, typeof Q == "function") {
                  b = Q.call(B, b, D);
                  break e;
                }
                b = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = G.payload, D = typeof Q == "function" ? Q.call(B, b, D) : Q, D == null) break e;
                b = P({}, b, D);
                break e;
              case 2:
                nn = !0;
            }
          }
          d.callback !== null && d.lane !== 0 && (e.flags |= 64, D = l.effects, D === null ? l.effects = [d] : D.push(d));
        } else B = { eventTime: B, lane: D, tag: d.tag, payload: d.payload, callback: d.callback, next: null }, R === null ? (_ = R = B, m = b) : R = R.next = B, u |= D;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null) break;
          D = d, d = D.next, D.next = null, l.lastBaseUpdate = D, l.shared.pending = null;
        }
      } while (!0);
      if (R === null && (m = b), l.baseState = m, l.firstBaseUpdate = _, l.lastBaseUpdate = R, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          u |= l.lane, l = l.next;
        while (l !== t);
      } else i === null && (l.shared.lanes = 0);
      Sn |= u, e.lanes = u, e.memoizedState = b;
    }
  }
  function Ua(e, t, n) {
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
    switch (Ne(Tr, t), Ne(zr, e), Ne(Lt, _r), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : li(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = li(t, e);
    }
    _e(Lt), Ne(Lt, t);
  }
  function Yn() {
    _e(Lt), _e(zr), _e(Tr);
  }
  function Ba(e) {
    wn(Tr.current);
    var t = wn(Lt.current), n = li(t, e.type);
    t !== n && (Ne(zr, e), Ne(Lt, n));
  }
  function lo(e) {
    zr.current === e && (_e(Lt), _e(zr));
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
  var zl = Se.ReactCurrentDispatcher, so = Se.ReactCurrentBatchConfig, kn = 0, De = null, Oe = null, Ue = null, Tl = !1, Pr = !1, Mr = 0, rf = 0;
  function Ye() {
    throw Error(s(321));
  }
  function ao(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!jt(e[n], t[n])) return !1;
    return !0;
  }
  function uo(e, t, n, r, l, i) {
    if (kn = i, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, zl.current = e === null || e.memoizedState === null ? af : uf, e = n(r, l), Pr) {
      i = 0;
      do {
        if (Pr = !1, Mr = 0, 25 <= i) throw Error(s(301));
        i += 1, Ue = Oe = null, t.updateQueue = null, zl.current = cf, e = n(r, l);
      } while (Pr);
    }
    if (zl.current = Ll, t = Oe !== null && Oe.next !== null, kn = 0, Ue = Oe = De = null, Tl = !1, t) throw Error(s(300));
    return e;
  }
  function co() {
    var e = Mr !== 0;
    return Mr = 0, e;
  }
  function Dt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ue === null ? De.memoizedState = Ue = e : Ue = Ue.next = e, Ue;
  }
  function vt() {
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
      var d = u = null, m = null, _ = i;
      do {
        var R = _.lane;
        if ((kn & R) === R) m !== null && (m = m.next = { lane: 0, action: _.action, hasEagerState: _.hasEagerState, eagerState: _.eagerState, next: null }), r = _.hasEagerState ? _.eagerState : e(r, _.action);
        else {
          var b = {
            lane: R,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          };
          m === null ? (d = m = b, u = r) : m = m.next = b, De.lanes |= R, Sn |= R;
        }
        _ = _.next;
      } while (_ !== null && _ !== i);
      m === null ? u = r : m.next = d, jt(r, t.memoizedState) || (rt = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        i = l.lane, De.lanes |= i, Sn |= i, l = l.next;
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
  function Wa() {
  }
  function Va(e, t) {
    var n = De, r = vt(), l = t(), i = !jt(r.memoizedState, l);
    if (i && (r.memoizedState = l, rt = !0), r = r.queue, ho(Ga.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Ue !== null && Ue.memoizedState.tag & 1) {
      if (n.flags |= 2048, Dr(9, Ka.bind(null, n, r, l, t), void 0, null), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Qa(n, t, l);
    }
    return l;
  }
  function Qa(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ka(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Ya(t) && Xa(e);
  }
  function Ga(e, t, n) {
    return n(function() {
      Ya(t) && Xa(e);
    });
  }
  function Ya(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !jt(e, n);
    } catch {
      return !0;
    }
  }
  function Xa(e) {
    var t = Ot(e, 1);
    t !== null && zt(t, e, 1, -1);
  }
  function Za(e) {
    var t = Dt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Lr, lastRenderedState: e }, t.queue = e, e = e.dispatch = sf.bind(null, De, e), [t.memoizedState, e];
  }
  function Dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = De.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, De.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function qa() {
    return vt().memoizedState;
  }
  function Pl(e, t, n, r) {
    var l = Dt();
    De.flags |= e, l.memoizedState = Dr(1 | t, n, void 0, r === void 0 ? null : r);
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
    De.flags |= e, l.memoizedState = Dr(1 | t, n, i, r);
  }
  function Ja(e, t) {
    return Pl(8390656, 8, e, t);
  }
  function ho(e, t) {
    return Ml(2048, 8, e, t);
  }
  function eu(e, t) {
    return Ml(4, 2, e, t);
  }
  function tu(e, t) {
    return Ml(4, 4, e, t);
  }
  function nu(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ru(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ml(4, 4, nu.bind(null, t, e), n);
  }
  function mo() {
  }
  function lu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function iu(e, t) {
    var n = vt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ou(e, t, n) {
    return (kn & 21) === 0 ? (e.baseState && (e.baseState = !1, rt = !0), e.memoizedState = n) : (jt(n, t) || (n = bs(), De.lanes |= n, Sn |= n, e.baseState = !0), t);
  }
  function lf(e, t) {
    var n = we;
    we = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = so.transition;
    so.transition = {};
    try {
      e(!1), t();
    } finally {
      we = n, so.transition = r;
    }
  }
  function su() {
    return vt().memoizedState;
  }
  function of(e, t, n) {
    var r = an(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, au(e)) uu(t, n);
    else if (n = $a(e, t, n, r), n !== null) {
      var l = Je();
      zt(n, e, r, l), cu(n, t, r);
    }
  }
  function sf(e, t, n) {
    var r = an(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (au(e)) uu(t, l);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
        var u = t.lastRenderedState, d = i(u, n);
        if (l.hasEagerState = !0, l.eagerState = d, jt(d, u)) {
          var m = t.interleaved;
          m === null ? (l.next = l, to(t)) : (l.next = m.next, m.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = $a(e, t, l, r), n !== null && (l = Je(), zt(n, e, r, l), cu(n, t, r));
    }
  }
  function au(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function uu(e, t) {
    Pr = Tl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function cu(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, gi(e, n);
    }
  }
  var Ll = { readContext: gt, useCallback: Ye, useContext: Ye, useEffect: Ye, useImperativeHandle: Ye, useInsertionEffect: Ye, useLayoutEffect: Ye, useMemo: Ye, useReducer: Ye, useRef: Ye, useState: Ye, useDebugValue: Ye, useDeferredValue: Ye, useTransition: Ye, useMutableSource: Ye, useSyncExternalStore: Ye, useId: Ye, unstable_isNewReconciler: !1 }, af = { readContext: gt, useCallback: function(e, t) {
    return Dt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: gt, useEffect: Ja, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Pl(
      4194308,
      4,
      nu.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = of.bind(null, De, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Dt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Za, useDebugValue: mo, useDeferredValue: function(e) {
    return Dt().memoizedState = e;
  }, useTransition: function() {
    var e = Za(!1), t = e[0];
    return e = lf.bind(null, e[1]), Dt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = De, l = Dt();
    if (Me) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Be === null) throw Error(s(349));
      (kn & 30) !== 0 || Qa(r, t, n);
    }
    l.memoizedState = n;
    var i = { value: n, getSnapshot: t };
    return l.queue = i, Ja(Ga.bind(
      null,
      r,
      i,
      e
    ), [e]), r.flags |= 2048, Dr(9, Ka.bind(null, r, i, n, t), void 0, null), n;
  }, useId: function() {
    var e = Dt(), t = Be.identifierPrefix;
    if (Me) {
      var n = $t, r = Ft;
      n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Mr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = rf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, uf = {
    readContext: gt,
    useCallback: lu,
    useContext: gt,
    useEffect: ho,
    useImperativeHandle: ru,
    useInsertionEffect: eu,
    useLayoutEffect: tu,
    useMemo: iu,
    useReducer: fo,
    useRef: qa,
    useState: function() {
      return fo(Lr);
    },
    useDebugValue: mo,
    useDeferredValue: function(e) {
      var t = vt();
      return ou(t, Oe.memoizedState, e);
    },
    useTransition: function() {
      var e = fo(Lr)[0], t = vt().memoizedState;
      return [e, t];
    },
    useMutableSource: Wa,
    useSyncExternalStore: Va,
    useId: su,
    unstable_isNewReconciler: !1
  }, cf = { readContext: gt, useCallback: lu, useContext: gt, useEffect: ho, useImperativeHandle: ru, useInsertionEffect: eu, useLayoutEffect: tu, useMemo: iu, useReducer: po, useRef: qa, useState: function() {
    return po(Lr);
  }, useDebugValue: mo, useDeferredValue: function(e) {
    var t = vt();
    return Oe === null ? t.memoizedState = e : ou(t, Oe.memoizedState, e);
  }, useTransition: function() {
    var e = po(Lr)[0], t = vt().memoizedState;
    return [e, t];
  }, useMutableSource: Wa, useSyncExternalStore: Va, useId: su, unstable_isNewReconciler: !1 };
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
  function du(e, t, n, r, l, i, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !xr(n, r) || !xr(l, i) : !0;
  }
  function fu(e, t, n) {
    var r = !1, l = en, i = t.contextType;
    return typeof i == "object" && i !== null ? i = gt(i) : (l = nt(t) ? gn : Ge.current, r = t.contextTypes, i = (r = r != null) ? Un(e, l) : en), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Dl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
  }
  function pu(e, t, n, r) {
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
        n += ne(r), r = r.return;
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
  var df = typeof WeakMap == "function" ? WeakMap : Map;
  function hu(e, t, n) {
    n = Ht(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Ol || (Ol = !0, Io = r), xo(e, t);
    }, n;
  }
  function mu(e, t, n) {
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
  function gu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new df();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Ef.bind(null, e, t, n), t.then(e, e));
  }
  function vu(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function yu(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ht(-1, 1), t.tag = 2, rn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var ff = Se.ReactCurrentOwner, rt = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? Fa(t, null, n, r) : Qn(t, e.child, n, r);
  }
  function xu(e, t, n, r, l) {
    n = n.render;
    var i = t.ref;
    return Gn(t, l), r = uo(e, t, n, r, i, l), n = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (Me && n && Qi(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function wu(e, t, n, r, l) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !Ho(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, ku(e, t, i, r, l)) : (e = Ql(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, (e.lanes & l) === 0) {
      var u = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xr, n(u, r) && e.ref === t.ref) return Ut(e, t, l);
    }
    return t.flags |= 1, e = cn(i, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ku(e, t, n, r, l) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (xr(i, r) && e.ref === t.ref) if (rt = !1, t.pendingProps = r = i, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (rt = !0);
      else return t.lanes = e.lanes, Ut(e, t, l);
    }
    return wo(e, t, n, r, l);
  }
  function Su(e, t, n) {
    var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ne(qn, ct), ct |= n;
    else {
      if ((n & 1073741824) === 0) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Ne(qn, ct), ct |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, Ne(qn, ct), ct |= r;
    }
    else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, Ne(qn, ct), ct |= r;
    return qe(e, t, l, n), t.child;
  }
  function ju(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function wo(e, t, n, r, l) {
    var i = nt(n) ? gn : Ge.current;
    return i = Un(t, i), Gn(t, l), n = uo(e, t, n, r, i, l), r = co(), e !== null && !rt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ut(e, t, l)) : (Me && r && Qi(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function Nu(e, t, n, r, l) {
    if (nt(n)) {
      var i = !0;
      vl(t);
    } else i = !1;
    if (Gn(t, l), t.stateNode === null) Rl(e, t), fu(t, n, r), vo(t, n, r, l), r = !0;
    else if (e === null) {
      var u = t.stateNode, d = t.memoizedProps;
      u.props = d;
      var m = u.context, _ = n.contextType;
      typeof _ == "object" && _ !== null ? _ = gt(_) : (_ = nt(n) ? gn : Ge.current, _ = Un(t, _));
      var R = n.getDerivedStateFromProps, b = typeof R == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      b || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== r || m !== _) && pu(t, u, r, _), nn = !1;
      var D = t.memoizedState;
      u.state = D, Cl(t, r, u, l), m = t.memoizedState, d !== r || D !== m || tt.current || nn ? (typeof R == "function" && (go(t, n, R, r), m = t.memoizedState), (d = nn || du(t, n, d, r, D, m, _)) ? (b || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), u.props = r, u.state = m, u.context = _, r = d) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, Oa(e, t), d = t.memoizedProps, _ = t.type === t.elementType ? d : Et(t.type, d), u.props = _, b = t.pendingProps, D = u.context, m = n.contextType, typeof m == "object" && m !== null ? m = gt(m) : (m = nt(n) ? gn : Ge.current, m = Un(t, m));
      var B = n.getDerivedStateFromProps;
      (R = typeof B == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== b || D !== m) && pu(t, u, r, m), nn = !1, D = t.memoizedState, u.state = D, Cl(t, r, u, l);
      var Q = t.memoizedState;
      d !== b || D !== Q || tt.current || nn ? (typeof B == "function" && (go(t, n, B, r), Q = t.memoizedState), (_ = nn || du(t, n, _, r, D, Q, m) || !1) ? (R || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, Q, m), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, Q, m)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = Q), u.props = r, u.state = Q, u.context = m, r = _) : (typeof u.componentDidUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ko(e, t, n, r, i, l);
  }
  function ko(e, t, n, r, l, i) {
    ju(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && Ta(t, n, !1), Ut(e, t, i);
    r = t.stateNode, ff.current = t;
    var d = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = Qn(t, e.child, null, i), t.child = Qn(t, null, d, i)) : qe(e, t, d, i), t.memoizedState = r.state, l && Ta(t, n, !0), t.child;
  }
  function Eu(e) {
    var t = e.stateNode;
    t.pendingContext ? _a(e, t.pendingContext, t.pendingContext !== t.context) : t.context && _a(e, t.context, !1), ro(e, t.containerInfo);
  }
  function Cu(e, t, n, r, l) {
    return Vn(), Xi(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var So = { dehydrated: null, treeContext: null, retryLane: 0 };
  function jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function _u(e, t, n) {
    var r = t.pendingProps, l = Le.current, i = !1, u = (t.flags & 128) !== 0, d;
    if ((d = u) || (d = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), d ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), Ne(Le, l & 1), e === null)
      return Yi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = Kl(u, r, 0, null), e = Cn(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = jo(n), t.memoizedState = So, e) : No(t, u));
    if (l = e.memoizedState, l !== null && (d = l.dehydrated, d !== null)) return pf(e, t, u, r, d, l, n);
    if (i) {
      i = r.fallback, u = t.mode, l = e.child, d = l.sibling;
      var m = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = cn(l, m), r.subtreeFlags = l.subtreeFlags & 14680064), d !== null ? i = cn(d, i) : (i = Cn(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? jo(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = So, r;
    }
    return i = e.child, e = i.sibling, r = cn(i, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function No(e, t) {
    return t = Kl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Il(e, t, n, r) {
    return r !== null && Xi(r), Qn(t, e.child, null, n), e = No(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function pf(e, t, n, r, l, i, u) {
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
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Cf.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ut = qt(l.nextSibling), at = t, Me = !0, Nt = null, e !== null && (ht[mt++] = Ft, ht[mt++] = $t, ht[mt++] = vn, Ft = e.id, $t = e.overflow, vn = t), t = No(t, r.children), t.flags |= 4096, t);
  }
  function zu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), eo(e.return, t, n);
  }
  function Eo(e, t, n, r, l) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
  }
  function Tu(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, i = r.tail;
    if (qe(e, t, r.children, n), r = Le.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && zu(e, n, t);
        else if (e.tag === 19) zu(e, n, t);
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
    if (Ne(Le, r), (t.mode & 1) === 0) t.memoizedState = null;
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
  function hf(e, t, n) {
    switch (t.tag) {
      case 3:
        Eu(t), Vn();
        break;
      case 5:
        Ba(t);
        break;
      case 1:
        nt(t.type) && vl(t);
        break;
      case 4:
        ro(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        Ne(jl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Ne(Le, Le.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? _u(e, t, n) : (Ne(Le, Le.current & 1), e = Ut(e, t, n), e !== null ? e.sibling : null);
        Ne(Le, Le.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Tu(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Ne(Le, Le.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Su(e, t, n);
    }
    return Ut(e, t, n);
  }
  var Pu, Co, Mu, Lu;
  Pu = function(e, t) {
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
  }, Mu = function(e, t, n, r) {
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
      } else _ !== "dangerouslySetInnerHTML" && _ !== "children" && _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && _ !== "autoFocus" && (h.hasOwnProperty(_) ? i || (i = []) : (i = i || []).push(_, null));
      for (_ in r) {
        var m = r[_];
        if (d = l != null ? l[_] : void 0, r.hasOwnProperty(_) && m !== d && (m != null || d != null)) if (_ === "style") if (d) {
          for (u in d) !d.hasOwnProperty(u) || m && m.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in m) m.hasOwnProperty(u) && d[u] !== m[u] && (n || (n = {}), n[u] = m[u]);
        } else n || (i || (i = []), i.push(
          _,
          n
        )), n = m;
        else _ === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, d = d ? d.__html : void 0, m != null && d !== m && (i = i || []).push(_, m)) : _ === "children" ? typeof m != "string" && typeof m != "number" || (i = i || []).push(_, "" + m) : _ !== "suppressContentEditableWarning" && _ !== "suppressHydrationWarning" && (h.hasOwnProperty(_) ? (m != null && _ === "onScroll" && Ce("scroll", e), i || d === m || (i = [])) : (i = i || []).push(_, m));
      }
      n && (i = i || []).push("style", n);
      var _ = i;
      (t.updateQueue = _) && (t.flags |= 4);
    }
  }, Lu = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function Ir(e, t) {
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
  function Xe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function mf(e, t, n) {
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
        return r = t.stateNode, Yn(), _e(tt), _e(Ge), oo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (kl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nt !== null && (Ao(Nt), Nt = null))), Co(e, t), Xe(t), null;
      case 5:
        lo(t);
        var l = wn(Tr.current);
        if (n = t.type, e !== null && t.stateNode != null) Mu(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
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
                Ce("cancel", r), Ce("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ce("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < kr.length; l++) Ce(kr[l], r);
                break;
              case "source":
                Ce("error", r);
                break;
              case "img":
              case "image":
              case "link":
                Ce(
                  "error",
                  r
                ), Ce("load", r);
                break;
              case "details":
                Ce("toggle", r);
                break;
              case "input":
                pe(r, i), Ce("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!i.multiple }, Ce("invalid", r);
                break;
              case "textarea":
                ms(r, i), Ce("invalid", r);
            }
            ii(n, i), l = null;
            for (var u in i) if (i.hasOwnProperty(u)) {
              var d = i[u];
              u === "children" ? typeof d == "string" ? r.textContent !== d && (i.suppressHydrationWarning !== !0 && pl(r.textContent, d, e), l = ["children", d]) : typeof d == "number" && r.textContent !== "" + d && (i.suppressHydrationWarning !== !0 && pl(
                r.textContent,
                d,
                e
              ), l = ["children", "" + d]) : h.hasOwnProperty(u) && d != null && u === "onScroll" && Ce("scroll", r);
            }
            switch (n) {
              case "input":
                et(r), pt(r, i, !0);
                break;
              case "textarea":
                et(r), vs(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof i.onClick == "function" && (r.onclick = hl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ys(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Mt] = t, e[Nr] = r, Pu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = oi(n, r), n) {
                case "dialog":
                  Ce("cancel", e), Ce("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ce("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < kr.length; l++) Ce(kr[l], e);
                  l = r;
                  break;
                case "source":
                  Ce("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  Ce(
                    "error",
                    e
                  ), Ce("load", e), l = r;
                  break;
                case "details":
                  Ce("toggle", e), l = r;
                  break;
                case "input":
                  pe(e, r), l = O(e, r), Ce("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = P({}, r, { value: void 0 }), Ce("invalid", e);
                  break;
                case "textarea":
                  ms(e, r), l = ri(e, r), Ce("invalid", e);
                  break;
                default:
                  l = r;
              }
              ii(n, l), d = l;
              for (i in d) if (d.hasOwnProperty(i)) {
                var m = d[i];
                i === "style" ? ks(e, m) : i === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && xs(e, m)) : i === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && nr(e, m) : typeof m == "number" && nr(e, "" + m) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (h.hasOwnProperty(i) ? m != null && i === "onScroll" && Ce("scroll", e) : m != null && Te(e, i, m, u));
              }
              switch (n) {
                case "input":
                  et(e), pt(e, r, !1);
                  break;
                case "textarea":
                  et(e), vs(e);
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
        if (e && t.stateNode != null) Lu(e, t, e.memoizedProps, r);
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
        if (_e(Le), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Me && ut !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Ra(), Vn(), t.flags |= 98560, i = !1;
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
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Le.current & 1) !== 0 ? He === 0 && (He = 3) : Oo())), t.updateQueue !== null && (t.flags |= 4), Xe(t), null);
      case 4:
        return Yn(), Co(e, t), e === null && Sr(t.stateNode.containerInfo), Xe(t), null;
      case 10:
        return Ji(t.type._context), Xe(t), null;
      case 17:
        return nt(t.type) && gl(), Xe(t), null;
      case 19:
        if (_e(Le), i = t.memoizedState, i === null) return Xe(t), null;
        if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) Ir(i, !1);
        else {
          if (He !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = _l(e), u !== null) {
              for (t.flags |= 128, Ir(i, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Ne(Le, Le.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          i.tail !== null && Ae() > Jn && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = _l(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ir(i, !0), i.tail === null && i.tailMode === "hidden" && !u.alternate && !Me) return Xe(t), null;
          } else 2 * Ae() - i.renderingStartTime > Jn && n !== 1073741824 && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
          i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u);
        }
        return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Ae(), t.sibling = null, n = Le.current, Ne(Le, r ? n & 1 | 2 : n & 1), t) : (Xe(t), null);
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
  function gf(e, t) {
    switch (Ki(t), t.tag) {
      case 1:
        return nt(t.type) && gl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yn(), _e(tt), _e(Ge), oo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return lo(t), null;
      case 13:
        if (_e(Le), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          Vn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return _e(Le), null;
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
  var bl = !1, Ze = !1, vf = typeof WeakSet == "function" ? WeakSet : Set, V = null;
  function Zn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      be(e, t, r);
    }
    else n.current = null;
  }
  function _o(e, t, n) {
    try {
      n();
    } catch (r) {
      be(e, t, r);
    }
  }
  var Du = !1;
  function yf(e, t) {
    if (Fi = nl, e = da(), Pi(e)) {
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
          var u = 0, d = -1, m = -1, _ = 0, R = 0, b = e, D = null;
          t: for (; ; ) {
            for (var B; b !== n || l !== 0 && b.nodeType !== 3 || (d = u + l), b !== i || r !== 0 && b.nodeType !== 3 || (m = u + r), b.nodeType === 3 && (u += b.nodeValue.length), (B = b.firstChild) !== null; )
              D = b, b = B;
            for (; ; ) {
              if (b === e) break t;
              if (D === n && ++_ === l && (d = u), D === i && ++R === r && (m = u), (B = b.nextSibling) !== null) break;
              b = D, D = b.parentNode;
            }
            b = B;
          }
          n = d === -1 || m === -1 ? null : { start: d, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for ($i = { focusedElem: e, selectionRange: n }, nl = !1, V = t; V !== null; ) if (t = V, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, V = e;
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
              var G = Q.memoizedProps, Fe = Q.memoizedState, k = t.stateNode, y = k.getSnapshotBeforeUpdate(t.elementType === t.type ? G : Et(t.type, G), Fe);
              k.__reactInternalSnapshotBeforeUpdate = y;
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
      } catch (F) {
        be(t, t.return, F);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, V = e;
        break;
      }
      V = t.return;
    }
    return Q = Du, Du = !1, Q;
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
  function Iu(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Iu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Mt], delete t[Nr], delete t[Bi], delete t[Jd], delete t[ef])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Ru(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function bu(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Ru(e.return)) return null;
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
    for (n = n.child; n !== null; ) Au(e, t, n), n = n.sibling;
  }
  function Au(e, t, n) {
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
          be(n, t, d);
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
      n === null && (n = e.stateNode = new vf()), t.forEach(function(r) {
        var l = _f.bind(null, e, r);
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
        Au(i, u, l), Ve = null, Ct = !1;
        var m = l.alternate;
        m !== null && (m.return = null), l.return = null;
      } catch (_) {
        be(l, t, _);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) $u(t, e), t = t.sibling;
  }
  function $u(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_t(t, e), It(e), r & 4) {
          try {
            Rr(3, e, e.return), Al(3, e);
          } catch (G) {
            be(e, e.return, G);
          }
          try {
            Rr(5, e, e.return);
          } catch (G) {
            be(e, e.return, G);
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
          } catch (G) {
            be(e, e.return, G);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, d = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            d === "input" && i.type === "radio" && i.name != null && je(l, i), oi(d, u);
            var _ = oi(d, i);
            for (u = 0; u < m.length; u += 2) {
              var R = m[u], b = m[u + 1];
              R === "style" ? ks(l, b) : R === "dangerouslySetInnerHTML" ? xs(l, b) : R === "children" ? nr(l, b) : Te(l, R, b, _);
            }
            switch (d) {
              case "input":
                me(l, i);
                break;
              case "textarea":
                gs(l, i);
                break;
              case "select":
                var D = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var B = i.value;
                B != null ? Pn(l, !!i.multiple, B, !1) : D !== !!i.multiple && (i.defaultValue != null ? Pn(
                  l,
                  !!i.multiple,
                  i.defaultValue,
                  !0
                ) : Pn(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[Nr] = i;
          } catch (G) {
            be(e, e.return, G);
          }
        }
        break;
      case 6:
        if (_t(t, e), It(e), r & 4) {
          if (e.stateNode === null) throw Error(s(162));
          l = e.stateNode, i = e.memoizedProps;
          try {
            l.nodeValue = i;
          } catch (G) {
            be(e, e.return, G);
          }
        }
        break;
      case 3:
        if (_t(t, e), It(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          pr(t.containerInfo);
        } catch (G) {
          be(e, e.return, G);
        }
        break;
      case 4:
        _t(t, e), It(e);
        break;
      case 13:
        _t(t, e), It(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Do = Ae())), r & 4 && Fu(e);
        break;
      case 22:
        if (R = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ze = (_ = Ze) || R, _t(t, e), Ze = _) : _t(t, e), It(e), r & 8192) {
          if (_ = e.memoizedState !== null, (e.stateNode.isHidden = _) && !R && (e.mode & 1) !== 0) for (V = e, R = e.child; R !== null; ) {
            for (b = V = R; V !== null; ) {
              switch (D = V, B = D.child, D.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Rr(4, D, D.return);
                  break;
                case 1:
                  Zn(D, D.return);
                  var Q = D.stateNode;
                  if (typeof Q.componentWillUnmount == "function") {
                    r = D, n = D.return;
                    try {
                      t = r, Q.props = t.memoizedProps, Q.state = t.memoizedState, Q.componentWillUnmount();
                    } catch (G) {
                      be(r, n, G);
                    }
                  }
                  break;
                case 5:
                  Zn(D, D.return);
                  break;
                case 22:
                  if (D.memoizedState !== null) {
                    Uu(b);
                    continue;
                  }
              }
              B !== null ? (B.return = D, V = B) : Uu(b);
            }
            R = R.sibling;
          }
          e: for (R = null, b = e; ; ) {
            if (b.tag === 5) {
              if (R === null) {
                R = b;
                try {
                  l = b.stateNode, _ ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (d = b.stateNode, m = b.memoizedProps.style, u = m != null && m.hasOwnProperty("display") ? m.display : null, d.style.display = ws("display", u));
                } catch (G) {
                  be(e, e.return, G);
                }
              }
            } else if (b.tag === 6) {
              if (R === null) try {
                b.stateNode.nodeValue = _ ? "" : b.memoizedProps;
              } catch (G) {
                be(e, e.return, G);
              }
            } else if ((b.tag !== 22 && b.tag !== 23 || b.memoizedState === null || b === e) && b.child !== null) {
              b.child.return = b, b = b.child;
              continue;
            }
            if (b === e) break e;
            for (; b.sibling === null; ) {
              if (b.return === null || b.return === e) break e;
              R === b && (R = null), b = b.return;
            }
            R === b && (R = null), b.sibling.return = b.return, b = b.sibling;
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
            if (Ru(n)) {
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
            var i = bu(e);
            Po(e, i, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, d = bu(e);
            To(e, d, u);
            break;
          default:
            throw Error(s(161));
        }
      } catch (m) {
        be(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function xf(e, t, n) {
    V = e, Ou(e);
  }
  function Ou(e, t, n) {
    for (var r = (e.mode & 1) !== 0; V !== null; ) {
      var l = V, i = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || bl;
        if (!u) {
          var d = l.alternate, m = d !== null && d.memoizedState !== null || Ze;
          d = bl;
          var _ = Ze;
          if (bl = u, (Ze = m) && !_) for (V = l; V !== null; ) u = V, m = u.child, u.tag === 22 && u.memoizedState !== null ? Bu(l) : m !== null ? (m.return = u, V = m) : Bu(l);
          for (; i !== null; ) V = i, Ou(i), i = i.sibling;
          V = l, bl = d, Ze = _;
        }
        Hu(e);
      } else (l.subtreeFlags & 8772) !== 0 && i !== null ? (i.return = l, V = i) : Hu(e);
    }
  }
  function Hu(e) {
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
              i !== null && Ua(t, i, r);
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
                Ua(t, u, n);
              }
              break;
            case 5:
              var d = t.stateNode;
              if (n === null && t.flags & 4) {
                n = d;
                var m = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    m.autoFocus && n.focus();
                    break;
                  case "img":
                    m.src && (n.src = m.src);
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
                    var b = R.dehydrated;
                    b !== null && pr(b);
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
        } catch (D) {
          be(t, t.return, D);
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
  function Uu(e) {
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
  function Bu(e) {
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
            } catch (m) {
              be(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                be(t, l, m);
              }
            }
            var i = t.return;
            try {
              zo(t);
            } catch (m) {
              be(t, i, m);
            }
            break;
          case 5:
            var u = t.return;
            try {
              zo(t);
            } catch (m) {
              be(t, u, m);
            }
        }
      } catch (m) {
        be(t, t.return, m);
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
  var wf = Math.ceil, Fl = Se.ReactCurrentDispatcher, Mo = Se.ReactCurrentOwner, yt = Se.ReactCurrentBatchConfig, ve = 0, Be = null, $e = null, Qe = 0, ct = 0, qn = Jt(0), He = 0, br = null, Sn = 0, $l = 0, Lo = 0, Ar = null, lt = null, Do = 0, Jn = 1 / 0, Bt = null, Ol = !1, Io = null, on = null, Hl = !1, sn = null, Ul = 0, Fr = 0, Ro = null, Bl = -1, Wl = 0;
  function Je() {
    return (ve & 6) !== 0 ? Ae() : Bl !== -1 ? Bl : Bl = Ae();
  }
  function an(e) {
    return (e.mode & 1) === 0 ? 1 : (ve & 2) !== 0 && Qe !== 0 ? Qe & -Qe : nf.transition !== null ? (Wl === 0 && (Wl = bs()), Wl) : (e = we, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Vs(e.type)), e);
  }
  function zt(e, t, n, r) {
    if (50 < Fr) throw Fr = 0, Ro = null, Error(s(185));
    ar(e, n, r), ((ve & 2) === 0 || e !== Be) && (e === Be && ((ve & 2) === 0 && ($l |= n), He === 4 && un(e, Qe)), it(e, r), n === 1 && ve === 0 && (t.mode & 1) === 0 && (Jn = Ae() + 500, yl && tn()));
  }
  function it(e, t) {
    var n = e.callbackNode;
    nd(e, t);
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) n !== null && Ds(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ds(n), t === 1) e.tag === 0 ? tf(Vu.bind(null, e)) : Pa(Vu.bind(null, e)), Zd(function() {
        (ve & 6) === 0 && tn();
      }), n = null;
      else {
        switch (As(r)) {
          case 1:
            n = pi;
            break;
          case 4:
            n = Is;
            break;
          case 16:
            n = Yr;
            break;
          case 536870912:
            n = Rs;
            break;
          default:
            n = Yr;
        }
        n = Ju(n, Wu.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Wu(e, t) {
    if (Bl = -1, Wl = 0, (ve & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var r = Jr(e, e === Be ? Qe : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Vl(e, r);
    else {
      t = r;
      var l = ve;
      ve |= 2;
      var i = Ku();
      (Be !== e || Qe !== t) && (Bt = null, Jn = Ae() + 500, Nn(e, t));
      do
        try {
          jf();
          break;
        } catch (d) {
          Qu(e, d);
        }
      while (!0);
      qi(), Fl.current = i, ve = l, $e !== null ? t = 0 : (Be = null, Qe = 0, t = He);
    }
    if (t !== 0) {
      if (t === 2 && (l = hi(e), l !== 0 && (r = l, t = bo(e, l))), t === 1) throw n = br, Nn(e, 0), un(e, r), it(e, Ae()), n;
      if (t === 6) un(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !kf(l) && (t = Vl(e, r), t === 2 && (i = hi(e), i !== 0 && (r = i, t = bo(e, i))), t === 1)) throw n = br, Nn(e, 0), un(e, r), it(e, Ae()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            En(e, lt, Bt);
            break;
          case 3:
            if (un(e, r), (r & 130023424) === r && (t = Do + 500 - Ae(), 10 < t)) {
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
            if (r = l, r = Ae() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * wf(r / 1960)) - r, 10 < r) {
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
    return it(e, Ae()), e.callbackNode === n ? Wu.bind(null, e) : null;
  }
  function bo(e, t) {
    var n = Ar;
    return e.current.memoizedState.isDehydrated && (Nn(e, t).flags |= 256), e = Vl(e, t), e !== 2 && (t = lt, lt = n, t !== null && Ao(t)), e;
  }
  function Ao(e) {
    lt === null ? lt = e : lt.push.apply(lt, e);
  }
  function kf(e) {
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
  function Vu(e) {
    if ((ve & 6) !== 0) throw Error(s(327));
    er();
    var t = Jr(e, 0);
    if ((t & 1) === 0) return it(e, Ae()), null;
    var n = Vl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = hi(e);
      r !== 0 && (t = r, n = bo(e, r));
    }
    if (n === 1) throw n = br, Nn(e, 0), un(e, t), it(e, Ae()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, En(e, lt, Bt), it(e, Ae()), null;
  }
  function Fo(e, t) {
    var n = ve;
    ve |= 1;
    try {
      return e(t);
    } finally {
      ve = n, ve === 0 && (Jn = Ae() + 500, yl && tn());
    }
  }
  function jn(e) {
    sn !== null && sn.tag === 0 && (ve & 6) === 0 && er();
    var t = ve;
    ve |= 1;
    var n = yt.transition, r = we;
    try {
      if (yt.transition = null, we = 1, e) return e();
    } finally {
      we = r, yt.transition = n, ve = t, (ve & 6) === 0 && tn();
    }
  }
  function $o() {
    ct = qn.current, _e(qn);
  }
  function Nn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Xd(n)), $e !== null) for (n = $e.return; n !== null; ) {
      var r = n;
      switch (Ki(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && gl();
          break;
        case 3:
          Yn(), _e(tt), _e(Ge), oo();
          break;
        case 5:
          lo(r);
          break;
        case 4:
          Yn();
          break;
        case 13:
          _e(Le);
          break;
        case 19:
          _e(Le);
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
    if (Be = e, $e = e = cn(e.current, null), Qe = ct = t, He = 0, br = null, Lo = $l = Sn = 0, lt = Ar = null, xn !== null) {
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
  function Qu(e, t) {
    do {
      var n = $e;
      try {
        if (qi(), zl.current = Ll, Tl) {
          for (var r = De.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Tl = !1;
        }
        if (kn = 0, Ue = Oe = De = null, Pr = !1, Mr = 0, Mo.current = null, n === null || n.return === null) {
          He = 1, br = t, $e = null;
          break;
        }
        e: {
          var i = e, u = n.return, d = n, m = t;
          if (t = Qe, d.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var _ = m, R = d, b = R.tag;
            if ((R.mode & 1) === 0 && (b === 0 || b === 11 || b === 15)) {
              var D = R.alternate;
              D ? (R.updateQueue = D.updateQueue, R.memoizedState = D.memoizedState, R.lanes = D.lanes) : (R.updateQueue = null, R.memoizedState = null);
            }
            var B = vu(u);
            if (B !== null) {
              B.flags &= -257, yu(B, u, d, i, t), B.mode & 1 && gu(i, _, t), t = B, m = _;
              var Q = t.updateQueue;
              if (Q === null) {
                var G = /* @__PURE__ */ new Set();
                G.add(m), t.updateQueue = G;
              } else Q.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                gu(i, _, t), Oo();
                break e;
              }
              m = Error(s(426));
            }
          } else if (Me && d.mode & 1) {
            var Fe = vu(u);
            if (Fe !== null) {
              (Fe.flags & 65536) === 0 && (Fe.flags |= 256), yu(Fe, u, d, i, t), Xi(Xn(m, d));
              break e;
            }
          }
          i = m = Xn(m, d), He !== 4 && (He = 2), Ar === null ? Ar = [i] : Ar.push(i), i = u;
          do {
            switch (i.tag) {
              case 3:
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var k = hu(i, m, t);
                Ha(i, k);
                break e;
              case 1:
                d = m;
                var y = i.type, N = i.stateNode;
                if ((i.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || N !== null && typeof N.componentDidCatch == "function" && (on === null || !on.has(N)))) {
                  i.flags |= 65536, t &= -t, i.lanes |= t;
                  var F = mu(i, d, t);
                  Ha(i, F);
                  break e;
                }
            }
            i = i.return;
          } while (i !== null);
        }
        Yu(n);
      } catch (Y) {
        t = Y, $e === n && n !== null && ($e = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Ku() {
    var e = Fl.current;
    return Fl.current = Ll, e === null ? Ll : e;
  }
  function Oo() {
    (He === 0 || He === 3 || He === 2) && (He = 4), Be === null || (Sn & 268435455) === 0 && ($l & 268435455) === 0 || un(Be, Qe);
  }
  function Vl(e, t) {
    var n = ve;
    ve |= 2;
    var r = Ku();
    (Be !== e || Qe !== t) && (Bt = null, Nn(e, t));
    do
      try {
        Sf();
        break;
      } catch (l) {
        Qu(e, l);
      }
    while (!0);
    if (qi(), ve = n, Fl.current = r, $e !== null) throw Error(s(261));
    return Be = null, Qe = 0, He;
  }
  function Sf() {
    for (; $e !== null; ) Gu($e);
  }
  function jf() {
    for (; $e !== null && !Kc(); ) Gu($e);
  }
  function Gu(e) {
    var t = qu(e.alternate, e, ct);
    e.memoizedProps = e.pendingProps, t === null ? Yu(e) : $e = t, Mo.current = null;
  }
  function Yu(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = mf(n, t, ct), n !== null) {
          $e = n;
          return;
        }
      } else {
        if (n = gf(n, t), n !== null) {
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
    var r = we, l = yt.transition;
    try {
      yt.transition = null, we = 1, Nf(e, t, n, r);
    } finally {
      yt.transition = l, we = r;
    }
    return null;
  }
  function Nf(e, t, n, r) {
    do
      er();
    while (sn !== null);
    if ((ve & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (rd(e, i), e === Be && ($e = Be = null, Qe = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Hl || (Hl = !0, Ju(Yr, function() {
      return er(), null;
    })), i = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || i) {
      i = yt.transition, yt.transition = null;
      var u = we;
      we = 1;
      var d = ve;
      ve |= 4, Mo.current = null, yf(e, n), $u(n, e), Bd($i), nl = !!Fi, $i = Fi = null, e.current = n, xf(n), Gc(), ve = d, we = u, yt.transition = i;
    } else e.current = n;
    if (Hl && (Hl = !1, sn = e, Ul = l), i = e.pendingLanes, i === 0 && (on = null), Zc(n.stateNode), it(e, Ae()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Ol) throw Ol = !1, e = Io, Io = null, e;
    return (Ul & 1) !== 0 && e.tag !== 0 && er(), i = e.pendingLanes, (i & 1) !== 0 ? e === Ro ? Fr++ : (Fr = 0, Ro = e) : Fr = 0, tn(), null;
  }
  function er() {
    if (sn !== null) {
      var e = As(Ul), t = yt.transition, n = we;
      try {
        if (yt.transition = null, we = 16 > e ? 16 : e, sn === null) var r = !1;
        else {
          if (e = sn, sn = null, Ul = 0, (ve & 6) !== 0) throw Error(s(331));
          var l = ve;
          for (ve |= 4, V = e.current; V !== null; ) {
            var i = V, u = i.child;
            if ((V.flags & 16) !== 0) {
              var d = i.deletions;
              if (d !== null) {
                for (var m = 0; m < d.length; m++) {
                  var _ = d[m];
                  for (V = _; V !== null; ) {
                    var R = V;
                    switch (R.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Rr(8, R, i);
                    }
                    var b = R.child;
                    if (b !== null) b.return = R, V = b;
                    else for (; V !== null; ) {
                      R = V;
                      var D = R.sibling, B = R.return;
                      if (Iu(R), R === _) {
                        V = null;
                        break;
                      }
                      if (D !== null) {
                        D.return = B, V = D;
                        break;
                      }
                      V = B;
                    }
                  }
                }
                var Q = i.alternate;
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
              var k = i.sibling;
              if (k !== null) {
                k.return = i.return, V = k;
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
              } catch (Y) {
                be(d, d.return, Y);
              }
              if (d === u) {
                V = null;
                break e;
              }
              var F = d.sibling;
              if (F !== null) {
                F.return = d.return, V = F;
                break e;
              }
              V = d.return;
            }
          }
          if (ve = l, tn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(Xr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        we = n, yt.transition = t;
      }
    }
    return !1;
  }
  function Xu(e, t, n) {
    t = Xn(n, t), t = hu(e, t, 1), e = rn(e, t, 1), t = Je(), e !== null && (ar(e, 1, t), it(e, t));
  }
  function be(e, t, n) {
    if (e.tag === 3) Xu(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Xu(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (on === null || !on.has(r))) {
          e = Xn(n, e), e = mu(t, e, 1), t = rn(t, e, 1), e = Je(), t !== null && (ar(t, 1, e), it(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ef(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Je(), e.pingedLanes |= e.suspendedLanes & n, Be === e && (Qe & n) === n && (He === 4 || He === 3 && (Qe & 130023424) === Qe && 500 > Ae() - Do ? Nn(e, 0) : Lo |= n), it(e, t);
  }
  function Zu(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = qr, qr <<= 1, (qr & 130023424) === 0 && (qr = 4194304)));
    var n = Je();
    e = Ot(e, t), e !== null && (ar(e, t, n), it(e, n));
  }
  function Cf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Zu(e, n);
  }
  function _f(e, t) {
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
    r !== null && r.delete(t), Zu(e, n);
  }
  var qu;
  qu = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || tt.current) rt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return rt = !1, hf(e, t, n);
      rt = (e.flags & 131072) !== 0;
    }
    else rt = !1, Me && (t.flags & 1048576) !== 0 && Ma(t, wl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Rl(e, t), e = t.pendingProps;
        var l = Un(t, Ge.current);
        Gn(t, n), l = uo(null, t, r, e, l, n);
        var i = co();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, nt(r) ? (i = !0, vl(t)) : i = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, no(t), l.updater = Dl, t.stateNode = l, l._reactInternals = t, vo(t, r, e, n), t = ko(null, t, r, !0, i, n)) : (t.tag = 0, Me && i && Qi(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Rl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Tf(r), e = Et(r, e), l) {
            case 0:
              t = wo(null, t, r, e, n);
              break e;
            case 1:
              t = Nu(null, t, r, e, n);
              break e;
            case 11:
              t = xu(null, t, r, e, n);
              break e;
            case 14:
              t = wu(null, t, r, Et(r.type, e), n);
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
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Nu(e, t, r, l, n);
      case 3:
        e: {
          if (Eu(t), e === null) throw Error(s(387));
          r = t.pendingProps, i = t.memoizedState, l = i.element, Oa(e, t), Cl(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
            l = Xn(Error(s(423)), t), t = Cu(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Xn(Error(s(424)), t), t = Cu(e, t, r, n, l);
            break e;
          } else for (ut = qt(t.stateNode.containerInfo.firstChild), at = t, Me = !0, Nt = null, n = Fa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
        return Ba(t), e === null && Yi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, Oi(r, l) ? u = null : i !== null && Oi(r, i) && (t.flags |= 32), ju(e, t), qe(e, t, u, n), t.child;
      case 6:
        return e === null && Yi(t), null;
      case 13:
        return _u(e, t, n);
      case 4:
        return ro(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Qn(t, null, r, n) : qe(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), xu(e, t, r, l, n);
      case 7:
        return qe(e, t, t.pendingProps, n), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, u = l.value, Ne(jl, r._currentValue), r._currentValue = u, i !== null) if (jt(i.value, u)) {
            if (i.children === l.children && !tt.current) {
              t = Ut(e, t, n);
              break e;
            }
          } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
            var d = i.dependencies;
            if (d !== null) {
              u = i.child;
              for (var m = d.firstContext; m !== null; ) {
                if (m.context === r) {
                  if (i.tag === 1) {
                    m = Ht(-1, n & -n), m.tag = 2;
                    var _ = i.updateQueue;
                    if (_ !== null) {
                      _ = _.shared;
                      var R = _.pending;
                      R === null ? m.next = m : (m.next = R.next, R.next = m), _.pending = m;
                    }
                  }
                  i.lanes |= n, m = i.alternate, m !== null && (m.lanes |= n), eo(
                    i.return,
                    n,
                    t
                  ), d.lanes |= n;
                  break;
                }
                m = m.next;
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
        return r = t.type, l = Et(r, t.pendingProps), l = Et(r.type, l), wu(e, t, r, l, n);
      case 15:
        return ku(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Et(r, l), Rl(e, t), t.tag = 1, nt(r) ? (e = !0, vl(t)) : e = !1, Gn(t, n), fu(t, r, l), vo(t, r, l, n), ko(null, t, r, !0, e, n);
      case 19:
        return Tu(e, t, n);
      case 22:
        return Su(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function Ju(e, t) {
    return Ls(e, t);
  }
  function zf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, n, r) {
    return new zf(e, t, n, r);
  }
  function Ho(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Tf(e) {
    if (typeof e == "function") return Ho(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === de) return 11;
      if (e === Re) return 14;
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
      case ce:
        return Cn(n.children, l, i, t);
      case Ie:
        u = 8, l |= 8;
        break;
      case se:
        return e = xt(12, n, t, l | 2), e.elementType = se, e.lanes = i, e;
      case ie:
        return e = xt(13, n, t, l), e.elementType = ie, e.lanes = i, e;
      case ge:
        return e = xt(19, n, t, l), e.elementType = ge, e.lanes = i, e;
      case he:
        return Kl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            u = 10;
            break e;
          case K:
            u = 9;
            break e;
          case de:
            u = 11;
            break e;
          case Re:
            u = 14;
            break e;
          case X:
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
    return e = xt(22, e, r, t), e.elementType = he, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Uo(e, t, n) {
    return e = xt(6, e, null, t), e.lanes = n, e;
  }
  function Bo(e, t, n) {
    return t = xt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Pf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mi(0), this.expirationTimes = mi(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mi(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Wo(e, t, n, r, l, i, u, d, m) {
    return e = new Pf(e, t, n, d, m), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = xt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, no(i), e;
  }
  function Mf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: xe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function ec(e) {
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
      if (nt(n)) return za(e, n, t);
    }
    return t;
  }
  function tc(e, t, n, r, l, i, u, d, m) {
    return e = Wo(n, r, !0, e, l, i, u, d, m), e.context = ec(null), n = e.current, r = Je(), l = an(n), i = Ht(r, l), i.callback = t ?? null, rn(n, i, l), e.current.lanes = l, ar(e, l, r), it(e, r), e;
  }
  function Gl(e, t, n, r) {
    var l = t.current, i = Je(), u = an(l);
    return n = ec(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ht(i, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = rn(l, t, u), e !== null && (zt(e, l, u, i), El(e, l, u)), u;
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
  function nc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Vo(e, t) {
    nc(e, t), (e = e.alternate) && nc(e, t);
  }
  function Lf() {
    return null;
  }
  var rc = typeof reportError == "function" ? reportError : function(e) {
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
      }), t[bt] = null;
    }
  };
  function Xl(e) {
    this._internalRoot = e;
  }
  Xl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Os();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Yt.length && t !== 0 && t < Yt[n].priority; n++) ;
      Yt.splice(n, 0, e), n === 0 && Bs(e);
    }
  };
  function Ko(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function lc() {
  }
  function Df(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var i = r;
        r = function() {
          var _ = Yl(u);
          i.call(_);
        };
      }
      var u = tc(t, r, e, 0, null, !1, !1, "", lc);
      return e._reactRootContainer = u, e[bt] = u.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var d = r;
      r = function() {
        var _ = Yl(m);
        d.call(_);
      };
    }
    var m = Wo(e, 0, !1, null, null, !1, !1, "", lc);
    return e._reactRootContainer = m, e[bt] = m.current, Sr(e.nodeType === 8 ? e.parentNode : e), jn(function() {
      Gl(t, m, n, r);
    }), m;
  }
  function ql(e, t, n, r, l) {
    var i = n._reactRootContainer;
    if (i) {
      var u = i;
      if (typeof l == "function") {
        var d = l;
        l = function() {
          var m = Yl(u);
          d.call(m);
        };
      }
      Gl(t, u, e, l);
    } else u = Df(n, t, e, l, r);
    return Yl(u);
  }
  Fs = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = sr(t.pendingLanes);
          n !== 0 && (gi(t, n | 1), it(t, Ae()), (ve & 6) === 0 && (Jn = Ae() + 500, tn()));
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
  }, $s = function(e) {
    if (e.tag === 13) {
      var t = an(e), n = Ot(e, t);
      if (n !== null) {
        var r = Je();
        zt(n, e, t, r);
      }
      Vo(e, t);
    }
  }, Os = function() {
    return we;
  }, Hs = function(e, t) {
    var n = we;
    try {
      return we = e, t();
    } finally {
      we = n;
    }
  }, ui = function(e, t, n) {
    switch (t) {
      case "input":
        if (me(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = ml(r);
              if (!l) throw Error(s(90));
              Vt(r), me(r, l);
            }
          }
        }
        break;
      case "textarea":
        gs(e, n);
        break;
      case "select":
        t = n.value, t != null && Pn(e, !!n.multiple, t, !1);
    }
  }, Es = Fo, Cs = jn;
  var If = { usingClientEntryPoint: !1, Events: [Er, On, ml, js, Ns, Fo] }, $r = { findFiberByHostInstance: mn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Rf = { bundleType: $r.bundleType, version: $r.version, rendererPackageName: $r.rendererPackageName, rendererConfig: $r.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Se.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ps(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: $r.findFiberByHostInstance || Lf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Jl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Jl.isDisabled && Jl.supportsFiber) try {
      Xr = Jl.inject(Rf), Pt = Jl;
    } catch {
    }
  }
  return ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = If, ot.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ko(t)) throw Error(s(200));
    return Mf(e, t, null, n);
  }, ot.createRoot = function(e, t) {
    if (!Ko(e)) throw Error(s(299));
    var n = !1, r = "", l = rc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Wo(e, 1, !1, null, null, n, !1, r, l), e[bt] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Qo(t);
  }, ot.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = Ps(t), e = e === null ? null : e.stateNode, e;
  }, ot.flushSync = function(e) {
    return jn(e);
  }, ot.hydrate = function(e, t, n) {
    if (!Zl(t)) throw Error(s(200));
    return ql(null, e, t, !0, n);
  }, ot.hydrateRoot = function(e, t, n) {
    if (!Ko(e)) throw Error(s(405));
    var r = n != null && n.hydratedSources || null, l = !1, i = "", u = rc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = tc(t, null, e, 1, n ?? null, l, !1, i, u), e[bt] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
        e._reactRootContainer = null, e[bt] = null;
      });
    }), !0) : !1;
  }, ot.unstable_batchedUpdates = Fo, ot.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Zl(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return ql(e, t, n, !1, r);
  }, ot.version = "18.3.1-next-f1338f8080-20240426", ot;
}
var fc;
function Vf() {
  if (fc) return Xo.exports;
  fc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (c) {
        console.error(c);
      }
  }
  return a(), Xo.exports = Wf(), Xo.exports;
}
var pc;
function Qf() {
  if (pc) return ei;
  pc = 1;
  var a = Vf();
  return ei.createRoot = a.createRoot, ei.hydrateRoot = a.hydrateRoot, ei;
}
var Kf = Qf();
const Gf = ':host{--fc-text: var(--primary-text-color, #2b1e15);--fc-muted: var(--secondary-text-color, #786350);--fc-accent: var(--faith-accent, #86601d);--fc-ink: var(--faith-accent-ink, color-mix(in srgb, var(--fc-accent) 65%, var(--fc-text)));--fc-line: var(--divider-color, rgba(0,0,0,.12));--fc-bg2: var(--secondary-background-color, rgba(0,0,0,.04));--fc-ok: var(--success-color, #43a047);--fc-err: var(--error-color, #db4437);--fc-soft: color-mix(in srgb, var(--fc-accent) 14%, transparent);display:block;--fc-hex: polygon(50% 0, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%);--fc-serif: var(--faith-serif, "Fraunces Variable", Georgia, "Iowan Old Style", serif)}*{box-sizing:border-box}ha-card{padding:16px;color:var(--fc-text)}.head{display:flex;align-items:center;gap:10px;margin-bottom:12px}.head h2{margin:0;font-size:1.25rem;font-weight:600;line-height:1.2}.head .sub{color:var(--fc-muted);font-size:.85rem}.head .right{margin-left:auto;display:flex;gap:6px;align-items:center}.eyebrow{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:var(--fc-muted)}.hello{font-family:var(--fc-serif);margin:2px 0 14px;font-size:1.6rem;font-weight:600;line-height:1.15}.hello em{color:var(--fc-ink);font-style:italic}.section{padding:12px 0;border-top:1px solid var(--fc-line)}.section:first-of-type{border-top:0;padding-top:0}.section h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1rem;font-weight:600}.section h3 ha-icon{--mdc-icon-size: 20px;color:var(--fc-ink)}.count{background:var(--fc-bg2);color:var(--fc-muted);border-radius:999px;padding:0 8px;font-size:.8rem;font-weight:500}ul{list-style:none;margin:0;padding:0}.row{display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--fc-line)}.row:last-child{border-bottom:0}.time{min-width:70px;color:var(--fc-muted);font-variant-numeric:tabular-nums}.grow{flex:1;min-width:0}.meta{color:var(--fc-muted);font-size:.85rem}.label{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--fc-muted)}.check{width:18px;height:18px;border-radius:50%;border:2px solid var(--fc-line);flex:none}.check.done{background:var(--fc-ok);border-color:var(--fc-ok)}button.tick{display:grid;place-items:center;min-width:44px;min-height:44px;padding:0;margin:-10px 0 -10px -12px;background:transparent;border:0}button.tick .check{border-color:var(--fc-muted)}.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px}.tile{background:var(--fc-bg2);border-radius:12px;padding:10px 12px}.tile .v{font-size:1.15rem;font-weight:600;text-transform:capitalize}.empty{color:var(--fc-muted);padding:4px 0}.err{color:var(--fc-err)}button{font:inherit;color:inherit;cursor:pointer;white-space:nowrap;border:1px solid var(--fc-line);background:var(--fc-bg2);border-radius:10px;padding:8px 14px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}button.primary{background:var(--fc-accent);border-color:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}button.ghost{background:transparent;border-color:transparent;color:var(--fc-muted)}button:disabled{opacity:.5;cursor:default}.btns{display:flex;gap:6px;flex-wrap:wrap}input{font:inherit;color:var(--fc-text);background:var(--fc-bg2);border:1px solid var(--fc-line);border-radius:10px;padding:8px 12px;min-height:44px;width:100%}input:focus{outline:2px solid var(--fc-accent);outline-offset:-1px}.avatar{display:inline-grid;place-items:center;color:#fff;font-weight:600;flex:none;clip-path:var(--fc-hex)}.hexring{display:inline-grid;place-items:center;padding:3px;background:var(--fc-accent);clip-path:var(--fc-hex);flex:none}.people{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.person{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;border:1px solid var(--fc-line);background:transparent;font-weight:600}.person.suggested{border:2px solid var(--fc-accent)}.pin{display:flex;flex-direction:column;align-items:center;gap:12px}.dots{display:flex;gap:10px}.dots span{width:13px;height:13px;border-radius:50%;border:2px solid var(--fc-muted)}.dots span.on{background:var(--fc-accent);border-color:var(--fc-accent)}.keys{display:grid;grid-template-columns:repeat(3,68px);gap:8px}.keys button{height:58px;font-size:1.35rem;border-radius:14px}.chat{display:flex;flex-direction:column;gap:10px;max-height:var(--faith-chat-height, 420px);overflow-y:auto;padding:2px}.msg{max-width:88%;padding:9px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.4}.msg.me{align-self:flex-end;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);border-bottom-right-radius:4px}.msg.faith{align-self:flex-start;background:var(--fc-bg2);border-bottom-left-radius:4px}.photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;width:100%}.photos a{position:relative;display:block;aspect-ratio:1;border-radius:10px;overflow:hidden;background:var(--fc-line)}.photos img,.photos .ph{width:100%;height:100%;object-fit:cover;display:block}.photos .vid{position:absolute;left:4px;bottom:4px;font-size:.7rem;padding:0 6px;border-radius:999px;background:#0009;color:#fff}.photos a:focus-visible{outline:2px solid var(--fc-accent);outline-offset:2px}.chips{display:flex;gap:4px;flex-wrap:wrap}.chip{font-size:.75rem;color:var(--fc-muted);border:1px solid var(--fc-line);border-radius:999px;padding:1px 8px}.ask{display:flex;gap:6px;margin-top:10px;align-items:center}.ask button{min-width:44px;min-height:44px;padding:8px 10px}.attached{display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--fc-muted);font-size:.9rem}.attached img{width:56px;height:56px;object-fit:cover;border-radius:10px}.attached button{margin-left:auto;min-width:44px;min-height:44px}.rec{background:var(--fc-err)!important;color:#fff!important;border-color:var(--fc-err)!important}.box{border:1px solid var(--fc-accent);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.box.wait{border-style:dashed}.big{font-size:2.6rem;font-weight:700;line-height:1}.pill{background:var(--fc-soft);color:var(--fc-ink);border-radius:999px;padding:2px 10px;font-weight:600;font-size:.85rem;white-space:nowrap}.toast{color:var(--fc-muted);font-size:.85rem}.toast:empty,.err:empty{display:none}.apps{display:flex;gap:8px;flex-wrap:wrap}.apps a{text-decoration:none;color:inherit;display:flex;align-items:center;gap:8px;border:1px solid var(--fc-line);border-radius:12px;padding:6px 12px 6px 8px;min-height:44px}.emblem{flex:none;margin:-6px -2px -6px -6px}.mine{display:flex;align-items:center;gap:16px}.honey{display:grid;place-items:center;align-content:center;width:104px;height:112px;flex:none;clip-path:var(--fc-hex);background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 70%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.honey .label{color:inherit;opacity:.85}ha-card.hub{position:relative;overflow:hidden;padding:22px 22px 18px;background:radial-gradient(90% 60% at 50% 45%,color-mix(in srgb,var(--fc-accent) 14%,transparent),transparent 70%),var(--ha-card-background, var(--card-background-color, transparent))}.hub-top{display:flex;align-items:flex-start;gap:12px}.hub-top .right{margin-left:auto;display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.clock{font-family:var(--fc-serif);font-size:3.2rem;font-weight:600;line-height:1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.hub-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;margin:8px 0 10px}.hub-mid .hello{margin:0}button.orb{background:none;border:0;padding:0;min-height:0;border-radius:50%;margin:-8px 0}button.orb:focus-visible{outline:2px solid var(--fc-accent);outline-offset:-12px}button.orb:disabled{opacity:1}.hint{font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;color:var(--fc-accent);font-weight:600}.heard{color:var(--fc-muted);font-style:italic}.reply{font-family:var(--fc-serif);font-size:1.3rem;line-height:1.4;max-width:34em;white-space:pre-wrap}.hub-mid .box{text-align:left;width:min(100%,30em)}.faces{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid var(--fc-line)}button.face{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:4px;min-height:0;font-weight:600;font-size:.9rem}.overlay{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:16px;background:var(--ha-card-background, var(--card-background-color, #241a13))}.md-list{list-style:disc;margin:2px 0 4px;padding-left:1.3em;text-align:left}.md-list li{margin:1px 0}.msg .md-line:last-child,.reply .md-line:last-child{white-space:normal}code{font-family:ui-monospace,monospace;font-size:.9em;background:var(--fc-bg2);border-radius:5px;padding:0 4px}.cardbal{display:flex;align-items:center;gap:6px;margin-top:8px}.cardbal ha-icon{--mdc-icon-size: 18px;color:var(--fc-accent)}input[type=checkbox]{accent-color:var(--fc-accent);width:20px;min-height:20px;height:20px;padding:0}ha-card.wall{container-type:inline-size;position:relative;overflow:hidden;padding:22px 24px 20px;display:flex;flex-direction:column;gap:14px;--fc-card: var(--ha-card-background, var(--card-background-color, #fcf8f1))}.wall-top{display:flex;align-items:center;gap:18px 28px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--fc-line)}.wall-top .title{flex:1;min-width:220px}.today-big{font-family:var(--fc-serif);font-size:clamp(1.6rem,3.4cqi,2.6rem);font-weight:600;line-height:1.1;margin-top:4px}.today-big em{color:var(--fc-ink);font-style:italic}.wall .clock{font-size:clamp(2.4rem,5.4cqi,4.2rem)}.weather{display:flex;align-items:center;gap:10px}.weather ha-icon{--mdc-icon-size: 40px;color:var(--fc-accent)}.weather .deg{font-family:var(--fc-serif);font-size:2.2rem;font-weight:600;line-height:1}.weather .cond{color:var(--fc-muted);font-size:.85rem;line-height:1.3;text-transform:capitalize}.wall-bar{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.wall-bar .nav{display:flex;align-items:center;gap:6px}.wall-bar .nav>button{min-width:44px;padding:8px 10px}.wall-bar .range{font-family:var(--fc-serif);font-size:1.35rem;font-weight:600;margin:0 0 0 8px;white-space:nowrap}.seg{display:inline-flex;border:1px solid var(--fc-line);border-radius:12px;padding:3px;background:var(--fc-bg2)}.seg button{border:0;background:transparent;border-radius:9px;min-height:40px;padding:6px 14px;color:var(--fc-muted);font-weight:600}.seg button[aria-pressed=true]{background:var(--fc-card);color:var(--fc-text);box-shadow:0 1px 2px #0000001f,inset 0 -2px 0 var(--fc-accent)}.who-filter{display:flex;gap:6px;flex-wrap:wrap;flex:1;justify-content:flex-end}.pchip{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:4px 14px 4px 5px;background:transparent;font-weight:600}.pchip:first-child{padding-left:14px}.pchip[aria-pressed=true]{background:var(--fc-soft);border-color:var(--fc-accent);color:var(--fc-ink)}button.add{display:inline-flex;align-items:center;gap:6px;font-weight:700;padding-inline:16px 18px}.signed{display:flex;align-items:center;gap:8px}.wall-body{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px;align-items:start}@container (max-width: 980px){.wall-body{grid-template-columns:1fr}.rail{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.who-filter{justify-content:flex-start}}.ev{--c: var(--fc-accent);display:flex;align-items:baseline;gap:6px;width:100%;text-align:left;white-space:normal;min-height:0;padding:7px 8px 7px 10px;border-radius:9px;font-size:clamp(.86rem,1.05cqi,1.05rem);line-height:1.25;border:0;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 16%,var(--fc-card));color:var(--fc-text)}.ev.allday{background:color-mix(in srgb,var(--c) 72%,var(--fc-card));color:#fffaf0;border-left-color:transparent;font-weight:600;text-shadow:0 1px 1px rgba(0,0,0,.2)}.ev .t{font-weight:700;font-variant-numeric:tabular-nums;color:color-mix(in srgb,var(--c) 55%,var(--fc-text));flex:none;font-size:.82em}.ev .n{flex:1;min-width:0;overflow-wrap:anywhere}.ev .who{display:inline-flex;flex:none}.ev .who .avatar{margin-left:-4px;font-size:8px!important}.ev:hover{filter:brightness(1.04)}.week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card);min-height:var(--faith-wall-height, max(420px, calc(100vh - 260px) ))}.week .col{display:flex;flex-direction:column;border-left:1px solid var(--fc-line);min-width:0}.week .col:first-child{border-left:0}.week .col.today{background:color-mix(in srgb,var(--fc-accent) 7%,transparent)}.week .col.past .evs{opacity:.62}.dhead{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;border-radius:0;background:transparent;padding:10px 4px 8px;border-bottom:1px solid var(--fc-line)}.dhead .wd{font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600}.dhead .dn{font-family:var(--fc-serif);font-size:1.6rem;font-weight:600;line-height:1;width:44px;height:44px;display:grid;place-items:center}.col.today .dn{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.col.today .wd{color:var(--fc-ink)}.week .evs{display:flex;flex-direction:column;gap:5px;padding:8px 6px;flex:1}.free{color:var(--fc-muted);font-size:.8rem;font-style:italic;text-align:center;padding-top:6px;opacity:.7}.week .meal{display:flex;align-items:center;gap:5px;padding:7px 8px;border-top:1px dashed var(--fc-line);font-size:.8rem;color:var(--fc-muted)}.week .meal span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.week .meal ha-icon,.mealbar ha-icon{--mdc-icon-size: 16px;color:var(--fc-accent);flex:none}@container (max-width: 700px){.week{grid-template-columns:1fr;min-height:0}.dcol{min-height:0}.week .col{display:grid;grid-template-columns:64px 1fr;border-left:0;border-top:1px solid var(--fc-line)}.week .col:first-child{border-top:0}.week .dhead{border-bottom:0;border-right:1px solid var(--fc-line)}.week .meal{grid-column:2;border-top:0;padding-top:0}.free{text-align:left}}.dcols{display:grid;grid-template-columns:repeat(var(--n),minmax(180px,1fr));gap:10px;overflow-x:auto}.dcol{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;min-height:var(--faith-wall-height, max(260px, calc(100vh - 330px) ))}.dcol h3{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:1rem}.dcol .ev{font-size:1rem;padding:9px 10px 9px 12px}.fam{width:30px;height:30px;clip-path:var(--fc-hex);background:repeating-linear-gradient(135deg,var(--fc-accent) 0 4px,color-mix(in srgb,var(--fc-accent) 55%,var(--fc-card)) 4px 8px);display:inline-block;flex:none}.ring .fam{width:38px;height:38px}.mealbar{display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px 14px;border:1px dashed var(--fc-line);border-radius:12px}.mealbar .what{font-family:var(--fc-serif);font-size:1.1rem}.big-empty{padding:30px;text-align:center;font-size:1.05rem}.month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid var(--fc-line);border-radius:16px;overflow:hidden;background:var(--fc-card)}.mhead{padding:8px 6px;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--fc-muted);font-weight:600;text-align:center;border-bottom:1px solid var(--fc-line)}.mday{display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:var(--faith-wall-month-row, max(92px, calc((100vh - 300px) / 6)));padding:5px 6px;border:0;border-radius:0;border-top:1px solid var(--fc-line);border-left:1px solid var(--fc-line);background:transparent;text-align:left;white-space:normal;overflow:hidden}.mday:nth-child(7n+8){border-left:0}.mday.other{opacity:.45}.mday .num{font-family:var(--fc-serif);font-weight:600;font-size:1.05rem;width:30px;height:30px;display:grid;place-items:center}.mday.today .num{background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0);clip-path:var(--fc-hex)}.mev{--c: var(--fc-accent);font-size:.74rem;line-height:1.2;padding:2px 5px;border-radius:5px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border-left:3px solid var(--c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mday .more{font-size:.72rem;color:var(--fc-muted);padding-left:4px}@container (max-width: 700px){.mday{min-height:58px!important}.mev{font-size:0;padding:0;height:6px;border-radius:3px;border-left:0;background:var(--c)}.mday .more{font-size:.65rem}}.rail{display:flex;flex-direction:column;gap:12px}.rcard{background:var(--fc-card);border:1px solid var(--fc-line);border-radius:16px;padding:14px 16px}.rcard .eyebrow{margin-bottom:8px}.rcard.dinner{background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 16%,var(--fc-card)),var(--fc-card))}.big-line{display:flex;align-items:center;gap:10px;font-family:var(--fc-serif);font-size:1.3rem;font-weight:600;line-height:1.2}.big-line ha-icon{--mdc-icon-size: 22px;color:var(--fc-accent);flex:none}button.next{--c: var(--fc-accent);width:100%;text-align:left;white-space:normal;border:0;border-left:4px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 14%,var(--fc-card));font-family:var(--fc-serif);font-size:1.15rem;font-weight:600}.chores li{display:flex;align-items:center;gap:10px;padding:6px 0}.chores .nm{font-weight:600}.chores .left{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ring{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center}.ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.ring circle{fill:none;stroke-width:4;stroke-linecap:round;transition:stroke-dasharray .6s ease}.ring circle.track{stroke:var(--fc-line)}.ring .in{display:grid;place-items:center}.coin{display:grid;place-items:center;align-content:center;width:46px;height:50px;flex:none;clip-path:var(--fc-hex);font-weight:800;font-size:1.05rem;line-height:1;background:linear-gradient(160deg,color-mix(in srgb,var(--fc-accent) 60%,#fff),var(--fc-accent));color:var(--faith-accent-text, #fffaf0)}.coin small{font-size:.55rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85}.counts li{display:flex;align-items:center;gap:12px;padding:5px 0}.counts .days{--c: var(--fc-accent);display:grid;place-items:center;align-content:center;min-width:52px;height:52px;border-radius:12px;background:color-mix(in srgb,var(--c) 18%,var(--fc-card));border:1px solid color-mix(in srgb,var(--c) 40%,transparent);font-family:var(--fc-serif);font-weight:700;font-size:1.35rem;line-height:1;color:color-mix(in srgb,var(--c) 65%,var(--fc-text))}.counts .days small{font-family:inherit;font-size:.6rem;letter-spacing:.1em;text-transform:uppercase;font-weight:600}.wall-sheet{background:color-mix(in srgb,#000 40%,transparent);z-index:5}.sheet{--c: var(--fc-accent);position:relative;width:min(100%,520px);background:var(--fc-card);border-radius:20px;padding:22px 22px 18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px #00000059;overflow:hidden}.sheet .bar{position:absolute;left:0;top:0;right:0;height:6px;background:var(--c)}.sheet h2{font-family:var(--fc-serif);margin:4px 0;font-size:1.6rem;line-height:1.15}.sheet .row{border:0;padding:2px 0}.sheet .row ha-icon{--mdc-icon-size: 20px;color:var(--fc-muted)}.sheet>button.primary{align-self:flex-end;margin-top:6px}.wholine{display:inline-flex;align-items:center;gap:6px;margin-right:12px;font-weight:600}.add-sheet .answer{min-height:1.4em;font-family:var(--fc-serif);font-size:1.1rem;white-space:pre-wrap}.add-sheet .answer .md-line:last-child{white-space:normal}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.row-between{display:flex;align-items:center;justify-content:space-between;gap:8px}.rcard button.small{min-height:44px;padding:4px 10px;font-size:.8rem;letter-spacing:0;text-transform:none;display:inline-flex;align-items:center;gap:4px}.rcard button.small ha-icon{--mdc-icon-size: 18px}.stickies{display:flex;flex-direction:column;gap:8px}.stickies li{--c: var(--fc-accent);display:flex;align-items:center;gap:6px;padding:8px 4px 8px 12px;border-radius:4px 12px 12px 4px;background:color-mix(in srgb,var(--c) 16%,var(--fc-card));border-left:4px solid var(--c);font-family:var(--fc-serif);font-size:1.02rem;line-height:1.25;transform:rotate(-.4deg)}.stickies li:nth-child(2n){transform:rotate(.5deg)}.stickies .meta{font-family:inherit;font-size:.78rem}.stickies .tick{min-width:44px;min-height:44px;padding:0;flex:none}.fld{display:flex;flex-direction:column;gap:6px;font-weight:600}.fld input{font-weight:400}.zone-screen,.photo-screen{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center}.zone-screen{--c: var(--fc-accent);background:radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,var(--fc-card)),var(--fc-card) 70%);padding:24px}.zone-screen h2{font-family:var(--fc-serif);font-size:clamp(1.8rem,4.5cqi,3.2rem);margin:0;line-height:1.1}.zone-ring{position:relative;width:min(60cqi,46vh,340px);aspect-ratio:1;display:grid;place-items:center}.zone-ring svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}.zone-ring circle{fill:none;stroke-width:14;stroke-linecap:round;transition:stroke-dasharray 1s linear}.zone-ring circle.track{stroke:var(--fc-line)}.zone-time{font-family:var(--fc-serif);font-weight:700;font-size:clamp(2.6rem,9cqi,5.4rem);font-variant-numeric:tabular-nums}.zone-screen .btns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}button.big{font-size:1.2rem;padding:14px 28px;display:inline-flex;align-items:center;gap:8px}.photo-screen{background:#120c08;color:#fbf3e6;cursor:pointer}.photo-screen img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:contain;animation:faith-fade 1.2s ease}.photo-over{position:absolute;left:24px;bottom:22px;text-align:left;text-shadow:0 2px 12px rgba(0,0,0,.7);display:flex;flex-direction:column;gap:2px}.photo-over .clock{font-family:var(--fc-serif);font-size:clamp(2.6rem,7cqi,5rem);font-weight:600;line-height:1}.photo-over .date{font-family:var(--fc-serif);font-size:1.3rem}.photo-over .nextline{font-weight:600;margin-top:6px}.photo-over .meta{color:#fbf3e6cc}.photo-screen .wake{position:absolute;right:18px;bottom:18px;color:#fbf3e6;border-color:#fbf3e666;background:#00000059}@keyframes faith-fade{0%{opacity:0}to{opacity:1}}@media(prefers-reduced-motion:reduce){.ring circle,.zone-ring circle{transition:none}.photo-screen img{animation:none}.stickies li{transform:none}}.zone-sheet .who-filter{margin-left:0;justify-content:flex-start;flex-wrap:wrap}.pair{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:420px;margin:24px auto;padding:32px 28px;text-align:center;border-radius:22px;background:var(--fc-bg2, rgba(127,127,127,.08))}.pair h2{margin:0;font-size:1.6rem;font-weight:600;letter-spacing:-.01em}.pair-icon{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;font-size:1.8rem;background:var(--fc-accent);color:var(--faith-accent-text, #fffaf0)}.pair-sub{margin:0;color:var(--fc-muted);font-size:1rem}.pair-boxes{position:relative;display:flex;gap:10px;margin:6px 0;cursor:text}.pair-boxes span{width:44px;height:56px;border-radius:12px;display:grid;place-items:center;font-size:1.6rem;font-weight:600;background:var(--card-background-color, rgba(255,255,255,.06));border:1.5px solid var(--fc-line);transition:border-color .15s}.pair-boxes span.on{border-color:var(--fc-text)}.pair-boxes span.next{border-color:var(--fc-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fc-accent) 25%,transparent)}.pair-boxes input{position:absolute;top:0;right:0;bottom:0;left:0;opacity:0;width:100%;height:100%;font-size:16px}.pair-go{width:100%;max-width:300px;height:48px;border-radius:999px;font-size:1.05rem;font-weight:600}.pair-hint{margin:0;color:var(--fc-muted);font-size:.85rem}.pair-err{color:var(--error-color, #b84838);font-size:.9rem}.talk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px 12px;cursor:pointer;-webkit-tap-highlight-color:transparent}.talk:active{transform:scale(.97)}.talk-quote{font-size:.82rem;color:var(--fc-muted);font-style:italic;text-align:center;line-height:1.3}.pair-icon{background:none!important;width:auto!important;height:auto!important}', rs = (a) => `faith.hub.${a}`, zc = (a) => {
  if (a)
    try {
      return localStorage.getItem(rs(a)) || void 0;
    } catch {
      return;
    }
};
function as(a, c) {
  try {
    c ? localStorage.setItem(rs(a), c) : localStorage.removeItem(rs(a));
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const Tc = (a) => `faith.device.${a}`, Yf = (a) => {
  if (a)
    try {
      return localStorage.getItem(Tc(a)) || void 0;
    } catch {
      return;
    }
};
function Xf(a, c) {
  try {
    localStorage.setItem(Tc(a), c);
  } catch {
  }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen: a } }));
}
const ls = "faith-data-changed", Zf = "sensor.house_data_changed";
let Jo;
function qf(a) {
  var x, h;
  const c = (h = (x = a.states) == null ? void 0 : x[Zf]) == null ? void 0 : h.state;
  if (!c || c === "unavailable" || c === Jo) return;
  const s = Jo === void 0;
  Jo = c, s || window.dispatchEvent(new Event(ls));
}
function Jf(a, c) {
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
      const p = zc(c.screen), w = Yf(c.screen);
      try {
        return await h.callWS({ type: "faith/call", path: s, body: { ...x, ...c.screen ? { screen: c.screen } : {}, ...p ? { hub_session: p } : {}, ...w ? { device_token: w } : {} } });
      } catch (S) {
        throw new Error((S == null ? void 0 : S.message) || (S == null ? void 0 : S.code) || "FAITH didn't answer.");
      }
    }
  };
}
const Ur = (1 + Math.sqrt(5)) / 2, dt = Math.PI * 2, is = (() => {
  const a = Math.hypot(1, Ur), c = [];
  for (const s of [-1, 1]) for (const x of [-Ur, Ur]) c.push([0, s / a, x / a], [s / a, x / a, 0], [x / a, 0, s / a]);
  return c;
})(), ep = (a, c) => (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2 + (a[2] - c[2]) ** 2, tp = 4 / (1 + Ur * Ur), us = [];
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) Math.abs(ep(is[a], is[c]) - tp) < 0.01 && us.push([a, c]);
const Pc = [], es = (a, c) => us.some(([s, x]) => s === a && x === c || s === c && x === a);
for (let a = 0; a < 12; a++) for (let c = a + 1; c < 12; c++) for (let s = c + 1; s < 12; s++) es(a, c) && es(c, s) && es(a, s) && Pc.push([a, c, s]);
const Br = 7, fn = (a) => {
  const c = Math.sin(a * 127.1 + 311.7) * 43758.5453;
  return c - Math.floor(c);
}, hc = Array.from({ length: Br }, (a, c) => ({
  a: [0, 1, 2].map((s) => 0.3 + 0.16 * fn(c * 9 + s)),
  w: [0, 1, 2].map((s) => 0.22 + 0.3 * fn(c * 9 + s + 3)),
  p: [0, 1, 2].map((s) => dt * fn(c * 9 + s + 6)),
  flap: dt * fn(c * 3 + 100)
})), Mc = -1, Wr = [];
for (let a = 0; a < Br; a++) Wr.push({ a: Mc, b: a, kind: "core", seed: fn(a + 40) });
for (let a = 0; a < Br; a++) Wr.push({ a, b: (a + 1) % Br, kind: "bee", seed: fn(a + 60) });
for (const [a, c] of [[0, 3], [2, 5], [4, 6]]) Wr.push({ a, b: c, kind: "bee", seed: fn(a * 7 + c) });
for (const [a, c] of [[1, 0], [3, 7], [5, 10]]) Wr.push({ a, b: c, kind: "shell", seed: fn(a + c * 3) });
const np = [
  { r: 1.34, tiltX: 1.12, tiltZ: 0.38, precess: 0.21, phase: 0, width: 0.024, ticks: 36 },
  { r: 1.5, tiltX: 1.38, tiltZ: -0.62, precess: -0.15, phase: Math.PI / 2, width: 0.016, ticks: 0 }
], mc = ([a, c, s], x) => {
  const h = Math.cos(x), p = Math.sin(x);
  return [a, c * h - s * p, c * p + s * h];
}, gc = ([a, c, s], x) => {
  const h = Math.cos(x), p = Math.sin(x);
  return [a * h + s * p, c, -a * p + s * h];
}, vc = ([a, c, s], x) => {
  const h = Math.cos(x), p = Math.sin(x);
  return [a * h - c * p, a * p + c * h, s];
}, rp = {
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
}, ze = (a, c) => `rgba(${a[0]},${a[1]},${a[2]},${Math.max(0, Math.min(1, c))})`, ti = {
  idle: { spin: 0.16, bees: 1, rings: 1, sparks: 0.3, glow: 0.45, gather: 0 },
  listening: { spin: 0.1, bees: 0.7, rings: 0.6, sparks: 0.2, glow: 0.6, gather: 0.3 },
  thinking: { spin: 0.55, bees: 1.9, rings: 3.2, sparks: 1, glow: 0.8, gather: 0.1 },
  speaking: { spin: 0.22, bees: 1.2, rings: 1.4, sparks: 0.55, glow: 0.55, gather: 0 }
};
class lp {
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
    const { ctx: c, w: s, h: x } = this, h = rp[this.opts.tone], p = s / 2, w = x / 2, S = Math.min(s, x) / 2 / 1.86, g = 5, E = this.level(), j = this.acc.spin, M = 0.38 + 0.12 * Math.sin(this.t * 0.31), I = 0.08 * Math.sin(this.t * 0.23), v = (C) => mc(vc(gc(C, j), I), M), A = (C) => {
      const P = g / (g - C[2]);
      return { x: p + C[0] * S * P, y: w - C[1] * S * P, z: C[2], s: P };
    }, H = (C) => (C + 1) / 2;
    c.clearRect(0, 0, s, x);
    const W = this.cur.glow + E * 0.5, ue = c.createRadialGradient(p, w, 0, p, w, S * 1.6);
    ue.addColorStop(0, ze(h.glow, 0.26 * W)), ue.addColorStop(0.45, ze(h.glow, 0.1 * W)), ue.addColorStop(1, ze(h.glow, 0)), c.fillStyle = ue, c.fillRect(0, 0, s, x);
    const ke = [], Te = [], Se = [];
    np.forEach((C, P) => {
      const f = C.phase + this.acc.rings * C.precess, T = (q, oe = C.r) => gc(vc(mc([Math.cos(q) * oe, 0, Math.sin(q) * oe], C.tiltX), C.tiltZ), f), U = 96, J = [];
      let ne = A(T(0));
      for (let q = 1; q <= U; q++) {
        const oe = T(q / U * dt), Ee = A(oe);
        J.push({ a: ne, b: Ee, z: (ne.z + Ee.z) / 2, wd: C.width }), ne = Ee;
      }
      ke.push(J);
      const re = [], fe = this.acc.rings * 0.35 * (P ? -1 : 1);
      for (let q = 0; q < C.ticks; q++) {
        const oe = q / C.ticks * dt + fe, Ee = q % 3 === 0 ? 0.07 : 0.035, et = A(T(oe, C.r - Ee)), Vt = A(T(oe, C.r + Ee));
        re.push({ a: et, b: Vt, z: (et.z + Vt.z) / 2 });
      }
      if (Te.push(re), P === 0) for (const q of [0, Math.PI]) Se.push(A(T(fe * 1.6 + q)));
      else Se.push(A(T(-fe * 1.2 + 1)));
    });
    const Pe = (C) => {
      c.lineCap = "round", ke.forEach((P) => {
        for (const f of P) {
          if (f.z >= 0 !== C) continue;
          const T = H(f.z);
          c.strokeStyle = `rgb(${h.ringLo.map((U, J) => Math.round(U + (h.ringHi[J] - U) * T)).join(",")})`, c.globalAlpha = C ? 1 : 0.55, c.lineWidth = Math.max(this.dpr * 1.2, S * f.wd * f.a.s), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke();
        }
      }), c.lineWidth = S * 8e-3;
      for (const P of Te) for (const f of P)
        f.z >= 0 === C && (c.strokeStyle = ze(h.ringHi, (C ? 0.9 : 0.35) * (0.4 + 0.6 * H(f.z))), c.beginPath(), c.moveTo(f.a.x, f.a.y), c.lineTo(f.b.x, f.b.y), c.stroke());
      for (const P of Se) {
        if (P.z >= 0 !== C) continue;
        c.globalAlpha = C ? 1 : 0.5;
        const f = S * 0.034 * P.s, T = c.createRadialGradient(P.x - f * 0.3, P.y - f * 0.3, f * 0.1, P.x, P.y, f);
        T.addColorStop(0, ze(h.spark, 1)), T.addColorStop(1, ze(h.ringLo, 1)), c.fillStyle = T, c.beginPath(), c.arc(P.x, P.y, f, 0, dt), c.fill();
      }
      c.globalAlpha = 1;
    };
    Pe(!1);
    const xe = is.map(v), ce = xe.map(A), Ie = (C) => {
      for (const [P, f] of us) {
        const T = (xe[P][2] + xe[f][2]) / 2;
        T >= -0.05 === C && (c.strokeStyle = C ? ze(h.edge, 0.55 + 0.45 * H(T)) : ze(h.edgeBack, this.opts.tone === "light" ? 0.45 : 0.32), c.lineWidth = Math.max(this.dpr * (C ? 1 : 0.6), S * (C ? 0.013 : 8e-3)), c.beginPath(), c.moveTo(ce[P].x, ce[P].y), c.lineTo(ce[f].x, ce[f].y), c.stroke());
      }
    };
    Ie(!1);
    const se = 1 - this.cur.gather, Z = hc.map((C) => {
      const P = (U) => [C.a[0] * Math.sin(C.w[0] * U + C.p[0]) * se, C.a[1] * Math.sin(C.w[1] * U + C.p[1]) * se, C.a[2] * Math.cos(C.w[2] * U + C.p[2]) * se], f = v(P(this.acc.bees)), T = A(v(P(this.acc.bees + 0.05)));
      return { v: f, p: A(f), next: T };
    }), K = A([0, 0, 0]), de = (C, P, f) => f === "a" && C === Mc ? K : P === "shell" && f === "b" ? ce[C] : Z[C].p, ie = Wr.map((C) => ({ l: C, A: de(C.a, C.kind, "a"), B: de(C.b, C.kind, "b") })), ge = (C, P) => {
      const f = Math.hypot(P.x - C.x, P.y - C.y);
      return { mx: (C.x + P.x) / 2, my: (C.y + P.y) / 2 + f * 0.12 };
    };
    c.lineCap = "round";
    for (const { l: C, A: P, B: f } of ie) {
      const { mx: T, my: U } = ge(P, f), J = (P.z + f.z) / 2;
      c.strokeStyle = ze(h.thread, (C.kind === "core" ? 0.6 : C.kind === "shell" ? 0.35 : 0.5) * (0.5 + 0.5 * H(J))), c.lineWidth = Math.max(this.dpr * 0.6, S * (C.kind === "core" ? 9e-3 : 65e-4)), c.beginPath(), c.moveTo(P.x, P.y), c.quadraticCurveTo(T, U, f.x, f.y), c.stroke();
    }
    for (const { l: C, A: P, B: f } of ie) {
      if (C.kind === "shell") continue;
      const T = this.cur.sparks;
      if (C.seed > T + 0.15) continue;
      const U = (this.acc.sparks * (0.6 + C.seed) + C.seed * 7) % 1, { mx: J, my: ne } = ge(P, f), re = 1 - U, fe = re * re * P.x + 2 * re * U * J + U * U * f.x, q = re * re * P.y + 2 * re * U * ne + U * U * f.y, oe = S * 0.018 * (0.6 + T * 0.6), Ee = Math.sin(U * Math.PI), et = c.createRadialGradient(fe, q, 0, fe, q, oe * 2.4);
      et.addColorStop(0, ze(h.spark, 0.95 * Ee)), et.addColorStop(1, ze(h.spark, 0)), c.fillStyle = et, c.beginPath(), c.arc(fe, q, oe * 2.4, 0, dt), c.fill();
    }
    const Re = S * (0.085 + 0.035 * E + 0.01 * Math.sin(this.t * 2)), X = c.createRadialGradient(K.x, K.y, 0, K.x, K.y, Re * 3.2);
    X.addColorStop(0, ze(h.core, 0.55 * W)), X.addColorStop(1, ze(h.core, 0)), c.fillStyle = X, c.beginPath(), c.arc(K.x, K.y, Re * 3.2, 0, dt), c.fill(), this.hex(K.x, K.y, Re, this.acc.spin * 0.5, h);
    const he = Z.map((C, P) => P).sort((C, P) => Z[C].v[2] - Z[P].v[2]);
    for (const C of he) {
      const P = Z[C];
      let T = Math.atan2(P.next.y - P.p.y, P.next.x - P.p.x) - this.heading[C];
      T = ((T + Math.PI) % dt + dt) % dt - Math.PI, this.heading[C] += this.opts.still ? T : T * 0.15;
      const U = 0.35 + 0.65 * Math.abs(Math.sin(this.t * 26 + hc[C].flap));
      this.bee(P.p.x, P.p.y, S * 0.15 * P.p.s, this.heading[C], U, 0.55 + 0.45 * H(P.v[2]), h);
    }
    const $ = [-0.4, 0.6, 0.7];
    for (const [C, P, f] of Pc) {
      const T = xe[C], U = xe[P], J = xe[f], ne = [(T[0] + U[0] + J[0]) / 3, (T[1] + U[1] + J[1]) / 3, (T[2] + U[2] + J[2]) / 3];
      if (ne[2] <= 0) continue;
      const re = Math.max(0, (ne[0] * $[0] + ne[1] * $[1] + ne[2] * $[2]) / Math.hypot(...ne));
      c.fillStyle = ze(h.face, 0.03 + 0.07 * re * re), c.beginPath(), c.moveTo(ce[C].x, ce[C].y), c.lineTo(ce[P].x, ce[P].y), c.lineTo(ce[f].x, ce[f].y), c.closePath(), c.fill();
    }
    Ie(!0);
    for (let C = 0; C < 12; C++)
      xe[C][2] < -0.05 || (c.fillStyle = ze(h.edge, 0.6 + 0.4 * H(xe[C][2])), c.beginPath(), c.arc(ce[C].x, ce[C].y, S * 0.02 * ce[C].s, 0, dt), c.fill());
    Pe(!0);
  }
  hex(c, s, x, h, p) {
    const { ctx: w } = this, S = Array.from({ length: 6 }, (g, E) => [c + x * Math.cos(h + E * dt / 6), s + x * Math.sin(h + E * dt / 6)]);
    for (let g = 0; g < 6; g++) {
      const [E, j] = S[g], [M, I] = S[(g + 1) % 6];
      w.fillStyle = ze(p.bee[g % 3], 1), w.beginPath(), w.moveTo(c, s), w.lineTo(E, j), w.lineTo(M, I), w.closePath(), w.fill();
    }
    w.strokeStyle = ze(p.spark, 0.9), w.lineWidth = x * 0.12, w.beginPath(), S.forEach(([g, E], j) => j ? w.lineTo(g, E) : w.moveTo(g, E)), w.closePath(), w.stroke();
  }
  /** One low-poly bee seen from above, facing +x in its own space. */
  bee(c, s, x, h, p, w, S) {
    const { ctx: g } = this;
    g.save(), g.translate(c, s), g.rotate(h), g.scale(x, x), g.globalAlpha = w;
    const E = (I) => {
      g.beginPath(), I.forEach(([v, A], H) => H ? g.lineTo(v, A) : g.moveTo(v, A)), g.closePath();
    };
    g.fillStyle = ze(S.head, 1), E([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]), g.fill();
    const j = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]], M = [-0.3, 0];
    for (let I = 0; I < j.length; I++)
      g.fillStyle = ze(S.bee[I % 3], 1), E([M, j[I], j[(I + 1) % j.length]]), g.fill();
    g.save(), E(j), g.clip(), g.fillStyle = ze(S.stripe, 0.92), E([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]), g.fill(), E([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]), g.fill(), g.restore(), g.fillStyle = ze(S.head, 1), E([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]), g.fill(), g.fillStyle = ze(S.bee[1], 0.9), E([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]), g.fill(), E([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]), g.fill(), g.strokeStyle = ze(S.head, 1), g.lineWidth = 0.06, g.lineCap = "round", g.beginPath(), g.moveTo(0.9, -0.1), g.lineTo(1.08, -0.2), g.lineTo(1.2, -0.4), g.moveTo(0.9, 0.1), g.lineTo(1.08, 0.2), g.lineTo(1.2, 0.4), g.stroke();
    for (const I of [-1, 1]) {
      const v = I * p, A = [[0.22, 0.16 * I], [0.05, 1.08 * v], [-0.5, 0.92 * v], [-0.22, 0.24 * I]];
      g.fillStyle = ze(S.wing, 0.38), E(A), g.fill(), g.strokeStyle = ze(S.bee[1], 0.85), g.lineWidth = 0.04, g.stroke(), g.beginPath(), g.moveTo(0.05, 0.2 * I), g.lineTo(-0.22, 0.95 * v), g.stroke();
    }
    g.restore();
  }
}
const yc = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function ni({ size: a = 160, state: c = "idle", level: s, tone: x = "dark", still: h, className: p }) {
  const w = L.useRef(null), S = L.useRef();
  return L.useEffect(() => (S.current = new lp(w.current, { state: c, level: s, tone: x, still: h ?? yc() }), () => {
    var g;
    return (g = S.current) == null ? void 0 : g.destroy();
  }), []), L.useEffect(() => {
    var g;
    (g = S.current) == null || g.set({ state: c, level: s, tone: x, still: h ?? yc() });
  }, [c, s, x, h]), /* @__PURE__ */ o.jsx("canvas", { ref: w, className: p, style: { width: a, height: a, display: "block" }, role: "img", "aria-label": `FAITH (${c})` });
}
const xc = ["#B5651D", "#4F7C6A", "#7A5C99", "#C0841A", "#3F6E9E", "#B04A5A", "#6B7F2A"], wc = (a) => String(a).padStart(2, "0"), Tt = (a) => `${a.getFullYear()}-${wc(a.getMonth() + 1)}-${wc(a.getDate())}`, Wt = (a) => /* @__PURE__ */ new Date(`${a}T00:00:00`), pn = (a, c) => {
  const s = new Date(a);
  return s.setDate(s.getDate() + c), s;
}, wt = (a) => /^\d{4}-\d{2}-\d{2}$/.test(a) ? Wt(a) : new Date(a), Tn = (a) => a.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/:00(?=\s?[AP]M)/i, "").replace(/\s?([AP])M/i, (c, s) => s.toLowerCase() + "m"), kc = (a, c) => pn(a, -((a.getDay() - (c === "monday" ? 1 : 0) + 7) % 7));
function ip(a, c, s) {
  const x = Wt(c);
  return a === "day" ? { start: c, days: 1 } : a === "week" ? { start: Tt(kc(x, s)), days: 7 } : { start: Tt(kc(new Date(x.getFullYear(), x.getMonth(), 1), s)), days: 42 };
}
function ts(a, c) {
  const s = wt(a.start), x = wt(a.end), h = pn(c, 1);
  return a.all_day ? s < h && x > c : s < h && (x > c || s >= c);
}
const Sc = (a, c, s, x) => {
  const h = Wt(c), p = pn(h, s - 1);
  if (a === "day") return h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  if (a === "month") return Wt(x).toLocaleDateString([], { month: "long", year: "numeric" });
  const w = h.getMonth() === p.getMonth();
  return `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${p.toLocaleDateString([], w ? { day: "numeric" } : { month: "short", day: "numeric" })}`;
}, op = { partlycloudy: "Partly cloudy", "clear night": "Clear", exceptional: "Unusual weather", "snowy rainy": "Sleet", "lightning rainy": "Storms", lightning: "Thunder" }, sp = { sunny: "mdi:weather-sunny", "clear night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", snowy: "mdi:weather-snowy", fog: "mdi:weather-fog", windy: "mdi:weather-windy", lightning: "mdi:weather-lightning", "lightning rainy": "mdi:weather-lightning-rainy" };
function ap({ api: a, config: c }) {
  const s = ["day", "week", "month"].includes(String(c.view)) ? c.view : "week", [x, h] = L.useState(/* @__PURE__ */ new Date()), p = Tt(x), [w, S] = L.useState(s), [g, E] = L.useState(p), [j, M] = L.useState(c.week_starts === "monday" ? "monday" : "sunday"), I = ip(w, g, j), { data: v, err: A, load: H } = Vr(a, "/api/ha/wall", I, 6e4), [W, ue] = L.useState([]), [ke, Te] = L.useState(null), [Se, Pe] = L.useState(!1), [xe, ce] = L.useState(!1), [Ie, se] = L.useState(!1), [Z, K] = L.useState(null), [de, ie] = L.useState(!1), [ge, Re] = L.useState(""), X = L.useRef(Date.now());
  L.useEffect(() => {
    const z = setInterval(() => h(/* @__PURE__ */ new Date()), 15e3);
    return () => clearInterval(z);
  }, []), L.useEffect(() => {
    v && v.week_starts !== j && M(v.week_starts);
  }, [v == null ? void 0 : v.week_starts]), L.useEffect(() => {
    if (Se || ke || xe || Ie || Z) {
      X.current = Date.now();
      return;
    }
    const z = Date.now() - X.current;
    z > 12e4 && (w !== s || g !== p || W.length) && (S(s), E(p), ue([])), v != null && v.photos.enabled && !de && z > v.photos.after_minutes * 6e4 && ie(!0);
  }, [x]);
  const he = (z, O) => a.call("/api/ha/wall/zone", { phase: z, chore: O.chore, minutes: O.minutes, ...O.person ? { person: O.person.id } : {} }).then((pe) => {
    pe != null && pe.note && Re(pe.note);
  }).catch((pe) => Re(ft(pe.message)));
  L.useEffect(() => {
    if (!Z || Z.over) return;
    const z = setInterval(() => {
      Date.now() >= Z.ends && (K((O) => O && { ...O, over: !0 }), he("end", Z));
    }, 500);
    return () => clearInterval(z);
  }, [Z]);
  const $ = (z) => a.call("/api/ha/wall/note", z).then(() => (H(), "")).catch((O) => ft(O.message)), C = L.useMemo(() => {
    const z = /* @__PURE__ */ new Map();
    return ((v == null ? void 0 : v.people) ?? []).forEach((O, pe) => z.set(O.id, O.color || xc[pe % xc.length])), z;
  }, [v == null ? void 0 : v.people]), P = (z) => v == null ? void 0 : v.people.find((O) => O.id === z), f = (z) => {
    var O;
    return (z.people.length ? C.get(z.people[0]) : (O = v == null ? void 0 : v.calendars.find((pe) => pe.entity === z.calendar)) == null ? void 0 : O.color) || "var(--fc-accent)";
  }, T = (z) => !W.length || z.people.some((O) => W.includes(O)) || W.includes("") && !z.people.length, U = ((v == null ? void 0 : v.events) ?? []).filter(T), J = (z) => {
    const O = Wt(g);
    E(Tt(w === "day" ? pn(O, z) : w === "week" ? pn(O, 7 * z) : new Date(O.getFullYear(), O.getMonth() + z, 1)));
  }, ne = Array.from({ length: I.days }, (z, O) => pn(Wt(I.start), O)), re = (z) => (v == null ? void 0 : v.meals.find((O) => O.date === z && /dinner|supper/i.test(O.meal))) ?? (v == null ? void 0 : v.meals.find((O) => O.date === z)), fe = ({ e: z, compact: O }) => /* @__PURE__ */ o.jsxs(
    "button",
    {
      className: `ev ${z.all_day ? "allday" : ""} ${O ? "compact" : ""}`,
      style: { "--c": f(z), ...z.all_day && os(f(z)) ? { color: os(f(z)), textShadow: "none" } : {} },
      onClick: () => Te(z),
      "aria-label": `${z.title}, ${z.all_day ? "all day" : Tn(wt(z.start))}${z.people.length ? `, ${z.people.map((pe) => {
        var je;
        return ((je = P(pe)) == null ? void 0 : je.name) ?? pe;
      }).join(" and ")}` : ""}`,
      children: [
        !z.all_day && /* @__PURE__ */ o.jsx("span", { className: "t", children: Tn(wt(z.start)) }),
        /* @__PURE__ */ o.jsx("span", { className: "n", children: z.title }),
        !O && z.people.length > 1 && /* @__PURE__ */ o.jsx("span", { className: "who", children: z.people.slice(0, 3).map((pe) => P(pe) && /* @__PURE__ */ o.jsx(kt, { p: { ...P(pe), color: C.get(pe) }, size: 18 }, pe)) })
      ]
    }
  );
  let q;
  if (!v) q = /* @__PURE__ */ o.jsx("div", { className: "empty", role: "status", children: A ? "" : "Loading the calendar…" });
  else if (!v.calendars.length) q = /* @__PURE__ */ o.jsxs("div", { className: "empty", children: [
    "No calendars yet. Add them to faith.yaml under ",
    /* @__PURE__ */ o.jsx("code", { children: "connectors → homeassistant → calendars" }),
    " (see FAITH's docs/wall.md)."
  ] });
  else if (w === "month") {
    const z = Wt(g).getMonth();
    q = /* @__PURE__ */ o.jsxs("div", { className: "month", role: "grid", "aria-label": Sc(w, I.start, I.days, g), children: [
      ne.slice(0, 7).map((O) => /* @__PURE__ */ o.jsx("div", { className: "mhead", role: "columnheader", children: O.toLocaleDateString([], { weekday: "short" }) }, `h${O.getDay()}`)),
      ne.map((O) => {
        const pe = Tt(O), je = U.filter((me) => ts(me, O));
        return /* @__PURE__ */ o.jsxs(
          "button",
          {
            role: "gridcell",
            className: `mday ${pe === p ? "today" : ""} ${O.getMonth() !== z ? "other" : ""}`,
            onClick: () => {
              E(pe), S("day");
            },
            "aria-label": `${O.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}: ${je.length ? `${je.length} event${je.length === 1 ? "" : "s"}` : "nothing planned"}. Open the day.`,
            children: [
              /* @__PURE__ */ o.jsx("span", { className: "num", children: O.getDate() }),
              je.slice(0, 3).map((me) => /* @__PURE__ */ o.jsxs("span", { className: "mev", style: { "--c": f(me) }, children: [
                !me.all_day && /* @__PURE__ */ o.jsx("b", { children: Tn(wt(me.start)) }),
                " ",
                me.title
              ] }, me.id)),
              je.length > 3 && /* @__PURE__ */ o.jsxs("span", { className: "more", children: [
                "+",
                je.length - 3,
                " more"
              ] })
            ]
          },
          pe
        );
      })
    ] });
  } else if (w === "day") {
    const z = ne[0], O = U.filter((me) => ts(me, z)), pe = [...v.people.filter((me) => O.some((pt) => pt.people.includes(me.id))).map((me) => ({ id: me.id, p: me })), ...O.some((me) => !me.people.length) ? [{ id: "", p: null }] : []], je = re(Tt(z));
    q = /* @__PURE__ */ o.jsxs("div", { className: "dayview", children: [
      !O.length && /* @__PURE__ */ o.jsxs("div", { className: "empty big-empty", children: [
        "Nothing on the calendar",
        Tt(z) === p ? " today" : "",
        ". Tap ",
        /* @__PURE__ */ o.jsx("b", { children: "Add" }),
        " to put something on it."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "dcols", style: { "--n": Math.max(1, pe.length) }, children: pe.map(({ id: me, p: pt }) => /* @__PURE__ */ o.jsxs("section", { className: "dcol", "aria-label": pt ? pt.name : "Everyone", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          pt ? /* @__PURE__ */ o.jsx(kt, { p: { ...pt, color: C.get(pt.id) }, size: 30 }) : /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }),
          pt ? pt.name : "Everyone"
        ] }),
        O.filter((Rt) => me ? Rt.people.includes(me) : !Rt.people.length).map((Rt) => /* @__PURE__ */ o.jsx(fe, { e: Rt }, Rt.id))
      ] }, me || "family")) }),
      je && /* @__PURE__ */ o.jsxs("div", { className: "mealbar", children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
        /* @__PURE__ */ o.jsx("span", { className: "label", children: je.meal }),
        /* @__PURE__ */ o.jsx("span", { className: "what", children: je.what })
      ] })
    ] });
  } else
    q = /* @__PURE__ */ o.jsx("div", { className: "week", children: ne.map((z) => {
      const O = Tt(z), pe = U.filter((me) => ts(me, z)), je = re(O);
      return /* @__PURE__ */ o.jsxs("section", { className: `col ${O === p ? "today" : ""} ${O < p ? "past" : ""}`, "aria-label": z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }), children: [
        /* @__PURE__ */ o.jsxs("button", { className: "dhead", onClick: () => {
          E(O), S("day");
        }, "aria-label": `Open ${z.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}`, children: [
          /* @__PURE__ */ o.jsx("span", { className: "wd", children: z.toLocaleDateString([], { weekday: "short" }) }),
          /* @__PURE__ */ o.jsx("span", { className: "dn", children: z.getDate() })
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "evs", children: [
          pe.map((me) => /* @__PURE__ */ o.jsx(fe, { e: me }, me.id)),
          !pe.length && /* @__PURE__ */ o.jsx("span", { className: "free", children: "Free" })
        ] }),
        je && /* @__PURE__ */ o.jsxs("div", { className: "meal", title: `${je.meal}: ${je.what}`, children: [
          /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
          /* @__PURE__ */ o.jsx("span", { children: je.what })
        ] })
      ] }, O);
    }) });
  const oe = ((v == null ? void 0 : v.events) ?? []).filter(T).filter((z) => !z.all_day && wt(z.start) > x && Tt(wt(z.start)) === p)[0], Ee = re(p), et = v != null && v.chores ? [
    ...v.people.filter((z) => v.chores.some((O) => O.people.includes(z.id)) || z.points !== void 0).map((z) => ({ p: z, list: v.chores.filter((O) => O.people.includes(z.id)) })),
    ...v.chores.some((z) => !z.people.length) ? [{ p: null, list: v.chores.filter((z) => !z.people.length) }] : []
  ] : [], Vt = oe ? Math.round((wt(oe.start).getTime() - x.getTime()) / 6e4) : 0;
  return /* @__PURE__ */ o.jsxs("ha-card", { class: "wall", onPointerDown: () => {
    X.current = Date.now();
  }, onKeyDown: () => {
    X.current = Date.now();
  }, children: [
    /* @__PURE__ */ o.jsxs("header", { className: "wall-top", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "title", children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: c.title ?? `${(v == null ? void 0 : v.name) ?? "FAITH"} · family calendar` }),
        /* @__PURE__ */ o.jsxs("div", { className: "today-big", children: [
          x.toLocaleDateString([], { weekday: "long" }),
          ", ",
          /* @__PURE__ */ o.jsx("em", { children: x.toLocaleDateString([], { month: "long", day: "numeric" }) })
        ] })
      ] }),
      (v == null ? void 0 : v.weather) && /* @__PURE__ */ o.jsxs("div", { className: "weather", "aria-label": `Weather: ${v.weather.condition}, ${v.weather.temperature}${v.weather.unit}`, children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: sp[v.weather.condition] || "mdi:weather-partly-cloudy" }),
        /* @__PURE__ */ o.jsxs("span", { className: "deg", children: [
          v.weather.temperature,
          "°"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { className: "cond", children: [
          op[v.weather.condition] ?? v.weather.condition,
          v.weather.high != null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("br", {}),
            v.weather.high,
            "° / ",
            v.weather.low,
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
          E(p);
        }, disabled: g === p && w !== "month", children: "Today" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Next ${w}`, onClick: () => J(1), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:chevron-right" }) }),
        /* @__PURE__ */ o.jsx("h2", { className: "range", children: Sc(w, I.start, I.days, g) })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "seg", role: "group", "aria-label": "View", children: ["day", "week", "month"].map((z) => /* @__PURE__ */ o.jsx("button", { "aria-pressed": w === z, onClick: () => S(z), children: z[0].toUpperCase() + z.slice(1) }, z)) }),
      v && v.people.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "who-filter", role: "group", "aria-label": "Show whose events", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !W.length, onClick: () => ue([]), children: "Everyone" }),
        v.people.map((z) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": W.includes(z.id), onClick: () => ue((O) => O.includes(z.id) ? O.filter((pe) => pe !== z.id) : [...O, z.id]), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: C.get(z.id) }, size: 26 }),
          z.name
        ] }, z.id))
      ] }),
      (v == null ? void 0 : v.can_add) && /* @__PURE__ */ o.jsxs("button", { className: "primary add", onClick: () => Pe(!0), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
        "Add"
      ] })
    ] }),
    (A || !!(v != null && v.errors.length)) && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: A ? ft(A) : `Some of the calendar didn't load: ${v.errors.join("; ")}` }),
    (v == null ? void 0 : v.hub) && /* @__PURE__ */ o.jsxs("div", { className: "signed", children: [
      /* @__PURE__ */ o.jsxs("span", { className: "pill", children: [
        v.hub.person.name,
        " is signed in: their own calendar shows too"
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => ds(a).then(H), children: "Sign out" })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "wall-body", children: [
      /* @__PURE__ */ o.jsx("main", { className: "cal", children: q }),
      /* @__PURE__ */ o.jsxs("aside", { className: "rail", "aria-label": "Today at home", children: [
        Ee && /* @__PURE__ */ o.jsxs("div", { className: "rcard dinner", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Tonight" }),
          /* @__PURE__ */ o.jsxs("div", { className: "big-line", children: [
            /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:silverware-fork-knife" }),
            Ee.what
          ] })
        ] }),
        oe && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
            "Up next · ",
            Vt < 60 ? `in ${Vt} min` : `at ${Tn(wt(oe.start))}`
          ] }),
          /* @__PURE__ */ o.jsx("button", { className: "next", onClick: () => Te(oe), style: { "--c": f(oe) }, children: oe.title })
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
            const pe = O.filter((me) => me.done).length, je = O.filter((me) => !me.done);
            return /* @__PURE__ */ o.jsxs("li", { children: [
              z ? /* @__PURE__ */ o.jsx(jc, { c: C.get(z.id), done: pe, total: O.length, children: /* @__PURE__ */ o.jsx(kt, { p: { ...z, color: C.get(z.id) }, size: 38 }) }) : /* @__PURE__ */ o.jsx(jc, { c: "var(--fc-accent)", done: pe, total: O.length, children: /* @__PURE__ */ o.jsx("span", { className: "fam", "aria-hidden": "true" }) }),
              /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
                /* @__PURE__ */ o.jsxs("div", { className: "nm", children: [
                  z ? z.name : "Anyone",
                  " ",
                  /* @__PURE__ */ o.jsx("span", { className: "meta", children: O.length ? `${pe} of ${O.length}` : "no chores" })
                ] }),
                je.length > 0 && /* @__PURE__ */ o.jsxs("div", { className: "meta left", children: [
                  je.slice(0, 2).map((me) => me.title).join(" · "),
                  je.length > 2 ? ` +${je.length - 2}` : ""
                ] })
              ] }),
              (z == null ? void 0 : z.points) !== void 0 && /* @__PURE__ */ o.jsxs("span", { className: "coin", "aria-label": `${z.points} points`, children: [
                z.points,
                /* @__PURE__ */ o.jsx("small", { children: "pts" })
              ] })
            ] }, (z == null ? void 0 : z.id) ?? "anyone");
          }) })
        ] }),
        (v == null ? void 0 : v.notes) && /* @__PURE__ */ o.jsxs("div", { className: "rcard notes", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "eyebrow row-between", children: [
            "Notes",
            /* @__PURE__ */ o.jsxs("button", { className: "ghost small", onClick: () => ce(!0), children: [
              /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:plus" }),
              "Note"
            ] })
          ] }),
          !v.notes.length && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Nothing yet. Leave the family a note." }),
          /* @__PURE__ */ o.jsx("ul", { className: "stickies", children: v.notes.map((z) => /* @__PURE__ */ o.jsxs("li", { style: { "--c": z.color || "var(--fc-accent)" }, children: [
            /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
              z.text,
              /* @__PURE__ */ o.jsxs("span", { className: "meta", children: [
                " · ",
                z.by
              ] })
            ] }),
            /* @__PURE__ */ o.jsx("button", { className: "ghost tick", "aria-label": `Take off the note: ${z.text}`, onClick: () => $({ done: z.id }).then(Re), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:check" }) })
          ] }, z.id)) })
        ] }),
        !!(v != null && v.countdowns.length) && /* @__PURE__ */ o.jsxs("div", { className: "rcard", children: [
          /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: "Counting down" }),
          /* @__PURE__ */ o.jsx("ul", { className: "counts", children: v.countdowns.slice(0, 4).map((z) => /* @__PURE__ */ o.jsxs("li", { children: [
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
    /* @__PURE__ */ o.jsx("div", { className: "sr-only", role: "status", "aria-live": "polite", children: ge }),
    ge && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", onClick: () => Re(""), children: ge }),
    xe && /* @__PURE__ */ o.jsx(dp, { onSave: (z) => $({ text: z }), onClose: () => ce(!1) }),
    Ie && v && /* @__PURE__ */ o.jsx(fp, { data: v, color: C, onStart: (z) => {
      se(!1), K(z), he("start", z);
    }, onClose: () => se(!1) }),
    Z && /* @__PURE__ */ o.jsx(
      pp,
      {
        z: Z,
        c: Z.person ? C.get(Z.person.id) : "var(--fc-accent)",
        now: x,
        onDone: () => {
          Z.over || he("end", Z), K(null);
        },
        onStop: () => {
          he("stop", Z), K(null);
        }
      }
    ),
    de && v && !Z && /* @__PURE__ */ o.jsx(hp, { api: a, seconds: v.photos.seconds, now: x, next: oe, onWake: () => {
      X.current = Date.now(), ie(!1);
    } }),
    ke && /* @__PURE__ */ o.jsx(up, { e: ke, color: f(ke), who: ke.people.map((z) => P(z)).filter(Boolean).map((z) => ({ ...z, color: C.get(z.id) })), onClose: () => Te(null) }),
    Se && /* @__PURE__ */ o.jsx(cp, { api: a, onClose: () => {
      Pe(!1), H();
    } })
  ] });
}
function jc({ c: a, done: c, total: s, children: x }) {
  const h = s ? c / s : 0, p = 25, w = 2 * Math.PI * p;
  return /* @__PURE__ */ o.jsxs("span", { className: "ring", role: "img", "aria-label": s ? `${c} of ${s} done` : "no chores", children: [
    /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 56 56", "aria-hidden": "true", children: [
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: p, className: "track" }),
      /* @__PURE__ */ o.jsx("circle", { cx: "28", cy: "28", r: p, style: { stroke: a }, strokeDasharray: `${w * h} ${w}`, transform: "rotate(-90 28 28)" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "in", children: x })
  ] });
}
function up({ e: a, color: c, who: s, onClose: x }) {
  const h = wt(a.start), p = wt(a.end), w = a.all_day ? Tt(pn(p, -1)) === Tt(h) ? h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) + ", all day" : `${h.toLocaleDateString([], { month: "short", day: "numeric" })} – ${pn(p, -1).toLocaleDateString([], { month: "short", day: "numeric" })}, all day` : `${h.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}, ${Tn(h)} – ${Tn(p)}`;
  return L.useEffect(() => {
    const S = (g) => g.key === "Escape" && x();
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": a.title, onClick: (S) => S.target === S.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet", style: { "--c": c }, children: [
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
    s.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "row", children: s.map((S) => /* @__PURE__ */ o.jsxs("span", { className: "wholine", children: [
      /* @__PURE__ */ o.jsx(kt, { p: S, size: 26 }),
      S.name
    ] }, S.id)) }),
    /* @__PURE__ */ o.jsx("button", { className: "primary", autoFocus: !0, onClick: x, children: "Done" })
  ] }) });
}
function cp({ api: a, onClose: c }) {
  const s = ps(a, !1, "Add this to the family calendar:"), [x, h] = L.useState(""), [p, w] = L.useState(!1), S = p ? [...s.lines].reverse().find((j) => !j.me && !j.confirm && !j.waiting && j.text !== "…") : void 0, g = p ? s.lines.filter((j) => j.confirm && !j.confirm.done || j.waiting).slice(-2) : [], E = () => {
    const j = x.trim();
    !j || s.busy || (w(!0), s.send({ text: j }, j), h(""));
  };
  return L.useEffect(() => {
    const j = (M) => M.key === "Escape" && c();
    return window.addEventListener("keydown", j), () => window.removeEventListener("keydown", j);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Add to the calendar", onClick: (j) => j.target === j.currentTarget && c(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet add-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Add to the calendar" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "Say or type it the way you'd tell someone: ",
      /* @__PURE__ */ o.jsx("i", { children: "“Robin's dentist Tuesday at 3:30”" }),
      ", ",
      /* @__PURE__ */ o.jsx("i", { children: "“Camping the 18th to the 20th”" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (j) => {
      j.preventDefault(), E();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: s.rec ? "rec" : "", "aria-label": s.rec ? "Stop and send" : "Say it", "aria-pressed": !!s.rec, disabled: s.busy, onClick: () => {
        w(!0), s.mic();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: s.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, value: x, onChange: (j) => h(j.target.value), "aria-label": "What's happening?", placeholder: s.rec ? "Listening… tap stop when done" : "What's happening, and when?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: s.busy || !x.trim(), "aria-label": "Add", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { "aria-live": "polite", className: "answer", children: [
      s.busy && /* @__PURE__ */ o.jsx("span", { className: "meta", children: "FAITH is adding it…" }),
      S && !s.busy && /* @__PURE__ */ o.jsx(cs, { text: S.text })
    ] }),
    g.map((j, M) => /* @__PURE__ */ o.jsx(hs, { l: j, answer: s.answer }, M)),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Done" }) })
  ] }) });
}
function dp({ onSave: a, onClose: c }) {
  const [s, x] = L.useState(""), [h, p] = L.useState(""), [w, S] = L.useState(!1);
  L.useEffect(() => {
    const E = (j) => j.key === "Escape" && c();
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, []);
  const g = async () => {
    if (!s.trim() || w) return;
    S(!0);
    const E = await a(s.trim());
    S(!1), E ? p(E) : c();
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
      E.preventDefault(), g();
    }, children: [
      /* @__PURE__ */ o.jsx("input", { autoFocus: !0, maxLength: 200, value: s, onChange: (E) => x(E.target.value), "aria-label": "The note", placeholder: "What should everyone know?" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: w || !s.trim(), children: "Put it up" })
    ] }),
    h && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: h }),
    /* @__PURE__ */ o.jsx("div", { className: "btns", style: { justifyContent: "flex-end" }, children: /* @__PURE__ */ o.jsx("button", { onClick: c, children: "Cancel" }) })
  ] }) });
}
function fp({ data: a, color: c, onStart: s, onClose: x }) {
  var M, I;
  const h = (a.chores ?? []).filter((v) => !v.done), [p, w] = L.useState(((M = h[0]) == null ? void 0 : M.title) ?? ""), [S, g] = L.useState(((I = h[0]) == null ? void 0 : I.people[0]) ?? ""), [E, j] = L.useState(a.zone.minutes[0]);
  return L.useEffect(() => {
    const v = (A) => A.key === "Escape" && x();
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, []), /* @__PURE__ */ o.jsx("div", { className: "overlay wall-sheet", role: "dialog", "aria-modal": "true", "aria-label": "Zone Mode", onClick: (v) => v.target === v.currentTarget && x(), children: /* @__PURE__ */ o.jsxs("div", { className: "sheet zone-sheet", children: [
    /* @__PURE__ */ o.jsx("h2", { children: "Zone Mode" }),
    /* @__PURE__ */ o.jsxs("p", { className: "meta", children: [
      "A timer on the big screen. Beat the clock",
      a.zone.script ? "; the house joins in" : "",
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "fld", children: [
      "The chore",
      /* @__PURE__ */ o.jsx("input", { list: "faith-zone-chores", value: p, onChange: (v) => {
        w(v.target.value);
        const A = h.find((H) => H.title === v.target.value);
        A != null && A.people[0] && g(A.people[0]);
      }, placeholder: "Tidy the living room" }),
      /* @__PURE__ */ o.jsx("datalist", { id: "faith-zone-chores", children: h.map((v) => /* @__PURE__ */ o.jsx("option", { value: v.title }, v.title)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "Who's doing it", children: [
      "Who",
      /* @__PURE__ */ o.jsxs("div", { className: "who-filter", children: [
        /* @__PURE__ */ o.jsx("button", { className: "pchip", "aria-pressed": !S, onClick: () => g(""), children: "Everyone" }),
        a.people.map((v) => /* @__PURE__ */ o.jsxs("button", { className: "pchip", "aria-pressed": S === v.id, onClick: () => g(v.id), children: [
          /* @__PURE__ */ o.jsx(kt, { p: { ...v, color: c.get(v.id) }, size: 26 }),
          v.name
        ] }, v.id))
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "fld", role: "group", "aria-label": "How long", children: [
      "How long",
      /* @__PURE__ */ o.jsx("div", { className: "seg", children: a.zone.minutes.map((v) => /* @__PURE__ */ o.jsxs("button", { "aria-pressed": E === v, onClick: () => j(v), children: [
        v,
        " min"
      ] }, v)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ o.jsx("button", { onClick: x, children: "Cancel" }),
      /* @__PURE__ */ o.jsxs("button", { className: "primary", disabled: !p.trim(), onClick: () => s({ chore: p.trim(), person: a.people.find((v) => v.id === S), minutes: E, ends: Date.now() + E * 6e4 }), children: [
        /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:play" }),
        "Start"
      ] })
    ] })
  ] }) });
}
function pp({ z: a, c, onDone: s, onStop: x }) {
  const [, h] = L.useState(0);
  L.useEffect(() => {
    const I = setInterval(() => h((v) => v + 1), 1e3);
    return () => clearInterval(I);
  }, []);
  const p = Math.max(0, a.ends - Date.now()), w = a.minutes * 6e4, S = 1 - p / w, g = 120, E = 2 * Math.PI * g, j = Math.floor(p / 6e4), M = Math.floor(p % 6e4 / 1e3);
  return /* @__PURE__ */ o.jsxs("div", { className: "zone-screen", role: "dialog", "aria-modal": "true", "aria-label": `Zone Mode: ${a.chore}`, style: { "--c": c }, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "eyebrow", children: [
      "Zone Mode",
      a.person ? ` · ${a.person.name}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("h2", { children: a.chore }),
    /* @__PURE__ */ o.jsxs("div", { className: "zone-ring", children: [
      /* @__PURE__ */ o.jsxs("svg", { viewBox: "0 0 280 280", "aria-hidden": "true", children: [
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: g, className: "track" }),
        /* @__PURE__ */ o.jsx("circle", { cx: "140", cy: "140", r: g, style: { stroke: c }, strokeDasharray: `${E * S} ${E}`, transform: "rotate(-90 140 140)" })
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "zone-time", role: "timer", "aria-live": "off", children: a.over ? "Time!" : `${j}:${String(M).padStart(2, "0")}` })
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
function hp({ api: a, seconds: c, now: s, next: x, onWake: h }) {
  const [p, w] = L.useState(null), [S, g] = L.useState(0), [E, j] = L.useState(""), [M, I] = L.useState("");
  L.useEffect(() => {
    a.call("/api/ha/wall/photos", {}).then((A) => {
      w(A.photos || []), A.error && I(A.error);
    }).catch((A) => {
      w([]), I(ft(A.message));
    });
  }, []), L.useEffect(() => {
    if (!(p != null && p.length)) return;
    const A = setInterval(() => g((H) => (H + 1) % p.length), c * 1e3);
    return () => clearInterval(A);
  }, [p]), L.useEffect(() => {
    const A = p == null ? void 0 : p[S];
    A && a.call("/api/ha/wall/photo", { id: A.id }).then((H) => j(H.data)).catch(() => g((H) => (H + 1) % (p.length || 1)));
  }, [S, p]), L.useEffect(() => {
    p && !p.length && !M && h();
  }, [p]);
  const v = p == null ? void 0 : p[S];
  return /* @__PURE__ */ o.jsxs("div", { className: "photo-screen", role: "dialog", "aria-modal": "true", "aria-label": "Family photos. Touch to go back to the calendar.", onPointerDown: h, onKeyDown: h, tabIndex: -1, children: [
    E && /* @__PURE__ */ o.jsx("img", { src: E, alt: v ? `A family photo${v.place ? ` in ${v.place}` : ""}${v.taken ? `, ${v.taken.slice(0, 10)}` : ""}` : "" }),
    /* @__PURE__ */ o.jsxs("div", { className: "photo-over", children: [
      /* @__PURE__ */ o.jsx("div", { className: "clock", children: s.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) }),
      /* @__PURE__ */ o.jsx("div", { className: "date", children: s.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
      x && /* @__PURE__ */ o.jsxs("div", { className: "nextline", children: [
        "Next: ",
        x.title,
        " at ",
        Tn(wt(x.start))
      ] }),
      v && (v.place || v.taken) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [v.place, v.taken ? Wt(v.taken.slice(0, 10)).toLocaleDateString([], { month: "long", year: "numeric" }) : ""].filter(Boolean).join(" · ") }),
      M && /* @__PURE__ */ o.jsx("div", { className: "meta", children: M })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "ghost wake", onClick: h, children: "Back to the calendar" })
  ] });
}
const mp = { today: "mdi:calendar-today", meals: "mdi:silverware-fork-knife", shopping: "mdi:cart-outline", chores: "mdi:broom", home: "mdi:home-outline", approvals: "mdi:shield-check-outline" }, gp = (a) => a.split(/\s+/).map((c) => c[0]).join("").slice(0, 2).toUpperCase(), kt = ({ p: a, size: c = 40, ring: s }) => {
  const x = /* @__PURE__ */ o.jsx("span", { className: "avatar", style: { width: c, height: c, fontSize: c * 0.36, background: a.color || "var(--fc-accent)", color: os(a.color) }, children: gp(a.name) });
  return s ? /* @__PURE__ */ o.jsx("span", { className: "hexring", children: x }) : x;
};
function os(a) {
  const c = /^#?([0-9a-f]{6})$/i.exec(a || "");
  if (!c) return;
  const s = (h) => {
    const p = parseInt(c[1].slice(h, h + 2), 16) / 255;
    return p <= 0.03928 ? p / 12.92 : ((p + 0.055) / 1.055) ** 2.4;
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
function cs({ text: a }) {
  const c = (p) => p.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\s][^*]*\*|`[^`]+`)/g).map((w, S) => /^(\*\*|__).+\1$/.test(w) ? /* @__PURE__ */ o.jsx("b", { children: w.slice(2, -2) }, S) : /^\*.+\*$/.test(w) ? /* @__PURE__ */ o.jsx("i", { children: w.slice(1, -1) }, S) : /^`.+`$/.test(w) ? /* @__PURE__ */ o.jsx("code", { children: w.slice(1, -1) }, S) : w), s = [];
  let x = [];
  const h = () => {
    x.length && s.push(/* @__PURE__ */ o.jsx("ul", { className: "md-list", children: x }, `l${s.length}`)), x = [];
  };
  return a.split(`
`).forEach((p, w) => {
    const S = p.replace(/^#{1,6}\s+/, ""), g = S.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (g) {
      x.push(/* @__PURE__ */ o.jsx("li", { children: c(g[1]) }, w));
      return;
    }
    h(), s.push(/* @__PURE__ */ o.jsxs("span", { className: "md-line", children: [
      c(S),
      `
`
    ] }, w));
  }), h(), /* @__PURE__ */ o.jsx(o.Fragment, { children: s });
}
const vp = (a, c = /* @__PURE__ */ new Date()) => {
  if (!a || !/^\d{2}:\d{2}$/.test(a)) return !0;
  const [s, x] = a.split(":").map(Number);
  return s * 60 + x >= c.getHours() * 60 + c.getMinutes();
};
function Vr(a, c, s = {}, x = 6e4) {
  const [h, p] = L.useState(null), [w, S] = L.useState(""), g = L.useCallback(() => a.call(c, s).then((E) => {
    p(E), S("");
  }).catch((E) => S(E.message)), [a, c, JSON.stringify(s)]);
  return L.useEffect(() => {
    g();
    const E = setInterval(g, x), j = (M) => {
      var v;
      const I = (v = M.detail) == null ? void 0 : v.screen;
      (!I || I === a.screen) && g();
    };
    return window.addEventListener("faith-hub-changed", j), window.addEventListener(ls, g), () => {
      clearInterval(E), window.removeEventListener("faith-hub-changed", j), window.removeEventListener(ls, g);
    };
  }, [g, x]), { data: h, err: w, load: g };
}
function yp({ api: a, items: c, can: s, onDone: x, say: h }) {
  const p = (w, S) => a.call(`/api/ha/approvals/${w}`, { approve: S }).then((g) => {
    h(g.text), x();
  }).catch((g) => h(ft(g.message)));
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
        /* @__PURE__ */ o.jsx("button", { className: "primary", "aria-label": `Approve: ${w.summary}`, onClick: () => p(w.id, !0), children: "Approve" }),
        /* @__PURE__ */ o.jsx("button", { "aria-label": `Deny: ${w.summary}`, onClick: () => p(w.id, !1), children: "Deny" })
      ] })
    ] }, w.id)) }),
    !s && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "A grown-up approves these (signed in here, or on their phone)." })
  ] });
}
function xp({ c: a, api: c, can: s, reload: x, say: h }) {
  var E;
  const p = (j) => c.call("/api/ha/shopping/done", { args: { item: j } }).then((M) => {
    h(M.approval ? `Asked a grown-up to tick ${j} off.` : `Ticked ${j} off.`), x();
  }).catch((M) => h(ft(M.message))), w = a.items ?? [];
  let S;
  a.error ? S = /* @__PURE__ */ o.jsx("div", { className: "err", children: ft(a.error) }) : a.empty ? S = /* @__PURE__ */ o.jsx("div", { className: "empty", children: a.empty }) : a.kind === "schedule" ? S = /* @__PURE__ */ o.jsx("ul", { children: w.map((j, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsx("span", { className: "time", children: Hr(j.time) }),
    /* @__PURE__ */ o.jsxs("div", { className: "grow", children: [
      /* @__PURE__ */ o.jsx("div", { children: j.title }),
      j.meta && /* @__PURE__ */ o.jsx("div", { className: "meta", children: j.meta })
    ] })
  ] }, M)) }) : a.kind === "meals" ? S = /* @__PURE__ */ o.jsx("ul", { children: w.map((j, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    /* @__PURE__ */ o.jsxs("span", { className: "label grow", children: [
      j.label,
      j.time && Hr(j.time) !== "Today" ? ` · ${Hr(j.time)}` : ""
    ] }),
    /* @__PURE__ */ o.jsx("span", { children: j.title })
  ] }, M)) }) : a.kind === "checklist" || a.kind === "list" ? S = /* @__PURE__ */ o.jsx("ul", { children: w.map((j, M) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
    a.kind === "checklist" && /* @__PURE__ */ o.jsx("button", { className: "tick", "aria-label": `Tick ${j.title} off the list`, onClick: () => p(j.title), children: /* @__PURE__ */ o.jsx("span", { className: `check ${j.done ? "done" : ""}` }) }),
    /* @__PURE__ */ o.jsxs("span", { className: "grow", children: [
      j.label && /* @__PURE__ */ o.jsxs("span", { className: "label", children: [
        j.label,
        " "
      ] }),
      j.title
    ] }),
    (j.meta || j.time) && /* @__PURE__ */ o.jsx("span", { className: "meta", children: j.meta || Hr(j.time) })
  ] }, M)) }) : a.kind === "entities" ? S = /* @__PURE__ */ o.jsx("div", { className: "tiles", children: (a.entities ?? []).map((j) => /* @__PURE__ */ o.jsxs("div", { className: "tile", children: [
    /* @__PURE__ */ o.jsx("div", { className: "meta", children: j.name }),
    /* @__PURE__ */ o.jsx("div", { className: "v", children: j.state })
  ] }, j.entity_id)) }) : a.kind === "approvals" ? S = /* @__PURE__ */ o.jsx(yp, { api: c, items: a.approvals ?? [], can: s, onDone: x, say: h }) : S = /* @__PURE__ */ o.jsx("div", { style: { whiteSpace: "pre-wrap" }, children: a.text });
  const g = a.kind === "checklist" ? w.length : a.kind === "approvals" ? (E = a.approvals) == null ? void 0 : E.length : void 0;
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsxs("h3", { children: [
      /* @__PURE__ */ o.jsx("ha-icon", { icon: mp[a.id] || "mdi:note-text-outline" }),
      a.title,
      g ? /* @__PURE__ */ o.jsx("span", { className: "count", children: g }) : null
    ] }),
    S
  ] });
}
function wp({ api: a, layout: c, onDone: s }) {
  const x = c.available, [h, p] = L.useState([...c.order, ...x.map((v) => v.id).filter((v) => !c.order.includes(v))]), [w, S] = L.useState(c.hidden), [g, E] = L.useState(""), j = (v) => {
    var A;
    return ((A = x.find((H) => H.id === v)) == null ? void 0 : A.title) ?? v;
  }, M = (v, A) => p((H) => {
    const W = [...H], ue = v + A;
    return ue < 0 || ue >= W.length ? H : ([W[v], W[ue]] = [W[ue], W[v]], W);
  }), I = (v) => a.call("/api/ha/prefs/cards", v).then(s).catch((A) => E(A.message));
  return /* @__PURE__ */ o.jsxs("div", { className: "section", children: [
    /* @__PURE__ */ o.jsx("h3", { children: "Arrange your card" }),
    /* @__PURE__ */ o.jsx("ul", { "aria-label": "Sections, in order", children: h.map((v, A) => /* @__PURE__ */ o.jsxs("li", { className: "row", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "grow", style: { display: "flex", gap: 8, alignItems: "center" }, children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: !w.includes(v), onChange: (H) => S((W) => H.target.checked ? W.filter((ue) => ue !== v) : [...W, v]) }),
        "Show ",
        j(v)
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${j(v)} up`, disabled: A === 0, onClick: () => M(A, -1), children: "↑" }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", "aria-label": `Move ${j(v)} down`, disabled: A === h.length - 1, onClick: () => M(A, 1), children: "↓" })
    ] }, v)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "btns", style: { marginTop: 10 }, children: [
      /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => I({ order: h, hidden: w }), children: "Save" }),
      /* @__PURE__ */ o.jsx("button", { onClick: s, children: "Cancel" }),
      c.saved && /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => I({ reset: !0 }), children: "Back to the default" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: g })
  ] });
}
function kp({ api: a, config: c }) {
  var j;
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/view", c.cards ? { cards: c.cards } : {}), [p, w] = L.useState(!1), [S, g] = L.useState("");
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const E = s.person ? `${s.person.name}'s` : "The family's";
  return p && s.layout ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(wp, { api: a, layout: s.layout, onDone: () => {
    w(!1), h();
  } }) }) : /* @__PURE__ */ o.jsxs("ha-card", { children: [
    c.title !== "" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "head", style: { marginBottom: 0 }, children: [
        /* @__PURE__ */ o.jsx("div", { className: "eyebrow", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }) }),
        ((j = s.layout) == null ? void 0 : j.can_arrange) && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => w(!0), children: "Arrange" }) })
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
    s.cards.map((M) => /* @__PURE__ */ o.jsx(xp, { c: M, api: a, can: s.can_approve, reload: h, say: g }, M.id)),
    !s.cards.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Nothing to show yet." }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: S })
  ] });
}
const Lc = (a) => a.call("/api/ha/hub/people");
function Dc({ api: a, people: c, pick: s, onBack: x, onDone: h }) {
  const [p, w] = L.useState(""), [S, g] = L.useState(""), E = async (M) => {
    g("");
    try {
      const I = await a.call("/api/ha/hub/signin", M);
      as(a.screen, I.hub_session), h();
    } catch (I) {
      g(I.message), w("");
    }
  }, j = (M) => w((I) => (I + M).slice(0, 8));
  return L.useEffect(() => {
    const M = (I) => {
      const v = I.composedPath()[0];
      if (!(v && /^(INPUT|TEXTAREA|SELECT)$/.test(v.tagName))) {
        if (/^[0-9]$/.test(I.key)) j(I.key);
        else if (I.key === "Backspace") w((A) => A.slice(0, -1));
        else if (I.key === "Enter")
          p.length >= 4 && E({ person: s.id, pin: p });
        else if (I.key === "Escape") x();
        else return;
        I.preventDefault();
      }
    };
    return window.addEventListener("keydown", M), () => window.removeEventListener("keydown", M);
  }, [p, s.id]), /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "group", "aria-label": `PIN for ${s.name}`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsx(kt, { p: s, size: 44 }),
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Hi, ",
        s.name
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: x, children: "Back" })
    ] }),
    (c == null ? void 0 : c.face_unlock) && c.suggested === s.id && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => E({ person: s.id, face: !0 }), children: "It's me (camera)" }),
    /* @__PURE__ */ o.jsx("div", { className: "dots", role: "status", "aria-label": `${p.length} digit${p.length === 1 ? "" : "s"} entered`, children: Array.from({ length: Math.max(4, p.length) }, (M, I) => /* @__PURE__ */ o.jsx("span", { className: I < p.length ? "on" : "" }, I)) }),
    /* @__PURE__ */ o.jsxs("div", { className: "keys", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((M) => /* @__PURE__ */ o.jsx("button", { onClick: () => j(M), children: M }, M)),
      /* @__PURE__ */ o.jsx("button", { onClick: () => w(p.slice(0, -1)), "aria-label": "Delete", children: "⌫" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => j("0"), children: "0" }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: p.length < 4, onClick: () => E({ person: s.id, pin: p }), children: "OK" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: S })
  ] });
}
function Ic({ api: a }) {
  const [c, s] = L.useState(""), [x, h] = L.useState(""), [p, w] = L.useState(!1), S = (E) => {
    E.length !== 6 || p || (w(!0), h(""), a.call("/api/ha/hub/pair", { code: E }).then((j) => Xf(a.screen, j.device_token)).catch((j) => {
      h(j.message), s("");
    }).finally(() => w(!1)));
  }, g = (E) => {
    const j = E.replace(/\D/g, "").slice(0, 6);
    s(j), j.length === 6 && S(j);
  };
  return /* @__PURE__ */ o.jsxs("form", { className: "pair", onSubmit: (E) => {
    E.preventDefault(), S(c);
  }, children: [
    /* @__PURE__ */ o.jsx("div", { className: "pair-icon", "aria-hidden": "true", children: /* @__PURE__ */ o.jsx(ni, { size: 64, tone: a.dark ? "dark" : "light", still: !0 }) }),
    /* @__PURE__ */ o.jsx("h2", { children: "Pair this screen" }),
    /* @__PURE__ */ o.jsxs("p", { className: "pair-sub", children: [
      "Enter the 6-digit code for ",
      /* @__PURE__ */ o.jsx("b", { children: a.screen }),
      "."
    ] }),
    /* @__PURE__ */ o.jsxs("label", { className: "pair-boxes", children: [
      Array.from({ length: 6 }, (E, j) => /* @__PURE__ */ o.jsx("span", { className: j < c.length ? "on" : j === c.length ? "next" : "", children: c[j] ?? "" }, j)),
      /* @__PURE__ */ o.jsx("input", { value: c, onChange: (E) => g(E.target.value), inputMode: "numeric", pattern: "[0-9]*", autoComplete: "one-time-code", "aria-label": "Pairing code", disabled: p })
    ] }),
    /* @__PURE__ */ o.jsx("button", { className: "primary pair-go", type: "submit", disabled: c.length !== 6 || p, children: p ? "Pairing…" : "Pair" }),
    x ? /* @__PURE__ */ o.jsx("div", { className: "pair-err", role: "alert", children: x }) : /* @__PURE__ */ o.jsx("p", { className: "pair-hint", children: "Ask whoever runs the server for a code. It works once, for 10 minutes." })
  ] });
}
function Rc(a) {
  const c = L.useRef(null), [s, x] = L.useState("");
  return L.useEffect(() => {
    var S;
    if (!a) return;
    let p = null, w = !1;
    return (S = navigator.mediaDevices) == null || S.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: !1 }).then((g) => {
      if (w) {
        g.getTracks().forEach((j) => j.stop());
        return;
      }
      p = g;
      const E = document.createElement("video");
      E.muted = !0, E.playsInline = !0, E.srcObject = g, E.play().catch(() => {
      }), c.current = E, x("");
    }).catch(() => x("FAITH can't use this tablet's camera. Allow camera access for Home Assistant (it needs https).")), () => {
      w = !0, p == null || p.getTracks().forEach((g) => g.stop()), c.current = null;
    };
  }, [a]), { grab: L.useCallback(() => {
    const p = c.current;
    if (!p || !p.videoWidth) return null;
    const w = Math.min(1, 640 / p.videoWidth), S = document.createElement("canvas");
    return S.width = Math.round(p.videoWidth * w), S.height = Math.round(p.videoHeight * w), S.getContext("2d").drawImage(p, 0, 0, S.width, S.height), S.toDataURL("image/jpeg", 0.8);
  }, []), err: s };
}
function Sp(a, c, s) {
  const x = Rc(c);
  return L.useEffect(() => {
    if (!c) return;
    let h = !1;
    const w = setInterval(async () => {
      if (h || document.hidden) return;
      const S = x.grab();
      if (S) {
        h = !0;
        try {
          const g = await a.call("/api/ha/hub/face", { image: S });
          s(g.suggested ?? null);
        } catch {
        }
        h = !1;
      }
    }, 4e3);
    return () => clearInterval(w);
  }, [c, x.grab]), x.err;
}
function jp({ api: a, teach: c, name: s, onClose: x }) {
  const [h, p] = L.useState(""), [w, S] = L.useState(null), [g, E] = L.useState(!1), j = Rc(c.face), M = async () => {
    p("Look at the screen…"), E(!0);
    let v = 0;
    try {
      for (let A = 0; A < 3; A++) {
        await new Promise((W) => setTimeout(W, 900));
        const H = j.grab();
        if (!H) {
          p("The camera isn't ready yet. Try again in a moment.");
          return;
        }
        try {
          v = (await a.call("/api/ha/hub/teach", { kind: "face", image: H })).samples, p(`Got it (${A + 1} of 3). Turn your head a little.`);
        } catch (W) {
          p(W.message);
          return;
        }
      }
      p(`Thanks, ${s}. FAITH has ${v} pictures of your face (only numbers, never the photo).`);
    } finally {
      E(!1);
    }
  }, I = async () => {
    if (w) {
      w.stop(), S(null);
      return;
    }
    try {
      const v = await navigator.mediaDevices.getUserMedia({ audio: !0 }), A = new MediaRecorder(v), H = [];
      A.ondataavailable = (W) => W.data.size && H.push(W.data), A.onstop = async () => {
        v.getTracks().forEach((ue) => ue.stop());
        const W = new Blob(H, { type: A.mimeType || "audio/webm" });
        try {
          const ue = await a.call("/api/ha/hub/teach", { kind: "voice", audio: fs(new Uint8Array(await W.arrayBuffer())), mime: W.type.split(";")[0] });
          p(`Saved. FAITH has ${ue.samples} recording${ue.samples === 1 ? "" : "s"} of your voice. Three or more work best.`);
        } catch (ue) {
          p(ue.message);
        }
      }, A.start(), S(A), p("Say a sentence or two in your normal voice, then tap Stop.");
    } catch {
      p("The microphone isn't available (Home Assistant needs https for it).");
    }
  };
  return /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsxs("div", { className: "pin", role: "dialog", "aria-label": "Teach FAITH your face and voice", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", style: { margin: 0 }, children: [
      /* @__PURE__ */ o.jsxs("h2", { children: [
        "Teach FAITH ",
        s
      ] }),
      /* @__PURE__ */ o.jsx("button", { className: "ghost", style: { marginLeft: "auto" }, onClick: () => {
        w == null || w.stop(), S(null), x();
      }, children: "Done" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", style: { textAlign: "center" }, children: "So this screen knows you. FAITH keeps numbers that describe your face and voice, never the picture or the recording. A photo of you can fool a camera, so a face only ever signs you in on screens set to allow it." }),
    c.face && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: M, disabled: !!w || g, children: g ? "Taking photos…" : "Teach my face" }),
    c.face && j.err && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: j.err }),
    c.voice && /* @__PURE__ */ o.jsx("button", { onClick: I, disabled: g, children: w ? "Stop and save" : "Teach my voice" }),
    /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", "aria-live": "polite", children: h })
  ] }) });
}
function bc(a, c) {
  var x;
  const s = L.useRef(0);
  L.useEffect(() => {
    if (!(c != null && c.hub)) return;
    const h = () => {
      Date.now() - s.current > 15e3 && (s.current = Date.now(), a.call("/api/ha/hub/activity").catch(() => {
      }));
    };
    return window.addEventListener("pointerdown", h, !0), () => window.removeEventListener("pointerdown", h, !0);
  }, [(x = c == null ? void 0 : c.hub) == null ? void 0 : x.person.id]), L.useEffect(() => {
    c && !c.hub && c.household && a.screen && zc(a.screen) && as(a.screen, null);
  }, [c]);
}
function Ac(a, c, s) {
  var S, g;
  const [x, h] = L.useState(0), [, p] = L.useState(0);
  L.useEffect(() => {
    h(c != null && c.hub ? Date.now() + c.hub.remaining_seconds * 1e3 : 0);
  }, [(S = c == null ? void 0 : c.hub) == null ? void 0 : S.remaining_seconds, (g = c == null ? void 0 : c.hub) == null ? void 0 : g.person.id]), L.useEffect(() => {
    if (!x) return;
    const E = setInterval(() => p((j) => j + 1), 1e3);
    return () => clearInterval(E);
  }, [x]);
  const w = x ? Math.max(0, Math.round((x - Date.now()) / 1e3)) : 1 / 0;
  return { soon: w <= 20, left: w, stay: () => a.call("/api/ha/hub/activity").then(s).catch(() => {
  }) };
}
const ds = async (a) => {
  await a.call("/api/ha/hub/signout").catch(() => {
  }), as(a.screen, null);
};
function Np({ api: a }) {
  const { data: c, err: s, load: x } = Vr(a, "/api/ha/view", { cards: [] }, 1e4), [h, p] = L.useState(null), [w, S] = L.useState(null), [g, E] = L.useState("");
  bc(a, c);
  const j = Ac(a, c, x);
  return a.screen ? s ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(s) }) }) : c ? c.hub ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.hub.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.hub.person.name }),
      /* @__PURE__ */ o.jsxs("div", { className: "sub", role: "status", children: [
        "Signed in on this screen",
        j.soon ? ` · signing out in ${j.left}s` : ""
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "right", children: [
      j.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: j.stay, children: "Stay" }),
      /* @__PURE__ */ o.jsx("button", { onClick: () => ds(a), children: "Sign out" })
    ] })
  ] }) }) : c.person ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
    /* @__PURE__ */ o.jsx(kt, { p: c.person, size: 44 }),
    /* @__PURE__ */ o.jsxs("div", { children: [
      /* @__PURE__ */ o.jsx("h2", { children: c.person.name }),
      /* @__PURE__ */ o.jsx("div", { className: "sub", children: "Your own Home Assistant account" })
    ] })
  ] }) }) : c.pair_needed ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Ic, { api: a }) }) : w ? /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx(Dc, { api: a, people: h, pick: w, onBack: () => S(null), onDone: () => {
    S(null), p(null);
  } }) }) : h ? /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx("h2", { children: "Who's here?" }),
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: () => p(null), children: "Cancel" }) })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "people", children: h.people.map((M) => /* @__PURE__ */ o.jsxs("button", { className: `person ${h.suggested === M.id ? "suggested" : ""}`, onClick: () => S(M), children: [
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
      /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: () => Lc(a).then((M) => {
        p(M);
        const I = M.people.find((v) => v.id === M.suggested);
        I && S(I);
      }).catch((M) => E(M.message)), children: "Sign in" }) })
    ] }),
    g && /* @__PURE__ */ o.jsx("div", { className: "err", children: g })
  ] }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "…" }) }) : /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { className: "err", children: [
    "Give this card the screen it's on: ",
    /* @__PURE__ */ o.jsx("code", { children: "screen: kitchen" })
  ] }) });
}
const Ep = [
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
], Cp = (a) => {
  var c;
  return ((c = Ep.find(([s]) => s.test(a))) == null ? void 0 : c[1]) ?? a.replace(/_/g, " ");
};
let _p;
const _n = () => _p ?? (_p = new AudioContext()), zp = (a) => {
  const c = new Uint8Array(a.fftSize);
  a.getByteTimeDomainData(c);
  let s = 0;
  for (const x of c) s += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(s / c.length) * 4);
}, fs = (a) => {
  let c = "";
  for (let s = 0; s < a.length; s += 32768) c += String.fromCharCode(...a.subarray(s, s + 32768));
  return btoa(c);
};
function ps(a, c, s = "") {
  const [x, h] = L.useState([]), [p, w] = L.useState(!1), [S, g] = L.useState(null), [E, j] = L.useState(!1), [M, I] = L.useState(0), v = L.useRef(null), A = L.useRef(null), H = L.useRef(null), W = L.useCallback(() => {
    v.current = null, a.call("/api/ha/chat/history").then((se) => {
      v.current = se.conversation_id, h(se.messages.map((Z) => ({ me: Z.role === "user", text: Z.content })));
    }).catch(() => h([]));
  }, [a]);
  L.useEffect(() => {
    W();
    const se = (Z) => {
      var K;
      ((K = Z.detail) == null ? void 0 : K.screen) === a.screen && W();
    };
    return window.addEventListener("faith-hub-changed", se), () => window.removeEventListener("faith-hub-changed", se);
  }, [W]);
  const [, ue] = L.useState(0);
  L.useEffect(() => {
    if (!M) return;
    const se = setTimeout(() => ue((Z) => Z + 1), 3100);
    return () => clearTimeout(se);
  }, [M]), L.useEffect(() => () => {
    var se;
    (se = H.current) == null || se.pause();
  }, []);
  const ke = async (se) => {
    var Z;
    try {
      const K = await a.call("/api/ha/speak", { text: se });
      (Z = H.current) == null || Z.pause();
      const de = new Audio(`data:${K.mime};base64,${K.audio}`), ie = _n().createAnalyser();
      ie.fftSize = 512, _n().createMediaElementSource(de).connect(ie), ie.connect(_n().destination), H.current = de, A.current = ie, j(!0);
      const ge = () => {
        H.current === de && (A.current = null, j(!1));
      };
      de.onended = ge, de.onerror = ge, await _n().resume(), await de.play();
    } catch {
      A.current = null, j(!1);
    }
  }, Te = async (se, Z) => {
    w(!0), h((K) => [...K, ...Z ? [{ me: !0, text: Z }] : [], { text: "…" }]);
    try {
      const K = await a.call("/api/ha/chat", { ...se, ...s ? { lead: s } : {}, conversation_id: v.current });
      v.current = K.conversation_id, h((de) => {
        var ie;
        return [
          ...de.slice(0, -1),
          ...K.heard ? [{ me: !0, text: K.heard + (K.speaker ? ` (${K.speaker.name}${K.own_view ? ", known by voice and face: their own view" : ""})` : "") }] : [],
          ...K.confirms.map((ge) => ({ text: "", confirm: ge })),
          ...K.approvals.map((ge) => ({ text: "", waiting: ge.summary })),
          { text: K.text, tools: K.tools, photos: (ie = K.photos) != null && ie.length ? K.photos : void 0 }
        ];
      }), I(Date.now()), c && K.text && ke(K.text);
    } catch (K) {
      h((de) => [...de.slice(0, -1), { text: ft(K.message) === K.message ? `Sorry, that didn't work: ${K.message}` : ft(K.message) }]);
    } finally {
      w(!1);
    }
  }, Se = async () => {
    var se;
    if (S) {
      S.stop(), g(null);
      return;
    }
    (se = H.current) == null || se.pause(), A.current = null, j(!1);
    try {
      const Z = await navigator.mediaDevices.getUserMedia({ audio: !0 }), K = new MediaRecorder(Z), de = [];
      try {
        const ie = _n().createAnalyser();
        ie.fftSize = 512, _n().createMediaStreamSource(Z).connect(ie), A.current = ie, _n().resume();
      } catch {
      }
      K.ondataavailable = (ie) => ie.data.size && de.push(ie.data), K.onstop = async () => {
        Z.getTracks().forEach((ge) => ge.stop()), A.current = null;
        const ie = new Blob(de, { type: K.mimeType || "audio/webm" });
        Te({ audio: fs(new Uint8Array(await ie.arrayBuffer())), mime: ie.type.split(";")[0] }, "");
      }, K.start(), g(K);
    } catch {
      h((Z) => [...Z, { text: "The microphone isn't available (Home Assistant needs https for it)." }]);
    }
  }, Pe = (se, Z) => a.call(`/api/ha/confirm/${se}`, { approve: Z }).then((K) => h((de) => de.map((ie) => {
    var ge;
    return ((ge = ie.confirm) == null ? void 0 : ge.id) === se ? { ...ie, confirm: { ...ie.confirm, done: K.text } } : ie;
  }))).catch((K) => h((de) => [...de, { text: K.message }])), xe = L.useCallback(() => A.current ? zp(A.current) : void 0, []), ce = S ? "listening" : p ? "thinking" : E || !c && Date.now() - M < 3e3 ? "speaking" : "idle";
  return { lines: x, busy: p, rec: S, state: ce, level: xe, send: Te, mic: Se, answer: Pe, fresh: () => {
    v.current = null, h([]);
  } };
}
function Fc({ api: a, photos: c }) {
  const [s, x] = L.useState({});
  L.useEffect(() => {
    let p = !0;
    for (const w of c) a.call("/api/ha/photo", { source: w.source, id: w.id }).then((S) => p && x((g) => ({ ...g, [w.id]: S.data_url }))).catch(() => {
    });
    return () => {
      p = !1;
    };
  }, [c.map((p) => p.id).join()]);
  const h = (p) => {
    var w;
    return [p.kind === "video" ? "Video" : "Photo", p.taken && `from ${p.taken.slice(0, 10)}`, p.place && `in ${p.place}`, ((w = p.people) == null ? void 0 : w.length) && `with ${p.people.join(", ")}`].filter(Boolean).join(" ");
  };
  return /* @__PURE__ */ o.jsx("div", { className: "photos", children: c.map((p) => /* @__PURE__ */ o.jsxs("a", { href: p.link, target: "_blank", rel: "noreferrer", "aria-label": `${h(p)}. Opens in Immich.`, title: h(p), children: [
    s[p.id] ? /* @__PURE__ */ o.jsx("img", { src: s[p.id], alt: "" }) : /* @__PURE__ */ o.jsx("span", { className: "ph" }),
    p.kind === "video" && /* @__PURE__ */ o.jsx("span", { className: "vid", children: "Video" })
  ] }, p.id)) });
}
function hs({ l: a, answer: c }) {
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
const Tp = 28e6;
async function Pp(a) {
  var h;
  const c = await createImageBitmap(a), s = Math.min(1, 1600 / Math.max(c.width, c.height)), x = document.createElement("canvas");
  return x.width = Math.round(c.width * s), x.height = Math.round(c.height * s), x.getContext("2d").drawImage(c, 0, 0, x.width, x.height), (h = c.close) == null || h.call(c), x.toDataURL("image/jpeg", 0.85);
}
function $c({ c: a, placeholder: c = "Ask FAITH" }) {
  const [s, x] = L.useState(""), [h, p] = L.useState(null), [w, S] = L.useState(""), g = L.useRef(null), E = async (M) => {
    if (S(""), !!M)
      try {
        if (M.type.startsWith("video/")) {
          if (M.size > Tp) {
            S("That video is too long to send. Keep it under about 20 seconds, or send a photo.");
            return;
          }
          p({ kind: "video", data: fs(new Uint8Array(await M.arrayBuffer())), mime: M.type, name: M.name });
        } else p({ kind: "photo", data: await Pp(M) });
      } catch {
        S("That picture didn't open on this phone. Try taking it again, or pick another.");
      }
  }, j = () => {
    const M = s.trim();
    if (!M && !h || a.busy) return;
    const I = { text: M };
    (h == null ? void 0 : h.kind) === "photo" && (I.image = h.data), (h == null ? void 0 : h.kind) === "video" && (I.video = h.data, I.video_mime = h.mime), a.send(I, h ? `${h.kind === "photo" ? "📷 Photo" : "🎞️ Video"}${M ? `: ${M}` : ""}` : M), x(""), p(null);
  };
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    (h || w) && /* @__PURE__ */ o.jsxs("div", { className: "attached", role: "status", children: [
      (h == null ? void 0 : h.kind) === "photo" && /* @__PURE__ */ o.jsx("img", { src: h.data, alt: "The photo you're sending" }),
      (h == null ? void 0 : h.kind) === "video" && /* @__PURE__ */ o.jsxs("span", { children: [
        "🎞️ ",
        h.name
      ] }),
      w && /* @__PURE__ */ o.jsx("span", { children: w }),
      h && /* @__PURE__ */ o.jsx("button", { type: "button", className: "ghost", "aria-label": "Remove the attachment", onClick: () => p(null), children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:close" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("form", { className: "ask", onSubmit: (M) => {
      M.preventDefault(), j();
    }, children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: a.rec ? "rec" : "", title: a.rec ? "Stop and send" : "Talk", "aria-label": a.rec ? "Stop recording and send" : "Talk to FAITH", "aria-pressed": !!a.rec, disabled: a.busy, onClick: a.mic, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: a.rec ? "mdi:stop" : "mdi:microphone" }) }),
      /* @__PURE__ */ o.jsx("button", { type: "button", title: "Photo or video", "aria-label": "Show FAITH a photo or video", disabled: a.busy || !!a.rec, onClick: () => {
        var M;
        return (M = g.current) == null ? void 0 : M.click();
      }, children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:camera" }) }),
      /* @__PURE__ */ o.jsx("input", { ref: g, type: "file", accept: "image/*,video/*", hidden: !0, "aria-hidden": "true", tabIndex: -1, onChange: (M) => {
        var I;
        E((I = M.target.files) == null ? void 0 : I[0]), M.target.value = "";
      } }),
      /* @__PURE__ */ o.jsx("input", { value: s, onChange: (M) => x(M.target.value), "aria-label": "Message to FAITH", placeholder: a.rec ? "Listening… tap stop when done" : h ? "What should FAITH look for? (optional)" : c }),
      /* @__PURE__ */ o.jsx("button", { className: "primary", type: "submit", disabled: a.busy || !s.trim() && !h, title: "Send", "aria-label": "Send", children: /* @__PURE__ */ o.jsx("ha-icon", { icon: "mdi:send" }) })
    ] })
  ] });
}
function Mp({ api: a, config: c }) {
  const s = ps(a, c.speak === !0), x = L.useRef(null);
  return L.useEffect(() => {
    var h;
    (h = x.current) == null || h.scrollIntoView({ block: "nearest" });
  }, [s.lines]), /* @__PURE__ */ o.jsxs("ha-card", { children: [
    /* @__PURE__ */ o.jsxs("div", { className: "head", children: [
      /* @__PURE__ */ o.jsx(ni, { className: "emblem", size: 56, tone: a.dark ? "dark" : "light", state: s.state, level: s.level }),
      /* @__PURE__ */ o.jsx("h2", { children: c.title ?? "Ask FAITH" }),
      s.lines.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "right", children: /* @__PURE__ */ o.jsx("button", { className: "ghost", onClick: s.fresh, children: "New" }) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "chat", role: "log", "aria-live": "polite", "aria-label": "Conversation with FAITH", children: [
      !s.lines.length && /* @__PURE__ */ o.jsx("div", { className: "empty", children: "What's on today? What's for dinner? Add milk to the list. Turn off the lights." }),
      s.lines.map((h, p) => {
        var w, S;
        return h.confirm || h.waiting ? /* @__PURE__ */ o.jsx(hs, { l: h, answer: s.answer }, p) : /* @__PURE__ */ o.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: h.me ? "flex-end" : "flex-start" }, children: [
          /* @__PURE__ */ o.jsx("div", { className: `msg ${h.me ? "me" : "faith"}`, children: h.me ? h.text : /* @__PURE__ */ o.jsx(cs, { text: h.text }) }),
          !!((w = h.photos) != null && w.length) && /* @__PURE__ */ o.jsx(Fc, { api: a, photos: h.photos }),
          !!((S = h.tools) != null && S.length) && /* @__PURE__ */ o.jsx("div", { className: "chips", children: [...new Set(h.tools.map(Cp))].map((g) => /* @__PURE__ */ o.jsx("span", { className: "chip", children: g }, g)) })
        ] }, p);
      }),
      /* @__PURE__ */ o.jsx("div", { ref: x })
    ] }),
    /* @__PURE__ */ o.jsx($c, { c: s })
  ] });
}
const Lp = (a) => a.getHours() < 5 ? "Good night" : a.getHours() < 12 ? "Good morning" : a.getHours() < 18 ? "Good afternoon" : "Good evening";
function Dp({ api: a, config: c }) {
  var Ie, se, Z, K, de, ie, ge, Re;
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/view", { cards: c.cards ?? ["today"] }, 3e4), p = ps(a, c.speak !== !1), [w, S] = L.useState(/* @__PURE__ */ new Date()), [g, E] = L.useState(null), [j, M] = L.useState(null), [I, v] = L.useState(!1);
  L.useEffect(() => {
    const X = setInterval(() => S(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(X);
  }, []), L.useEffect(() => {
    s != null && s.hub || v(!1);
  }, [(Ie = s == null ? void 0 : s.hub) == null ? void 0 : Ie.person.id]), bc(a, s);
  const A = Ac(a, s, h), H = !!a.screen && !!s && !s.person;
  L.useEffect(() => {
    H && (s != null && s.can_sign_in) && Lc(a).then(E).catch(() => {
    });
  }, [H, s == null ? void 0 : s.can_sign_in, (se = s == null ? void 0 : s.hub) == null ? void 0 : se.person.id]);
  const W = Sp(a, !!(H && (g != null && g.face_scan) && !(s != null && s.hub) && !j), (X) => E((he) => he && he.suggested !== X ? { ...he, suggested: X } : he)), ue = ((Z = s == null ? void 0 : s.hub) == null ? void 0 : Z.person) ?? (s == null ? void 0 : s.person) ?? null, ke = [...p.lines].reverse().find((X) => !X.me && !X.confirm && !X.waiting), Te = [...p.lines].reverse().find((X) => X.me), Se = p.lines.filter((X) => X.confirm && !X.confirm.done || X.waiting).slice(-2), Pe = s == null ? void 0 : s.cards.flatMap((X) => X.kind === "schedule" ? X.items ?? [] : []).find((X) => !X.done && vp(X.time, w)), xe = Number(c.size) || 300, ce = p.rec ? "Listening… tap FAITH to send" : p.busy ? "Thinking…" : p.state === "speaking" ? "" : "Tap FAITH to talk";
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
        (s == null ? void 0 : s.hub) && A.soon && /* @__PURE__ */ o.jsxs("span", { className: "pill", role: "status", children: [
          "Signing out ",
          s.hub.person.name,
          " in ",
          A.left,
          "s"
        ] }),
        (s == null ? void 0 : s.hub) && A.soon && /* @__PURE__ */ o.jsx("button", { className: "primary", onClick: A.stay, children: "Stay" }),
        ((K = s == null ? void 0 : s.hub) == null ? void 0 : K.teach) && (s.hub.teach.face || s.hub.teach.voice) && /* @__PURE__ */ o.jsx("button", { onClick: () => v(!0), children: "Teach FAITH me" }),
        (s == null ? void 0 : s.hub) && /* @__PURE__ */ o.jsxs("button", { onClick: () => ds(a).then(h), children: [
          "Sign out ",
          s.hub.person.name
        ] })
      ] })
    ] }),
    x && /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }),
    /* @__PURE__ */ o.jsxs("div", { className: "hub-mid", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "hello", children: [
        Lp(w),
        ", ",
        /* @__PURE__ */ o.jsx("em", { children: ue ? ue.name : "Everyone" }),
        "."
      ] }),
      (Pe || !!((de = s == null ? void 0 : s.home) != null && de.length)) && /* @__PURE__ */ o.jsx("div", { className: "meta", children: [Pe ? `Next: ${Hr(Pe.time)} ${Pe.title}` : "", (ie = s == null ? void 0 : s.home) != null && ie.length ? `Home now: ${s.home.map((X) => X.name).join(", ")}` : ""].filter(Boolean).join(" · ") }),
      /* @__PURE__ */ o.jsx("button", { className: "orb", onClick: p.mic, disabled: p.busy, "aria-label": p.rec ? "Stop and send" : "Talk to FAITH", children: /* @__PURE__ */ o.jsx(ni, { size: xe, tone: a.dark ? "dark" : "light", state: p.state, level: p.level }) }),
      ce && /* @__PURE__ */ o.jsx("div", { className: "hint", children: ce }),
      Te && !p.rec && /* @__PURE__ */ o.jsxs("div", { className: "heard", children: [
        "“",
        Te.text,
        "”"
      ] }),
      /* @__PURE__ */ o.jsx("div", { "aria-live": "polite", children: ke && ke.text !== "…" && /* @__PURE__ */ o.jsxs("div", { className: "reply", children: [
        /* @__PURE__ */ o.jsx(cs, { text: ke.text }),
        !!((ge = ke.photos) != null && ge.length) && /* @__PURE__ */ o.jsx(Fc, { api: a, photos: ke.photos.slice(0, 6) })
      ] }) }),
      Se.map((X, he) => /* @__PURE__ */ o.jsx(hs, { l: X, answer: p.answer }, he))
    ] }),
    c.show_input !== !1 && /* @__PURE__ */ o.jsx($c, { c: p, placeholder: "Or type to FAITH" }),
    H && (s == null ? void 0 : s.pair_needed) && /* @__PURE__ */ o.jsx("div", { className: "faces", children: /* @__PURE__ */ o.jsx(Ic, { api: a }) }),
    H && g && !(s != null && s.hub) && /* @__PURE__ */ o.jsxs("div", { className: "faces", children: [
      g.people.map((X) => /* @__PURE__ */ o.jsxs("button", { className: `face ${g.suggested === X.id ? "on" : ""}`, "aria-current": g.suggested === X.id ? "true" : void 0, onClick: () => M(X), children: [
        /* @__PURE__ */ o.jsx(kt, { p: X, size: 56, ring: g.suggested === X.id }),
        X.name,
        g.suggested === X.id && /* @__PURE__ */ o.jsx("span", { className: "pill", children: "I see you" })
      ] }, X.id)),
      W && /* @__PURE__ */ o.jsx("div", { className: "meta", role: "status", children: W })
    ] }),
    I && ((Re = s == null ? void 0 : s.hub) == null ? void 0 : Re.teach) && /* @__PURE__ */ o.jsx(jp, { api: a, teach: s.hub.teach, name: s.hub.person.name, onClose: () => v(!1) }),
    j && /* @__PURE__ */ o.jsx("div", { className: "overlay", children: /* @__PURE__ */ o.jsx(Dc, { api: a, people: g, pick: j, onBack: () => M(null), onDone: () => {
      M(null), h();
    } }) })
  ] });
}
const Nc = (a) => {
  try {
    return new Intl.NumberFormat([], { style: "currency", currency: a.currency || "USD" }).format(a.amount);
  } catch {
    return `${a.amount.toFixed(2)} ${a.currency}`;
  }
};
function Ip({ api: a, config: c }) {
  const { data: s, err: x, load: h } = Vr(a, "/api/ha/rewards"), [p, w] = L.useState(""), S = (E, j, M) => a.call(E, { args: j }).then((I) => {
    w(I.approval ? `${M} A grown-up will approve it.` : M), h();
  }).catch((I) => w(I.message));
  if (x) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "err", role: "alert", children: ft(x) }) });
  if (!s) return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsx("div", { className: "empty", children: "Loading…" }) });
  const g = (E) => `${E} pt${E === 1 ? "" : "s"}`;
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
            /* @__PURE__ */ o.jsx("b", { children: Nc(s.me.card) })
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
            g(E.points)
          ] }),
          /* @__PURE__ */ o.jsx("button", { onClick: () => S("/api/ha/rewards/claim", { activity: E.id }, `Asked for ${g(E.points)} for "${E.name}".`), children: "I did it" })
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
          /* @__PURE__ */ o.jsx("span", { className: "pill", children: g(E.cost) }),
          /* @__PURE__ */ o.jsx("button", { className: "primary", disabled: s.me.points < E.cost, onClick: () => S("/api/ha/rewards/redeem", { reward: E.id }, `Asked for "${E.name}".`), children: "Get it" })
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
            Nc(E.card)
          ] })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "pill", children: g(E.points) }),
        s.can_give && /* @__PURE__ */ o.jsx("div", { className: "btns", children: s.allowed_points.map((j) => /* @__PURE__ */ o.jsxs("button", { "aria-label": `Give ${E.name} ${g(j)}`, onClick: () => S("/api/ha/rewards/award", { person: E.id, points: j, reason: "Well done (from the dashboard)" }, `Gave ${E.name} ${g(j)}.`), children: [
          "+",
          j
        ] }, j)) })
      ] }, E.id)) }),
      !s.can_give && s.kids.length > 0 && /* @__PURE__ */ o.jsx("div", { className: "meta", children: "Sign in to give points." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "toast", role: "status", children: p })
  ] });
}
const Ec = ["Ask me anything about home.", "What's for dinner? Just ask.", "Need something added to the list?", "Ask what's coming up this week.", "I can check if Plex is up.", "Tap and talk. I'm listening.", "Ask about the weather today."];
function Rp({ api: a, config: c }) {
  const s = c.quote ?? Ec[Math.floor(Date.now() / 864e5) % Ec.length], x = L.useRef(null), h = () => {
    var p;
    return (p = x.current) == null ? void 0 : p.dispatchEvent(new CustomEvent("hass-action", {
      bubbles: !0,
      composed: !0,
      detail: { config: { tap_action: { action: "assist", pipeline_id: c.pipeline_id, start_listening: !0 } }, action: "tap" }
    }));
  };
  return /* @__PURE__ */ o.jsx("ha-card", { children: /* @__PURE__ */ o.jsxs("div", { ref: x, className: "talk", role: "button", tabIndex: 0, "aria-label": "Talk to the house", onClick: h, onKeyDown: (p) => {
    (p.key === "Enter" || p.key === " ") && h();
  }, children: [
    /* @__PURE__ */ o.jsx(ni, { size: c.size ?? 72, tone: a.dark ? "dark" : "light", state: "idle" }),
    /* @__PURE__ */ o.jsx("div", { className: "talk-quote", children: s })
  ] }) });
}
function zn(a, c, s, x, h) {
  if (customElements.get(a)) return;
  class p extends HTMLElement {
    constructor() {
      super(...arguments);
      Ke(this, "_hass");
      Ke(this, "_config");
      Ke(this, "_root");
      Ke(this, "_api");
    }
    setConfig(g) {
      this._config = { ...g }, this._api = void 0, this.render();
    }
    set hass(g) {
      const E = !this._hass;
      this._hass = g, qf(g), E && this.render();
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
          const g = this.shadowRoot ?? this.attachShadow({ mode: "open" }), E = document.createElement("style");
          E.textContent = Gf, g.appendChild(E);
          const j = document.createElement("div");
          g.appendChild(j), this._root = Kf.createRoot(j);
        }
        this._api ?? (this._api = Jf(() => this._hass, this._config)), this._root.render(/* @__PURE__ */ o.jsx(x, { api: this._api, config: this._config }));
      }
    }
  }
  customElements.define(a, p), (window.customCards ?? (window.customCards = [])).push({ type: a, name: c, description: s, preview: !1 });
}
let Cc = !1;
function ns() {
  if (!Cc) {
    Cc = !0, zn("faith-card", "FAITH", "The family's day from FAITH: today, meals, shopping, chores, the house and approvals, for whoever is looking.", kp, 6), zn("faith-who-card", "FAITH: who's here", "For a shared tablet: shows who is signed in, and lets a person sign in with their PIN.", Np, 2), zn("faith-chat-card", "FAITH: chat", "Talk or type to FAITH.", Mp, 6), zn("faith-hub-card", "FAITH: hub", "The wall screen: FAITH in the middle (tap to talk, answers out loud), the time, and who's here.", Dp, 9), zn("faith-wall-card", "FAITH: family calendar", "The family wall calendar: the week or month coloured by person, dinner, chores, points and countdowns. Add an event by typing or talking.", ap, 12), zn("faith-talk-card", "FAITH: talk", "FAITH's moving emblem and a short line; tap to talk to the house.", Rp, 2), zn("faith-rewards-card", "FAITH: points & rewards", "Children's points, jobs to claim and rewards; parents give points.", Ip, 4);
    for (const a of [0, 500, 2e3, 6e3]) setTimeout(bp, a);
  }
}
const _c = () => !!customElements.get("home-assistant");
if (_c()) ns();
else {
  const a = setInterval(() => {
    _c() && (clearInterval(a), ns());
  }, 50);
  setTimeout(() => {
    clearInterval(a), ns();
  }, 2e4);
}
function bp() {
  const a = [], c = (s) => s.querySelectorAll("*").forEach((x) => {
    var h;
    if (x.tagName === "HUI-ERROR-CARD") {
      const p = x._config ?? x.config ?? {};
      /faith-[a-z-]*card/.test(`${((h = p.origConfig) == null ? void 0 : h.type) ?? ""} ${p.message ?? ""} ${p.error ?? ""}`) && a.push(x);
    }
    x.shadowRoot && c(x.shadowRoot);
  });
  c(document);
  for (const s of a) s.dispatchEvent(new CustomEvent("ll-rebuild", { bubbles: !0, composed: !0 }));
  return a.length;
}
export {
  kt as Avatar,
  hs as Held,
  cs as Md,
  os as inkOn,
  ft as plain,
  ds as signOut,
  ps as useChat,
  Vr as useView
};
