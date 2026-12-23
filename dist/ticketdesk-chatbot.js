var Km = Object.defineProperty;
var Xm = (e, t, n) => t in e ? Km(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Y = (e, t, n) => Xm(e, typeof t != "symbol" ? t + "" : t, n);
function tf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var nf = { exports: {} }, B = {};
var jo = Symbol.for("react.element"), Gm = Symbol.for("react.portal"), Zm = Symbol.for("react.fragment"), qm = Symbol.for("react.strict_mode"), Jm = Symbol.for("react.profiler"), e0 = Symbol.for("react.provider"), t0 = Symbol.for("react.context"), n0 = Symbol.for("react.forward_ref"), r0 = Symbol.for("react.suspense"), o0 = Symbol.for("react.memo"), i0 = Symbol.for("react.lazy"), Ou = Symbol.iterator;
function l0(e) {
  return e === null || typeof e != "object" ? null : (e = Ou && e[Ou] || e["@@iterator"], typeof e == "function" ? e : null);
}
var rf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, of = Object.assign, lf = {};
function Cr(e, t, n) {
  this.props = e, this.context = t, this.refs = lf, this.updater = n || rf;
}
Cr.prototype.isReactComponent = {};
Cr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Cr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function sf() {
}
sf.prototype = Cr.prototype;
function Ca(e, t, n) {
  this.props = e, this.context = t, this.refs = lf, this.updater = n || rf;
}
var _a = Ca.prototype = new sf();
_a.constructor = Ca;
of(_a, Cr.prototype);
_a.isPureReactComponent = !0;
var Au = Array.isArray, af = Object.prototype.hasOwnProperty, Ea = { current: null }, uf = { key: !0, ref: !0, __self: !0, __source: !0 };
function cf(e, t, n) {
  var r, o = {}, i = null, l = null;
  if (t != null) for (r in t.ref !== void 0 && (l = t.ref), t.key !== void 0 && (i = "" + t.key), t) af.call(t, r) && !uf.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var a = Array(s), u = 0; u < s; u++) a[u] = arguments[u + 2];
    o.children = a;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: jo, type: e, key: i, ref: l, props: o, _owner: Ea.current };
}
function s0(e, t) {
  return { $$typeof: jo, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Na(e) {
  return typeof e == "object" && e !== null && e.$$typeof === jo;
}
function a0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Uu = /\/+/g;
function bl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? a0("" + e.key) : t.toString(36);
}
function ii(e, t, n, r, o) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var l = !1;
  if (e === null) l = !0;
  else switch (i) {
    case "string":
    case "number":
      l = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case jo:
        case Gm:
          l = !0;
      }
  }
  if (l) return l = e, o = o(l), e = r === "" ? "." + bl(l, 0) : r, Au(o) ? (n = "", e != null && (n = e.replace(Uu, "$&/") + "/"), ii(o, t, n, "", function(u) {
    return u;
  })) : o != null && (Na(o) && (o = s0(o, n + (!o.key || l && l.key === o.key ? "" : ("" + o.key).replace(Uu, "$&/") + "/") + e)), t.push(o)), 1;
  if (l = 0, r = r === "" ? "." : r + ":", Au(e)) for (var s = 0; s < e.length; s++) {
    i = e[s];
    var a = r + bl(i, s);
    l += ii(i, t, n, a, o);
  }
  else if (a = l0(e), typeof a == "function") for (e = a.call(e), s = 0; !(i = e.next()).done; ) i = i.value, a = r + bl(i, s++), l += ii(i, t, n, a, o);
  else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return l;
}
function Mo(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return ii(e, r, "", "", function(i) {
    return t.call(n, i, o++);
  }), r;
}
function u0(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Ae = { current: null }, li = { transition: null }, c0 = { ReactCurrentDispatcher: Ae, ReactCurrentBatchConfig: li, ReactCurrentOwner: Ea };
function df() {
  throw Error("act(...) is not supported in production builds of React.");
}
B.Children = { map: Mo, forEach: function(e, t, n) {
  Mo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Mo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Mo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Na(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
B.Component = Cr;
B.Fragment = Zm;
B.Profiler = Jm;
B.PureComponent = Ca;
B.StrictMode = qm;
B.Suspense = r0;
B.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = c0;
B.act = df;
B.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = of({}, e.props), o = e.key, i = e.ref, l = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, l = Ea.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (a in t) af.call(t, a) && !uf.hasOwnProperty(a) && (r[a] = t[a] === void 0 && s !== void 0 ? s[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    s = Array(a);
    for (var u = 0; u < a; u++) s[u] = arguments[u + 2];
    r.children = s;
  }
  return { $$typeof: jo, type: e.type, key: o, ref: i, props: r, _owner: l };
};
B.createContext = function(e) {
  return e = { $$typeof: t0, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: e0, _context: e }, e.Consumer = e;
};
B.createElement = cf;
B.createFactory = function(e) {
  var t = cf.bind(null, e);
  return t.type = e, t;
};
B.createRef = function() {
  return { current: null };
};
B.forwardRef = function(e) {
  return { $$typeof: n0, render: e };
};
B.isValidElement = Na;
B.lazy = function(e) {
  return { $$typeof: i0, _payload: { _status: -1, _result: e }, _init: u0 };
};
B.memo = function(e, t) {
  return { $$typeof: o0, type: e, compare: t === void 0 ? null : t };
};
B.startTransition = function(e) {
  var t = li.transition;
  li.transition = {};
  try {
    e();
  } finally {
    li.transition = t;
  }
};
B.unstable_act = df;
B.useCallback = function(e, t) {
  return Ae.current.useCallback(e, t);
};
B.useContext = function(e) {
  return Ae.current.useContext(e);
};
B.useDebugValue = function() {
};
B.useDeferredValue = function(e) {
  return Ae.current.useDeferredValue(e);
};
B.useEffect = function(e, t) {
  return Ae.current.useEffect(e, t);
};
B.useId = function() {
  return Ae.current.useId();
};
B.useImperativeHandle = function(e, t, n) {
  return Ae.current.useImperativeHandle(e, t, n);
};
B.useInsertionEffect = function(e, t) {
  return Ae.current.useInsertionEffect(e, t);
};
B.useLayoutEffect = function(e, t) {
  return Ae.current.useLayoutEffect(e, t);
};
B.useMemo = function(e, t) {
  return Ae.current.useMemo(e, t);
};
B.useReducer = function(e, t, n) {
  return Ae.current.useReducer(e, t, n);
};
B.useRef = function(e) {
  return Ae.current.useRef(e);
};
B.useState = function(e) {
  return Ae.current.useState(e);
};
B.useSyncExternalStore = function(e, t, n) {
  return Ae.current.useSyncExternalStore(e, t, n);
};
B.useTransition = function() {
  return Ae.current.useTransition();
};
B.version = "18.3.1";
nf.exports = B;
var C = nf.exports;
const At = /* @__PURE__ */ tf(C);
var ff = { exports: {} }, ut = {}, pf = { exports: {} }, hf = {};
(function(e) {
  function t($, M) {
    var L = $.length;
    $.push(M);
    e: for (; 0 < L; ) {
      var H = L - 1 >>> 1, G = $[H];
      if (0 < o(G, M)) $[H] = M, $[L] = G, L = H;
      else break e;
    }
  }
  function n($) {
    return $.length === 0 ? null : $[0];
  }
  function r($) {
    if ($.length === 0) return null;
    var M = $[0], L = $.pop();
    if (L !== M) {
      $[0] = L;
      e: for (var H = 0, G = $.length, Pe = G >>> 1; H < Pe; ) {
        var T = 2 * (H + 1) - 1, Z = $[T], Q = T + 1, ee = $[Q];
        if (0 > o(Z, L)) Q < G && 0 > o(ee, Z) ? ($[H] = ee, $[Q] = L, H = Q) : ($[H] = Z, $[T] = L, H = T);
        else if (Q < G && 0 > o(ee, L)) $[H] = ee, $[Q] = L, H = Q;
        else break e;
      }
    }
    return M;
  }
  function o($, M) {
    var L = $.sortIndex - M.sortIndex;
    return L !== 0 ? L : $.id - M.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var l = Date, s = l.now();
    e.unstable_now = function() {
      return l.now() - s;
    };
  }
  var a = [], u = [], p = 1, h = null, g = 3, v = !1, y = !1, k = !1, S = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m($) {
    for (var M = n(u); M !== null; ) {
      if (M.callback === null) r(u);
      else if (M.startTime <= $) r(u), M.sortIndex = M.expirationTime, t(a, M);
      else break;
      M = n(u);
    }
  }
  function x($) {
    if (k = !1, m($), !y) if (n(a) !== null) y = !0, ie(N);
    else {
      var M = n(u);
      M !== null && ke(x, M.startTime - $);
    }
  }
  function N($, M) {
    y = !1, k && (k = !1, f(w), w = -1), v = !0;
    var L = g;
    try {
      for (m(M), h = n(a); h !== null && (!(h.expirationTime > M) || $ && !X()); ) {
        var H = h.callback;
        if (typeof H == "function") {
          h.callback = null, g = h.priorityLevel;
          var G = H(h.expirationTime <= M);
          M = e.unstable_now(), typeof G == "function" ? h.callback = G : h === n(a) && r(a), m(M);
        } else r(a);
        h = n(a);
      }
      if (h !== null) var Pe = !0;
      else {
        var T = n(u);
        T !== null && ke(x, T.startTime - M), Pe = !1;
      }
      return Pe;
    } finally {
      h = null, g = L, v = !1;
    }
  }
  var E = !1, j = null, w = -1, R = 5, z = -1;
  function X() {
    return !(e.unstable_now() - z < R);
  }
  function W() {
    if (j !== null) {
      var $ = e.unstable_now();
      z = $;
      var M = !0;
      try {
        M = j(!0, $);
      } finally {
        M ? F() : (E = !1, j = null);
      }
    } else E = !1;
  }
  var F;
  if (typeof c == "function") F = function() {
    c(W);
  };
  else if (typeof MessageChannel < "u") {
    var te = new MessageChannel(), ve = te.port2;
    te.port1.onmessage = W, F = function() {
      ve.postMessage(null);
    };
  } else F = function() {
    S(W, 0);
  };
  function ie($) {
    j = $, E || (E = !0, F());
  }
  function ke($, M) {
    w = S(function() {
      $(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function($) {
    $.callback = null;
  }, e.unstable_continueExecution = function() {
    y || v || (y = !0, ie(N));
  }, e.unstable_forceFrameRate = function($) {
    0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : R = 0 < $ ? Math.floor(1e3 / $) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return g;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function($) {
    switch (g) {
      case 1:
      case 2:
      case 3:
        var M = 3;
        break;
      default:
        M = g;
    }
    var L = g;
    g = M;
    try {
      return $();
    } finally {
      g = L;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function($, M) {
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
    var L = g;
    g = $;
    try {
      return M();
    } finally {
      g = L;
    }
  }, e.unstable_scheduleCallback = function($, M, L) {
    var H = e.unstable_now();
    switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? H + L : H) : L = H, $) {
      case 1:
        var G = -1;
        break;
      case 2:
        G = 250;
        break;
      case 5:
        G = 1073741823;
        break;
      case 4:
        G = 1e4;
        break;
      default:
        G = 5e3;
    }
    return G = L + G, $ = { id: p++, callback: M, priorityLevel: $, startTime: L, expirationTime: G, sortIndex: -1 }, L > H ? ($.sortIndex = L, t(u, $), n(a) === null && $ === n(u) && (k ? (f(w), w = -1) : k = !0, ke(x, L - H))) : ($.sortIndex = G, t(a, $), y || v || (y = !0, ie(N))), $;
  }, e.unstable_shouldYield = X, e.unstable_wrapCallback = function($) {
    var M = g;
    return function() {
      var L = g;
      g = M;
      try {
        return $.apply(this, arguments);
      } finally {
        g = L;
      }
    };
  };
})(hf);
pf.exports = hf;
var d0 = pf.exports;
var f0 = C, at = d0;
function _(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var mf = /* @__PURE__ */ new Set(), lo = {};
function Hn(e, t) {
  mr(e, t), mr(e + "Capture", t);
}
function mr(e, t) {
  for (lo[e] = t, e = 0; e < t.length; e++) mf.add(t[e]);
}
var Ht = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), vs = Object.prototype.hasOwnProperty, p0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Bu = {}, Vu = {};
function h0(e) {
  return vs.call(Vu, e) ? !0 : vs.call(Bu, e) ? !1 : p0.test(e) ? Vu[e] = !0 : (Bu[e] = !0, !1);
}
function m0(e, t, n, r) {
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
function g0(e, t, n, r) {
  if (t === null || typeof t > "u" || m0(e, t, n, r)) return !0;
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
function Ue(e, t, n, r, o, i, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
}
var $e = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  $e[e] = new Ue(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  $e[t] = new Ue(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  $e[e] = new Ue(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  $e[e] = new Ue(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  $e[e] = new Ue(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  $e[e] = new Ue(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  $e[e] = new Ue(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  $e[e] = new Ue(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  $e[e] = new Ue(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var $a = /[\-:]([a-z])/g;
function Ta(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    $a,
    Ta
  );
  $e[t] = new Ue(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace($a, Ta);
  $e[t] = new Ue(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace($a, Ta);
  $e[t] = new Ue(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  $e[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
$e.xlinkHref = new Ue("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  $e[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ja(e, t, n, r) {
  var o = $e.hasOwnProperty(t) ? $e[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (g0(t, n, o, r) && (n = null), r || o === null ? h0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Zt = f0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Io = Symbol.for("react.element"), Gn = Symbol.for("react.portal"), Zn = Symbol.for("react.fragment"), Pa = Symbol.for("react.strict_mode"), ws = Symbol.for("react.profiler"), gf = Symbol.for("react.provider"), yf = Symbol.for("react.context"), Ra = Symbol.for("react.forward_ref"), xs = Symbol.for("react.suspense"), ks = Symbol.for("react.suspense_list"), ba = Symbol.for("react.memo"), nn = Symbol.for("react.lazy"), vf = Symbol.for("react.offscreen"), Wu = Symbol.iterator;
function jr(e) {
  return e === null || typeof e != "object" ? null : (e = Wu && e[Wu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var he = Object.assign, zl;
function Ar(e) {
  if (zl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    zl = t && t[1] || "";
  }
  return `
` + zl + e;
}
var Ml = !1;
function Il(e, t) {
  if (!e || Ml) return "";
  Ml = !0;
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
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var o = u.stack.split(`
`), i = r.stack.split(`
`), l = o.length - 1, s = i.length - 1; 1 <= l && 0 <= s && o[l] !== i[s]; ) s--;
      for (; 1 <= l && 0 <= s; l--, s--) if (o[l] !== i[s]) {
        if (l !== 1 || s !== 1)
          do
            if (l--, s--, 0 > s || o[l] !== i[s]) {
              var a = `
` + o[l].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= l && 0 <= s);
        break;
      }
    }
  } finally {
    Ml = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Ar(e) : "";
}
function y0(e) {
  switch (e.tag) {
    case 5:
      return Ar(e.type);
    case 16:
      return Ar("Lazy");
    case 13:
      return Ar("Suspense");
    case 19:
      return Ar("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Il(e.type, !1), e;
    case 11:
      return e = Il(e.type.render, !1), e;
    case 1:
      return e = Il(e.type, !0), e;
    default:
      return "";
  }
}
function Ss(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Zn:
      return "Fragment";
    case Gn:
      return "Portal";
    case ws:
      return "Profiler";
    case Pa:
      return "StrictMode";
    case xs:
      return "Suspense";
    case ks:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case yf:
      return (e.displayName || "Context") + ".Consumer";
    case gf:
      return (e._context.displayName || "Context") + ".Provider";
    case Ra:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ba:
      return t = e.displayName || null, t !== null ? t : Ss(e.type) || "Memo";
    case nn:
      t = e._payload, e = e._init;
      try {
        return Ss(e(t));
      } catch {
      }
  }
  return null;
}
function v0(e) {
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
      return Ss(t);
    case 8:
      return t === Pa ? "StrictMode" : "Mode";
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
function wn(e) {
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
function wf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function w0(e) {
  var t = wf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get, i = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(l) {
      r = "" + l, i.call(this, l);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(l) {
      r = "" + l;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Lo(e) {
  e._valueTracker || (e._valueTracker = w0(e));
}
function xf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = wf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function Ti(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Cs(e, t) {
  var n = t.checked;
  return he({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Hu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = wn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function kf(e, t) {
  t = t.checked, t != null && ja(e, "checked", t, !1);
}
function _s(e, t) {
  kf(e, t);
  var n = wn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Es(e, t.type, n) : t.hasOwnProperty("defaultValue") && Es(e, t.type, wn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Qu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Es(e, t, n) {
  (t !== "number" || Ti(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Ur = Array.isArray;
function ar(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + wn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ns(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(_(91));
  return he({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Yu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(_(92));
      if (Ur(n)) {
        if (1 < n.length) throw Error(_(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: wn(n) };
}
function Sf(e, t) {
  var n = wn(t.value), r = wn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ku(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Cf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function $s(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Cf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Fo, _f = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Fo = Fo || document.createElement("div"), Fo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Fo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function so(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Kr = {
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
}, x0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(Kr).forEach(function(e) {
  x0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Kr[t] = Kr[e];
  });
});
function Ef(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Kr.hasOwnProperty(e) && Kr[e] ? ("" + t).trim() : t + "px";
}
function Nf(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = Ef(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var k0 = he({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Ts(e, t) {
  if (t) {
    if (k0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(_(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(_(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(_(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(_(62));
  }
}
function js(e, t) {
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
var Ps = null;
function za(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Rs = null, ur = null, cr = null;
function Xu(e) {
  if (e = bo(e)) {
    if (typeof Rs != "function") throw Error(_(280));
    var t = e.stateNode;
    t && (t = pl(t), Rs(e.stateNode, e.type, t));
  }
}
function $f(e) {
  ur ? cr ? cr.push(e) : cr = [e] : ur = e;
}
function Tf() {
  if (ur) {
    var e = ur, t = cr;
    if (cr = ur = null, Xu(e), t) for (e = 0; e < t.length; e++) Xu(t[e]);
  }
}
function jf(e, t) {
  return e(t);
}
function Pf() {
}
var Ll = !1;
function Rf(e, t, n) {
  if (Ll) return e(t, n);
  Ll = !0;
  try {
    return jf(e, t, n);
  } finally {
    Ll = !1, (ur !== null || cr !== null) && (Pf(), Tf());
  }
}
function ao(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = pl(n);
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
  if (n && typeof n != "function") throw Error(_(231, t, typeof n));
  return n;
}
var bs = !1;
if (Ht) try {
  var Pr = {};
  Object.defineProperty(Pr, "passive", { get: function() {
    bs = !0;
  } }), window.addEventListener("test", Pr, Pr), window.removeEventListener("test", Pr, Pr);
} catch {
  bs = !1;
}
function S0(e, t, n, r, o, i, l, s, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var Xr = !1, ji = null, Pi = !1, zs = null, C0 = { onError: function(e) {
  Xr = !0, ji = e;
} };
function _0(e, t, n, r, o, i, l, s, a) {
  Xr = !1, ji = null, S0.apply(C0, arguments);
}
function E0(e, t, n, r, o, i, l, s, a) {
  if (_0.apply(this, arguments), Xr) {
    if (Xr) {
      var u = ji;
      Xr = !1, ji = null;
    } else throw Error(_(198));
    Pi || (Pi = !0, zs = u);
  }
}
function Qn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function bf(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Gu(e) {
  if (Qn(e) !== e) throw Error(_(188));
}
function N0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Qn(e), t === null) throw Error(_(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var i = o.alternate;
    if (i === null) {
      if (r = o.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === i.child) {
      for (i = o.child; i; ) {
        if (i === n) return Gu(o), e;
        if (i === r) return Gu(o), t;
        i = i.sibling;
      }
      throw Error(_(188));
    }
    if (n.return !== r.return) n = o, r = i;
    else {
      for (var l = !1, s = o.child; s; ) {
        if (s === n) {
          l = !0, n = o, r = i;
          break;
        }
        if (s === r) {
          l = !0, r = o, n = i;
          break;
        }
        s = s.sibling;
      }
      if (!l) {
        for (s = i.child; s; ) {
          if (s === n) {
            l = !0, n = i, r = o;
            break;
          }
          if (s === r) {
            l = !0, r = i, n = o;
            break;
          }
          s = s.sibling;
        }
        if (!l) throw Error(_(189));
      }
    }
    if (n.alternate !== r) throw Error(_(190));
  }
  if (n.tag !== 3) throw Error(_(188));
  return n.stateNode.current === n ? e : t;
}
function zf(e) {
  return e = N0(e), e !== null ? Mf(e) : null;
}
function Mf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Mf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var If = at.unstable_scheduleCallback, Zu = at.unstable_cancelCallback, $0 = at.unstable_shouldYield, T0 = at.unstable_requestPaint, ge = at.unstable_now, j0 = at.unstable_getCurrentPriorityLevel, Ma = at.unstable_ImmediatePriority, Lf = at.unstable_UserBlockingPriority, Ri = at.unstable_NormalPriority, P0 = at.unstable_LowPriority, Ff = at.unstable_IdlePriority, ul = null, zt = null;
function R0(e) {
  if (zt && typeof zt.onCommitFiberRoot == "function") try {
    zt.onCommitFiberRoot(ul, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Ct = Math.clz32 ? Math.clz32 : M0, b0 = Math.log, z0 = Math.LN2;
function M0(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (b0(e) / z0 | 0) | 0;
}
var Do = 64, Oo = 4194304;
function Br(e) {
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
function bi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, i = e.pingedLanes, l = n & 268435455;
  if (l !== 0) {
    var s = l & ~o;
    s !== 0 ? r = Br(s) : (i &= l, i !== 0 && (r = Br(i)));
  } else l = n & ~o, l !== 0 ? r = Br(l) : i !== 0 && (r = Br(i));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, i = t & -t, o >= i || o === 16 && (i & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ct(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function I0(e, t) {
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
function L0(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var l = 31 - Ct(i), s = 1 << l, a = o[l];
    a === -1 ? (!(s & n) || s & r) && (o[l] = I0(s, t)) : a <= t && (e.expiredLanes |= s), i &= ~s;
  }
}
function Ms(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Df() {
  var e = Do;
  return Do <<= 1, !(Do & 4194240) && (Do = 64), e;
}
function Fl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Po(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ct(t), e[t] = n;
}
function F0(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - Ct(n), i = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~i;
  }
}
function Ia(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Ct(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var q = 0;
function Of(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Af, La, Uf, Bf, Vf, Is = !1, Ao = [], dn = null, fn = null, pn = null, uo = /* @__PURE__ */ new Map(), co = /* @__PURE__ */ new Map(), on = [], D0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function qu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      dn = null;
      break;
    case "dragenter":
    case "dragleave":
      fn = null;
      break;
    case "mouseover":
    case "mouseout":
      pn = null;
      break;
    case "pointerover":
    case "pointerout":
      uo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      co.delete(t.pointerId);
  }
}
function Rr(e, t, n, r, o, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [o] }, t !== null && (t = bo(t), t !== null && La(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function O0(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return dn = Rr(dn, e, t, n, r, o), !0;
    case "dragenter":
      return fn = Rr(fn, e, t, n, r, o), !0;
    case "mouseover":
      return pn = Rr(pn, e, t, n, r, o), !0;
    case "pointerover":
      var i = o.pointerId;
      return uo.set(i, Rr(uo.get(i) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return i = o.pointerId, co.set(i, Rr(co.get(i) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Wf(e) {
  var t = bn(e.target);
  if (t !== null) {
    var n = Qn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = bf(n), t !== null) {
          e.blockedOn = t, Vf(e.priority, function() {
            Uf(n);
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
function si(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ls(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Ps = r, n.target.dispatchEvent(r), Ps = null;
    } else return t = bo(n), t !== null && La(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Ju(e, t, n) {
  si(e) && n.delete(t);
}
function A0() {
  Is = !1, dn !== null && si(dn) && (dn = null), fn !== null && si(fn) && (fn = null), pn !== null && si(pn) && (pn = null), uo.forEach(Ju), co.forEach(Ju);
}
function br(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Is || (Is = !0, at.unstable_scheduleCallback(at.unstable_NormalPriority, A0)));
}
function fo(e) {
  function t(o) {
    return br(o, e);
  }
  if (0 < Ao.length) {
    br(Ao[0], e);
    for (var n = 1; n < Ao.length; n++) {
      var r = Ao[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (dn !== null && br(dn, e), fn !== null && br(fn, e), pn !== null && br(pn, e), uo.forEach(t), co.forEach(t), n = 0; n < on.length; n++) r = on[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < on.length && (n = on[0], n.blockedOn === null); ) Wf(n), n.blockedOn === null && on.shift();
}
var dr = Zt.ReactCurrentBatchConfig, zi = !0;
function U0(e, t, n, r) {
  var o = q, i = dr.transition;
  dr.transition = null;
  try {
    q = 1, Fa(e, t, n, r);
  } finally {
    q = o, dr.transition = i;
  }
}
function B0(e, t, n, r) {
  var o = q, i = dr.transition;
  dr.transition = null;
  try {
    q = 4, Fa(e, t, n, r);
  } finally {
    q = o, dr.transition = i;
  }
}
function Fa(e, t, n, r) {
  if (zi) {
    var o = Ls(e, t, n, r);
    if (o === null) Yl(e, t, r, Mi, n), qu(e, r);
    else if (O0(o, e, t, n, r)) r.stopPropagation();
    else if (qu(e, r), t & 4 && -1 < D0.indexOf(e)) {
      for (; o !== null; ) {
        var i = bo(o);
        if (i !== null && Af(i), i = Ls(e, t, n, r), i === null && Yl(e, t, r, Mi, n), i === o) break;
        o = i;
      }
      o !== null && r.stopPropagation();
    } else Yl(e, t, r, null, n);
  }
}
var Mi = null;
function Ls(e, t, n, r) {
  if (Mi = null, e = za(r), e = bn(e), e !== null) if (t = Qn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = bf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Mi = e, null;
}
function Hf(e) {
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
      switch (j0()) {
        case Ma:
          return 1;
        case Lf:
          return 4;
        case Ri:
        case P0:
          return 16;
        case Ff:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var sn = null, Da = null, ai = null;
function Qf() {
  if (ai) return ai;
  var e, t = Da, n = t.length, r, o = "value" in sn ? sn.value : sn.textContent, i = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var l = n - e;
  for (r = 1; r <= l && t[n - r] === o[i - r]; r++) ;
  return ai = o.slice(e, 1 < r ? 1 - r : void 0);
}
function ui(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Uo() {
  return !0;
}
function ec() {
  return !1;
}
function ct(e) {
  function t(n, r, o, i, l) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = i, this.target = l, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(i) : i[s]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Uo : ec, this.isPropagationStopped = ec, this;
  }
  return he(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Uo);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Uo);
  }, persist: function() {
  }, isPersistent: Uo }), t;
}
var _r = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Oa = ct(_r), Ro = he({}, _r, { view: 0, detail: 0 }), V0 = ct(Ro), Dl, Ol, zr, cl = he({}, Ro, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Aa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== zr && (zr && e.type === "mousemove" ? (Dl = e.screenX - zr.screenX, Ol = e.screenY - zr.screenY) : Ol = Dl = 0, zr = e), Dl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Ol;
} }), tc = ct(cl), W0 = he({}, cl, { dataTransfer: 0 }), H0 = ct(W0), Q0 = he({}, Ro, { relatedTarget: 0 }), Al = ct(Q0), Y0 = he({}, _r, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), K0 = ct(Y0), X0 = he({}, _r, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), G0 = ct(X0), Z0 = he({}, _r, { data: 0 }), nc = ct(Z0), q0 = {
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
}, J0 = {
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
}, eg = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function tg(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = eg[e]) ? !!t[e] : !1;
}
function Aa() {
  return tg;
}
var ng = he({}, Ro, { key: function(e) {
  if (e.key) {
    var t = q0[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = ui(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? J0[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Aa, charCode: function(e) {
  return e.type === "keypress" ? ui(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? ui(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), rg = ct(ng), og = he({}, cl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rc = ct(og), ig = he({}, Ro, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Aa }), lg = ct(ig), sg = he({}, _r, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ag = ct(sg), ug = he({}, cl, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), cg = ct(ug), dg = [9, 13, 27, 32], Ua = Ht && "CompositionEvent" in window, Gr = null;
Ht && "documentMode" in document && (Gr = document.documentMode);
var fg = Ht && "TextEvent" in window && !Gr, Yf = Ht && (!Ua || Gr && 8 < Gr && 11 >= Gr), oc = " ", ic = !1;
function Kf(e, t) {
  switch (e) {
    case "keyup":
      return dg.indexOf(t.keyCode) !== -1;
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
function Xf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var qn = !1;
function pg(e, t) {
  switch (e) {
    case "compositionend":
      return Xf(t);
    case "keypress":
      return t.which !== 32 ? null : (ic = !0, oc);
    case "textInput":
      return e = t.data, e === oc && ic ? null : e;
    default:
      return null;
  }
}
function hg(e, t) {
  if (qn) return e === "compositionend" || !Ua && Kf(e, t) ? (e = Qf(), ai = Da = sn = null, qn = !1, e) : null;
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
      return Yf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var mg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function lc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!mg[e.type] : t === "textarea";
}
function Gf(e, t, n, r) {
  $f(r), t = Ii(t, "onChange"), 0 < t.length && (n = new Oa("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Zr = null, po = null;
function gg(e) {
  sp(e, 0);
}
function dl(e) {
  var t = tr(e);
  if (xf(t)) return e;
}
function yg(e, t) {
  if (e === "change") return t;
}
var Zf = !1;
if (Ht) {
  var Ul;
  if (Ht) {
    var Bl = "oninput" in document;
    if (!Bl) {
      var sc = document.createElement("div");
      sc.setAttribute("oninput", "return;"), Bl = typeof sc.oninput == "function";
    }
    Ul = Bl;
  } else Ul = !1;
  Zf = Ul && (!document.documentMode || 9 < document.documentMode);
}
function ac() {
  Zr && (Zr.detachEvent("onpropertychange", qf), po = Zr = null);
}
function qf(e) {
  if (e.propertyName === "value" && dl(po)) {
    var t = [];
    Gf(t, po, e, za(e)), Rf(gg, t);
  }
}
function vg(e, t, n) {
  e === "focusin" ? (ac(), Zr = t, po = n, Zr.attachEvent("onpropertychange", qf)) : e === "focusout" && ac();
}
function wg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return dl(po);
}
function xg(e, t) {
  if (e === "click") return dl(t);
}
function kg(e, t) {
  if (e === "input" || e === "change") return dl(t);
}
function Sg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Et = typeof Object.is == "function" ? Object.is : Sg;
function ho(e, t) {
  if (Et(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!vs.call(t, o) || !Et(e[o], t[o])) return !1;
  }
  return !0;
}
function uc(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function cc(e, t) {
  var n = uc(e);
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
    n = uc(n);
  }
}
function Jf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Jf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function ep() {
  for (var e = window, t = Ti(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ti(e.document);
  }
  return t;
}
function Ba(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Cg(e) {
  var t = ep(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Jf(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ba(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, i = Math.min(r.start, o);
        r = r.end === void 0 ? i : Math.min(r.end, o), !e.extend && i > r && (o = r, r = i, i = o), o = cc(n, i);
        var l = cc(
          n,
          r
        );
        o && l && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== l.node || e.focusOffset !== l.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(l.node, l.offset)) : (t.setEnd(l.node, l.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var _g = Ht && "documentMode" in document && 11 >= document.documentMode, Jn = null, Fs = null, qr = null, Ds = !1;
function dc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Ds || Jn == null || Jn !== Ti(r) || (r = Jn, "selectionStart" in r && Ba(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), qr && ho(qr, r) || (qr = r, r = Ii(Fs, "onSelect"), 0 < r.length && (t = new Oa("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Jn)));
}
function Bo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var er = { animationend: Bo("Animation", "AnimationEnd"), animationiteration: Bo("Animation", "AnimationIteration"), animationstart: Bo("Animation", "AnimationStart"), transitionend: Bo("Transition", "TransitionEnd") }, Vl = {}, tp = {};
Ht && (tp = document.createElement("div").style, "AnimationEvent" in window || (delete er.animationend.animation, delete er.animationiteration.animation, delete er.animationstart.animation), "TransitionEvent" in window || delete er.transitionend.transition);
function fl(e) {
  if (Vl[e]) return Vl[e];
  if (!er[e]) return e;
  var t = er[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in tp) return Vl[e] = t[n];
  return e;
}
var np = fl("animationend"), rp = fl("animationiteration"), op = fl("animationstart"), ip = fl("transitionend"), lp = /* @__PURE__ */ new Map(), fc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function kn(e, t) {
  lp.set(e, t), Hn(t, [e]);
}
for (var Wl = 0; Wl < fc.length; Wl++) {
  var Hl = fc[Wl], Eg = Hl.toLowerCase(), Ng = Hl[0].toUpperCase() + Hl.slice(1);
  kn(Eg, "on" + Ng);
}
kn(np, "onAnimationEnd");
kn(rp, "onAnimationIteration");
kn(op, "onAnimationStart");
kn("dblclick", "onDoubleClick");
kn("focusin", "onFocus");
kn("focusout", "onBlur");
kn(ip, "onTransitionEnd");
mr("onMouseEnter", ["mouseout", "mouseover"]);
mr("onMouseLeave", ["mouseout", "mouseover"]);
mr("onPointerEnter", ["pointerout", "pointerover"]);
mr("onPointerLeave", ["pointerout", "pointerover"]);
Hn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Hn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Hn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Hn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Hn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Hn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Vr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), $g = new Set("cancel close invalid load scroll toggle".split(" ").concat(Vr));
function pc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, E0(r, t, void 0, e), e.currentTarget = null;
}
function sp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t) for (var l = r.length - 1; 0 <= l; l--) {
        var s = r[l], a = s.instance, u = s.currentTarget;
        if (s = s.listener, a !== i && o.isPropagationStopped()) break e;
        pc(o, s, u), i = a;
      }
      else for (l = 0; l < r.length; l++) {
        if (s = r[l], a = s.instance, u = s.currentTarget, s = s.listener, a !== i && o.isPropagationStopped()) break e;
        pc(o, s, u), i = a;
      }
    }
  }
  if (Pi) throw e = zs, Pi = !1, zs = null, e;
}
function se(e, t) {
  var n = t[Vs];
  n === void 0 && (n = t[Vs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (ap(t, e, 2, !1), n.add(r));
}
function Ql(e, t, n) {
  var r = 0;
  t && (r |= 4), ap(n, e, r, t);
}
var Vo = "_reactListening" + Math.random().toString(36).slice(2);
function mo(e) {
  if (!e[Vo]) {
    e[Vo] = !0, mf.forEach(function(n) {
      n !== "selectionchange" && ($g.has(n) || Ql(n, !1, e), Ql(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Vo] || (t[Vo] = !0, Ql("selectionchange", !1, t));
  }
}
function ap(e, t, n, r) {
  switch (Hf(t)) {
    case 1:
      var o = U0;
      break;
    case 4:
      o = B0;
      break;
    default:
      o = Fa;
  }
  n = o.bind(null, t, n, e), o = void 0, !bs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Yl(e, t, n, r, o) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var l = r.tag;
    if (l === 3 || l === 4) {
      var s = r.stateNode.containerInfo;
      if (s === o || s.nodeType === 8 && s.parentNode === o) break;
      if (l === 4) for (l = r.return; l !== null; ) {
        var a = l.tag;
        if ((a === 3 || a === 4) && (a = l.stateNode.containerInfo, a === o || a.nodeType === 8 && a.parentNode === o)) return;
        l = l.return;
      }
      for (; s !== null; ) {
        if (l = bn(s), l === null) return;
        if (a = l.tag, a === 5 || a === 6) {
          r = i = l;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  Rf(function() {
    var u = i, p = za(n), h = [];
    e: {
      var g = lp.get(e);
      if (g !== void 0) {
        var v = Oa, y = e;
        switch (e) {
          case "keypress":
            if (ui(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = rg;
            break;
          case "focusin":
            y = "focus", v = Al;
            break;
          case "focusout":
            y = "blur", v = Al;
            break;
          case "beforeblur":
          case "afterblur":
            v = Al;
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
            v = tc;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = H0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = lg;
            break;
          case np:
          case rp:
          case op:
            v = K0;
            break;
          case ip:
            v = ag;
            break;
          case "scroll":
            v = V0;
            break;
          case "wheel":
            v = cg;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = G0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = rc;
        }
        var k = (t & 4) !== 0, S = !k && e === "scroll", f = k ? g !== null ? g + "Capture" : null : g;
        k = [];
        for (var c = u, m; c !== null; ) {
          m = c;
          var x = m.stateNode;
          if (m.tag === 5 && x !== null && (m = x, f !== null && (x = ao(c, f), x != null && k.push(go(c, x, m)))), S) break;
          c = c.return;
        }
        0 < k.length && (g = new v(g, y, null, n, p), h.push({ event: g, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (g = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", g && n !== Ps && (y = n.relatedTarget || n.fromElement) && (bn(y) || y[Qt])) break e;
        if ((v || g) && (g = p.window === p ? p : (g = p.ownerDocument) ? g.defaultView || g.parentWindow : window, v ? (y = n.relatedTarget || n.toElement, v = u, y = y ? bn(y) : null, y !== null && (S = Qn(y), y !== S || y.tag !== 5 && y.tag !== 6) && (y = null)) : (v = null, y = u), v !== y)) {
          if (k = tc, x = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (k = rc, x = "onPointerLeave", f = "onPointerEnter", c = "pointer"), S = v == null ? g : tr(v), m = y == null ? g : tr(y), g = new k(x, c + "leave", v, n, p), g.target = S, g.relatedTarget = m, x = null, bn(p) === u && (k = new k(f, c + "enter", y, n, p), k.target = m, k.relatedTarget = S, x = k), S = x, v && y) t: {
            for (k = v, f = y, c = 0, m = k; m; m = Kn(m)) c++;
            for (m = 0, x = f; x; x = Kn(x)) m++;
            for (; 0 < c - m; ) k = Kn(k), c--;
            for (; 0 < m - c; ) f = Kn(f), m--;
            for (; c--; ) {
              if (k === f || f !== null && k === f.alternate) break t;
              k = Kn(k), f = Kn(f);
            }
            k = null;
          }
          else k = null;
          v !== null && hc(h, g, v, k, !1), y !== null && S !== null && hc(h, S, y, k, !0);
        }
      }
      e: {
        if (g = u ? tr(u) : window, v = g.nodeName && g.nodeName.toLowerCase(), v === "select" || v === "input" && g.type === "file") var N = yg;
        else if (lc(g)) if (Zf) N = kg;
        else {
          N = wg;
          var E = vg;
        }
        else (v = g.nodeName) && v.toLowerCase() === "input" && (g.type === "checkbox" || g.type === "radio") && (N = xg);
        if (N && (N = N(e, u))) {
          Gf(h, N, n, p);
          break e;
        }
        E && E(e, g, u), e === "focusout" && (E = g._wrapperState) && E.controlled && g.type === "number" && Es(g, "number", g.value);
      }
      switch (E = u ? tr(u) : window, e) {
        case "focusin":
          (lc(E) || E.contentEditable === "true") && (Jn = E, Fs = u, qr = null);
          break;
        case "focusout":
          qr = Fs = Jn = null;
          break;
        case "mousedown":
          Ds = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Ds = !1, dc(h, n, p);
          break;
        case "selectionchange":
          if (_g) break;
        case "keydown":
        case "keyup":
          dc(h, n, p);
      }
      var j;
      if (Ua) e: {
        switch (e) {
          case "compositionstart":
            var w = "onCompositionStart";
            break e;
          case "compositionend":
            w = "onCompositionEnd";
            break e;
          case "compositionupdate":
            w = "onCompositionUpdate";
            break e;
        }
        w = void 0;
      }
      else qn ? Kf(e, n) && (w = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (w = "onCompositionStart");
      w && (Yf && n.locale !== "ko" && (qn || w !== "onCompositionStart" ? w === "onCompositionEnd" && qn && (j = Qf()) : (sn = p, Da = "value" in sn ? sn.value : sn.textContent, qn = !0)), E = Ii(u, w), 0 < E.length && (w = new nc(w, e, null, n, p), h.push({ event: w, listeners: E }), j ? w.data = j : (j = Xf(n), j !== null && (w.data = j)))), (j = fg ? pg(e, n) : hg(e, n)) && (u = Ii(u, "onBeforeInput"), 0 < u.length && (p = new nc("onBeforeInput", "beforeinput", null, n, p), h.push({ event: p, listeners: u }), p.data = j));
    }
    sp(h, t);
  });
}
function go(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ii(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, i = o.stateNode;
    o.tag === 5 && i !== null && (o = i, i = ao(e, n), i != null && r.unshift(go(e, i, o)), i = ao(e, t), i != null && r.push(go(e, i, o))), e = e.return;
  }
  return r;
}
function Kn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function hc(e, t, n, r, o) {
  for (var i = t._reactName, l = []; n !== null && n !== r; ) {
    var s = n, a = s.alternate, u = s.stateNode;
    if (a !== null && a === r) break;
    s.tag === 5 && u !== null && (s = u, o ? (a = ao(n, i), a != null && l.unshift(go(n, a, s))) : o || (a = ao(n, i), a != null && l.push(go(n, a, s)))), n = n.return;
  }
  l.length !== 0 && e.push({ event: t, listeners: l });
}
var Tg = /\r\n?/g, jg = /\u0000|\uFFFD/g;
function mc(e) {
  return (typeof e == "string" ? e : "" + e).replace(Tg, `
`).replace(jg, "");
}
function Wo(e, t, n) {
  if (t = mc(t), mc(e) !== t && n) throw Error(_(425));
}
function Li() {
}
var Os = null, As = null;
function Us(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Bs = typeof setTimeout == "function" ? setTimeout : void 0, Pg = typeof clearTimeout == "function" ? clearTimeout : void 0, gc = typeof Promise == "function" ? Promise : void 0, Rg = typeof queueMicrotask == "function" ? queueMicrotask : typeof gc < "u" ? function(e) {
  return gc.resolve(null).then(e).catch(bg);
} : Bs;
function bg(e) {
  setTimeout(function() {
    throw e;
  });
}
function Kl(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), fo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  fo(t);
}
function hn(e) {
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
function yc(e) {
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
var Er = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Er, yo = "__reactProps$" + Er, Qt = "__reactContainer$" + Er, Vs = "__reactEvents$" + Er, zg = "__reactListeners$" + Er, Mg = "__reactHandles$" + Er;
function bn(e) {
  var t = e[bt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Qt] || n[bt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = yc(e); e !== null; ) {
        if (n = e[bt]) return n;
        e = yc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function bo(e) {
  return e = e[bt] || e[Qt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function tr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(_(33));
}
function pl(e) {
  return e[yo] || null;
}
var Ws = [], nr = -1;
function Sn(e) {
  return { current: e };
}
function ue(e) {
  0 > nr || (e.current = Ws[nr], Ws[nr] = null, nr--);
}
function oe(e, t) {
  nr++, Ws[nr] = e.current, e.current = t;
}
var xn = {}, Le = Sn(xn), Ke = Sn(!1), An = xn;
function gr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return xn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, i;
  for (i in n) o[i] = t[i];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Xe(e) {
  return e = e.childContextTypes, e != null;
}
function Fi() {
  ue(Ke), ue(Le);
}
function vc(e, t, n) {
  if (Le.current !== xn) throw Error(_(168));
  oe(Le, t), oe(Ke, n);
}
function up(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(_(108, v0(e) || "Unknown", o));
  return he({}, n, r);
}
function Di(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || xn, An = Le.current, oe(Le, e), oe(Ke, Ke.current), !0;
}
function wc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(_(169));
  n ? (e = up(e, t, An), r.__reactInternalMemoizedMergedChildContext = e, ue(Ke), ue(Le), oe(Le, e)) : ue(Ke), oe(Ke, n);
}
var Ut = null, hl = !1, Xl = !1;
function cp(e) {
  Ut === null ? Ut = [e] : Ut.push(e);
}
function Ig(e) {
  hl = !0, cp(e);
}
function Cn() {
  if (!Xl && Ut !== null) {
    Xl = !0;
    var e = 0, t = q;
    try {
      var n = Ut;
      for (q = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ut = null, hl = !1;
    } catch (o) {
      throw Ut !== null && (Ut = Ut.slice(e + 1)), If(Ma, Cn), o;
    } finally {
      q = t, Xl = !1;
    }
  }
  return null;
}
var rr = [], or = 0, Oi = null, Ai = 0, dt = [], ft = 0, Un = null, Bt = 1, Vt = "";
function Nn(e, t) {
  rr[or++] = Ai, rr[or++] = Oi, Oi = e, Ai = t;
}
function dp(e, t, n) {
  dt[ft++] = Bt, dt[ft++] = Vt, dt[ft++] = Un, Un = e;
  var r = Bt;
  e = Vt;
  var o = 32 - Ct(r) - 1;
  r &= ~(1 << o), n += 1;
  var i = 32 - Ct(t) + o;
  if (30 < i) {
    var l = o - o % 5;
    i = (r & (1 << l) - 1).toString(32), r >>= l, o -= l, Bt = 1 << 32 - Ct(t) + o | n << o | r, Vt = i + e;
  } else Bt = 1 << i | n << o | r, Vt = e;
}
function Va(e) {
  e.return !== null && (Nn(e, 1), dp(e, 1, 0));
}
function Wa(e) {
  for (; e === Oi; ) Oi = rr[--or], rr[or] = null, Ai = rr[--or], rr[or] = null;
  for (; e === Un; ) Un = dt[--ft], dt[ft] = null, Vt = dt[--ft], dt[ft] = null, Bt = dt[--ft], dt[ft] = null;
}
var st = null, lt = null, de = !1, kt = null;
function fp(e, t) {
  var n = pt(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function xc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, st = e, lt = hn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, st = e, lt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Un !== null ? { id: Bt, overflow: Vt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = pt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, st = e, lt = null, !0) : !1;
    default:
      return !1;
  }
}
function Hs(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Qs(e) {
  if (de) {
    var t = lt;
    if (t) {
      var n = t;
      if (!xc(e, t)) {
        if (Hs(e)) throw Error(_(418));
        t = hn(n.nextSibling);
        var r = st;
        t && xc(e, t) ? fp(r, n) : (e.flags = e.flags & -4097 | 2, de = !1, st = e);
      }
    } else {
      if (Hs(e)) throw Error(_(418));
      e.flags = e.flags & -4097 | 2, de = !1, st = e;
    }
  }
}
function kc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  st = e;
}
function Ho(e) {
  if (e !== st) return !1;
  if (!de) return kc(e), de = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Us(e.type, e.memoizedProps)), t && (t = lt)) {
    if (Hs(e)) throw pp(), Error(_(418));
    for (; t; ) fp(e, t), t = hn(t.nextSibling);
  }
  if (kc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(_(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              lt = hn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      lt = null;
    }
  } else lt = st ? hn(e.stateNode.nextSibling) : null;
  return !0;
}
function pp() {
  for (var e = lt; e; ) e = hn(e.nextSibling);
}
function yr() {
  lt = st = null, de = !1;
}
function Ha(e) {
  kt === null ? kt = [e] : kt.push(e);
}
var Lg = Zt.ReactCurrentBatchConfig;
function Mr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(_(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(_(147, e));
      var o = r, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(l) {
        var s = o.refs;
        l === null ? delete s[i] : s[i] = l;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string") throw Error(_(284));
    if (!n._owner) throw Error(_(290, e));
  }
  return e;
}
function Qo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Sc(e) {
  var t = e._init;
  return t(e._payload);
}
function hp(e) {
  function t(f, c) {
    if (e) {
      var m = f.deletions;
      m === null ? (f.deletions = [c], f.flags |= 16) : m.push(c);
    }
  }
  function n(f, c) {
    if (!e) return null;
    for (; c !== null; ) t(f, c), c = c.sibling;
    return null;
  }
  function r(f, c) {
    for (f = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? f.set(c.key, c) : f.set(c.index, c), c = c.sibling;
    return f;
  }
  function o(f, c) {
    return f = vn(f, c), f.index = 0, f.sibling = null, f;
  }
  function i(f, c, m) {
    return f.index = m, e ? (m = f.alternate, m !== null ? (m = m.index, m < c ? (f.flags |= 2, c) : m) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function l(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, m, x) {
    return c === null || c.tag !== 6 ? (c = ns(m, f.mode, x), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function a(f, c, m, x) {
    var N = m.type;
    return N === Zn ? p(f, c, m.props.children, x, m.key) : c !== null && (c.elementType === N || typeof N == "object" && N !== null && N.$$typeof === nn && Sc(N) === c.type) ? (x = o(c, m.props), x.ref = Mr(f, c, m), x.return = f, x) : (x = gi(m.type, m.key, m.props, null, f.mode, x), x.ref = Mr(f, c, m), x.return = f, x);
  }
  function u(f, c, m, x) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = rs(m, f.mode, x), c.return = f, c) : (c = o(c, m.children || []), c.return = f, c);
  }
  function p(f, c, m, x, N) {
    return c === null || c.tag !== 7 ? (c = On(m, f.mode, x, N), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function h(f, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = ns("" + c, f.mode, m), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Io:
          return m = gi(c.type, c.key, c.props, null, f.mode, m), m.ref = Mr(f, null, c), m.return = f, m;
        case Gn:
          return c = rs(c, f.mode, m), c.return = f, c;
        case nn:
          var x = c._init;
          return h(f, x(c._payload), m);
      }
      if (Ur(c) || jr(c)) return c = On(c, f.mode, m, null), c.return = f, c;
      Qo(f, c);
    }
    return null;
  }
  function g(f, c, m, x) {
    var N = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return N !== null ? null : s(f, c, "" + m, x);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Io:
          return m.key === N ? a(f, c, m, x) : null;
        case Gn:
          return m.key === N ? u(f, c, m, x) : null;
        case nn:
          return N = m._init, g(
            f,
            c,
            N(m._payload),
            x
          );
      }
      if (Ur(m) || jr(m)) return N !== null ? null : p(f, c, m, x, null);
      Qo(f, m);
    }
    return null;
  }
  function v(f, c, m, x, N) {
    if (typeof x == "string" && x !== "" || typeof x == "number") return f = f.get(m) || null, s(c, f, "" + x, N);
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case Io:
          return f = f.get(x.key === null ? m : x.key) || null, a(c, f, x, N);
        case Gn:
          return f = f.get(x.key === null ? m : x.key) || null, u(c, f, x, N);
        case nn:
          var E = x._init;
          return v(f, c, m, E(x._payload), N);
      }
      if (Ur(x) || jr(x)) return f = f.get(m) || null, p(c, f, x, N, null);
      Qo(c, x);
    }
    return null;
  }
  function y(f, c, m, x) {
    for (var N = null, E = null, j = c, w = c = 0, R = null; j !== null && w < m.length; w++) {
      j.index > w ? (R = j, j = null) : R = j.sibling;
      var z = g(f, j, m[w], x);
      if (z === null) {
        j === null && (j = R);
        break;
      }
      e && j && z.alternate === null && t(f, j), c = i(z, c, w), E === null ? N = z : E.sibling = z, E = z, j = R;
    }
    if (w === m.length) return n(f, j), de && Nn(f, w), N;
    if (j === null) {
      for (; w < m.length; w++) j = h(f, m[w], x), j !== null && (c = i(j, c, w), E === null ? N = j : E.sibling = j, E = j);
      return de && Nn(f, w), N;
    }
    for (j = r(f, j); w < m.length; w++) R = v(j, f, w, m[w], x), R !== null && (e && R.alternate !== null && j.delete(R.key === null ? w : R.key), c = i(R, c, w), E === null ? N = R : E.sibling = R, E = R);
    return e && j.forEach(function(X) {
      return t(f, X);
    }), de && Nn(f, w), N;
  }
  function k(f, c, m, x) {
    var N = jr(m);
    if (typeof N != "function") throw Error(_(150));
    if (m = N.call(m), m == null) throw Error(_(151));
    for (var E = N = null, j = c, w = c = 0, R = null, z = m.next(); j !== null && !z.done; w++, z = m.next()) {
      j.index > w ? (R = j, j = null) : R = j.sibling;
      var X = g(f, j, z.value, x);
      if (X === null) {
        j === null && (j = R);
        break;
      }
      e && j && X.alternate === null && t(f, j), c = i(X, c, w), E === null ? N = X : E.sibling = X, E = X, j = R;
    }
    if (z.done) return n(
      f,
      j
    ), de && Nn(f, w), N;
    if (j === null) {
      for (; !z.done; w++, z = m.next()) z = h(f, z.value, x), z !== null && (c = i(z, c, w), E === null ? N = z : E.sibling = z, E = z);
      return de && Nn(f, w), N;
    }
    for (j = r(f, j); !z.done; w++, z = m.next()) z = v(j, f, w, z.value, x), z !== null && (e && z.alternate !== null && j.delete(z.key === null ? w : z.key), c = i(z, c, w), E === null ? N = z : E.sibling = z, E = z);
    return e && j.forEach(function(W) {
      return t(f, W);
    }), de && Nn(f, w), N;
  }
  function S(f, c, m, x) {
    if (typeof m == "object" && m !== null && m.type === Zn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Io:
          e: {
            for (var N = m.key, E = c; E !== null; ) {
              if (E.key === N) {
                if (N = m.type, N === Zn) {
                  if (E.tag === 7) {
                    n(f, E.sibling), c = o(E, m.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (E.elementType === N || typeof N == "object" && N !== null && N.$$typeof === nn && Sc(N) === E.type) {
                  n(f, E.sibling), c = o(E, m.props), c.ref = Mr(f, E, m), c.return = f, f = c;
                  break e;
                }
                n(f, E);
                break;
              } else t(f, E);
              E = E.sibling;
            }
            m.type === Zn ? (c = On(m.props.children, f.mode, x, m.key), c.return = f, f = c) : (x = gi(m.type, m.key, m.props, null, f.mode, x), x.ref = Mr(f, c, m), x.return = f, f = x);
          }
          return l(f);
        case Gn:
          e: {
            for (E = m.key; c !== null; ) {
              if (c.key === E) if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
                n(f, c.sibling), c = o(c, m.children || []), c.return = f, f = c;
                break e;
              } else {
                n(f, c);
                break;
              }
              else t(f, c);
              c = c.sibling;
            }
            c = rs(m, f.mode, x), c.return = f, f = c;
          }
          return l(f);
        case nn:
          return E = m._init, S(f, c, E(m._payload), x);
      }
      if (Ur(m)) return y(f, c, m, x);
      if (jr(m)) return k(f, c, m, x);
      Qo(f, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, m), c.return = f, f = c) : (n(f, c), c = ns(m, f.mode, x), c.return = f, f = c), l(f)) : n(f, c);
  }
  return S;
}
var vr = hp(!0), mp = hp(!1), Ui = Sn(null), Bi = null, ir = null, Qa = null;
function Ya() {
  Qa = ir = Bi = null;
}
function Ka(e) {
  var t = Ui.current;
  ue(Ui), e._currentValue = t;
}
function Ys(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function fr(e, t) {
  Bi = e, Qa = ir = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ye = !0), e.firstContext = null);
}
function mt(e) {
  var t = e._currentValue;
  if (Qa !== e) if (e = { context: e, memoizedValue: t, next: null }, ir === null) {
    if (Bi === null) throw Error(_(308));
    ir = e, Bi.dependencies = { lanes: 0, firstContext: e };
  } else ir = ir.next = e;
  return t;
}
var zn = null;
function Xa(e) {
  zn === null ? zn = [e] : zn.push(e);
}
function gp(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, Xa(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Yt(e, r);
}
function Yt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var rn = !1;
function Ga(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function yp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Wt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function mn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, K & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Yt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, Xa(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Yt(e, n);
}
function ci(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ia(e, n);
  }
}
function Cc(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var o = null, i = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var l = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        i === null ? o = i = l : i = i.next = l, n = n.next;
      } while (n !== null);
      i === null ? o = i = t : i = i.next = t;
    } else o = i = t;
    n = { baseState: r.baseState, firstBaseUpdate: o, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Vi(e, t, n, r) {
  var o = e.updateQueue;
  rn = !1;
  var i = o.firstBaseUpdate, l = o.lastBaseUpdate, s = o.shared.pending;
  if (s !== null) {
    o.shared.pending = null;
    var a = s, u = a.next;
    a.next = null, l === null ? i = u : l.next = u, l = a;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, s = p.lastBaseUpdate, s !== l && (s === null ? p.firstBaseUpdate = u : s.next = u, p.lastBaseUpdate = a));
  }
  if (i !== null) {
    var h = o.baseState;
    l = 0, p = u = a = null, s = i;
    do {
      var g = s.lane, v = s.eventTime;
      if ((r & g) === g) {
        p !== null && (p = p.next = {
          eventTime: v,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var y = e, k = s;
          switch (g = t, v = n, k.tag) {
            case 1:
              if (y = k.payload, typeof y == "function") {
                h = y.call(v, h, g);
                break e;
              }
              h = y;
              break e;
            case 3:
              y.flags = y.flags & -65537 | 128;
            case 0:
              if (y = k.payload, g = typeof y == "function" ? y.call(v, h, g) : y, g == null) break e;
              h = he({}, h, g);
              break e;
            case 2:
              rn = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, g = o.effects, g === null ? o.effects = [s] : g.push(s));
      } else v = { eventTime: v, lane: g, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, p === null ? (u = p = v, a = h) : p = p.next = v, l |= g;
      if (s = s.next, s === null) {
        if (s = o.shared.pending, s === null) break;
        g = s, s = g.next, g.next = null, o.lastBaseUpdate = g, o.shared.pending = null;
      }
    } while (!0);
    if (p === null && (a = h), o.baseState = a, o.firstBaseUpdate = u, o.lastBaseUpdate = p, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        l |= o.lane, o = o.next;
      while (o !== t);
    } else i === null && (o.shared.lanes = 0);
    Vn |= l, e.lanes = l, e.memoizedState = h;
  }
}
function _c(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(_(191, o));
      o.call(r);
    }
  }
}
var zo = {}, Mt = Sn(zo), vo = Sn(zo), wo = Sn(zo);
function Mn(e) {
  if (e === zo) throw Error(_(174));
  return e;
}
function Za(e, t) {
  switch (oe(wo, t), oe(vo, e), oe(Mt, zo), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : $s(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = $s(t, e);
  }
  ue(Mt), oe(Mt, t);
}
function wr() {
  ue(Mt), ue(vo), ue(wo);
}
function vp(e) {
  Mn(wo.current);
  var t = Mn(Mt.current), n = $s(t, e.type);
  t !== n && (oe(vo, e), oe(Mt, n));
}
function qa(e) {
  vo.current === e && (ue(Mt), ue(vo));
}
var fe = Sn(0);
function Wi(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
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
var Gl = [];
function Ja() {
  for (var e = 0; e < Gl.length; e++) Gl[e]._workInProgressVersionPrimary = null;
  Gl.length = 0;
}
var di = Zt.ReactCurrentDispatcher, Zl = Zt.ReactCurrentBatchConfig, Bn = 0, pe = null, we = null, Se = null, Hi = !1, Jr = !1, xo = 0, Fg = 0;
function ze() {
  throw Error(_(321));
}
function eu(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Et(e[n], t[n])) return !1;
  return !0;
}
function tu(e, t, n, r, o, i) {
  if (Bn = i, pe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, di.current = e === null || e.memoizedState === null ? Ug : Bg, e = n(r, o), Jr) {
    i = 0;
    do {
      if (Jr = !1, xo = 0, 25 <= i) throw Error(_(301));
      i += 1, Se = we = null, t.updateQueue = null, di.current = Vg, e = n(r, o);
    } while (Jr);
  }
  if (di.current = Qi, t = we !== null && we.next !== null, Bn = 0, Se = we = pe = null, Hi = !1, t) throw Error(_(300));
  return e;
}
function nu() {
  var e = xo !== 0;
  return xo = 0, e;
}
function Rt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Se === null ? pe.memoizedState = Se = e : Se = Se.next = e, Se;
}
function gt() {
  if (we === null) {
    var e = pe.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = we.next;
  var t = Se === null ? pe.memoizedState : Se.next;
  if (t !== null) Se = t, we = e;
  else {
    if (e === null) throw Error(_(310));
    we = e, e = { memoizedState: we.memoizedState, baseState: we.baseState, baseQueue: we.baseQueue, queue: we.queue, next: null }, Se === null ? pe.memoizedState = Se = e : Se = Se.next = e;
  }
  return Se;
}
function ko(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ql(e) {
  var t = gt(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = we, o = r.baseQueue, i = n.pending;
  if (i !== null) {
    if (o !== null) {
      var l = o.next;
      o.next = i.next, i.next = l;
    }
    r.baseQueue = o = i, n.pending = null;
  }
  if (o !== null) {
    i = o.next, r = r.baseState;
    var s = l = null, a = null, u = i;
    do {
      var p = u.lane;
      if ((Bn & p) === p) a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var h = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (s = a = h, l = r) : a = a.next = h, pe.lanes |= p, Vn |= p;
      }
      u = u.next;
    } while (u !== null && u !== i);
    a === null ? l = r : a.next = s, Et(r, t.memoizedState) || (Ye = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      i = o.lane, pe.lanes |= i, Vn |= i, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Jl(e) {
  var t = gt(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, i = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var l = o = o.next;
    do
      i = e(i, l.action), l = l.next;
    while (l !== o);
    Et(i, t.memoizedState) || (Ye = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
  }
  return [i, r];
}
function wp() {
}
function xp(e, t) {
  var n = pe, r = gt(), o = t(), i = !Et(r.memoizedState, o);
  if (i && (r.memoizedState = o, Ye = !0), r = r.queue, ru(Cp.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || Se !== null && Se.memoizedState.tag & 1) {
    if (n.flags |= 2048, So(9, Sp.bind(null, n, r, o, t), void 0, null), Ce === null) throw Error(_(349));
    Bn & 30 || kp(n, t, o);
  }
  return o;
}
function kp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = pe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, pe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Sp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, _p(t) && Ep(e);
}
function Cp(e, t, n) {
  return n(function() {
    _p(t) && Ep(e);
  });
}
function _p(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Et(e, n);
  } catch {
    return !0;
  }
}
function Ep(e) {
  var t = Yt(e, 1);
  t !== null && _t(t, e, 1, -1);
}
function Ec(e) {
  var t = Rt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ko, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ag.bind(null, pe, e), [t.memoizedState, e];
}
function So(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = pe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, pe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Np() {
  return gt().memoizedState;
}
function fi(e, t, n, r) {
  var o = Rt();
  pe.flags |= e, o.memoizedState = So(1 | t, n, void 0, r === void 0 ? null : r);
}
function ml(e, t, n, r) {
  var o = gt();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (we !== null) {
    var l = we.memoizedState;
    if (i = l.destroy, r !== null && eu(r, l.deps)) {
      o.memoizedState = So(t, n, i, r);
      return;
    }
  }
  pe.flags |= e, o.memoizedState = So(1 | t, n, i, r);
}
function Nc(e, t) {
  return fi(8390656, 8, e, t);
}
function ru(e, t) {
  return ml(2048, 8, e, t);
}
function $p(e, t) {
  return ml(4, 2, e, t);
}
function Tp(e, t) {
  return ml(4, 4, e, t);
}
function jp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Pp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ml(4, 4, jp.bind(null, t, e), n);
}
function ou() {
}
function Rp(e, t) {
  var n = gt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function bp(e, t) {
  var n = gt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && eu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function zp(e, t, n) {
  return Bn & 21 ? (Et(n, t) || (n = Df(), pe.lanes |= n, Vn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ye = !0), e.memoizedState = n);
}
function Dg(e, t) {
  var n = q;
  q = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Zl.transition;
  Zl.transition = {};
  try {
    e(!1), t();
  } finally {
    q = n, Zl.transition = r;
  }
}
function Mp() {
  return gt().memoizedState;
}
function Og(e, t, n) {
  var r = yn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Ip(e)) Lp(t, n);
  else if (n = gp(e, t, n, r), n !== null) {
    var o = Oe();
    _t(n, e, r, o), Fp(n, t, r);
  }
}
function Ag(e, t, n) {
  var r = yn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Ip(e)) Lp(t, o);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
      var l = t.lastRenderedState, s = i(l, n);
      if (o.hasEagerState = !0, o.eagerState = s, Et(s, l)) {
        var a = t.interleaved;
        a === null ? (o.next = o, Xa(t)) : (o.next = a.next, a.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = gp(e, t, o, r), n !== null && (o = Oe(), _t(n, e, r, o), Fp(n, t, r));
  }
}
function Ip(e) {
  var t = e.alternate;
  return e === pe || t !== null && t === pe;
}
function Lp(e, t) {
  Jr = Hi = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Fp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ia(e, n);
  }
}
var Qi = { readContext: mt, useCallback: ze, useContext: ze, useEffect: ze, useImperativeHandle: ze, useInsertionEffect: ze, useLayoutEffect: ze, useMemo: ze, useReducer: ze, useRef: ze, useState: ze, useDebugValue: ze, useDeferredValue: ze, useTransition: ze, useMutableSource: ze, useSyncExternalStore: ze, useId: ze, unstable_isNewReconciler: !1 }, Ug = { readContext: mt, useCallback: function(e, t) {
  return Rt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: mt, useEffect: Nc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, fi(
    4194308,
    4,
    jp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return fi(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return fi(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Rt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Rt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Og.bind(null, pe, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Rt();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ec, useDebugValue: ou, useDeferredValue: function(e) {
  return Rt().memoizedState = e;
}, useTransition: function() {
  var e = Ec(!1), t = e[0];
  return e = Dg.bind(null, e[1]), Rt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = pe, o = Rt();
  if (de) {
    if (n === void 0) throw Error(_(407));
    n = n();
  } else {
    if (n = t(), Ce === null) throw Error(_(349));
    Bn & 30 || kp(r, t, n);
  }
  o.memoizedState = n;
  var i = { value: n, getSnapshot: t };
  return o.queue = i, Nc(Cp.bind(
    null,
    r,
    i,
    e
  ), [e]), r.flags |= 2048, So(9, Sp.bind(null, r, i, n, t), void 0, null), n;
}, useId: function() {
  var e = Rt(), t = Ce.identifierPrefix;
  if (de) {
    var n = Vt, r = Bt;
    n = (r & ~(1 << 32 - Ct(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = xo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Fg++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Bg = {
  readContext: mt,
  useCallback: Rp,
  useContext: mt,
  useEffect: ru,
  useImperativeHandle: Pp,
  useInsertionEffect: $p,
  useLayoutEffect: Tp,
  useMemo: bp,
  useReducer: ql,
  useRef: Np,
  useState: function() {
    return ql(ko);
  },
  useDebugValue: ou,
  useDeferredValue: function(e) {
    var t = gt();
    return zp(t, we.memoizedState, e);
  },
  useTransition: function() {
    var e = ql(ko)[0], t = gt().memoizedState;
    return [e, t];
  },
  useMutableSource: wp,
  useSyncExternalStore: xp,
  useId: Mp,
  unstable_isNewReconciler: !1
}, Vg = { readContext: mt, useCallback: Rp, useContext: mt, useEffect: ru, useImperativeHandle: Pp, useInsertionEffect: $p, useLayoutEffect: Tp, useMemo: bp, useReducer: Jl, useRef: Np, useState: function() {
  return Jl(ko);
}, useDebugValue: ou, useDeferredValue: function(e) {
  var t = gt();
  return we === null ? t.memoizedState = e : zp(t, we.memoizedState, e);
}, useTransition: function() {
  var e = Jl(ko)[0], t = gt().memoizedState;
  return [e, t];
}, useMutableSource: wp, useSyncExternalStore: xp, useId: Mp, unstable_isNewReconciler: !1 };
function wt(e, t) {
  if (e && e.defaultProps) {
    t = he({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ks(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : he({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var gl = { isMounted: function(e) {
  return (e = e._reactInternals) ? Qn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Oe(), o = yn(e), i = Wt(r, o);
  i.payload = t, n != null && (i.callback = n), t = mn(e, i, o), t !== null && (_t(t, e, o, r), ci(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Oe(), o = yn(e), i = Wt(r, o);
  i.tag = 1, i.payload = t, n != null && (i.callback = n), t = mn(e, i, o), t !== null && (_t(t, e, o, r), ci(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Oe(), r = yn(e), o = Wt(n, r);
  o.tag = 2, t != null && (o.callback = t), t = mn(e, o, r), t !== null && (_t(t, e, r, n), ci(t, e, r));
} };
function $c(e, t, n, r, o, i, l) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, l) : t.prototype && t.prototype.isPureReactComponent ? !ho(n, r) || !ho(o, i) : !0;
}
function Dp(e, t, n) {
  var r = !1, o = xn, i = t.contextType;
  return typeof i == "object" && i !== null ? i = mt(i) : (o = Xe(t) ? An : Le.current, r = t.contextTypes, i = (r = r != null) ? gr(e, o) : xn), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = gl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function Tc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && gl.enqueueReplaceState(t, t.state, null);
}
function Xs(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Ga(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? o.context = mt(i) : (i = Xe(t) ? An : Le.current, o.context = gr(e, i)), o.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ks(e, t, i, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && gl.enqueueReplaceState(o, o.state, null), Vi(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function xr(e, t) {
  try {
    var n = "", r = t;
    do
      n += y0(r), r = r.return;
    while (r);
    var o = n;
  } catch (i) {
    o = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function es(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Gs(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var Wg = typeof WeakMap == "function" ? WeakMap : Map;
function Op(e, t, n) {
  n = Wt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ki || (Ki = !0, la = r), Gs(e, t);
  }, n;
}
function Ap(e, t, n) {
  n = Wt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      Gs(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
    Gs(e, t), typeof r != "function" && (gn === null ? gn = /* @__PURE__ */ new Set([this]) : gn.add(this));
    var l = t.stack;
    this.componentDidCatch(t.value, { componentStack: l !== null ? l : "" });
  }), n;
}
function jc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Wg();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = o1.bind(null, e, t, n), t.then(e, e));
}
function Pc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Rc(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Wt(-1, 1), t.tag = 2, mn(n, t, 1))), n.lanes |= 1), e);
}
var Hg = Zt.ReactCurrentOwner, Ye = !1;
function Fe(e, t, n, r) {
  t.child = e === null ? mp(t, null, n, r) : vr(t, e.child, n, r);
}
function bc(e, t, n, r, o) {
  n = n.render;
  var i = t.ref;
  return fr(t, o), r = tu(e, t, n, r, i, o), n = nu(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Kt(e, t, o)) : (de && n && Va(t), t.flags |= 1, Fe(e, t, r, o), t.child);
}
function zc(e, t, n, r, o) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !fu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Up(e, t, i, r, o)) : (e = gi(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & o)) {
    var l = i.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ho, n(l, r) && e.ref === t.ref) return Kt(e, t, o);
  }
  return t.flags |= 1, e = vn(i, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Up(e, t, n, r, o) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (ho(i, r) && e.ref === t.ref) if (Ye = !1, t.pendingProps = r = i, (e.lanes & o) !== 0) e.flags & 131072 && (Ye = !0);
    else return t.lanes = e.lanes, Kt(e, t, o);
  }
  return Zs(e, t, n, r, o);
}
function Bp(e, t, n) {
  var r = t.pendingProps, o = r.children, i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, oe(sr, tt), tt |= n;
  else {
    if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, oe(sr, tt), tt |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, oe(sr, tt), tt |= r;
  }
  else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, oe(sr, tt), tt |= r;
  return Fe(e, t, o, n), t.child;
}
function Vp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Zs(e, t, n, r, o) {
  var i = Xe(n) ? An : Le.current;
  return i = gr(t, i), fr(t, o), n = tu(e, t, n, r, i, o), r = nu(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Kt(e, t, o)) : (de && r && Va(t), t.flags |= 1, Fe(e, t, n, o), t.child);
}
function Mc(e, t, n, r, o) {
  if (Xe(n)) {
    var i = !0;
    Di(t);
  } else i = !1;
  if (fr(t, o), t.stateNode === null) pi(e, t), Dp(t, n, r), Xs(t, n, r, o), r = !0;
  else if (e === null) {
    var l = t.stateNode, s = t.memoizedProps;
    l.props = s;
    var a = l.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = mt(u) : (u = Xe(n) ? An : Le.current, u = gr(t, u));
    var p = n.getDerivedStateFromProps, h = typeof p == "function" || typeof l.getSnapshotBeforeUpdate == "function";
    h || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (s !== r || a !== u) && Tc(t, l, r, u), rn = !1;
    var g = t.memoizedState;
    l.state = g, Vi(t, r, l, o), a = t.memoizedState, s !== r || g !== a || Ke.current || rn ? (typeof p == "function" && (Ks(t, n, p, r), a = t.memoizedState), (s = rn || $c(t, n, s, r, g, a, u)) ? (h || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount()), typeof l.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), l.props = r, l.state = a, l.context = u, r = s) : (typeof l.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    l = t.stateNode, yp(e, t), s = t.memoizedProps, u = t.type === t.elementType ? s : wt(t.type, s), l.props = u, h = t.pendingProps, g = l.context, a = n.contextType, typeof a == "object" && a !== null ? a = mt(a) : (a = Xe(n) ? An : Le.current, a = gr(t, a));
    var v = n.getDerivedStateFromProps;
    (p = typeof v == "function" || typeof l.getSnapshotBeforeUpdate == "function") || typeof l.UNSAFE_componentWillReceiveProps != "function" && typeof l.componentWillReceiveProps != "function" || (s !== h || g !== a) && Tc(t, l, r, a), rn = !1, g = t.memoizedState, l.state = g, Vi(t, r, l, o);
    var y = t.memoizedState;
    s !== h || g !== y || Ke.current || rn ? (typeof v == "function" && (Ks(t, n, v, r), y = t.memoizedState), (u = rn || $c(t, n, u, r, g, y, a) || !1) ? (p || typeof l.UNSAFE_componentWillUpdate != "function" && typeof l.componentWillUpdate != "function" || (typeof l.componentWillUpdate == "function" && l.componentWillUpdate(r, y, a), typeof l.UNSAFE_componentWillUpdate == "function" && l.UNSAFE_componentWillUpdate(r, y, a)), typeof l.componentDidUpdate == "function" && (t.flags |= 4), typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof l.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = y), l.props = r, l.state = y, l.context = a, r = u) : (typeof l.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof l.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return qs(e, t, n, r, i, o);
}
function qs(e, t, n, r, o, i) {
  Vp(e, t);
  var l = (t.flags & 128) !== 0;
  if (!r && !l) return o && wc(t, n, !1), Kt(e, t, i);
  r = t.stateNode, Hg.current = t;
  var s = l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && l ? (t.child = vr(t, e.child, null, i), t.child = vr(t, null, s, i)) : Fe(e, t, s, i), t.memoizedState = r.state, o && wc(t, n, !0), t.child;
}
function Wp(e) {
  var t = e.stateNode;
  t.pendingContext ? vc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && vc(e, t.context, !1), Za(e, t.containerInfo);
}
function Ic(e, t, n, r, o) {
  return yr(), Ha(o), t.flags |= 256, Fe(e, t, n, r), t.child;
}
var Js = { dehydrated: null, treeContext: null, retryLane: 0 };
function ea(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Hp(e, t, n) {
  var r = t.pendingProps, o = fe.current, i = !1, l = (t.flags & 128) !== 0, s;
  if ((s = l) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (i = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), oe(fe, o & 1), e === null)
    return Qs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (l = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, l = { mode: "hidden", children: l }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = l) : i = wl(l, r, 0, null), e = On(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = ea(n), t.memoizedState = Js, e) : iu(t, l));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return Qg(e, t, l, r, s, o, n);
  if (i) {
    i = r.fallback, l = t.mode, o = e.child, s = o.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(l & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = vn(o, a), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? i = vn(s, i) : (i = On(i, l, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, l = e.child.memoizedState, l = l === null ? ea(n) : { baseLanes: l.baseLanes | n, cachePool: null, transitions: l.transitions }, i.memoizedState = l, i.childLanes = e.childLanes & ~n, t.memoizedState = Js, r;
  }
  return i = e.child, e = i.sibling, r = vn(i, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function iu(e, t) {
  return t = wl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Yo(e, t, n, r) {
  return r !== null && Ha(r), vr(t, e.child, null, n), e = iu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Qg(e, t, n, r, o, i, l) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = es(Error(_(422))), Yo(e, t, l, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, o = t.mode, r = wl({ mode: "visible", children: r.children }, o, 0, null), i = On(i, o, l, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && vr(t, e.child, null, l), t.child.memoizedState = ea(l), t.memoizedState = Js, i);
  if (!(t.mode & 1)) return Yo(e, t, l, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, i = Error(_(419)), r = es(i, r, void 0), Yo(e, t, l, r);
  }
  if (s = (l & e.childLanes) !== 0, Ye || s) {
    if (r = Ce, r !== null) {
      switch (l & -l) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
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
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      o = o & (r.suspendedLanes | l) ? 0 : o, o !== 0 && o !== i.retryLane && (i.retryLane = o, Yt(e, o), _t(r, e, o, -1));
    }
    return du(), r = es(Error(_(421))), Yo(e, t, l, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = i1.bind(null, e), o._reactRetry = t, null) : (e = i.treeContext, lt = hn(o.nextSibling), st = t, de = !0, kt = null, e !== null && (dt[ft++] = Bt, dt[ft++] = Vt, dt[ft++] = Un, Bt = e.id, Vt = e.overflow, Un = t), t = iu(t, r.children), t.flags |= 4096, t);
}
function Lc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Ys(e.return, t, n);
}
function ts(e, t, n, r, o) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = o);
}
function Qp(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, i = r.tail;
  if (Fe(e, t, r.children, n), r = fe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Lc(e, n, t);
      else if (e.tag === 19) Lc(e, n, t);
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
  if (oe(fe, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Wi(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), ts(t, !1, o, n, i);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Wi(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      ts(t, !0, n, null, i);
      break;
    case "together":
      ts(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function pi(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Kt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Vn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(_(153));
  if (t.child !== null) {
    for (e = t.child, n = vn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = vn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Yg(e, t, n) {
  switch (t.tag) {
    case 3:
      Wp(t), yr();
      break;
    case 5:
      vp(t);
      break;
    case 1:
      Xe(t.type) && Di(t);
      break;
    case 4:
      Za(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      oe(Ui, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (oe(fe, fe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Hp(e, t, n) : (oe(fe, fe.current & 1), e = Kt(e, t, n), e !== null ? e.sibling : null);
      oe(fe, fe.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Qp(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), oe(fe, fe.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Bp(e, t, n);
  }
  return Kt(e, t, n);
}
var Yp, ta, Kp, Xp;
Yp = function(e, t) {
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
};
ta = function() {
};
Kp = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, Mn(Mt.current);
    var i = null;
    switch (n) {
      case "input":
        o = Cs(e, o), r = Cs(e, r), i = [];
        break;
      case "select":
        o = he({}, o, { value: void 0 }), r = he({}, r, { value: void 0 }), i = [];
        break;
      case "textarea":
        o = Ns(e, o), r = Ns(e, r), i = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Li);
    }
    Ts(n, r);
    var l;
    n = null;
    for (u in o) if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null) if (u === "style") {
      var s = o[u];
      for (l in s) s.hasOwnProperty(l) && (n || (n = {}), n[l] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (lo.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (s = o?.[u], r.hasOwnProperty(u) && a !== s && (a != null || s != null)) if (u === "style") if (s) {
        for (l in s) !s.hasOwnProperty(l) || a && a.hasOwnProperty(l) || (n || (n = {}), n[l] = "");
        for (l in a) a.hasOwnProperty(l) && s[l] !== a[l] && (n || (n = {}), n[l] = a[l]);
      } else n || (i || (i = []), i.push(
        u,
        n
      )), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, s = s ? s.__html : void 0, a != null && s !== a && (i = i || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (lo.hasOwnProperty(u) ? (a != null && u === "onScroll" && se("scroll", e), i || s === a || (i = [])) : (i = i || []).push(u, a));
    }
    n && (i = i || []).push("style", n);
    var u = i;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Xp = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Ir(e, t) {
  if (!de) switch (e.tailMode) {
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
function Me(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Kg(e, t, n) {
  var r = t.pendingProps;
  switch (Wa(t), t.tag) {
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
      return Me(t), null;
    case 1:
      return Xe(t.type) && Fi(), Me(t), null;
    case 3:
      return r = t.stateNode, wr(), ue(Ke), ue(Le), Ja(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Ho(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, kt !== null && (ua(kt), kt = null))), ta(e, t), Me(t), null;
    case 5:
      qa(t);
      var o = Mn(wo.current);
      if (n = t.type, e !== null && t.stateNode != null) Kp(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(_(166));
          return Me(t), null;
        }
        if (e = Mn(Mt.current), Ho(t)) {
          r = t.stateNode, n = t.type;
          var i = t.memoizedProps;
          switch (r[bt] = t, r[yo] = i, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              se("cancel", r), se("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              se("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Vr.length; o++) se(Vr[o], r);
              break;
            case "source":
              se("error", r);
              break;
            case "img":
            case "image":
            case "link":
              se(
                "error",
                r
              ), se("load", r);
              break;
            case "details":
              se("toggle", r);
              break;
            case "input":
              Hu(r, i), se("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!i.multiple }, se("invalid", r);
              break;
            case "textarea":
              Yu(r, i), se("invalid", r);
          }
          Ts(n, i), o = null;
          for (var l in i) if (i.hasOwnProperty(l)) {
            var s = i[l];
            l === "children" ? typeof s == "string" ? r.textContent !== s && (i.suppressHydrationWarning !== !0 && Wo(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (i.suppressHydrationWarning !== !0 && Wo(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : lo.hasOwnProperty(l) && s != null && l === "onScroll" && se("scroll", r);
          }
          switch (n) {
            case "input":
              Lo(r), Qu(r, i, !0);
              break;
            case "textarea":
              Lo(r), Ku(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Li);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          l = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Cf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = l.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = l.createElement(n, { is: r.is }) : (e = l.createElement(n), n === "select" && (l = e, r.multiple ? l.multiple = !0 : r.size && (l.size = r.size))) : e = l.createElementNS(e, n), e[bt] = t, e[yo] = r, Yp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (l = js(n, r), n) {
              case "dialog":
                se("cancel", e), se("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                se("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Vr.length; o++) se(Vr[o], e);
                o = r;
                break;
              case "source":
                se("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                se(
                  "error",
                  e
                ), se("load", e), o = r;
                break;
              case "details":
                se("toggle", e), o = r;
                break;
              case "input":
                Hu(e, r), o = Cs(e, r), se("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = he({}, r, { value: void 0 }), se("invalid", e);
                break;
              case "textarea":
                Yu(e, r), o = Ns(e, r), se("invalid", e);
                break;
              default:
                o = r;
            }
            Ts(n, o), s = o;
            for (i in s) if (s.hasOwnProperty(i)) {
              var a = s[i];
              i === "style" ? Nf(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && _f(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && so(e, a) : typeof a == "number" && so(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (lo.hasOwnProperty(i) ? a != null && i === "onScroll" && se("scroll", e) : a != null && ja(e, i, a, l));
            }
            switch (n) {
              case "input":
                Lo(e), Qu(e, r, !1);
                break;
              case "textarea":
                Lo(e), Ku(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + wn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, i = r.value, i != null ? ar(e, !!r.multiple, i, !1) : r.defaultValue != null && ar(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Li);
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
      return Me(t), null;
    case 6:
      if (e && t.stateNode != null) Xp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(_(166));
        if (n = Mn(wo.current), Mn(Mt.current), Ho(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[bt] = t, (i = r.nodeValue !== n) && (e = st, e !== null)) switch (e.tag) {
            case 3:
              Wo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Wo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          i && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[bt] = t, t.stateNode = r;
      }
      return Me(t), null;
    case 13:
      if (ue(fe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (de && lt !== null && t.mode & 1 && !(t.flags & 128)) pp(), yr(), t.flags |= 98560, i = !1;
        else if (i = Ho(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i) throw Error(_(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(_(317));
            i[bt] = t;
          } else yr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Me(t), i = !1;
        } else kt !== null && (ua(kt), kt = null), i = !0;
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || fe.current & 1 ? xe === 0 && (xe = 3) : du())), t.updateQueue !== null && (t.flags |= 4), Me(t), null);
    case 4:
      return wr(), ta(e, t), e === null && mo(t.stateNode.containerInfo), Me(t), null;
    case 10:
      return Ka(t.type._context), Me(t), null;
    case 17:
      return Xe(t.type) && Fi(), Me(t), null;
    case 19:
      if (ue(fe), i = t.memoizedState, i === null) return Me(t), null;
      if (r = (t.flags & 128) !== 0, l = i.rendering, l === null) if (r) Ir(i, !1);
      else {
        if (xe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (l = Wi(e), l !== null) {
            for (t.flags |= 128, Ir(i, !1), r = l.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, l = i.alternate, l === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = l.childLanes, i.lanes = l.lanes, i.child = l.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, i.type = l.type, e = l.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return oe(fe, fe.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        i.tail !== null && ge() > kr && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Wi(l), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ir(i, !0), i.tail === null && i.tailMode === "hidden" && !l.alternate && !de) return Me(t), null;
        } else 2 * ge() - i.renderingStartTime > kr && n !== 1073741824 && (t.flags |= 128, r = !0, Ir(i, !1), t.lanes = 4194304);
        i.isBackwards ? (l.sibling = t.child, t.child = l) : (n = i.last, n !== null ? n.sibling = l : t.child = l, i.last = l);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = ge(), t.sibling = null, n = fe.current, oe(fe, r ? n & 1 | 2 : n & 1), t) : (Me(t), null);
    case 22:
    case 23:
      return cu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? tt & 1073741824 && (Me(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Me(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(_(156, t.tag));
}
function Xg(e, t) {
  switch (Wa(t), t.tag) {
    case 1:
      return Xe(t.type) && Fi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return wr(), ue(Ke), ue(Le), Ja(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return qa(t), null;
    case 13:
      if (ue(fe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(_(340));
        yr();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return ue(fe), null;
    case 4:
      return wr(), null;
    case 10:
      return Ka(t.type._context), null;
    case 22:
    case 23:
      return cu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Ko = !1, Ie = !1, Gg = typeof WeakSet == "function" ? WeakSet : Set, b = null;
function lr(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    me(e, t, r);
  }
  else n.current = null;
}
function na(e, t, n) {
  try {
    n();
  } catch (r) {
    me(e, t, r);
  }
}
var Fc = !1;
function Zg(e, t) {
  if (Os = zi, e = ep(), Ba(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var o = r.anchorOffset, i = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, i.nodeType;
        } catch {
          n = null;
          break e;
        }
        var l = 0, s = -1, a = -1, u = 0, p = 0, h = e, g = null;
        t: for (; ; ) {
          for (var v; h !== n || o !== 0 && h.nodeType !== 3 || (s = l + o), h !== i || r !== 0 && h.nodeType !== 3 || (a = l + r), h.nodeType === 3 && (l += h.nodeValue.length), (v = h.firstChild) !== null; )
            g = h, h = v;
          for (; ; ) {
            if (h === e) break t;
            if (g === n && ++u === o && (s = l), g === i && ++p === r && (a = l), (v = h.nextSibling) !== null) break;
            h = g, g = h.parentNode;
          }
          h = v;
        }
        n = s === -1 || a === -1 ? null : { start: s, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (As = { focusedElem: e, selectionRange: n }, zi = !1, b = t; b !== null; ) if (t = b, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, b = e;
  else for (; b !== null; ) {
    t = b;
    try {
      var y = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (y !== null) {
            var k = y.memoizedProps, S = y.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? k : wt(t.type, k), S);
            f.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var m = t.stateNode.containerInfo;
          m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(_(163));
      }
    } catch (x) {
      me(t, t.return, x);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, b = e;
      break;
    }
    b = t.return;
  }
  return y = Fc, Fc = !1, y;
}
function eo(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var i = o.destroy;
        o.destroy = void 0, i !== void 0 && na(t, n, i);
      }
      o = o.next;
    } while (o !== r);
  }
}
function yl(e, t) {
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
function ra(e) {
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
function Gp(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Gp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[bt], delete t[yo], delete t[Vs], delete t[zg], delete t[Mg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Zp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Dc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Zp(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function oa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Li));
  else if (r !== 4 && (e = e.child, e !== null)) for (oa(e, t, n), e = e.sibling; e !== null; ) oa(e, t, n), e = e.sibling;
}
function ia(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ia(e, t, n), e = e.sibling; e !== null; ) ia(e, t, n), e = e.sibling;
}
var _e = null, xt = !1;
function qt(e, t, n) {
  for (n = n.child; n !== null; ) qp(e, t, n), n = n.sibling;
}
function qp(e, t, n) {
  if (zt && typeof zt.onCommitFiberUnmount == "function") try {
    zt.onCommitFiberUnmount(ul, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ie || lr(n, t);
    case 6:
      var r = _e, o = xt;
      _e = null, qt(e, t, n), _e = r, xt = o, _e !== null && (xt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
      break;
    case 18:
      _e !== null && (xt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? Kl(e.parentNode, n) : e.nodeType === 1 && Kl(e, n), fo(e)) : Kl(_e, n.stateNode));
      break;
    case 4:
      r = _e, o = xt, _e = n.stateNode.containerInfo, xt = !0, qt(e, t, n), _e = r, xt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var i = o, l = i.destroy;
          i = i.tag, l !== void 0 && (i & 2 || i & 4) && na(n, t, l), o = o.next;
        } while (o !== r);
      }
      qt(e, t, n);
      break;
    case 1:
      if (!Ie && (lr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        me(n, t, s);
      }
      qt(e, t, n);
      break;
    case 21:
      qt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (Ie = (r = Ie) || n.memoizedState !== null, qt(e, t, n), Ie = r) : qt(e, t, n);
      break;
    default:
      qt(e, t, n);
  }
}
function Oc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Gg()), t.forEach(function(r) {
      var o = l1.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function vt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var i = e, l = t, s = l;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            _e = s.stateNode, xt = !1;
            break e;
          case 3:
            _e = s.stateNode.containerInfo, xt = !0;
            break e;
          case 4:
            _e = s.stateNode.containerInfo, xt = !0;
            break e;
        }
        s = s.return;
      }
      if (_e === null) throw Error(_(160));
      qp(i, l, o), _e = null, xt = !1;
      var a = o.alternate;
      a !== null && (a.return = null), o.return = null;
    } catch (u) {
      me(o, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Jp(t, e), t = t.sibling;
}
function Jp(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (vt(t, e), $t(e), r & 4) {
        try {
          eo(3, e, e.return), yl(3, e);
        } catch (k) {
          me(e, e.return, k);
        }
        try {
          eo(5, e, e.return);
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 1:
      vt(t, e), $t(e), r & 512 && n !== null && lr(n, n.return);
      break;
    case 5:
      if (vt(t, e), $t(e), r & 512 && n !== null && lr(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          so(o, "");
        } catch (k) {
          me(e, e.return, k);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var i = e.memoizedProps, l = n !== null ? n.memoizedProps : i, s = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          s === "input" && i.type === "radio" && i.name != null && kf(o, i), js(s, l);
          var u = js(s, i);
          for (l = 0; l < a.length; l += 2) {
            var p = a[l], h = a[l + 1];
            p === "style" ? Nf(o, h) : p === "dangerouslySetInnerHTML" ? _f(o, h) : p === "children" ? so(o, h) : ja(o, p, h, u);
          }
          switch (s) {
            case "input":
              _s(o, i);
              break;
            case "textarea":
              Sf(o, i);
              break;
            case "select":
              var g = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!i.multiple;
              var v = i.value;
              v != null ? ar(o, !!i.multiple, v, !1) : g !== !!i.multiple && (i.defaultValue != null ? ar(
                o,
                !!i.multiple,
                i.defaultValue,
                !0
              ) : ar(o, !!i.multiple, i.multiple ? [] : "", !1));
          }
          o[yo] = i;
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 6:
      if (vt(t, e), $t(e), r & 4) {
        if (e.stateNode === null) throw Error(_(162));
        o = e.stateNode, i = e.memoizedProps;
        try {
          o.nodeValue = i;
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 3:
      if (vt(t, e), $t(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        fo(t.containerInfo);
      } catch (k) {
        me(e, e.return, k);
      }
      break;
    case 4:
      vt(t, e), $t(e);
      break;
    case 13:
      vt(t, e), $t(e), o = e.child, o.flags & 8192 && (i = o.memoizedState !== null, o.stateNode.isHidden = i, !i || o.alternate !== null && o.alternate.memoizedState !== null || (au = ge())), r & 4 && Oc(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ie = (u = Ie) || p, vt(t, e), Ie = u) : vt(t, e), $t(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1) for (b = e, p = e.child; p !== null; ) {
          for (h = b = p; b !== null; ) {
            switch (g = b, v = g.child, g.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                eo(4, g, g.return);
                break;
              case 1:
                lr(g, g.return);
                var y = g.stateNode;
                if (typeof y.componentWillUnmount == "function") {
                  r = g, n = g.return;
                  try {
                    t = r, y.props = t.memoizedProps, y.state = t.memoizedState, y.componentWillUnmount();
                  } catch (k) {
                    me(r, n, k);
                  }
                }
                break;
              case 5:
                lr(g, g.return);
                break;
              case 22:
                if (g.memoizedState !== null) {
                  Uc(h);
                  continue;
                }
            }
            v !== null ? (v.return = g, b = v) : Uc(h);
          }
          p = p.sibling;
        }
        e: for (p = null, h = e; ; ) {
          if (h.tag === 5) {
            if (p === null) {
              p = h;
              try {
                o = h.stateNode, u ? (i = o.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (s = h.stateNode, a = h.memoizedProps.style, l = a != null && a.hasOwnProperty("display") ? a.display : null, s.style.display = Ef("display", l));
              } catch (k) {
                me(e, e.return, k);
              }
            }
          } else if (h.tag === 6) {
            if (p === null) try {
              h.stateNode.nodeValue = u ? "" : h.memoizedProps;
            } catch (k) {
              me(e, e.return, k);
            }
          } else if ((h.tag !== 22 && h.tag !== 23 || h.memoizedState === null || h === e) && h.child !== null) {
            h.child.return = h, h = h.child;
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null; ) {
            if (h.return === null || h.return === e) break e;
            p === h && (p = null), h = h.return;
          }
          p === h && (p = null), h.sibling.return = h.return, h = h.sibling;
        }
      }
      break;
    case 19:
      vt(t, e), $t(e), r & 4 && Oc(e);
      break;
    case 21:
      break;
    default:
      vt(
        t,
        e
      ), $t(e);
  }
}
function $t(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Zp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(_(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (so(o, ""), r.flags &= -33);
          var i = Dc(e);
          ia(e, i, o);
          break;
        case 3:
        case 4:
          var l = r.stateNode.containerInfo, s = Dc(e);
          oa(e, s, l);
          break;
        default:
          throw Error(_(161));
      }
    } catch (a) {
      me(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function qg(e, t, n) {
  b = e, eh(e);
}
function eh(e, t, n) {
  for (var r = (e.mode & 1) !== 0; b !== null; ) {
    var o = b, i = o.child;
    if (o.tag === 22 && r) {
      var l = o.memoizedState !== null || Ko;
      if (!l) {
        var s = o.alternate, a = s !== null && s.memoizedState !== null || Ie;
        s = Ko;
        var u = Ie;
        if (Ko = l, (Ie = a) && !u) for (b = o; b !== null; ) l = b, a = l.child, l.tag === 22 && l.memoizedState !== null ? Bc(o) : a !== null ? (a.return = l, b = a) : Bc(o);
        for (; i !== null; ) b = i, eh(i), i = i.sibling;
        b = o, Ko = s, Ie = u;
      }
      Ac(e);
    } else o.subtreeFlags & 8772 && i !== null ? (i.return = o, b = i) : Ac(e);
  }
}
function Ac(e) {
  for (; b !== null; ) {
    var t = b;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ie || yl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ie) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : wt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var i = t.updateQueue;
            i !== null && _c(t, i, r);
            break;
          case 3:
            var l = t.updateQueue;
            if (l !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              _c(t, l, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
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
              var u = t.alternate;
              if (u !== null) {
                var p = u.memoizedState;
                if (p !== null) {
                  var h = p.dehydrated;
                  h !== null && fo(h);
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
            throw Error(_(163));
        }
        Ie || t.flags & 512 && ra(t);
      } catch (g) {
        me(t, t.return, g);
      }
    }
    if (t === e) {
      b = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, b = n;
      break;
    }
    b = t.return;
  }
}
function Uc(e) {
  for (; b !== null; ) {
    var t = b;
    if (t === e) {
      b = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, b = n;
      break;
    }
    b = t.return;
  }
}
function Bc(e) {
  for (; b !== null; ) {
    var t = b;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            yl(4, t);
          } catch (a) {
            me(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              me(t, o, a);
            }
          }
          var i = t.return;
          try {
            ra(t);
          } catch (a) {
            me(t, i, a);
          }
          break;
        case 5:
          var l = t.return;
          try {
            ra(t);
          } catch (a) {
            me(t, l, a);
          }
      }
    } catch (a) {
      me(t, t.return, a);
    }
    if (t === e) {
      b = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, b = s;
      break;
    }
    b = t.return;
  }
}
var Jg = Math.ceil, Yi = Zt.ReactCurrentDispatcher, lu = Zt.ReactCurrentOwner, ht = Zt.ReactCurrentBatchConfig, K = 0, Ce = null, ye = null, Ne = 0, tt = 0, sr = Sn(0), xe = 0, Co = null, Vn = 0, vl = 0, su = 0, to = null, Qe = null, au = 0, kr = 1 / 0, Ot = null, Ki = !1, la = null, gn = null, Xo = !1, an = null, Xi = 0, no = 0, sa = null, hi = -1, mi = 0;
function Oe() {
  return K & 6 ? ge() : hi !== -1 ? hi : hi = ge();
}
function yn(e) {
  return e.mode & 1 ? K & 2 && Ne !== 0 ? Ne & -Ne : Lg.transition !== null ? (mi === 0 && (mi = Df()), mi) : (e = q, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Hf(e.type)), e) : 1;
}
function _t(e, t, n, r) {
  if (50 < no) throw no = 0, sa = null, Error(_(185));
  Po(e, n, r), (!(K & 2) || e !== Ce) && (e === Ce && (!(K & 2) && (vl |= n), xe === 4 && ln(e, Ne)), Ge(e, r), n === 1 && K === 0 && !(t.mode & 1) && (kr = ge() + 500, hl && Cn()));
}
function Ge(e, t) {
  var n = e.callbackNode;
  L0(e, t);
  var r = bi(e, e === Ce ? Ne : 0);
  if (r === 0) n !== null && Zu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Zu(n), t === 1) e.tag === 0 ? Ig(Vc.bind(null, e)) : cp(Vc.bind(null, e)), Rg(function() {
      !(K & 6) && Cn();
    }), n = null;
    else {
      switch (Of(r)) {
        case 1:
          n = Ma;
          break;
        case 4:
          n = Lf;
          break;
        case 16:
          n = Ri;
          break;
        case 536870912:
          n = Ff;
          break;
        default:
          n = Ri;
      }
      n = ah(n, th.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function th(e, t) {
  if (hi = -1, mi = 0, K & 6) throw Error(_(327));
  var n = e.callbackNode;
  if (pr() && e.callbackNode !== n) return null;
  var r = bi(e, e === Ce ? Ne : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Gi(e, r);
  else {
    t = r;
    var o = K;
    K |= 2;
    var i = rh();
    (Ce !== e || Ne !== t) && (Ot = null, kr = ge() + 500, Dn(e, t));
    do
      try {
        n1();
        break;
      } catch (s) {
        nh(e, s);
      }
    while (!0);
    Ya(), Yi.current = i, K = o, ye !== null ? t = 0 : (Ce = null, Ne = 0, t = xe);
  }
  if (t !== 0) {
    if (t === 2 && (o = Ms(e), o !== 0 && (r = o, t = aa(e, o))), t === 1) throw n = Co, Dn(e, 0), ln(e, r), Ge(e, ge()), n;
    if (t === 6) ln(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !e1(o) && (t = Gi(e, r), t === 2 && (i = Ms(e), i !== 0 && (r = i, t = aa(e, i))), t === 1)) throw n = Co, Dn(e, 0), ln(e, r), Ge(e, ge()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          $n(e, Qe, Ot);
          break;
        case 3:
          if (ln(e, r), (r & 130023424) === r && (t = au + 500 - ge(), 10 < t)) {
            if (bi(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Oe(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Bs($n.bind(null, e, Qe, Ot), t);
            break;
          }
          $n(e, Qe, Ot);
          break;
        case 4:
          if (ln(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var l = 31 - Ct(r);
            i = 1 << l, l = t[l], l > o && (o = l), r &= ~i;
          }
          if (r = o, r = ge() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Jg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Bs($n.bind(null, e, Qe, Ot), r);
            break;
          }
          $n(e, Qe, Ot);
          break;
        case 5:
          $n(e, Qe, Ot);
          break;
        default:
          throw Error(_(329));
      }
    }
  }
  return Ge(e, ge()), e.callbackNode === n ? th.bind(null, e) : null;
}
function aa(e, t) {
  var n = to;
  return e.current.memoizedState.isDehydrated && (Dn(e, t).flags |= 256), e = Gi(e, t), e !== 2 && (t = Qe, Qe = n, t !== null && ua(t)), e;
}
function ua(e) {
  Qe === null ? Qe = e : Qe.push.apply(Qe, e);
}
function e1(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], i = o.getSnapshot;
        o = o.value;
        try {
          if (!Et(i(), o)) return !1;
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
function ln(e, t) {
  for (t &= ~su, t &= ~vl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Ct(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Vc(e) {
  if (K & 6) throw Error(_(327));
  pr();
  var t = bi(e, 0);
  if (!(t & 1)) return Ge(e, ge()), null;
  var n = Gi(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ms(e);
    r !== 0 && (t = r, n = aa(e, r));
  }
  if (n === 1) throw n = Co, Dn(e, 0), ln(e, t), Ge(e, ge()), n;
  if (n === 6) throw Error(_(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, $n(e, Qe, Ot), Ge(e, ge()), null;
}
function uu(e, t) {
  var n = K;
  K |= 1;
  try {
    return e(t);
  } finally {
    K = n, K === 0 && (kr = ge() + 500, hl && Cn());
  }
}
function Wn(e) {
  an !== null && an.tag === 0 && !(K & 6) && pr();
  var t = K;
  K |= 1;
  var n = ht.transition, r = q;
  try {
    if (ht.transition = null, q = 1, e) return e();
  } finally {
    q = r, ht.transition = n, K = t, !(K & 6) && Cn();
  }
}
function cu() {
  tt = sr.current, ue(sr);
}
function Dn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Pg(n)), ye !== null) for (n = ye.return; n !== null; ) {
    var r = n;
    switch (Wa(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Fi();
        break;
      case 3:
        wr(), ue(Ke), ue(Le), Ja();
        break;
      case 5:
        qa(r);
        break;
      case 4:
        wr();
        break;
      case 13:
        ue(fe);
        break;
      case 19:
        ue(fe);
        break;
      case 10:
        Ka(r.type._context);
        break;
      case 22:
      case 23:
        cu();
    }
    n = n.return;
  }
  if (Ce = e, ye = e = vn(e.current, null), Ne = tt = t, xe = 0, Co = null, su = vl = Vn = 0, Qe = to = null, zn !== null) {
    for (t = 0; t < zn.length; t++) if (n = zn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, i = n.pending;
      if (i !== null) {
        var l = i.next;
        i.next = o, r.next = l;
      }
      n.pending = r;
    }
    zn = null;
  }
  return e;
}
function nh(e, t) {
  do {
    var n = ye;
    try {
      if (Ya(), di.current = Qi, Hi) {
        for (var r = pe.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        Hi = !1;
      }
      if (Bn = 0, Se = we = pe = null, Jr = !1, xo = 0, lu.current = null, n === null || n.return === null) {
        xe = 1, Co = t, ye = null;
        break;
      }
      e: {
        var i = e, l = n.return, s = n, a = t;
        if (t = Ne, s.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, p = s, h = p.tag;
          if (!(p.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var g = p.alternate;
            g ? (p.updateQueue = g.updateQueue, p.memoizedState = g.memoizedState, p.lanes = g.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var v = Pc(l);
          if (v !== null) {
            v.flags &= -257, Rc(v, l, s, i, t), v.mode & 1 && jc(i, u, t), t = v, a = u;
            var y = t.updateQueue;
            if (y === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else y.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              jc(i, u, t), du();
              break e;
            }
            a = Error(_(426));
          }
        } else if (de && s.mode & 1) {
          var S = Pc(l);
          if (S !== null) {
            !(S.flags & 65536) && (S.flags |= 256), Rc(S, l, s, i, t), Ha(xr(a, s));
            break e;
          }
        }
        i = a = xr(a, s), xe !== 4 && (xe = 2), to === null ? to = [i] : to.push(i), i = l;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var f = Op(i, a, t);
              Cc(i, f);
              break e;
            case 1:
              s = a;
              var c = i.type, m = i.stateNode;
              if (!(i.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (gn === null || !gn.has(m)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var x = Ap(i, s, t);
                Cc(i, x);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      ih(n);
    } catch (N) {
      t = N, ye === n && n !== null && (ye = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function rh() {
  var e = Yi.current;
  return Yi.current = Qi, e === null ? Qi : e;
}
function du() {
  (xe === 0 || xe === 3 || xe === 2) && (xe = 4), Ce === null || !(Vn & 268435455) && !(vl & 268435455) || ln(Ce, Ne);
}
function Gi(e, t) {
  var n = K;
  K |= 2;
  var r = rh();
  (Ce !== e || Ne !== t) && (Ot = null, Dn(e, t));
  do
    try {
      t1();
      break;
    } catch (o) {
      nh(e, o);
    }
  while (!0);
  if (Ya(), K = n, Yi.current = r, ye !== null) throw Error(_(261));
  return Ce = null, Ne = 0, xe;
}
function t1() {
  for (; ye !== null; ) oh(ye);
}
function n1() {
  for (; ye !== null && !$0(); ) oh(ye);
}
function oh(e) {
  var t = sh(e.alternate, e, tt);
  e.memoizedProps = e.pendingProps, t === null ? ih(e) : ye = t, lu.current = null;
}
function ih(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Xg(n, t), n !== null) {
        n.flags &= 32767, ye = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        xe = 6, ye = null;
        return;
      }
    } else if (n = Kg(n, t, tt), n !== null) {
      ye = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ye = t;
      return;
    }
    ye = t = e;
  } while (t !== null);
  xe === 0 && (xe = 5);
}
function $n(e, t, n) {
  var r = q, o = ht.transition;
  try {
    ht.transition = null, q = 1, r1(e, t, n, r);
  } finally {
    ht.transition = o, q = r;
  }
  return null;
}
function r1(e, t, n, r) {
  do
    pr();
  while (an !== null);
  if (K & 6) throw Error(_(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(_(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (F0(e, i), e === Ce && (ye = Ce = null, Ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Xo || (Xo = !0, ah(Ri, function() {
    return pr(), null;
  })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
    i = ht.transition, ht.transition = null;
    var l = q;
    q = 1;
    var s = K;
    K |= 4, lu.current = null, Zg(e, n), Jp(n, e), Cg(As), zi = !!Os, As = Os = null, e.current = n, qg(n), T0(), K = s, q = l, ht.transition = i;
  } else e.current = n;
  if (Xo && (Xo = !1, an = e, Xi = o), i = e.pendingLanes, i === 0 && (gn = null), R0(n.stateNode), Ge(e, ge()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Ki) throw Ki = !1, e = la, la = null, e;
  return Xi & 1 && e.tag !== 0 && pr(), i = e.pendingLanes, i & 1 ? e === sa ? no++ : (no = 0, sa = e) : no = 0, Cn(), null;
}
function pr() {
  if (an !== null) {
    var e = Of(Xi), t = ht.transition, n = q;
    try {
      if (ht.transition = null, q = 16 > e ? 16 : e, an === null) var r = !1;
      else {
        if (e = an, an = null, Xi = 0, K & 6) throw Error(_(331));
        var o = K;
        for (K |= 4, b = e.current; b !== null; ) {
          var i = b, l = i.child;
          if (b.flags & 16) {
            var s = i.deletions;
            if (s !== null) {
              for (var a = 0; a < s.length; a++) {
                var u = s[a];
                for (b = u; b !== null; ) {
                  var p = b;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      eo(8, p, i);
                  }
                  var h = p.child;
                  if (h !== null) h.return = p, b = h;
                  else for (; b !== null; ) {
                    p = b;
                    var g = p.sibling, v = p.return;
                    if (Gp(p), p === u) {
                      b = null;
                      break;
                    }
                    if (g !== null) {
                      g.return = v, b = g;
                      break;
                    }
                    b = v;
                  }
                }
              }
              var y = i.alternate;
              if (y !== null) {
                var k = y.child;
                if (k !== null) {
                  y.child = null;
                  do {
                    var S = k.sibling;
                    k.sibling = null, k = S;
                  } while (k !== null);
                }
              }
              b = i;
            }
          }
          if (i.subtreeFlags & 2064 && l !== null) l.return = i, b = l;
          else e: for (; b !== null; ) {
            if (i = b, i.flags & 2048) switch (i.tag) {
              case 0:
              case 11:
              case 15:
                eo(9, i, i.return);
            }
            var f = i.sibling;
            if (f !== null) {
              f.return = i.return, b = f;
              break e;
            }
            b = i.return;
          }
        }
        var c = e.current;
        for (b = c; b !== null; ) {
          l = b;
          var m = l.child;
          if (l.subtreeFlags & 2064 && m !== null) m.return = l, b = m;
          else e: for (l = c; b !== null; ) {
            if (s = b, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  yl(9, s);
              }
            } catch (N) {
              me(s, s.return, N);
            }
            if (s === l) {
              b = null;
              break e;
            }
            var x = s.sibling;
            if (x !== null) {
              x.return = s.return, b = x;
              break e;
            }
            b = s.return;
          }
        }
        if (K = o, Cn(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
          zt.onPostCommitFiberRoot(ul, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      q = n, ht.transition = t;
    }
  }
  return !1;
}
function Wc(e, t, n) {
  t = xr(n, t), t = Op(e, t, 1), e = mn(e, t, 1), t = Oe(), e !== null && (Po(e, 1, t), Ge(e, t));
}
function me(e, t, n) {
  if (e.tag === 3) Wc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Wc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gn === null || !gn.has(r))) {
        e = xr(n, e), e = Ap(t, e, 1), t = mn(t, e, 1), e = Oe(), t !== null && (Po(t, 1, e), Ge(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function o1(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Oe(), e.pingedLanes |= e.suspendedLanes & n, Ce === e && (Ne & n) === n && (xe === 4 || xe === 3 && (Ne & 130023424) === Ne && 500 > ge() - au ? Dn(e, 0) : su |= n), Ge(e, t);
}
function lh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Oo, Oo <<= 1, !(Oo & 130023424) && (Oo = 4194304)) : t = 1);
  var n = Oe();
  e = Yt(e, t), e !== null && (Po(e, t, n), Ge(e, n));
}
function i1(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), lh(e, n);
}
function l1(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(_(314));
  }
  r !== null && r.delete(t), lh(e, n);
}
var sh;
sh = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ke.current) Ye = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ye = !1, Yg(e, t, n);
    Ye = !!(e.flags & 131072);
  }
  else Ye = !1, de && t.flags & 1048576 && dp(t, Ai, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      pi(e, t), e = t.pendingProps;
      var o = gr(t, Le.current);
      fr(t, n), o = tu(null, t, r, e, o, n);
      var i = nu();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Xe(r) ? (i = !0, Di(t)) : i = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Ga(t), o.updater = gl, t.stateNode = o, o._reactInternals = t, Xs(t, r, e, n), t = qs(null, t, r, !0, i, n)) : (t.tag = 0, de && i && Va(t), Fe(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (pi(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = a1(r), e = wt(r, e), o) {
          case 0:
            t = Zs(null, t, r, e, n);
            break e;
          case 1:
            t = Mc(null, t, r, e, n);
            break e;
          case 11:
            t = bc(null, t, r, e, n);
            break e;
          case 14:
            t = zc(null, t, r, wt(r.type, e), n);
            break e;
        }
        throw Error(_(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : wt(r, o), Zs(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : wt(r, o), Mc(e, t, r, o, n);
    case 3:
      e: {
        if (Wp(t), e === null) throw Error(_(387));
        r = t.pendingProps, i = t.memoizedState, o = i.element, yp(e, t), Vi(t, r, null, n);
        var l = t.memoizedState;
        if (r = l.element, i.isDehydrated) if (i = { element: r, isDehydrated: !1, cache: l.cache, pendingSuspenseBoundaries: l.pendingSuspenseBoundaries, transitions: l.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
          o = xr(Error(_(423)), t), t = Ic(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = xr(Error(_(424)), t), t = Ic(e, t, r, n, o);
          break e;
        } else for (lt = hn(t.stateNode.containerInfo.firstChild), st = t, de = !0, kt = null, n = mp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (yr(), r === o) {
            t = Kt(e, t, n);
            break e;
          }
          Fe(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return vp(t), e === null && Qs(t), r = t.type, o = t.pendingProps, i = e !== null ? e.memoizedProps : null, l = o.children, Us(r, o) ? l = null : i !== null && Us(r, i) && (t.flags |= 32), Vp(e, t), Fe(e, t, l, n), t.child;
    case 6:
      return e === null && Qs(t), null;
    case 13:
      return Hp(e, t, n);
    case 4:
      return Za(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = vr(t, null, r, n) : Fe(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : wt(r, o), bc(e, t, r, o, n);
    case 7:
      return Fe(e, t, t.pendingProps, n), t.child;
    case 8:
      return Fe(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Fe(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, i = t.memoizedProps, l = o.value, oe(Ui, r._currentValue), r._currentValue = l, i !== null) if (Et(i.value, l)) {
          if (i.children === o.children && !Ke.current) {
            t = Kt(e, t, n);
            break e;
          }
        } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
          var s = i.dependencies;
          if (s !== null) {
            l = i.child;
            for (var a = s.firstContext; a !== null; ) {
              if (a.context === r) {
                if (i.tag === 1) {
                  a = Wt(-1, n & -n), a.tag = 2;
                  var u = i.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var p = u.pending;
                    p === null ? a.next = a : (a.next = p.next, p.next = a), u.pending = a;
                  }
                }
                i.lanes |= n, a = i.alternate, a !== null && (a.lanes |= n), Ys(
                  i.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (i.tag === 10) l = i.type === t.type ? null : i.child;
          else if (i.tag === 18) {
            if (l = i.return, l === null) throw Error(_(341));
            l.lanes |= n, s = l.alternate, s !== null && (s.lanes |= n), Ys(l, n, t), l = i.sibling;
          } else l = i.child;
          if (l !== null) l.return = i;
          else for (l = i; l !== null; ) {
            if (l === t) {
              l = null;
              break;
            }
            if (i = l.sibling, i !== null) {
              i.return = l.return, l = i;
              break;
            }
            l = l.return;
          }
          i = l;
        }
        Fe(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, fr(t, n), o = mt(o), r = r(o), t.flags |= 1, Fe(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = wt(r, t.pendingProps), o = wt(r.type, o), zc(e, t, r, o, n);
    case 15:
      return Up(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : wt(r, o), pi(e, t), t.tag = 1, Xe(r) ? (e = !0, Di(t)) : e = !1, fr(t, n), Dp(t, r, o), Xs(t, r, o, n), qs(null, t, r, !0, e, n);
    case 19:
      return Qp(e, t, n);
    case 22:
      return Bp(e, t, n);
  }
  throw Error(_(156, t.tag));
};
function ah(e, t) {
  return If(e, t);
}
function s1(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function pt(e, t, n, r) {
  return new s1(e, t, n, r);
}
function fu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function a1(e) {
  if (typeof e == "function") return fu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Ra) return 11;
    if (e === ba) return 14;
  }
  return 2;
}
function vn(e, t) {
  var n = e.alternate;
  return n === null ? (n = pt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function gi(e, t, n, r, o, i) {
  var l = 2;
  if (r = e, typeof e == "function") fu(e) && (l = 1);
  else if (typeof e == "string") l = 5;
  else e: switch (e) {
    case Zn:
      return On(n.children, o, i, t);
    case Pa:
      l = 8, o |= 8;
      break;
    case ws:
      return e = pt(12, n, t, o | 2), e.elementType = ws, e.lanes = i, e;
    case xs:
      return e = pt(13, n, t, o), e.elementType = xs, e.lanes = i, e;
    case ks:
      return e = pt(19, n, t, o), e.elementType = ks, e.lanes = i, e;
    case vf:
      return wl(n, o, i, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case gf:
          l = 10;
          break e;
        case yf:
          l = 9;
          break e;
        case Ra:
          l = 11;
          break e;
        case ba:
          l = 14;
          break e;
        case nn:
          l = 16, r = null;
          break e;
      }
      throw Error(_(130, e == null ? e : typeof e, ""));
  }
  return t = pt(l, n, t, o), t.elementType = e, t.type = r, t.lanes = i, t;
}
function On(e, t, n, r) {
  return e = pt(7, e, r, t), e.lanes = n, e;
}
function wl(e, t, n, r) {
  return e = pt(22, e, r, t), e.elementType = vf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ns(e, t, n) {
  return e = pt(6, e, null, t), e.lanes = n, e;
}
function rs(e, t, n) {
  return t = pt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function u1(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Fl(0), this.expirationTimes = Fl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fl(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function pu(e, t, n, r, o, i, l, s, a) {
  return e = new u1(e, t, n, s, a), t === 1 ? (t = 1, i === !0 && (t |= 8)) : t = 0, i = pt(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ga(i), e;
}
function c1(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Gn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function uh(e) {
  if (!e) return xn;
  e = e._reactInternals;
  e: {
    if (Qn(e) !== e || e.tag !== 1) throw Error(_(170));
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
    throw Error(_(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Xe(n)) return up(e, n, t);
  }
  return t;
}
function ch(e, t, n, r, o, i, l, s, a) {
  return e = pu(n, r, !0, e, o, i, l, s, a), e.context = uh(null), n = e.current, r = Oe(), o = yn(n), i = Wt(r, o), i.callback = t ?? null, mn(n, i, o), e.current.lanes = o, Po(e, o, r), Ge(e, r), e;
}
function xl(e, t, n, r) {
  var o = t.current, i = Oe(), l = yn(o);
  return n = uh(n), t.context === null ? t.context = n : t.pendingContext = n, t = Wt(i, l), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = mn(o, t, l), e !== null && (_t(e, o, l, i), ci(e, o, l)), l;
}
function Zi(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Hc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function hu(e, t) {
  Hc(e, t), (e = e.alternate) && Hc(e, t);
}
function d1() {
  return null;
}
var dh = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function mu(e) {
  this._internalRoot = e;
}
kl.prototype.render = mu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(_(409));
  xl(e, t, null, null);
};
kl.prototype.unmount = mu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Wn(function() {
      xl(null, e, null, null);
    }), t[Qt] = null;
  }
};
function kl(e) {
  this._internalRoot = e;
}
kl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Bf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < on.length && t !== 0 && t < on[n].priority; n++) ;
    on.splice(n, 0, e), n === 0 && Wf(e);
  }
};
function gu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Sl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Qc() {
}
function f1(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var u = Zi(l);
        i.call(u);
      };
    }
    var l = ch(t, r, e, 0, null, !1, !1, "", Qc);
    return e._reactRootContainer = l, e[Qt] = l.current, mo(e.nodeType === 8 ? e.parentNode : e), Wn(), l;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var u = Zi(a);
      s.call(u);
    };
  }
  var a = pu(e, 0, !1, null, null, !1, !1, "", Qc);
  return e._reactRootContainer = a, e[Qt] = a.current, mo(e.nodeType === 8 ? e.parentNode : e), Wn(function() {
    xl(t, a, n, r);
  }), a;
}
function Cl(e, t, n, r, o) {
  var i = n._reactRootContainer;
  if (i) {
    var l = i;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var a = Zi(l);
        s.call(a);
      };
    }
    xl(t, l, e, o);
  } else l = f1(n, t, e, o, r);
  return Zi(l);
}
Af = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Br(t.pendingLanes);
        n !== 0 && (Ia(t, n | 1), Ge(t, ge()), !(K & 6) && (kr = ge() + 500, Cn()));
      }
      break;
    case 13:
      Wn(function() {
        var r = Yt(e, 1);
        if (r !== null) {
          var o = Oe();
          _t(r, e, 1, o);
        }
      }), hu(e, 1);
  }
};
La = function(e) {
  if (e.tag === 13) {
    var t = Yt(e, 134217728);
    if (t !== null) {
      var n = Oe();
      _t(t, e, 134217728, n);
    }
    hu(e, 134217728);
  }
};
Uf = function(e) {
  if (e.tag === 13) {
    var t = yn(e), n = Yt(e, t);
    if (n !== null) {
      var r = Oe();
      _t(n, e, t, r);
    }
    hu(e, t);
  }
};
Bf = function() {
  return q;
};
Vf = function(e, t) {
  var n = q;
  try {
    return q = e, t();
  } finally {
    q = n;
  }
};
Rs = function(e, t, n) {
  switch (t) {
    case "input":
      if (_s(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = pl(r);
            if (!o) throw Error(_(90));
            xf(r), _s(r, o);
          }
        }
      }
      break;
    case "textarea":
      Sf(e, n);
      break;
    case "select":
      t = n.value, t != null && ar(e, !!n.multiple, t, !1);
  }
};
jf = uu;
Pf = Wn;
var p1 = { usingClientEntryPoint: !1, Events: [bo, tr, pl, $f, Tf, uu] }, Lr = { findFiberByHostInstance: bn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, h1 = { bundleType: Lr.bundleType, version: Lr.version, rendererPackageName: Lr.rendererPackageName, rendererConfig: Lr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Zt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = zf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Lr.findFiberByHostInstance || d1, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Go = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Go.isDisabled && Go.supportsFiber) try {
    ul = Go.inject(h1), zt = Go;
  } catch {
  }
}
ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = p1;
ut.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!gu(t)) throw Error(_(200));
  return c1(e, t, null, n);
};
ut.createRoot = function(e, t) {
  if (!gu(e)) throw Error(_(299));
  var n = !1, r = "", o = dh;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = pu(e, 1, !1, null, null, n, !1, r, o), e[Qt] = t.current, mo(e.nodeType === 8 ? e.parentNode : e), new mu(t);
};
ut.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","), Error(_(268, e)));
  return e = zf(t), e = e === null ? null : e.stateNode, e;
};
ut.flushSync = function(e) {
  return Wn(e);
};
ut.hydrate = function(e, t, n) {
  if (!Sl(t)) throw Error(_(200));
  return Cl(null, e, t, !0, n);
};
ut.hydrateRoot = function(e, t, n) {
  if (!gu(e)) throw Error(_(405));
  var r = n != null && n.hydratedSources || null, o = !1, i = "", l = dh;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (l = n.onRecoverableError)), t = ch(t, null, e, 1, n ?? null, o, !1, i, l), e[Qt] = t.current, mo(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new kl(t);
};
ut.render = function(e, t, n) {
  if (!Sl(t)) throw Error(_(200));
  return Cl(null, e, t, !1, n);
};
ut.unmountComponentAtNode = function(e) {
  if (!Sl(e)) throw Error(_(40));
  return e._reactRootContainer ? (Wn(function() {
    Cl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Qt] = null;
    });
  }), !0) : !1;
};
ut.unstable_batchedUpdates = uu;
ut.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Sl(n)) throw Error(_(200));
  if (e == null || e._reactInternals === void 0) throw Error(_(38));
  return Cl(e, t, n, !1, r);
};
ut.version = "18.3.1-next-f1338f8080-20240426";
function fh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fh);
    } catch (e) {
      console.error(e);
    }
}
fh(), ff.exports = ut;
var ph = ff.exports, yu, Yc = ph;
yu = Yc.createRoot, Yc.hydrateRoot;
var m1 = Object.defineProperty, g1 = (e, t, n) => t in e ? m1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, Zo = (e, t, n) => g1(e, typeof t != "symbol" ? t + "" : t, n);
const y1 = {
  stringify: (e) => e ? "true" : "false",
  parse: (e) => /^[ty1-9]/i.test(e)
}, v1 = {
  stringify: (e) => e.name,
  parse: (e, t, n) => {
    const r = (() => {
      if (typeof window < "u" && e in window)
        return window[e];
      if (typeof global < "u" && e in global)
        return global[e];
    })();
    return typeof r == "function" ? r.bind(n) : void 0;
  }
}, w1 = {
  stringify: (e) => JSON.stringify(e),
  parse: (e) => JSON.parse(e)
};
function x1(e) {
  return e.replace(
    /([a-z0-9])([A-Z])/g,
    (t, n, r) => `${n}-${r.toLowerCase()}`
  );
}
function hh(e) {
  return e.replace(/[-:]([a-z])/g, (t, n) => `${n.toUpperCase()}`);
}
const k1 = {
  stringify: (e) => e.name,
  parse: (e, t, n) => {
    const r = (() => {
      const o = hh(t);
      if (typeof n < "u" && o in n.container)
        return n.container[o];
    })();
    return typeof r == "function" ? r.bind(n) : void 0;
  }
}, S1 = {
  stringify: (e) => `${e}`,
  parse: (e) => parseFloat(e)
}, C1 = {
  stringify: (e) => e,
  parse: (e) => e
}, os = {
  string: C1,
  number: S1,
  boolean: y1,
  function: v1,
  method: k1,
  json: w1
}, Fr = Symbol.for("r2wc.render"), qo = Symbol.for("r2wc.connected"), _n = Symbol.for("r2wc.context"), qe = Symbol.for("r2wc.props");
function _1(e, t, n) {
  var r, o, i;
  t.props || (t.props = e.propTypes ? Object.keys(e.propTypes) : []), t.events || (t.events = []);
  const l = Array.isArray(t.props) ? t.props.slice() : Object.keys(t.props), s = Array.isArray(t.events) ? t.events.slice() : Object.keys(t.events), a = {}, u = {}, p = {}, h = {};
  for (const v of l) {
    a[v] = Array.isArray(t.props) ? "string" : t.props[v];
    const y = x1(v);
    p[v] = y, h[y] = v;
  }
  for (const v of s)
    u[v] = Array.isArray(t.events) ? {} : t.events[v];
  class g extends HTMLElement {
    constructor() {
      super(), Zo(this, i, !0), Zo(this, o), Zo(this, r, {}), Zo(this, "container"), t.shadow ? this.container = this.attachShadow({
        mode: t.shadow
      }) : this.container = this, this[qe].container = this.container;
      for (const y of l) {
        const k = p[y], S = this.getAttribute(k), f = a[y], c = f ? os[f] : null;
        if (f === "method") {
          const m = hh(k);
          Object.defineProperty(this[qe].container, m, {
            enumerable: !0,
            configurable: !0,
            get() {
              return this[qe][m];
            },
            set(x) {
              this[qe][m] = x, this[Fr]();
            }
          }), this[qe][y] = c.parse(S, k, this);
        }
        c != null && c.parse && S && (this[qe][y] = c.parse(S, k, this));
      }
      for (const y of s)
        this[qe][y] = (k) => {
          const S = y.replace(/^on/, "").toLowerCase();
          this.dispatchEvent(
            new CustomEvent(S, { detail: k, ...u[y] })
          );
        };
    }
    static get observedAttributes() {
      return Object.keys(h);
    }
    connectedCallback() {
      this[qo] = !0, this[Fr]();
    }
    disconnectedCallback() {
      this[qo] = !1, this[_n] && n.unmount(this[_n]), delete this[_n];
    }
    attributeChangedCallback(y, k, S) {
      const f = h[y], c = a[f], m = c ? os[c] : null;
      f in a && m != null && m.parse && S && (this[qe][f] = m.parse(S, y, this), this[Fr]());
    }
    [(i = qo, o = _n, r = qe, Fr)]() {
      this[qo] && (this[_n] ? n.update(this[_n], this[qe]) : this[_n] = n.mount(
        this.container,
        e,
        this[qe]
      ));
    }
  }
  for (const v of l) {
    const y = p[v], k = a[v];
    Object.defineProperty(g.prototype, v, {
      enumerable: !0,
      configurable: !0,
      get() {
        return this[qe][v];
      },
      set(S) {
        this[qe][v] = S;
        const f = k ? os[k] : null;
        if (f != null && f.stringify) {
          const c = f.stringify(S, y, this);
          this.getAttribute(y) !== c && this.setAttribute(y, c);
        } else
          this[Fr]();
      }
    });
  }
  return g;
}
function E1(e, t, n) {
  const r = yu(e), o = At.createElement(t, n);
  return r.render(o), {
    root: r,
    ReactComponent: t
  };
}
function N1({ root: e, ReactComponent: t }, n) {
  const r = At.createElement(t, n);
  e.render(r);
}
function $1({ root: e }) {
  e.unmount();
}
function T1(e, t = {}) {
  return _1(e, t, { mount: E1, update: N1, unmount: $1 });
}
var mh = { exports: {} }, _l = {};
var j1 = C, P1 = Symbol.for("react.element"), R1 = Symbol.for("react.fragment"), b1 = Object.prototype.hasOwnProperty, z1 = j1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, M1 = { key: !0, ref: !0, __self: !0, __source: !0 };
function gh(e, t, n) {
  var r, o = {}, i = null, l = null;
  n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (l = t.ref);
  for (r in t) b1.call(t, r) && !M1.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: P1, type: e, key: i, ref: l, props: o, _owner: z1.current };
}
_l.Fragment = R1;
_l.jsx = gh;
_l.jsxs = gh;
mh.exports = _l;
var d = mh.exports, Nr = {};
var yh = C;
function D(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var We = Object.prototype.hasOwnProperty, I1 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Kc = {}, Xc = {};
function vh(e) {
  return We.call(Xc, e) ? !0 : We.call(Kc, e) ? !1 : I1.test(e) ? Xc[e] = !0 : (Kc[e] = !0, !1);
}
function Be(e, t, n, r, o, i, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
}
var Te = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Te[e] = new Be(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Te[t] = new Be(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Te[e] = new Be(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Te[e] = new Be(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Te[e] = new Be(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Te[e] = new Be(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Te[e] = new Be(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Te[e] = new Be(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Te[e] = new Be(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var vu = /[\-:]([a-z])/g;
function wu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    vu,
    wu
  );
  Te[t] = new Be(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(vu, wu);
  Te[t] = new Be(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(vu, wu);
  Te[t] = new Be(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Te[e] = new Be(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Te.xlinkHref = new Be("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Te[e] = new Be(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var yi = {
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
}, L1 = ["Webkit", "ms", "Moz", "O"];
Object.keys(yi).forEach(function(e) {
  L1.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), yi[t] = yi[e];
  });
});
var F1 = /["'&<>]/;
function De(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = F1.exec(e);
  if (t) {
    var n = "", r, o = 0;
    for (r = t.index; r < e.length; r++) {
      switch (e.charCodeAt(r)) {
        case 34:
          t = "&quot;";
          break;
        case 38:
          t = "&amp;";
          break;
        case 39:
          t = "&#x27;";
          break;
        case 60:
          t = "&lt;";
          break;
        case 62:
          t = "&gt;";
          break;
        default:
          continue;
      }
      o !== r && (n += e.substring(o, r)), o = r + 1, n += t;
    }
    e = o !== r ? n + e.substring(o, r) : n;
  }
  return e;
}
var D1 = /([A-Z])/g, O1 = /^ms-/, ca = Array.isArray;
function Dt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function A1(e, t, n) {
  switch (t) {
    case "select":
      return Dt(1, n.value != null ? n.value : n.defaultValue);
    case "svg":
      return Dt(2, null);
    case "math":
      return Dt(3, null);
    case "foreignObject":
      return Dt(1, null);
    case "table":
      return Dt(4, null);
    case "thead":
    case "tbody":
    case "tfoot":
      return Dt(5, null);
    case "colgroup":
      return Dt(7, null);
    case "tr":
      return Dt(6, null);
  }
  return 4 <= e.insertionMode || e.insertionMode === 0 ? Dt(1, null) : e;
}
var Gc = /* @__PURE__ */ new Map();
function wh(e, t, n) {
  if (typeof n != "object") throw Error(D(62));
  t = !0;
  for (var r in n) if (We.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var i = De(r);
        o = De(("" + o).trim());
      } else {
        i = r;
        var l = Gc.get(i);
        l !== void 0 || (l = De(i.replace(D1, "-$1").toLowerCase().replace(O1, "-ms-")), Gc.set(i, l)), i = l, o = typeof o == "number" ? o === 0 || We.call(yi, r) ? "" + o : o + "px" : De(("" + o).trim());
      }
      t ? (t = !1, e.push(' style="', i, ":", o)) : e.push(";", i, ":", o);
    }
  }
  t || e.push('"');
}
function Je(e, t, n, r) {
  switch (n) {
    case "style":
      wh(e, t, r);
      return;
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
      return;
  }
  if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") {
    if (t = Te.hasOwnProperty(n) ? Te[n] : null, t !== null) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (!t.acceptsBooleans) return;
      }
      switch (n = t.attributeName, t.type) {
        case 3:
          r && e.push(" ", n, '=""');
          break;
        case 4:
          r === !0 ? e.push(" ", n, '=""') : r !== !1 && e.push(" ", n, '="', De(r), '"');
          break;
        case 5:
          isNaN(r) || e.push(" ", n, '="', De(r), '"');
          break;
        case 6:
          !isNaN(r) && 1 <= r && e.push(" ", n, '="', De(r), '"');
          break;
        default:
          t.sanitizeURL && (r = "" + r), e.push(" ", n, '="', De(r), '"');
      }
    } else if (vh(n)) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (t = n.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-") return;
      }
      e.push(" ", n, '="', De(r), '"');
    }
  }
}
function vi(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(D(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(D(61));
    t = t.__html, t != null && e.push("" + t);
  }
}
function U1(e) {
  var t = "";
  return yh.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
function is(e, t, n, r) {
  e.push(Tt(n));
  var o = n = null, i;
  for (i in t) if (We.call(t, i)) {
    var l = t[i];
    if (l != null) switch (i) {
      case "children":
        n = l;
        break;
      case "dangerouslySetInnerHTML":
        o = l;
        break;
      default:
        Je(e, r, i, l);
    }
  }
  return e.push(">"), vi(e, o, n), typeof n == "string" ? (e.push(De(n)), null) : n;
}
var B1 = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Zc = /* @__PURE__ */ new Map();
function Tt(e) {
  var t = Zc.get(e);
  if (t === void 0) {
    if (!B1.test(e)) throw Error(D(65, e));
    t = "<" + e, Zc.set(e, t);
  }
  return t;
}
function V1(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(Tt("select"));
      var i = null, l = null;
      for (p in n) if (We.call(n, p)) {
        var s = n[p];
        if (s != null) switch (p) {
          case "children":
            i = s;
            break;
          case "dangerouslySetInnerHTML":
            l = s;
            break;
          case "defaultValue":
          case "value":
            break;
          default:
            Je(e, r, p, s);
        }
      }
      return e.push(">"), vi(e, l, i), i;
    case "option":
      l = o.selectedValue, e.push(Tt("option"));
      var a = s = null, u = null, p = null;
      for (i in n) if (We.call(n, i)) {
        var h = n[i];
        if (h != null) switch (i) {
          case "children":
            s = h;
            break;
          case "selected":
            u = h;
            break;
          case "dangerouslySetInnerHTML":
            p = h;
            break;
          case "value":
            a = h;
          default:
            Je(e, r, i, h);
        }
      }
      if (l != null) if (n = a !== null ? "" + a : U1(s), ca(l)) {
        for (r = 0; r < l.length; r++)
          if ("" + l[r] === n) {
            e.push(' selected=""');
            break;
          }
      } else "" + l === n && e.push(' selected=""');
      else u && e.push(' selected=""');
      return e.push(">"), vi(e, p, s), s;
    case "textarea":
      e.push(Tt("textarea")), p = l = i = null;
      for (s in n) if (We.call(n, s) && (a = n[s], a != null)) switch (s) {
        case "children":
          p = a;
          break;
        case "value":
          i = a;
          break;
        case "defaultValue":
          l = a;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(91));
        default:
          Je(
            e,
            r,
            s,
            a
          );
      }
      if (i === null && l !== null && (i = l), e.push(">"), p != null) {
        if (i != null) throw Error(D(92));
        if (ca(p) && 1 < p.length) throw Error(D(93));
        i = "" + p;
      }
      return typeof i == "string" && i[0] === `
` && e.push(`
`), i !== null && e.push(De("" + i)), null;
    case "input":
      e.push(Tt("input")), a = p = s = i = null;
      for (l in n) if (We.call(n, l) && (u = n[l], u != null)) switch (l) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(399, "input"));
        case "defaultChecked":
          a = u;
          break;
        case "defaultValue":
          s = u;
          break;
        case "checked":
          p = u;
          break;
        case "value":
          i = u;
          break;
        default:
          Je(e, r, l, u);
      }
      return p !== null ? Je(e, r, "checked", p) : a !== null && Je(e, r, "checked", a), i !== null ? Je(e, r, "value", i) : s !== null && Je(e, r, "value", s), e.push("/>"), null;
    case "menuitem":
      e.push(Tt("menuitem"));
      for (var g in n) if (We.call(n, g) && (i = n[g], i != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(400));
        default:
          Je(e, r, g, i);
      }
      return e.push(">"), null;
    case "title":
      e.push(Tt("title")), i = null;
      for (h in n) if (We.call(n, h) && (l = n[h], l != null)) switch (h) {
        case "children":
          i = l;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(434));
        default:
          Je(e, r, h, l);
      }
      return e.push(">"), i;
    case "listing":
    case "pre":
      e.push(Tt(t)), l = i = null;
      for (a in n) if (We.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          i = s;
          break;
        case "dangerouslySetInnerHTML":
          l = s;
          break;
        default:
          Je(e, r, a, s);
      }
      if (e.push(">"), l != null) {
        if (i != null) throw Error(D(60));
        if (typeof l != "object" || !("__html" in l)) throw Error(D(61));
        n = l.__html, n != null && (typeof n == "string" && 0 < n.length && n[0] === `
` ? e.push(`
`, n) : e.push("" + n));
      }
      return typeof i == "string" && i[0] === `
` && e.push(`
`), i;
    case "area":
    case "base":
    case "br":
    case "col":
    case "embed":
    case "hr":
    case "img":
    case "keygen":
    case "link":
    case "meta":
    case "param":
    case "source":
    case "track":
    case "wbr":
      e.push(Tt(t));
      for (var v in n) if (We.call(n, v) && (i = n[v], i != null)) switch (v) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(399, t));
        default:
          Je(e, r, v, i);
      }
      return e.push("/>"), null;
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return is(
        e,
        n,
        t,
        r
      );
    case "html":
      return o.insertionMode === 0 && e.push("<!DOCTYPE html>"), is(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return is(e, n, t, r);
      e.push(Tt(t)), l = i = null;
      for (u in n) if (We.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          i = s;
          break;
        case "dangerouslySetInnerHTML":
          l = s;
          break;
        case "style":
          wh(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          vh(u) && typeof s != "function" && typeof s != "symbol" && e.push(" ", u, '="', De(s), '"');
      }
      return e.push(">"), vi(e, l, i), i;
  }
}
function qc(e, t, n) {
  if (e.push('<!--$?--><template id="'), n === null) throw Error(D(395));
  return e.push(n), e.push('"></template>');
}
function W1(e, t, n, r) {
  switch (n.insertionMode) {
    case 0:
    case 1:
      return e.push('<div hidden id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 2:
      return e.push('<svg aria-hidden="true" style="display:none" id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 3:
      return e.push('<math aria-hidden="true" style="display:none" id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 4:
      return e.push('<table hidden id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 5:
      return e.push('<table hidden><tbody id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 6:
      return e.push('<table hidden><tr id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    case 7:
      return e.push('<table hidden><colgroup id="'), e.push(t.segmentPrefix), t = r.toString(16), e.push(t), e.push('">');
    default:
      throw Error(D(397));
  }
}
function H1(e, t) {
  switch (t.insertionMode) {
    case 0:
    case 1:
      return e.push("</div>");
    case 2:
      return e.push("</svg>");
    case 3:
      return e.push("</math>");
    case 4:
      return e.push("</table>");
    case 5:
      return e.push("</tbody></table>");
    case 6:
      return e.push("</tr></table>");
    case 7:
      return e.push("</colgroup></table>");
    default:
      throw Error(D(397));
  }
}
var Q1 = /[<\u2028\u2029]/g;
function ls(e) {
  return JSON.stringify(e).replace(Q1, function(t) {
    switch (t) {
      case "<":
        return "\\u003c";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
    }
  });
}
function Y1(e, t) {
  return t = t === void 0 ? "" : t, { bootstrapChunks: [], startInlineScript: "<script>", placeholderPrefix: t + "P:", segmentPrefix: t + "S:", boundaryPrefix: t + "B:", idPrefix: t, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1, generateStaticMarkup: e };
}
function Jc(e, t, n, r) {
  return n.generateStaticMarkup ? (e.push(De(t)), !1) : (t === "" ? e = r : (r && e.push("<!-- -->"), e.push(De(t)), e = !0), e);
}
var ro = Object.assign, K1 = Symbol.for("react.element"), xh = Symbol.for("react.portal"), kh = Symbol.for("react.fragment"), Sh = Symbol.for("react.strict_mode"), Ch = Symbol.for("react.profiler"), _h = Symbol.for("react.provider"), Eh = Symbol.for("react.context"), Nh = Symbol.for("react.forward_ref"), $h = Symbol.for("react.suspense"), Th = Symbol.for("react.suspense_list"), jh = Symbol.for("react.memo"), xu = Symbol.for("react.lazy"), X1 = Symbol.for("react.scope"), G1 = Symbol.for("react.debug_trace_mode"), Z1 = Symbol.for("react.legacy_hidden"), q1 = Symbol.for("react.default_value"), ed = Symbol.iterator;
function da(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case kh:
      return "Fragment";
    case xh:
      return "Portal";
    case Ch:
      return "Profiler";
    case Sh:
      return "StrictMode";
    case $h:
      return "Suspense";
    case Th:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Eh:
      return (e.displayName || "Context") + ".Consumer";
    case _h:
      return (e._context.displayName || "Context") + ".Provider";
    case Nh:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case jh:
      return t = e.displayName || null, t !== null ? t : da(e.type) || "Memo";
    case xu:
      t = e._payload, e = e._init;
      try {
        return da(e(t));
      } catch {
      }
  }
  return null;
}
var Ph = {};
function td(e, t) {
  if (e = e.contextTypes, !e) return Ph;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var In = null;
function El(e, t) {
  if (e !== t) {
    e.context._currentValue2 = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(D(401));
    } else {
      if (n === null) throw Error(D(401));
      El(e, n);
    }
    t.context._currentValue2 = t.value;
  }
}
function Rh(e) {
  e.context._currentValue2 = e.parentValue, e = e.parent, e !== null && Rh(e);
}
function bh(e) {
  var t = e.parent;
  t !== null && bh(t), e.context._currentValue2 = e.value;
}
function zh(e, t) {
  if (e.context._currentValue2 = e.parentValue, e = e.parent, e === null) throw Error(D(402));
  e.depth === t.depth ? El(e, t) : zh(e, t);
}
function Mh(e, t) {
  var n = t.parent;
  if (n === null) throw Error(D(402));
  e.depth === n.depth ? El(e, n) : Mh(e, n), t.context._currentValue2 = t.value;
}
function qi(e) {
  var t = In;
  t !== e && (t === null ? bh(e) : e === null ? Rh(t) : t.depth === e.depth ? El(t, e) : t.depth > e.depth ? zh(t, e) : Mh(t, e), In = e);
}
var nd = { isMounted: function() {
  return !1;
}, enqueueSetState: function(e, t) {
  e = e._reactInternals, e.queue !== null && e.queue.push(t);
}, enqueueReplaceState: function(e, t) {
  e = e._reactInternals, e.replace = !0, e.queue = [t];
}, enqueueForceUpdate: function() {
} };
function rd(e, t, n, r) {
  var o = e.state !== void 0 ? e.state : null;
  e.updater = nd, e.props = n, e.state = o;
  var i = { queue: [], replace: !1 };
  e._reactInternals = i;
  var l = t.contextType;
  if (e.context = typeof l == "object" && l !== null ? l._currentValue2 : r, l = t.getDerivedStateFromProps, typeof l == "function" && (l = l(n, o), o = l == null ? o : ro({}, o, l), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && nd.enqueueReplaceState(e, e.state, null), i.queue !== null && 0 < i.queue.length) if (t = i.queue, l = i.replace, i.queue = null, i.replace = !1, l && t.length === 1) e.state = t[0];
  else {
    for (i = l ? t[0] : e.state, o = !0, l = l ? 1 : 0; l < t.length; l++) {
      var s = t[l];
      s = typeof s == "function" ? s.call(e, i, n, r) : s, s != null && (o ? (o = !1, i = ro({}, i, s)) : ro(i, s));
    }
    e.state = i;
  }
  else i.queue = null;
}
var J1 = { id: 1, overflow: "" };
function fa(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - wi(r) - 1;
  r &= ~(1 << o), n += 1;
  var i = 32 - wi(t) + o;
  if (30 < i) {
    var l = o - o % 5;
    return i = (r & (1 << l) - 1).toString(32), r >>= l, o -= l, { id: 1 << 32 - wi(t) + o | n << o | r, overflow: i + e };
  }
  return { id: 1 << i | n << o | r, overflow: e };
}
var wi = Math.clz32 ? Math.clz32 : ny, ey = Math.log, ty = Math.LN2;
function ny(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (ey(e) / ty | 0) | 0;
}
function ry(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var oy = typeof Object.is == "function" ? Object.is : ry, Xt = null, ku = null, xi = null, ne = null, Wr = !1, Ji = !1, _o = 0, un = null, Nl = 0;
function jn() {
  if (Xt === null) throw Error(D(321));
  return Xt;
}
function od() {
  if (0 < Nl) throw Error(D(312));
  return { memoizedState: null, queue: null, next: null };
}
function Su() {
  return ne === null ? xi === null ? (Wr = !1, xi = ne = od()) : (Wr = !0, ne = xi) : ne.next === null ? (Wr = !1, ne = ne.next = od()) : (Wr = !0, ne = ne.next), ne;
}
function Cu() {
  ku = Xt = null, Ji = !1, xi = null, Nl = 0, ne = un = null;
}
function Ih(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function id(e, t, n) {
  if (Xt = jn(), ne = Su(), Wr) {
    var r = ne.queue;
    if (t = r.dispatch, un !== null && (n = un.get(r), n !== void 0)) {
      un.delete(r), r = ne.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return ne.memoizedState = r, [r, t];
    }
    return [ne.memoizedState, t];
  }
  return e = e === Ih ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, ne.memoizedState = e, e = ne.queue = { last: null, dispatch: null }, e = e.dispatch = iy.bind(null, Xt, e), [ne.memoizedState, e];
}
function ld(e, t) {
  if (Xt = jn(), ne = Su(), t = t === void 0 ? null : t, ne !== null) {
    var n = ne.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!oy(t[o], r[o])) {
          r = !1;
          break e;
        }
        r = !0;
      }
      if (r) return n[0];
    }
  }
  return e = e(), ne.memoizedState = [e, t], e;
}
function iy(e, t, n) {
  if (25 <= Nl) throw Error(D(301));
  if (e === Xt) if (Ji = !0, e = { action: n, next: null }, un === null && (un = /* @__PURE__ */ new Map()), n = un.get(t), n === void 0) un.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function ly() {
  throw Error(D(394));
}
function Jo() {
}
var sd = { readContext: function(e) {
  return e._currentValue2;
}, useContext: function(e) {
  return jn(), e._currentValue2;
}, useMemo: ld, useReducer: id, useRef: function(e) {
  Xt = jn(), ne = Su();
  var t = ne.memoizedState;
  return t === null ? (e = { current: e }, ne.memoizedState = e) : t;
}, useState: function(e) {
  return id(Ih, e);
}, useInsertionEffect: Jo, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return ld(function() {
    return e;
  }, t);
}, useImperativeHandle: Jo, useEffect: Jo, useDebugValue: Jo, useDeferredValue: function(e) {
  return jn(), e;
}, useTransition: function() {
  return jn(), [
    !1,
    ly
  ];
}, useId: function() {
  var e = ku.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - wi(e) - 1)).toString(32) + t;
  var n = ki;
  if (n === null) throw Error(D(404));
  return t = _o++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return jn(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(D(407));
  return n();
} }, ki = null, ss = yh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function sy(e) {
  return console.error(e), null;
}
function Hr() {
}
function ay(e, t, n, r, o, i, l, s, a) {
  var u = [], p = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: p, pingedTasks: u, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? sy : o, onAllReady: Hr, onShellReady: l === void 0 ? Hr : l, onShellError: Hr, onFatalError: Hr }, n = el(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = _u(t, e, null, n, p, Ph, null, J1), u.push(e), t;
}
function _u(e, t, n, r, o, i, l, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var a = { node: t, ping: function() {
    var u = e.pingedTasks;
    u.push(a), u.length === 1 && Dh(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: i, context: l, treeContext: s };
  return o.add(a), a;
}
function el(e, t, n, r, o, i) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: i };
}
function Eo(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function tl(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, e.destination.destroy(t)) : (e.status = 1, e.fatalError = t);
}
function ad(e, t, n, r, o) {
  for (Xt = {}, ku = t, _o = 0, e = n(r, o); Ji; ) Ji = !1, _o = 0, Nl += 1, ne = null, e = n(r, o);
  return Cu(), e;
}
function ud(e, t, n, r) {
  var o = n.render(), i = r.childContextTypes;
  if (i != null) {
    var l = t.legacyContext;
    if (typeof n.getChildContext != "function") r = l;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in i)) throw Error(D(108, da(r) || "Unknown", s));
      r = ro({}, l, n);
    }
    t.legacyContext = r, nt(e, t, o), t.legacyContext = l;
  } else nt(e, t, o);
}
function cd(e, t) {
  if (e && e.defaultProps) {
    t = ro({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function pa(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = td(n, t.legacyContext);
    var i = n.contextType;
    i = new n(r, typeof i == "object" && i !== null ? i._currentValue2 : o), rd(i, n, r, o), ud(e, t, i, n);
  } else {
    i = td(n, t.legacyContext), o = ad(e, t, n, r, i);
    var l = _o !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) rd(o, n, r, i), ud(e, t, o, n);
    else if (l) {
      r = t.treeContext, t.treeContext = fa(r, 1, 0);
      try {
        nt(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else nt(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, i = V1(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, l = o.formatContext, o.formatContext = A1(l, n, r), ha(e, t, i), o.formatContext = l, n) {
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "img":
      case "input":
      case "keygen":
      case "link":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
        break;
      default:
        o.chunks.push("</", n, ">");
    }
    o.lastPushedText = !1;
  } else {
    switch (n) {
      case Z1:
      case G1:
      case Sh:
      case Ch:
      case kh:
        nt(e, t, r.children);
        return;
      case Th:
        nt(e, t, r.children);
        return;
      case X1:
        throw Error(D(343));
      case $h:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, i = r.fallback, r = r.children, l = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: l, errorDigest: null }, a = el(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(a), o.lastPushedText = !1;
          var u = el(e, 0, null, o.formatContext, !1, !1);
          u.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = u;
          try {
            if (ha(
              e,
              t,
              r
            ), e.responseState.generateStaticMarkup || u.lastPushedText && u.textEmbedded && u.chunks.push("<!-- -->"), u.status = 1, nl(s, u), s.pendingTasks === 0) break e;
          } catch (p) {
            u.status = 4, s.forceClientRender = !0, s.errorDigest = Eo(e, p);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = _u(e, i, n, a, l, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case Nh:
        if (r = ad(e, t, n.render, r, o), _o !== 0) {
          n = t.treeContext, t.treeContext = fa(n, 1, 0);
          try {
            nt(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else nt(e, t, r);
        return;
      case jh:
        n = n.type, r = cd(n, r), pa(e, t, n, r, o);
        return;
      case _h:
        if (o = r.children, n = n._context, r = r.value, i = n._currentValue2, n._currentValue2 = r, l = In, In = r = { parent: l, depth: l === null ? 0 : l.depth + 1, context: n, parentValue: i, value: r }, t.context = r, nt(e, t, o), e = In, e === null) throw Error(D(403));
        r = e.parentValue, e.context._currentValue2 = r === q1 ? e.context._defaultValue : r, e = In = e.parent, t.context = e;
        return;
      case Eh:
        r = r.children, r = r(n._currentValue2), nt(e, t, r);
        return;
      case xu:
        o = n._init, n = o(n._payload), r = cd(n, r), pa(
          e,
          t,
          n,
          r,
          void 0
        );
        return;
    }
    throw Error(D(130, n == null ? n : typeof n, ""));
  }
}
function nt(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case K1:
        pa(e, t, n.type, n.props, n.ref);
        return;
      case xh:
        throw Error(D(257));
      case xu:
        var r = n._init;
        n = r(n._payload), nt(e, t, n);
        return;
    }
    if (ca(n)) {
      dd(e, t, n);
      return;
    }
    if (n === null || typeof n != "object" ? r = null : (r = ed && n[ed] || n["@@iterator"], r = typeof r == "function" ? r : null), r && (r = r.call(n))) {
      if (n = r.next(), !n.done) {
        var o = [];
        do
          o.push(n.value), n = r.next();
        while (!n.done);
        dd(e, t, o);
      }
      return;
    }
    throw e = Object.prototype.toString.call(n), Error(D(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  typeof n == "string" ? (r = t.blockedSegment, r.lastPushedText = Jc(t.blockedSegment.chunks, n, e.responseState, r.lastPushedText)) : typeof n == "number" && (r = t.blockedSegment, r.lastPushedText = Jc(t.blockedSegment.chunks, "" + n, e.responseState, r.lastPushedText));
}
function dd(e, t, n) {
  for (var r = n.length, o = 0; o < r; o++) {
    var i = t.treeContext;
    t.treeContext = fa(i, r, o);
    try {
      ha(e, t, n[o]);
    } finally {
      t.treeContext = i;
    }
  }
}
function ha(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, i = t.context;
  try {
    return nt(e, t, n);
  } catch (a) {
    if (Cu(), typeof a == "object" && a !== null && typeof a.then == "function") {
      n = a;
      var l = t.blockedSegment, s = el(e, l.chunks.length, null, l.formatContext, l.lastPushedText, !0);
      l.children.push(s), l.lastPushedText = !1, e = _u(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = i, qi(i);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = i, qi(i), a;
  }
}
function uy(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, Fh(this, t, e);
}
function Lh(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.push(null))) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(D(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return Lh(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function nl(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && nl(e, n);
  } else e.completedSegments.push(t);
}
function Fh(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(D(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Hr, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && nl(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(uy, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (nl(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function Dh(e) {
  if (e.status !== 2) {
    var t = In, n = ss.current;
    ss.current = sd;
    var r = ki;
    ki = e.responseState;
    try {
      var o = e.pingedTasks, i;
      for (i = 0; i < o.length; i++) {
        var l = o[i], s = e, a = l.blockedSegment;
        if (a.status === 0) {
          qi(l.context);
          try {
            nt(s, l, l.node), s.responseState.generateStaticMarkup || a.lastPushedText && a.textEmbedded && a.chunks.push("<!-- -->"), l.abortSet.delete(l), a.status = 1, Fh(s, l.blockedBoundary, a);
          } catch (y) {
            if (Cu(), typeof y == "object" && y !== null && typeof y.then == "function") {
              var u = l.ping;
              y.then(u, u);
            } else {
              l.abortSet.delete(l), a.status = 4;
              var p = l.blockedBoundary, h = y, g = Eo(s, h);
              if (p === null ? tl(s, h) : (p.pendingTasks--, p.forceClientRender || (p.forceClientRender = !0, p.errorDigest = g, p.parentFlushed && s.clientRenderedBoundaries.push(p))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var v = s.onAllReady;
                v();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, i), e.destination !== null && Eu(e, e.destination);
    } catch (y) {
      Eo(e, y), tl(e, y);
    } finally {
      ki = r, ss.current = n, n === sd && qi(t);
    }
  }
}
function ei(e, t, n) {
  switch (n.parentFlushed = !0, n.status) {
    case 0:
      var r = n.id = e.nextSegmentId++;
      return n.lastPushedText = !1, n.textEmbedded = !1, e = e.responseState, t.push('<template id="'), t.push(e.placeholderPrefix), e = r.toString(16), t.push(e), t.push('"></template>');
    case 1:
      n.status = 2;
      var o = !0;
      r = n.chunks;
      var i = 0;
      n = n.children;
      for (var l = 0; l < n.length; l++) {
        for (o = n[l]; i < o.index; i++) t.push(r[i]);
        o = $l(e, t, o);
      }
      for (; i < r.length - 1; i++) t.push(r[i]);
      return i < r.length && (o = t.push(r[i])), o;
    default:
      throw Error(D(390));
  }
}
function $l(e, t, n) {
  var r = n.boundary;
  if (r === null) return ei(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) return e.responseState.generateStaticMarkup || (r = r.errorDigest, t.push("<!--$!-->"), t.push("<template"), r && (t.push(' data-dgst="'), r = De(r), t.push(r), t.push('"')), t.push("></template>")), ei(e, t, n), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
  if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, i = o.nextSuspenseID++;
    return o = o.boundaryPrefix + i.toString(16), r = r.id = o, qc(t, e.responseState, r), ei(e, t, n), t.push("<!--/$-->");
  }
  if (r.byteSize > e.progressiveChunkSize) return r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), qc(t, e.responseState, r.id), ei(e, t, n), t.push("<!--/$-->");
  if (e.responseState.generateStaticMarkup || t.push("<!--$-->"), n = r.completedSegments, n.length !== 1) throw Error(D(391));
  return $l(e, t, n[0]), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
}
function fd(e, t, n) {
  return W1(t, e.responseState, n.formatContext, n.id), $l(e, t, n), H1(t, n.formatContext);
}
function pd(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) Oh(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, t.push(e.startInlineScript), e.sentCompleteBoundaryFunction ? t.push('$RC("') : (e.sentCompleteBoundaryFunction = !0, t.push('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("')), r === null) throw Error(D(395));
  return n = n.toString(16), t.push(r), t.push('","'), t.push(e.segmentPrefix), t.push(n), t.push('")<\/script>');
}
function Oh(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(D(392));
    return fd(e, t, r);
  }
  return fd(e, t, r), e = e.responseState, t.push(e.startInlineScript), e.sentCompleteSegmentFunction ? t.push('$RS("') : (e.sentCompleteSegmentFunction = !0, t.push('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("')), t.push(e.segmentPrefix), o = o.toString(16), t.push(o), t.push('","'), t.push(e.placeholderPrefix), t.push(o), t.push('")<\/script>');
}
function Eu(e, t) {
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      $l(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) t.push(r[n]);
      n < r.length && t.push(r[n]);
    }
    var o = e.clientRenderedBoundaries, i;
    for (i = 0; i < o.length; i++) {
      var l = o[i];
      r = t;
      var s = e.responseState, a = l.id, u = l.errorDigest, p = l.errorMessage, h = l.errorComponentStack;
      if (r.push(s.startInlineScript), s.sentClientRenderFunction ? r.push('$RX("') : (s.sentClientRenderFunction = !0, r.push('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("')), a === null) throw Error(D(395));
      if (r.push(a), r.push('"'), u || p || h) {
        r.push(",");
        var g = ls(u || "");
        r.push(g);
      }
      if (p || h) {
        r.push(",");
        var v = ls(p || "");
        r.push(v);
      }
      if (h) {
        r.push(",");
        var y = ls(h);
        r.push(y);
      }
      if (!r.push(")<\/script>")) {
        e.destination = null, i++, o.splice(0, i);
        return;
      }
    }
    o.splice(0, i);
    var k = e.completedBoundaries;
    for (i = 0; i < k.length; i++) if (!pd(e, t, k[i])) {
      e.destination = null, i++, k.splice(0, i);
      return;
    }
    k.splice(0, i);
    var S = e.partialBoundaries;
    for (i = 0; i < S.length; i++) {
      var f = S[i];
      e: {
        o = e, l = t;
        var c = f.completedSegments;
        for (s = 0; s < c.length; s++) if (!Oh(o, l, f, c[s])) {
          s++, c.splice(0, s);
          var m = !1;
          break e;
        }
        c.splice(0, s), m = !0;
      }
      if (!m) {
        e.destination = null, i++, S.splice(0, i);
        return;
      }
    }
    S.splice(0, i);
    var x = e.completedBoundaries;
    for (i = 0; i < x.length; i++) if (!pd(e, t, x[i])) {
      e.destination = null, i++, x.splice(0, i);
      return;
    }
    x.splice(0, i);
  } finally {
    e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.push(null);
  }
}
function cy(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return Lh(r, e, t);
    }), n.clear(), e.destination !== null && Eu(e, e.destination);
  } catch (r) {
    Eo(e, r), tl(e, r);
  }
}
function dy() {
}
function Ah(e, t, n, r) {
  var o = !1, i = null, l = "", s = { push: function(u) {
    return u !== null && (l += u), !0;
  }, destroy: function(u) {
    o = !0, i = u;
  } }, a = !1;
  if (e = ay(e, Y1(n, t ? t.identifierPrefix : void 0), { insertionMode: 1, selectedValue: null }, 1 / 0, dy, void 0, function() {
    a = !0;
  }), Dh(e), cy(e, r), e.status === 1) e.status = 2, s.destroy(e.fatalError);
  else if (e.status !== 2 && e.destination === null) {
    e.destination = s;
    try {
      Eu(e, s);
    } catch (u) {
      Eo(e, u), tl(e, u);
    }
  }
  if (o) throw i;
  if (!a) throw Error(D(426));
  return l;
}
Nr.renderToNodeStream = function() {
  throw Error(D(207));
};
Nr.renderToStaticMarkup = function(e, t) {
  return Ah(e, t, !0, 'The server used "renderToStaticMarkup" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
Nr.renderToStaticNodeStream = function() {
  throw Error(D(208));
};
Nr.renderToString = function(e, t) {
  return Ah(e, t, !1, 'The server used "renderToString" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
Nr.version = "18.3.1";
var Nu = {};
var Uh = C;
function O(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var rt = null, ot = 0;
function I(e, t) {
  if (t.length !== 0) if (512 < t.length) 0 < ot && (e.enqueue(new Uint8Array(rt.buffer, 0, ot)), rt = new Uint8Array(512), ot = 0), e.enqueue(t);
  else {
    var n = rt.length - ot;
    n < t.length && (n === 0 ? e.enqueue(rt) : (rt.set(t.subarray(0, n), ot), e.enqueue(rt), t = t.subarray(n)), rt = new Uint8Array(512), ot = 0), rt.set(t, ot), ot += t.length;
  }
}
function ae(e, t) {
  return I(e, t), !0;
}
function hd(e) {
  rt && 0 < ot && (e.enqueue(new Uint8Array(rt.buffer, 0, ot)), rt = null, ot = 0);
}
var Bh = new TextEncoder();
function U(e) {
  return Bh.encode(e);
}
function P(e) {
  return Bh.encode(e);
}
function Vh(e, t) {
  typeof e.error == "function" ? e.error(t) : e.close();
}
var He = Object.prototype.hasOwnProperty, fy = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, md = {}, gd = {};
function Wh(e) {
  return He.call(gd, e) ? !0 : He.call(md, e) ? !1 : fy.test(e) ? gd[e] = !0 : (md[e] = !0, !1);
}
function Ve(e, t, n, r, o, i, l) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = l;
}
var je = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  je[e] = new Ve(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  je[t] = new Ve(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  je[e] = new Ve(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  je[e] = new Ve(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  je[e] = new Ve(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  je[e] = new Ve(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  je[e] = new Ve(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  je[e] = new Ve(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  je[e] = new Ve(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var $u = /[\-:]([a-z])/g;
function Tu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    $u,
    Tu
  );
  je[t] = new Ve(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace($u, Tu);
  je[t] = new Ve(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace($u, Tu);
  je[t] = new Ve(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  je[e] = new Ve(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
je.xlinkHref = new Ve("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  je[e] = new Ve(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var Si = {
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
}, py = ["Webkit", "ms", "Moz", "O"];
Object.keys(Si).forEach(function(e) {
  py.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Si[t] = Si[e];
  });
});
var hy = /["'&<>]/;
function Ee(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = hy.exec(e);
  if (t) {
    var n = "", r, o = 0;
    for (r = t.index; r < e.length; r++) {
      switch (e.charCodeAt(r)) {
        case 34:
          t = "&quot;";
          break;
        case 38:
          t = "&amp;";
          break;
        case 39:
          t = "&#x27;";
          break;
        case 60:
          t = "&lt;";
          break;
        case 62:
          t = "&gt;";
          break;
        default:
          continue;
      }
      o !== r && (n += e.substring(o, r)), o = r + 1, n += t;
    }
    e = o !== r ? n + e.substring(o, r) : n;
  }
  return e;
}
var my = /([A-Z])/g, gy = /^ms-/, ma = Array.isArray, yy = P("<script>"), vy = P("<\/script>"), wy = P('<script src="'), xy = P('<script type="module" src="'), yd = P('" async=""><\/script>'), ky = /(<\/|<)(s)(cript)/gi;
function Sy(e, t, n, r) {
  return "" + t + (n === "s" ? "\\u0073" : "\\u0053") + r;
}
function Cy(e, t, n, r, o) {
  e = e === void 0 ? "" : e, t = t === void 0 ? yy : P('<script nonce="' + Ee(t) + '">');
  var i = [];
  if (n !== void 0 && i.push(t, U(("" + n).replace(ky, Sy)), vy), r !== void 0) for (n = 0; n < r.length; n++) i.push(wy, U(Ee(r[n])), yd);
  if (o !== void 0) for (r = 0; r < o.length; r++) i.push(xy, U(Ee(o[r])), yd);
  return { bootstrapChunks: i, startInlineScript: t, placeholderPrefix: P(e + "P:"), segmentPrefix: P(e + "S:"), boundaryPrefix: e + "B:", idPrefix: e, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1 };
}
function jt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function _y(e) {
  return jt(e === "http://www.w3.org/2000/svg" ? 2 : e === "http://www.w3.org/1998/Math/MathML" ? 3 : 0, null);
}
function Ey(e, t, n) {
  switch (t) {
    case "select":
      return jt(1, n.value != null ? n.value : n.defaultValue);
    case "svg":
      return jt(2, null);
    case "math":
      return jt(3, null);
    case "foreignObject":
      return jt(1, null);
    case "table":
      return jt(4, null);
    case "thead":
    case "tbody":
    case "tfoot":
      return jt(5, null);
    case "colgroup":
      return jt(7, null);
    case "tr":
      return jt(6, null);
  }
  return 4 <= e.insertionMode || e.insertionMode === 0 ? jt(1, null) : e;
}
var ju = P("<!-- -->");
function vd(e, t, n, r) {
  return t === "" ? r : (r && e.push(ju), e.push(U(Ee(t))), !0);
}
var wd = /* @__PURE__ */ new Map(), Ny = P(' style="'), xd = P(":"), $y = P(";");
function Hh(e, t, n) {
  if (typeof n != "object") throw Error(O(62));
  t = !0;
  for (var r in n) if (He.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var i = U(Ee(r));
        o = U(Ee(("" + o).trim()));
      } else {
        i = r;
        var l = wd.get(i);
        l !== void 0 || (l = P(Ee(i.replace(my, "-$1").toLowerCase().replace(gy, "-ms-"))), wd.set(i, l)), i = l, o = typeof o == "number" ? o === 0 || He.call(Si, r) ? U("" + o) : U(o + "px") : U(Ee(("" + o).trim()));
      }
      t ? (t = !1, e.push(Ny, i, xd, o)) : e.push($y, i, xd, o);
    }
  }
  t || e.push(Pn);
}
var Jt = P(" "), Xn = P('="'), Pn = P('"'), kd = P('=""');
function et(e, t, n, r) {
  switch (n) {
    case "style":
      Hh(e, t, r);
      return;
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
      return;
  }
  if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") {
    if (t = je.hasOwnProperty(n) ? je[n] : null, t !== null) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (!t.acceptsBooleans) return;
      }
      switch (n = U(t.attributeName), t.type) {
        case 3:
          r && e.push(Jt, n, kd);
          break;
        case 4:
          r === !0 ? e.push(Jt, n, kd) : r !== !1 && e.push(Jt, n, Xn, U(Ee(r)), Pn);
          break;
        case 5:
          isNaN(r) || e.push(Jt, n, Xn, U(Ee(r)), Pn);
          break;
        case 6:
          !isNaN(r) && 1 <= r && e.push(Jt, n, Xn, U(Ee(r)), Pn);
          break;
        default:
          t.sanitizeURL && (r = "" + r), e.push(Jt, n, Xn, U(Ee(r)), Pn);
      }
    } else if (Wh(n)) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (t = n.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-") return;
      }
      e.push(Jt, U(n), Xn, U(Ee(r)), Pn);
    }
  }
}
var en = P(">"), Sd = P("/>");
function Ci(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(O(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(O(61));
    t = t.__html, t != null && e.push(U("" + t));
  }
}
function Ty(e) {
  var t = "";
  return Uh.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
var as = P(' selected=""');
function us(e, t, n, r) {
  e.push(Pt(n));
  var o = n = null, i;
  for (i in t) if (He.call(t, i)) {
    var l = t[i];
    if (l != null) switch (i) {
      case "children":
        n = l;
        break;
      case "dangerouslySetInnerHTML":
        o = l;
        break;
      default:
        et(e, r, i, l);
    }
  }
  return e.push(en), Ci(e, o, n), typeof n == "string" ? (e.push(U(Ee(n))), null) : n;
}
var cs = P(`
`), jy = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Cd = /* @__PURE__ */ new Map();
function Pt(e) {
  var t = Cd.get(e);
  if (t === void 0) {
    if (!jy.test(e)) throw Error(O(65, e));
    t = P("<" + e), Cd.set(e, t);
  }
  return t;
}
var Py = P("<!DOCTYPE html>");
function Ry(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(Pt("select"));
      var i = null, l = null;
      for (p in n) if (He.call(n, p)) {
        var s = n[p];
        if (s != null) switch (p) {
          case "children":
            i = s;
            break;
          case "dangerouslySetInnerHTML":
            l = s;
            break;
          case "defaultValue":
          case "value":
            break;
          default:
            et(e, r, p, s);
        }
      }
      return e.push(en), Ci(e, l, i), i;
    case "option":
      l = o.selectedValue, e.push(Pt("option"));
      var a = s = null, u = null, p = null;
      for (i in n) if (He.call(n, i)) {
        var h = n[i];
        if (h != null) switch (i) {
          case "children":
            s = h;
            break;
          case "selected":
            u = h;
            break;
          case "dangerouslySetInnerHTML":
            p = h;
            break;
          case "value":
            a = h;
          default:
            et(e, r, i, h);
        }
      }
      if (l != null) if (n = a !== null ? "" + a : Ty(s), ma(l)) {
        for (r = 0; r < l.length; r++)
          if ("" + l[r] === n) {
            e.push(as);
            break;
          }
      } else "" + l === n && e.push(as);
      else u && e.push(as);
      return e.push(en), Ci(e, p, s), s;
    case "textarea":
      e.push(Pt("textarea")), p = l = i = null;
      for (s in n) if (He.call(n, s) && (a = n[s], a != null)) switch (s) {
        case "children":
          p = a;
          break;
        case "value":
          i = a;
          break;
        case "defaultValue":
          l = a;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(O(91));
        default:
          et(e, r, s, a);
      }
      if (i === null && l !== null && (i = l), e.push(en), p != null) {
        if (i != null) throw Error(O(92));
        if (ma(p) && 1 < p.length) throw Error(O(93));
        i = "" + p;
      }
      return typeof i == "string" && i[0] === `
` && e.push(cs), i !== null && e.push(U(Ee("" + i))), null;
    case "input":
      e.push(Pt("input")), a = p = s = i = null;
      for (l in n) if (He.call(n, l) && (u = n[l], u != null)) switch (l) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(O(399, "input"));
        case "defaultChecked":
          a = u;
          break;
        case "defaultValue":
          s = u;
          break;
        case "checked":
          p = u;
          break;
        case "value":
          i = u;
          break;
        default:
          et(e, r, l, u);
      }
      return p !== null ? et(
        e,
        r,
        "checked",
        p
      ) : a !== null && et(e, r, "checked", a), i !== null ? et(e, r, "value", i) : s !== null && et(e, r, "value", s), e.push(Sd), null;
    case "menuitem":
      e.push(Pt("menuitem"));
      for (var g in n) if (He.call(n, g) && (i = n[g], i != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(O(400));
        default:
          et(e, r, g, i);
      }
      return e.push(en), null;
    case "title":
      e.push(Pt("title")), i = null;
      for (h in n) if (He.call(n, h) && (l = n[h], l != null)) switch (h) {
        case "children":
          i = l;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(O(434));
        default:
          et(e, r, h, l);
      }
      return e.push(en), i;
    case "listing":
    case "pre":
      e.push(Pt(t)), l = i = null;
      for (a in n) if (He.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          i = s;
          break;
        case "dangerouslySetInnerHTML":
          l = s;
          break;
        default:
          et(e, r, a, s);
      }
      if (e.push(en), l != null) {
        if (i != null) throw Error(O(60));
        if (typeof l != "object" || !("__html" in l)) throw Error(O(61));
        n = l.__html, n != null && (typeof n == "string" && 0 < n.length && n[0] === `
` ? e.push(cs, U(n)) : e.push(U("" + n)));
      }
      return typeof i == "string" && i[0] === `
` && e.push(cs), i;
    case "area":
    case "base":
    case "br":
    case "col":
    case "embed":
    case "hr":
    case "img":
    case "keygen":
    case "link":
    case "meta":
    case "param":
    case "source":
    case "track":
    case "wbr":
      e.push(Pt(t));
      for (var v in n) if (He.call(n, v) && (i = n[v], i != null)) switch (v) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(O(399, t));
        default:
          et(e, r, v, i);
      }
      return e.push(Sd), null;
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return us(e, n, t, r);
    case "html":
      return o.insertionMode === 0 && e.push(Py), us(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return us(e, n, t, r);
      e.push(Pt(t)), l = i = null;
      for (u in n) if (He.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          i = s;
          break;
        case "dangerouslySetInnerHTML":
          l = s;
          break;
        case "style":
          Hh(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          Wh(u) && typeof s != "function" && typeof s != "symbol" && e.push(Jt, U(u), Xn, U(Ee(s)), Pn);
      }
      return e.push(en), Ci(e, l, i), i;
  }
}
var by = P("</"), zy = P(">"), My = P('<template id="'), Iy = P('"></template>'), Ly = P("<!--$-->"), Fy = P('<!--$?--><template id="'), Dy = P('"></template>'), Oy = P("<!--$!-->"), Ay = P("<!--/$-->"), Uy = P("<template"), By = P('"'), Vy = P(' data-dgst="');
P(' data-msg="');
P(' data-stck="');
var Wy = P("></template>");
function _d(e, t, n) {
  if (I(e, Fy), n === null) throw Error(O(395));
  return I(e, n), ae(e, Dy);
}
var Hy = P('<div hidden id="'), Qy = P('">'), Yy = P("</div>"), Ky = P('<svg aria-hidden="true" style="display:none" id="'), Xy = P('">'), Gy = P("</svg>"), Zy = P('<math aria-hidden="true" style="display:none" id="'), qy = P('">'), Jy = P("</math>"), ev = P('<table hidden id="'), tv = P('">'), nv = P("</table>"), rv = P('<table hidden><tbody id="'), ov = P('">'), iv = P("</tbody></table>"), lv = P('<table hidden><tr id="'), sv = P('">'), av = P("</tr></table>"), uv = P('<table hidden><colgroup id="'), cv = P('">'), dv = P("</colgroup></table>");
function fv(e, t, n, r) {
  switch (n.insertionMode) {
    case 0:
    case 1:
      return I(e, Hy), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, Qy);
    case 2:
      return I(e, Ky), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, Xy);
    case 3:
      return I(e, Zy), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, qy);
    case 4:
      return I(e, ev), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, tv);
    case 5:
      return I(e, rv), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, ov);
    case 6:
      return I(e, lv), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, sv);
    case 7:
      return I(
        e,
        uv
      ), I(e, t.segmentPrefix), I(e, U(r.toString(16))), ae(e, cv);
    default:
      throw Error(O(397));
  }
}
function pv(e, t) {
  switch (t.insertionMode) {
    case 0:
    case 1:
      return ae(e, Yy);
    case 2:
      return ae(e, Gy);
    case 3:
      return ae(e, Jy);
    case 4:
      return ae(e, nv);
    case 5:
      return ae(e, iv);
    case 6:
      return ae(e, av);
    case 7:
      return ae(e, dv);
    default:
      throw Error(O(397));
  }
}
var hv = P('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("'), mv = P('$RS("'), gv = P('","'), yv = P('")<\/script>'), vv = P('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("'), wv = P('$RC("'), xv = P('","'), kv = P('")<\/script>'), Sv = P('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("'), Cv = P('$RX("'), _v = P('"'), Ev = P(")<\/script>"), ds = P(","), Nv = /[<\u2028\u2029]/g;
function fs(e) {
  return JSON.stringify(e).replace(Nv, function(t) {
    switch (t) {
      case "<":
        return "\\u003c";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        throw Error("escapeJSStringsForInstructionScripts encountered a match it does not know how to replace. this means the match regex and the replacement characters are no longer in sync. This is a bug in React");
    }
  });
}
var oo = Object.assign, $v = Symbol.for("react.element"), Qh = Symbol.for("react.portal"), Yh = Symbol.for("react.fragment"), Kh = Symbol.for("react.strict_mode"), Xh = Symbol.for("react.profiler"), Gh = Symbol.for("react.provider"), Zh = Symbol.for("react.context"), qh = Symbol.for("react.forward_ref"), Jh = Symbol.for("react.suspense"), em = Symbol.for("react.suspense_list"), tm = Symbol.for("react.memo"), Pu = Symbol.for("react.lazy"), Tv = Symbol.for("react.scope"), jv = Symbol.for("react.debug_trace_mode"), Pv = Symbol.for("react.legacy_hidden"), Rv = Symbol.for("react.default_value"), Ed = Symbol.iterator;
function ga(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Yh:
      return "Fragment";
    case Qh:
      return "Portal";
    case Xh:
      return "Profiler";
    case Kh:
      return "StrictMode";
    case Jh:
      return "Suspense";
    case em:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Zh:
      return (e.displayName || "Context") + ".Consumer";
    case Gh:
      return (e._context.displayName || "Context") + ".Provider";
    case qh:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case tm:
      return t = e.displayName || null, t !== null ? t : ga(e.type) || "Memo";
    case Pu:
      t = e._payload, e = e._init;
      try {
        return ga(e(t));
      } catch {
      }
  }
  return null;
}
var nm = {};
function Nd(e, t) {
  if (e = e.contextTypes, !e) return nm;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var Ln = null;
function Tl(e, t) {
  if (e !== t) {
    e.context._currentValue = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(O(401));
    } else {
      if (n === null) throw Error(O(401));
      Tl(e, n);
    }
    t.context._currentValue = t.value;
  }
}
function rm(e) {
  e.context._currentValue = e.parentValue, e = e.parent, e !== null && rm(e);
}
function om(e) {
  var t = e.parent;
  t !== null && om(t), e.context._currentValue = e.value;
}
function im(e, t) {
  if (e.context._currentValue = e.parentValue, e = e.parent, e === null) throw Error(O(402));
  e.depth === t.depth ? Tl(e, t) : im(e, t);
}
function lm(e, t) {
  var n = t.parent;
  if (n === null) throw Error(O(402));
  e.depth === n.depth ? Tl(e, n) : lm(e, n), t.context._currentValue = t.value;
}
function rl(e) {
  var t = Ln;
  t !== e && (t === null ? om(e) : e === null ? rm(t) : t.depth === e.depth ? Tl(t, e) : t.depth > e.depth ? im(t, e) : lm(t, e), Ln = e);
}
var $d = { isMounted: function() {
  return !1;
}, enqueueSetState: function(e, t) {
  e = e._reactInternals, e.queue !== null && e.queue.push(t);
}, enqueueReplaceState: function(e, t) {
  e = e._reactInternals, e.replace = !0, e.queue = [t];
}, enqueueForceUpdate: function() {
} };
function Td(e, t, n, r) {
  var o = e.state !== void 0 ? e.state : null;
  e.updater = $d, e.props = n, e.state = o;
  var i = { queue: [], replace: !1 };
  e._reactInternals = i;
  var l = t.contextType;
  if (e.context = typeof l == "object" && l !== null ? l._currentValue : r, l = t.getDerivedStateFromProps, typeof l == "function" && (l = l(n, o), o = l == null ? o : oo({}, o, l), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && $d.enqueueReplaceState(e, e.state, null), i.queue !== null && 0 < i.queue.length) if (t = i.queue, l = i.replace, i.queue = null, i.replace = !1, l && t.length === 1) e.state = t[0];
  else {
    for (i = l ? t[0] : e.state, o = !0, l = l ? 1 : 0; l < t.length; l++) {
      var s = t[l];
      s = typeof s == "function" ? s.call(e, i, n, r) : s, s != null && (o ? (o = !1, i = oo({}, i, s)) : oo(i, s));
    }
    e.state = i;
  }
  else i.queue = null;
}
var bv = { id: 1, overflow: "" };
function ya(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - _i(r) - 1;
  r &= ~(1 << o), n += 1;
  var i = 32 - _i(t) + o;
  if (30 < i) {
    var l = o - o % 5;
    return i = (r & (1 << l) - 1).toString(32), r >>= l, o -= l, { id: 1 << 32 - _i(t) + o | n << o | r, overflow: i + e };
  }
  return { id: 1 << i | n << o | r, overflow: e };
}
var _i = Math.clz32 ? Math.clz32 : Iv, zv = Math.log, Mv = Math.LN2;
function Iv(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (zv(e) / Mv | 0) | 0;
}
function Lv(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Fv = typeof Object.is == "function" ? Object.is : Lv, Gt = null, Ru = null, Ei = null, re = null, Qr = !1, ol = !1, No = 0, cn = null, jl = 0;
function Rn() {
  if (Gt === null) throw Error(O(321));
  return Gt;
}
function jd() {
  if (0 < jl) throw Error(O(312));
  return { memoizedState: null, queue: null, next: null };
}
function bu() {
  return re === null ? Ei === null ? (Qr = !1, Ei = re = jd()) : (Qr = !0, re = Ei) : re.next === null ? (Qr = !1, re = re.next = jd()) : (Qr = !0, re = re.next), re;
}
function zu() {
  Ru = Gt = null, ol = !1, Ei = null, jl = 0, re = cn = null;
}
function sm(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Pd(e, t, n) {
  if (Gt = Rn(), re = bu(), Qr) {
    var r = re.queue;
    if (t = r.dispatch, cn !== null && (n = cn.get(r), n !== void 0)) {
      cn.delete(r), r = re.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return re.memoizedState = r, [r, t];
    }
    return [re.memoizedState, t];
  }
  return e = e === sm ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, re.memoizedState = e, e = re.queue = { last: null, dispatch: null }, e = e.dispatch = Dv.bind(null, Gt, e), [re.memoizedState, e];
}
function Rd(e, t) {
  if (Gt = Rn(), re = bu(), t = t === void 0 ? null : t, re !== null) {
    var n = re.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!Fv(t[o], r[o])) {
          r = !1;
          break e;
        }
        r = !0;
      }
      if (r) return n[0];
    }
  }
  return e = e(), re.memoizedState = [e, t], e;
}
function Dv(e, t, n) {
  if (25 <= jl) throw Error(O(301));
  if (e === Gt) if (ol = !0, e = { action: n, next: null }, cn === null && (cn = /* @__PURE__ */ new Map()), n = cn.get(t), n === void 0) cn.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function Ov() {
  throw Error(O(394));
}
function ti() {
}
var bd = { readContext: function(e) {
  return e._currentValue;
}, useContext: function(e) {
  return Rn(), e._currentValue;
}, useMemo: Rd, useReducer: Pd, useRef: function(e) {
  Gt = Rn(), re = bu();
  var t = re.memoizedState;
  return t === null ? (e = { current: e }, re.memoizedState = e) : t;
}, useState: function(e) {
  return Pd(sm, e);
}, useInsertionEffect: ti, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return Rd(function() {
    return e;
  }, t);
}, useImperativeHandle: ti, useEffect: ti, useDebugValue: ti, useDeferredValue: function(e) {
  return Rn(), e;
}, useTransition: function() {
  return Rn(), [!1, Ov];
}, useId: function() {
  var e = Ru.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - _i(e) - 1)).toString(32) + t;
  var n = Ni;
  if (n === null) throw Error(O(404));
  return t = No++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return Rn(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(O(407));
  return n();
} }, Ni = null, ps = Uh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function Av(e) {
  return console.error(e), null;
}
function Yr() {
}
function Uv(e, t, n, r, o, i, l, s, a) {
  var u = [], p = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: p, pingedTasks: u, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? Av : o, onAllReady: i === void 0 ? Yr : i, onShellReady: l === void 0 ? Yr : l, onShellError: s === void 0 ? Yr : s, onFatalError: a === void 0 ? Yr : a }, n = il(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = Mu(t, e, null, n, p, nm, null, bv), u.push(e), t;
}
function Mu(e, t, n, r, o, i, l, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var a = { node: t, ping: function() {
    var u = e.pingedTasks;
    u.push(a), u.length === 1 && cm(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: i, context: l, treeContext: s };
  return o.add(a), a;
}
function il(e, t, n, r, o, i) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: i };
}
function $o(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function ll(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, Vh(e.destination, t)) : (e.status = 1, e.fatalError = t);
}
function zd(e, t, n, r, o) {
  for (Gt = {}, Ru = t, No = 0, e = n(r, o); ol; ) ol = !1, No = 0, jl += 1, re = null, e = n(r, o);
  return zu(), e;
}
function Md(e, t, n, r) {
  var o = n.render(), i = r.childContextTypes;
  if (i != null) {
    var l = t.legacyContext;
    if (typeof n.getChildContext != "function") r = l;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in i)) throw Error(O(108, ga(r) || "Unknown", s));
      r = oo({}, l, n);
    }
    t.legacyContext = r, it(e, t, o), t.legacyContext = l;
  } else it(e, t, o);
}
function Id(e, t) {
  if (e && e.defaultProps) {
    t = oo({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function va(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = Nd(n, t.legacyContext);
    var i = n.contextType;
    i = new n(r, typeof i == "object" && i !== null ? i._currentValue : o), Td(i, n, r, o), Md(e, t, i, n);
  } else {
    i = Nd(n, t.legacyContext), o = zd(e, t, n, r, i);
    var l = No !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) Td(o, n, r, i), Md(e, t, o, n);
    else if (l) {
      r = t.treeContext, t.treeContext = ya(r, 1, 0);
      try {
        it(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else it(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, i = Ry(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, l = o.formatContext, o.formatContext = Ey(l, n, r), wa(e, t, i), o.formatContext = l, n) {
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "img":
      case "input":
      case "keygen":
      case "link":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
        break;
      default:
        o.chunks.push(by, U(n), zy);
    }
    o.lastPushedText = !1;
  } else {
    switch (n) {
      case Pv:
      case jv:
      case Kh:
      case Xh:
      case Yh:
        it(e, t, r.children);
        return;
      case em:
        it(e, t, r.children);
        return;
      case Tv:
        throw Error(O(343));
      case Jh:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, i = r.fallback, r = r.children, l = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: l, errorDigest: null }, a = il(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(a), o.lastPushedText = !1;
          var u = il(e, 0, null, o.formatContext, !1, !1);
          u.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = u;
          try {
            if (wa(
              e,
              t,
              r
            ), u.lastPushedText && u.textEmbedded && u.chunks.push(ju), u.status = 1, sl(s, u), s.pendingTasks === 0) break e;
          } catch (p) {
            u.status = 4, s.forceClientRender = !0, s.errorDigest = $o(e, p);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = Mu(e, i, n, a, l, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case qh:
        if (r = zd(e, t, n.render, r, o), No !== 0) {
          n = t.treeContext, t.treeContext = ya(n, 1, 0);
          try {
            it(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else it(e, t, r);
        return;
      case tm:
        n = n.type, r = Id(n, r), va(e, t, n, r, o);
        return;
      case Gh:
        if (o = r.children, n = n._context, r = r.value, i = n._currentValue, n._currentValue = r, l = Ln, Ln = r = { parent: l, depth: l === null ? 0 : l.depth + 1, context: n, parentValue: i, value: r }, t.context = r, it(e, t, o), e = Ln, e === null) throw Error(O(403));
        r = e.parentValue, e.context._currentValue = r === Rv ? e.context._defaultValue : r, e = Ln = e.parent, t.context = e;
        return;
      case Zh:
        r = r.children, r = r(n._currentValue), it(e, t, r);
        return;
      case Pu:
        o = n._init, n = o(n._payload), r = Id(n, r), va(e, t, n, r, void 0);
        return;
    }
    throw Error(O(
      130,
      n == null ? n : typeof n,
      ""
    ));
  }
}
function it(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case $v:
        va(e, t, n.type, n.props, n.ref);
        return;
      case Qh:
        throw Error(O(257));
      case Pu:
        var r = n._init;
        n = r(n._payload), it(e, t, n);
        return;
    }
    if (ma(n)) {
      Ld(e, t, n);
      return;
    }
    if (n === null || typeof n != "object" ? r = null : (r = Ed && n[Ed] || n["@@iterator"], r = typeof r == "function" ? r : null), r && (r = r.call(n))) {
      if (n = r.next(), !n.done) {
        var o = [];
        do
          o.push(n.value), n = r.next();
        while (!n.done);
        Ld(e, t, o);
      }
      return;
    }
    throw e = Object.prototype.toString.call(n), Error(O(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  typeof n == "string" ? (r = t.blockedSegment, r.lastPushedText = vd(t.blockedSegment.chunks, n, e.responseState, r.lastPushedText)) : typeof n == "number" && (r = t.blockedSegment, r.lastPushedText = vd(t.blockedSegment.chunks, "" + n, e.responseState, r.lastPushedText));
}
function Ld(e, t, n) {
  for (var r = n.length, o = 0; o < r; o++) {
    var i = t.treeContext;
    t.treeContext = ya(i, r, o);
    try {
      wa(e, t, n[o]);
    } finally {
      t.treeContext = i;
    }
  }
}
function wa(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, i = t.context;
  try {
    return it(e, t, n);
  } catch (a) {
    if (zu(), typeof a == "object" && a !== null && typeof a.then == "function") {
      n = a;
      var l = t.blockedSegment, s = il(e, l.chunks.length, null, l.formatContext, l.lastPushedText, !0);
      l.children.push(s), l.lastPushedText = !1, e = Mu(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = i, rl(i);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = i, rl(i), a;
  }
}
function Bv(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, um(this, t, e);
}
function am(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.close())) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(O(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return am(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function sl(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && sl(e, n);
  } else e.completedSegments.push(t);
}
function um(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(O(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Yr, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && sl(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(Bv, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (sl(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function cm(e) {
  if (e.status !== 2) {
    var t = Ln, n = ps.current;
    ps.current = bd;
    var r = Ni;
    Ni = e.responseState;
    try {
      var o = e.pingedTasks, i;
      for (i = 0; i < o.length; i++) {
        var l = o[i], s = e, a = l.blockedSegment;
        if (a.status === 0) {
          rl(l.context);
          try {
            it(s, l, l.node), a.lastPushedText && a.textEmbedded && a.chunks.push(ju), l.abortSet.delete(l), a.status = 1, um(s, l.blockedBoundary, a);
          } catch (y) {
            if (zu(), typeof y == "object" && y !== null && typeof y.then == "function") {
              var u = l.ping;
              y.then(u, u);
            } else {
              l.abortSet.delete(l), a.status = 4;
              var p = l.blockedBoundary, h = y, g = $o(s, h);
              if (p === null ? ll(s, h) : (p.pendingTasks--, p.forceClientRender || (p.forceClientRender = !0, p.errorDigest = g, p.parentFlushed && s.clientRenderedBoundaries.push(p))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var v = s.onAllReady;
                v();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, i), e.destination !== null && Iu(e, e.destination);
    } catch (y) {
      $o(e, y), ll(e, y);
    } finally {
      Ni = r, ps.current = n, n === bd && rl(t);
    }
  }
}
function ni(e, t, n) {
  switch (n.parentFlushed = !0, n.status) {
    case 0:
      var r = n.id = e.nextSegmentId++;
      return n.lastPushedText = !1, n.textEmbedded = !1, e = e.responseState, I(t, My), I(t, e.placeholderPrefix), e = U(r.toString(16)), I(t, e), ae(t, Iy);
    case 1:
      n.status = 2;
      var o = !0;
      r = n.chunks;
      var i = 0;
      n = n.children;
      for (var l = 0; l < n.length; l++) {
        for (o = n[l]; i < o.index; i++) I(t, r[i]);
        o = Pl(e, t, o);
      }
      for (; i < r.length - 1; i++) I(t, r[i]);
      return i < r.length && (o = ae(t, r[i])), o;
    default:
      throw Error(O(390));
  }
}
function Pl(e, t, n) {
  var r = n.boundary;
  if (r === null) return ni(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) r = r.errorDigest, ae(t, Oy), I(t, Uy), r && (I(t, Vy), I(t, U(Ee(r))), I(t, By)), ae(t, Wy), ni(e, t, n);
  else if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, i = o.nextSuspenseID++;
    o = P(o.boundaryPrefix + i.toString(16)), r = r.id = o, _d(t, e.responseState, r), ni(e, t, n);
  } else if (r.byteSize > e.progressiveChunkSize) r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), _d(t, e.responseState, r.id), ni(e, t, n);
  else {
    if (ae(t, Ly), n = r.completedSegments, n.length !== 1) throw Error(O(391));
    Pl(e, t, n[0]);
  }
  return ae(t, Ay);
}
function Fd(e, t, n) {
  return fv(t, e.responseState, n.formatContext, n.id), Pl(e, t, n), pv(t, n.formatContext);
}
function Dd(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) dm(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, I(t, e.startInlineScript), e.sentCompleteBoundaryFunction ? I(t, wv) : (e.sentCompleteBoundaryFunction = !0, I(t, vv)), r === null) throw Error(O(395));
  return n = U(n.toString(16)), I(t, r), I(t, xv), I(t, e.segmentPrefix), I(t, n), ae(t, kv);
}
function dm(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(O(392));
    return Fd(e, t, r);
  }
  return Fd(e, t, r), e = e.responseState, I(t, e.startInlineScript), e.sentCompleteSegmentFunction ? I(t, mv) : (e.sentCompleteSegmentFunction = !0, I(t, hv)), I(t, e.segmentPrefix), o = U(o.toString(16)), I(t, o), I(t, gv), I(t, e.placeholderPrefix), I(t, o), ae(t, yv);
}
function Iu(e, t) {
  rt = new Uint8Array(512), ot = 0;
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      Pl(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) I(t, r[n]);
      n < r.length && ae(t, r[n]);
    }
    var o = e.clientRenderedBoundaries, i;
    for (i = 0; i < o.length; i++) {
      var l = o[i];
      r = t;
      var s = e.responseState, a = l.id, u = l.errorDigest, p = l.errorMessage, h = l.errorComponentStack;
      if (I(r, s.startInlineScript), s.sentClientRenderFunction ? I(r, Cv) : (s.sentClientRenderFunction = !0, I(
        r,
        Sv
      )), a === null) throw Error(O(395));
      I(r, a), I(r, _v), (u || p || h) && (I(r, ds), I(r, U(fs(u || "")))), (p || h) && (I(r, ds), I(r, U(fs(p || "")))), h && (I(r, ds), I(r, U(fs(h)))), ae(r, Ev);
    }
    o.splice(0, i);
    var g = e.completedBoundaries;
    for (i = 0; i < g.length; i++) Dd(e, t, g[i]);
    g.splice(0, i), hd(t), rt = new Uint8Array(512), ot = 0;
    var v = e.partialBoundaries;
    for (i = 0; i < v.length; i++) {
      var y = v[i];
      e: {
        o = e, l = t;
        var k = y.completedSegments;
        for (s = 0; s < k.length; s++) if (!dm(
          o,
          l,
          y,
          k[s]
        )) {
          s++, k.splice(0, s);
          var S = !1;
          break e;
        }
        k.splice(0, s), S = !0;
      }
      if (!S) {
        e.destination = null, i++, v.splice(0, i);
        return;
      }
    }
    v.splice(0, i);
    var f = e.completedBoundaries;
    for (i = 0; i < f.length; i++) Dd(e, t, f[i]);
    f.splice(0, i);
  } finally {
    hd(t), e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.close();
  }
}
function Od(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return am(r, e, t);
    }), n.clear(), e.destination !== null && Iu(e, e.destination);
  } catch (r) {
    $o(e, r), ll(e, r);
  }
}
Nu.renderToReadableStream = function(e, t) {
  return new Promise(function(n, r) {
    var o, i, l = new Promise(function(p, h) {
      i = p, o = h;
    }), s = Uv(e, Cy(t ? t.identifierPrefix : void 0, t ? t.nonce : void 0, t ? t.bootstrapScriptContent : void 0, t ? t.bootstrapScripts : void 0, t ? t.bootstrapModules : void 0), _y(t ? t.namespaceURI : void 0), t ? t.progressiveChunkSize : void 0, t ? t.onError : void 0, i, function() {
      var p = new ReadableStream({ type: "bytes", pull: function(h) {
        if (s.status === 1) s.status = 2, Vh(h, s.fatalError);
        else if (s.status !== 2 && s.destination === null) {
          s.destination = h;
          try {
            Iu(s, h);
          } catch (g) {
            $o(s, g), ll(s, g);
          }
        }
      }, cancel: function() {
        Od(s);
      } }, { highWaterMark: 0 });
      p.allReady = l, n(p);
    }, function(p) {
      l.catch(function() {
      }), r(p);
    }, o);
    if (t && t.signal) {
      var a = t.signal, u = function() {
        Od(s, a.reason), a.removeEventListener("abort", u);
      };
      a.addEventListener("abort", u);
    }
    cm(s);
  });
};
Nu.version = "18.3.1";
var $r, fm;
$r = Nr, fm = Nu;
$r.version;
var Vv = $r.renderToString;
$r.renderToStaticMarkup;
$r.renderToNodeStream;
$r.renderToStaticNodeStream;
fm.renderToReadableStream;
var pm = { exports: {} }, Wv = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED", Hv = Wv, Qv = Hv;
function hm() {
}
function mm() {
}
mm.resetWarningCache = hm;
var Yv = function() {
  function e(r, o, i, l, s, a) {
    if (a !== Qv) {
      var u = new Error(
        "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
      );
      throw u.name = "Invariant Violation", u;
    }
  }
  e.isRequired = e;
  function t() {
    return e;
  }
  var n = {
    array: e,
    bigint: e,
    bool: e,
    func: e,
    number: e,
    object: e,
    string: e,
    symbol: e,
    any: e,
    arrayOf: t,
    element: e,
    elementType: e,
    instanceOf: t,
    node: e,
    objectOf: t,
    oneOf: t,
    oneOfType: t,
    shape: t,
    exact: t,
    checkPropTypes: mm,
    resetWarningCache: hm
  };
  return n.PropTypes = n, n;
};
pm.exports = Yv();
var Kv = pm.exports;
const St = /* @__PURE__ */ tf(Kv);
var Xv = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function gm(e, t) {
  return e(t = { exports: {} }, t.exports), t.exports;
}
var Gv = gm(function(e) {
  (function(t) {
    var n = function(S, f, c) {
      if (!a(f) || p(f) || h(f) || g(f) || s(f)) return f;
      var m, x = 0, N = 0;
      if (u(f)) for (m = [], N = f.length; x < N; x++) m.push(n(S, f[x], c));
      else for (var E in m = {}, f) Object.prototype.hasOwnProperty.call(f, E) && (m[S(E, c)] = n(S, f[E], c));
      return m;
    }, r = function(S) {
      return v(S) ? S : (S = S.replace(/[\-_\s]+(.)?/g, function(f, c) {
        return c ? c.toUpperCase() : "";
      })).substr(0, 1).toLowerCase() + S.substr(1);
    }, o = function(S) {
      var f = r(S);
      return f.substr(0, 1).toUpperCase() + f.substr(1);
    }, i = function(S, f) {
      return function(c, m) {
        var x = (m = m || {}).separator || "_", N = m.split || /(?=[A-Z])/;
        return c.split(N).join(x);
      }(S, f).toLowerCase();
    }, l = Object.prototype.toString, s = function(S) {
      return typeof S == "function";
    }, a = function(S) {
      return S === Object(S);
    }, u = function(S) {
      return l.call(S) == "[object Array]";
    }, p = function(S) {
      return l.call(S) == "[object Date]";
    }, h = function(S) {
      return l.call(S) == "[object RegExp]";
    }, g = function(S) {
      return l.call(S) == "[object Boolean]";
    }, v = function(S) {
      return (S -= 0) == S;
    }, y = function(S, f) {
      var c = f && "process" in f ? f.process : f;
      return typeof c != "function" ? S : function(m, x) {
        return c(m, S, x);
      };
    }, k = { camelize: r, decamelize: i, pascalize: o, depascalize: i, camelizeKeys: function(S, f) {
      return n(y(r, f), S);
    }, decamelizeKeys: function(S, f) {
      return n(y(i, f), S, f);
    }, pascalizeKeys: function(S, f) {
      return n(y(o, f), S);
    }, depascalizeKeys: function() {
      return this.decamelizeKeys.apply(this, arguments);
    } };
    e.exports ? e.exports = k : t.humps = k;
  })(Xv);
}).decamelize, Zv = function(e) {
  if (Array.isArray(e)) return e;
}, qv = function(e, t) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) {
    var n = [], r = !0, o = !1, i = void 0;
    try {
      for (var l, s = e[Symbol.iterator](); !(r = (l = s.next()).done) && (n.push(l.value), !t || n.length !== t); r = !0) ;
    } catch (a) {
      o = !0, i = a;
    } finally {
      try {
        r || s.return == null || s.return();
      } finally {
        if (o) throw i;
      }
    }
    return n;
  }
}, Ad = function(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
  return r;
}, Jv = function(e, t) {
  if (e) {
    if (typeof e == "string") return Ad(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ad(e, t) : void 0;
  }
}, ew = function() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}, tw = function(e, t) {
  return Zv(e) || qv(e, t) || Jv(e, t) || ew();
}, ym = gm(function(e) {
  function t() {
    return e.exports = t = Object.assign || function(n) {
      for (var r = 1; r < arguments.length; r++) {
        var o = arguments[r];
        for (var i in o) Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
      }
      return n;
    }, t.apply(this, arguments);
  }
  e.exports = t;
}), nw = function(e, t) {
  if (e == null) return {};
  var n, r, o = {}, i = Object.keys(e);
  for (r = 0; r < i.length; r++) n = i[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
  return o;
}, vm = function(e, t) {
  if (e == null) return {};
  var n, r, o = nw(e, t);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (r = 0; r < i.length; r++) n = i[r], t.indexOf(n) >= 0 || Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n]);
  }
  return o;
}, rw = C.createContext(null);
function wm(e) {
  var t = e.children, n = t === void 0 ? "" : t, r = vm(e, ["children"]);
  return typeof n != "string" && (n = Vv(n)), At.createElement("template", ym({}, r, { dangerouslySetInnerHTML: { __html: n } }));
}
function xm(e) {
  var t = e.root, n = e.children;
  return ph.createPortal(n === void 0 ? null : n, t);
}
function ow(e) {
  var t = C.forwardRef(function(n, r) {
    var o, i, l = n.mode, s = l === void 0 ? "open" : l, a = n.delegatesFocus, u = a !== void 0 && a, p = n.styleSheets, h = p === void 0 ? [] : p, g = n.ssr, v = g !== void 0 && g, y = n.children, k = vm(n, ["mode", "delegatesFocus", "styleSheets", "ssr", "children"]), S = (i = C.useRef((o = r) && o.current), C.useEffect(function() {
      o && (o.current = i.current);
    }, [o]), i), f = C.useState(null), c = tw(f, 2), m = c[0], x = c[1], N = "node_".concat(s).concat(u);
    return C.useLayoutEffect(function() {
      if (S.current) try {
        if (typeof r == "function" && r(S.current), v) {
          var E = S.current.shadowRoot;
          return void x(E);
        }
        var j = S.current.attachShadow({ mode: s, delegatesFocus: u });
        h.length > 0 && (j.adoptedStyleSheets = h), x(j);
      } catch (w) {
        (function(R) {
          var z = R.error, X = R.styleSheets, W = R.root;
          switch (z.name) {
            case "NotSupportedError":
              X.length > 0 && (W.adoptedStyleSheets = X);
              break;
            default:
              throw z;
          }
        })({ error: w, styleSheets: h, root: m });
      }
    }, [r, S, h]), At.createElement(At.Fragment, null, At.createElement(e.tag, ym({ key: N, ref: S }, k), (m || v) && At.createElement(rw.Provider, { value: m }, v ? At.createElement(wm, { shadowroot: s, shadowrootmode: s }, e.render({ root: m, ssr: v, children: y })) : At.createElement(xm, { root: m }, e.render({ root: m, ssr: v, children: y })))));
  });
  return t.propTypes = { mode: St.oneOf(["open", "closed"]), delegatesFocus: St.bool, styleSheets: St.arrayOf(St.instanceOf(globalThis.CSSStyleSheet)), ssr: St.bool, children: St.node }, t;
}
wm.propTypes = { children: St.oneOfType([St.string, St.node]) }, xm.propTypes = { root: St.object.isRequired, children: St.node };
var hs = /* @__PURE__ */ new Map();
function iw() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "core", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function(r) {
    return r.children;
  };
  return new Proxy(e, { get: function(r, o) {
    var i = Gv(o, { separator: "-" }), l = "".concat(t, "-").concat(i);
    return hs.has(l) || hs.set(l, ow({ tag: i, render: n })), hs.get(l);
  } });
}
var lw = iw();
var sw = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const aw = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(), V = (e, t) => {
  const n = C.forwardRef(
    ({
      color: r = "currentColor",
      size: o = 24,
      strokeWidth: i = 2,
      absoluteStrokeWidth: l,
      className: s = "",
      children: a,
      ...u
    }, p) => C.createElement(
      "svg",
      {
        ref: p,
        ...sw,
        width: o,
        height: o,
        stroke: r,
        strokeWidth: l ? Number(i) * 24 / Number(o) : i,
        className: ["lucide", `lucide-${aw(e)}`, s].join(" "),
        ...u
      },
      [
        ...t.map(([h, g]) => C.createElement(h, g)),
        ...Array.isArray(a) ? a : [a]
      ]
    )
  );
  return n.displayName = `${e}`, n;
};
const km = V("AlertCircle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const uw = V("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const cw = V("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
const dw = V("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const fw = V("BellOff", [
  ["path", { d: "M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5", key: "o7mx20" }],
  ["path", { d: "M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7", key: "16f1lm" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
const pw = V("Bell", [
  ["path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", key: "1qo2s2" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }]
]);
const hw = V("CheckCheck", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const mw = V("CheckCircle2", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const Sm = V("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const gw = V("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const yw = V("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const vw = V("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
const Ud = V("Loader2", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const xa = V("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const ww = V("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const Cm = V("MessageCircle", [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
]);
const xw = V("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
const kw = V("MicOff", [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", key: "80xlxr" }],
  ["path", { d: "M5 10v2a7 7 0 0 0 12 5", key: "p2k8kg" }],
  ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
  ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const Sw = V("Mic", [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const Cw = V("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const _w = V("MoreHorizontal", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const Ew = V("Paperclip", [
  [
    "path",
    {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
      key: "1u3ebp"
    }
  ]
]);
const Bd = V("Pause", [
  ["rect", { width: "4", height: "16", x: "6", y: "4", key: "iffhe4" }],
  ["rect", { width: "4", height: "16", x: "14", y: "4", key: "sjin7j" }]
]);
const Nw = V("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }
  ]
]);
const Vd = V("Play", [
  ["polygon", { points: "5 3 19 12 5 21 5 3", key: "191637" }]
]);
const Lu = V("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const $w = V("Power", [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
]);
const Tw = V("Smile", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
]);
const Fu = V("Sparkles", [
  [
    "path",
    {
      d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",
      key: "17u4zn"
    }
  ],
  ["path", { d: "M5 3v4", key: "bklmnn" }],
  ["path", { d: "M19 17v4", key: "iiml17" }],
  ["path", { d: "M3 5h4", key: "nem4j1" }],
  ["path", { d: "M17 19h4", key: "lbex7p" }]
]);
const jw = V("Square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const Pw = V("ThumbsDown", [
  ["path", { d: "M17 14V2", key: "8ymqnk" }],
  [
    "path",
    {
      d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z",
      key: "s6e0r"
    }
  ]
]);
const Rw = V("ThumbsUp", [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z",
      key: "y3tblf"
    }
  ]
]);
const bw = V("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const _m = V("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
const al = V("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Em = "https://api.ticketdesk.ai", zw = `${Em}/v1/public/upload`, Mw = "https://ticketdesk.ai/sounds/pop-up-off.mp3", Wd = 10 * 1024 * 1024, ka = 2147483e3;
function Nm(e) {
  const t = (e || "").trim().split("_");
  return t.length !== 2 || !t[0] || !t[1] ? null : { roomId: t[0], chatbotId: t[1] };
}
const To = (e) => ({
  sessionId: `ti_${e}_session_id`,
  clientId: `ti_${e}_client_id`,
  // "off" when the visitor muted new-reply sounds
  sound: `ti_${e}_sound`
}), $m = (e) => e === "top-right" || e === "top-left", Tm = (e) => e === "bottom-left" || e === "top-left", Iw = (e) => `${$m(e) ? "top-6" : "bottom-6"} ${Tm(e) ? "left-6" : "right-6"}`, jm = (e) => `${$m(e) ? "top-24" : "bottom-24"} ${Tm(e) ? "left-6" : "right-6"}`, io = (e, t) => {
  try {
    localStorage.setItem(e, t);
  } catch (n) {
    console.warn("[Ticketdesk AI] Failed to save to localStorage:", n);
  }
}, hr = (e) => {
  try {
    return localStorage.getItem(e);
  } catch (t) {
    return console.warn("[Ticketdesk AI] Failed to read from localStorage:", t), null;
  }
}, Lw = () => "m_" + crypto.randomUUID(), ri = (() => {
  try {
    return new Intl.RelativeTimeFormat(void 0, { numeric: "auto" });
  } catch {
    return null;
  }
})(), Fw = (e) => {
  const t = Math.round((e - Date.now()) / 1e3), n = [
    ["year", 31536e3],
    ["month", 2592e3],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60]
  ];
  for (const [r, o] of n)
    if (Math.abs(t) >= o) {
      const i = Math.round(t / o);
      return ri ? ri.format(i, r) : `${Math.abs(i)} ${r}${Math.abs(i) === 1 ? "" : "s"} ago`;
    }
  return ri ? ri.format(0, "second") : "just now";
}, Pm = (e) => new Intl.DateTimeFormat(void 0, {
  hour: "numeric",
  minute: "2-digit"
}).format(new Date(e)), Sa = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), Dw = (e) => {
  const t = new Date(e), n = /* @__PURE__ */ new Date();
  if (Sa(t, n)) return "Today";
  const r = new Date(n);
  return r.setDate(n.getDate() - 1), Sa(t, r) ? "Yesterday" : t.toLocaleDateString(void 0, {
    weekday: t.getFullYear() === n.getFullYear() ? "short" : void 0,
    month: "short",
    day: "numeric",
    year: t.getFullYear() === n.getFullYear() ? void 0 : "numeric"
  });
}, ms = (e, t) => Sa(new Date(e), new Date(t)), Yn = (e) => {
  const t = (e || "").replace("#", ""), n = t.length === 3 ? t.split("").map((s) => s + s).join("") : t;
  if (!/^[0-9a-f]{6}$/i.test(n)) return "#ffffff";
  const [r, o, i] = [0, 2, 4].map((s) => {
    const a = parseInt(n.slice(s, s + 2), 16) / 255;
    return a <= 0.03928 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * o + 0.0722 * i > 0.45 ? "#111827" : "#ffffff";
}, Ow = (e) => (e || "").trim().split(/\s+/).slice(0, 2).map((t) => t.charAt(0).toUpperCase()).join("") || "?", Aw = async (e) => {
  try {
    return await navigator.clipboard.writeText(e), !0;
  } catch {
    try {
      const t = document.createElement("textarea");
      t.value = e, t.setAttribute("readonly", ""), t.style.position = "fixed", t.style.opacity = "0", document.body.appendChild(t), t.select();
      const n = document.execCommand("copy");
      return t.remove(), n;
    } catch {
      return !1;
    }
  }
}, Uw = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, Bw = /^\+?[0-9\s().-]{6,20}$/, Vw = (e, t) => {
  const n = (t || "").trim();
  return n ? e === "email" && !Uw.test(n) ? "Enter a valid email" : e === "phone" && !Bw.test(n) ? "Enter a valid phone number" : e === "name" && n.length > 64 ? "Name is too long" : null : "Required";
};
function Sr({
  ai: e,
  brand: t,
  name: n,
  src: r,
  color: o,
  foreground: i,
  size: l = 28,
  className: s = ""
}) {
  const [a, u] = C.useState(!1), p = { width: l, height: l, fontSize: l * 0.4 }, h = e || t;
  return !h && r && !a ? /* @__PURE__ */ d.jsx(
    "img",
    {
      src: r,
      alt: "",
      onError: () => u(!0),
      style: p,
      className: `rounded-full object-cover flex-shrink-0 bg-gray-100 ${s}`
    }
  ) : /* @__PURE__ */ d.jsx(
    "span",
    {
      "aria-hidden": "true",
      style: {
        ...p,
        backgroundColor: h ? o : "#e5e7eb",
        color: i ?? (h ? Yn(o) : "#374151")
      },
      className: `rounded-full flex items-center justify-center flex-shrink-0 font-semibold select-none ${s}`,
      children: e ? /* @__PURE__ */ d.jsx(Fu, { style: { width: l * 0.5, height: l * 0.5 } }) : Ow(n)
    }
  );
}
function Ww({
  isOpen: e,
  onClick: t,
  config: n,
  unreadCount: r,
  preview: o
}) {
  const [i, l] = C.useState(null);
  C.useEffect(() => {
    o?.id !== i && l(null);
  }, [o?.id]);
  const s = e ? "Close chat" : r > 0 ? `Open chat, ${r} unread` : "Open chat", a = Yn(n.color), u = !e && !!o && !!o.id && o.id !== i, p = o?.from === "ai", h = p ? n.name : o?.meta?.author_name || n.name, g = o?.file?.url ? `Sent ${o.file.type?.startsWith("image/") ? "an image" : "a file"}` : o?.content;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    u && /* @__PURE__ */ d.jsx(
      "div",
      {
        style: { zIndex: ka },
        className: `fixed ${jm(n.position)} w-[300px] max-w-[calc(100vw-3rem)] animate-slide-up`,
        children: /* @__PURE__ */ d.jsxs("div", { className: "relative group", children: [
          /* @__PURE__ */ d.jsxs(
            "button",
            {
              type: "button",
              onClick: t,
              className: "w-full text-left rounded-2xl bg-white p-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.16)] ring-1 ring-black/5 hover:shadow-[0_10px_36px_rgba(0,0,0,0.2)] transition-shadow",
              children: [
                /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2 mb-1.5", children: [
                  /* @__PURE__ */ d.jsx(
                    Sr,
                    {
                      ai: p,
                      name: h,
                      src: o?.meta?.author_avatar,
                      color: n.color,
                      size: 24
                    }
                  ),
                  /* @__PURE__ */ d.jsx("span", { className: "text-xs font-medium text-gray-700 truncate", children: h }),
                  p && /* @__PURE__ */ d.jsxs("span", { className: "inline-flex items-center gap-0.5 px-1.5 py-px rounded-full bg-gray-100 text-[10px] font-semibold uppercase text-gray-600", children: [
                    /* @__PURE__ */ d.jsx(Fu, { className: "w-2.5 h-2.5" }),
                    " AI"
                  ] })
                ] }),
                /* @__PURE__ */ d.jsx("p", { className: "text-sm text-gray-800 line-clamp-2 break-words", children: g })
              ]
            }
          ),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: () => l(o.id),
              "aria-label": "Dismiss message preview",
              className: "absolute -top-2 -right-2 p-1 rounded-full bg-white text-gray-500 shadow ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity",
              children: /* @__PURE__ */ d.jsx(al, { className: "w-3 h-3" })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ d.jsxs(
      "button",
      {
        type: "button",
        onClick: t,
        "aria-label": s,
        "aria-expanded": e,
        title: s,
        style: { backgroundColor: n.color, color: a, zIndex: ka },
        className: `fixed ${Iw(n.position)} w-14 h-14 flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20 ${n.shape === "square" ? "rounded-2xl" : "rounded-full"} ${e ? "max-sm:hidden" : ""}`,
        children: [
          /* @__PURE__ */ d.jsx(
            "span",
            {
              className: `absolute transition-all duration-200 ${e ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"}`,
              children: /* @__PURE__ */ d.jsx(Cm, { className: "h-6 w-6" })
            }
          ),
          /* @__PURE__ */ d.jsx(
            "span",
            {
              className: `absolute transition-all duration-200 ${e ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"}`,
              children: /* @__PURE__ */ d.jsx(al, { className: "h-6 w-6" })
            }
          ),
          !e && r > 0 && /* @__PURE__ */ d.jsx("span", { className: "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white animate-pop-in", children: r > 9 ? "9+" : r })
        ]
      }
    )
  ] });
}
function Rm(e, t, n) {
  C.useEffect(() => {
    if (!t) return;
    const r = (i) => {
      e.current && !i.composedPath().includes(e.current) && n();
    }, o = (i) => {
      i.key === "Escape" && n();
    };
    return document.addEventListener("pointerdown", r), document.addEventListener("keydown", o), () => {
      document.removeEventListener("pointerdown", r), document.removeEventListener("keydown", o);
    };
  }, [e, t, n]);
}
function Hw({
  inline: e,
  onClose: t,
  onToggleMaximize: n,
  isMaximized: r,
  isConnected: o,
  chatState: i,
  currentView: l,
  ended: s,
  soundEnabled: a,
  onToggleSound: u,
  onBackToChat: p,
  onStartNewChat: h,
  onEndChat: g,
  onViewRecentChats: v,
  config: y
}) {
  const [k, S] = C.useState(!1), f = C.useRef(null), c = C.useCallback(() => S(!1), []);
  Rm(f, k, c);
  const m = Yn(y.color), x = i.operators ?? [], N = x.length > 0, E = !!y.ai?.is_enabled && y.ai.reply_mode !== "fallback", j = o ? N ? { text: "We're online", dot: "#4ade80" } : E ? { text: "AI agent replies instantly", dot: "#4ade80" } : i.lastActive ? {
    text: `Team last seen ${Fw(i.lastActive)}`,
    dot: "#d1d5db"
  } : { text: "We'll reply as soon as we can", dot: "#d1d5db" } : { text: "Connecting...", dot: "#facc15" }, w = "p-2 rounded-full transition-colors hover:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-current", R = (z, X, W, F = !1) => /* @__PURE__ */ d.jsxs(
    "button",
    {
      type: "button",
      role: "menuitem",
      onClick: () => {
        W(), c();
      },
      className: `w-full px-3 py-2 text-left text-sm flex items-center gap-2.5 rounded-lg transition-colors ${F ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-100"}`,
      children: [
        z,
        X
      ]
    }
  );
  return /* @__PURE__ */ d.jsx(
    "div",
    {
      style: {
        backgroundColor: y.color,
        color: m,
        backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(0,0,0,0.08))"
      },
      className: `px-4 py-3.5 ${e ? "" : "rounded-t-[inherit]"}`,
      children: /* @__PURE__ */ d.jsxs("div", { className: "flex justify-between items-center gap-2", children: [
        /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          l !== "chat" && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: p,
              "aria-label": "Back to chat",
              className: w,
              children: /* @__PURE__ */ d.jsx(cw, { className: "h-5 w-5" })
            }
          ),
          l === "chat" && /* @__PURE__ */ d.jsxs("div", { className: "relative flex-shrink-0 flex -space-x-2", children: [
            N ? x.slice(0, 3).map((z) => /* @__PURE__ */ d.jsx(
              Sr,
              {
                name: z.name,
                src: z.avatar,
                size: 36,
                className: "ring-2 ring-white/70"
              },
              z.user_id
            )) : /* @__PURE__ */ d.jsx("span", { className: "rounded-full bg-white/20 p-0.5", children: /* @__PURE__ */ d.jsx(
              Sr,
              {
                ai: !!y.ai?.is_enabled,
                brand: !y.ai?.is_enabled,
                name: y.name,
                color: "rgba(255,255,255,0.22)",
                foreground: m,
                size: 34
              }
            ) }),
            /* @__PURE__ */ d.jsx(
              "span",
              {
                className: "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2",
                style: {
                  backgroundColor: j.dot,
                  // ring matches the header so the dot reads as a badge
                  "--tw-ring-color": y.color
                }
              }
            )
          ] }),
          /* @__PURE__ */ d.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ d.jsx("h3", { className: "font-semibold text-base leading-tight truncate", children: l === "recent-chats" ? "Your conversations" : y.name }),
            l === "chat" && /* @__PURE__ */ d.jsx("p", { className: "text-xs opacity-80 truncate mt-0.5", "aria-live": "polite", children: j.text })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("div", { className: "flex items-center flex-shrink-0", children: [
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: u,
              "aria-label": a ? "Mute new message sound" : "Turn on new message sound",
              "aria-pressed": !a,
              title: a ? "Sound on: click to mute" : "Sound off: click to unmute",
              className: w,
              children: a ? /* @__PURE__ */ d.jsx(pw, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(fw, { className: "h-4 w-4 opacity-70" })
            }
          ),
          /* @__PURE__ */ d.jsxs("div", { className: "relative", ref: f, children: [
            /* @__PURE__ */ d.jsx(
              "button",
              {
                type: "button",
                onClick: () => S(!k),
                "aria-label": "Chat options",
                "aria-haspopup": "menu",
                "aria-expanded": k,
                className: w,
                children: /* @__PURE__ */ d.jsx(_w, { className: "h-4 w-4" })
              }
            ),
            k && /* @__PURE__ */ d.jsxs(
              "div",
              {
                role: "menu",
                className: "absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl ring-1 ring-black/5 p-1.5 min-w-52 z-50 animate-pop-in origin-top-right",
                children: [
                  R(/* @__PURE__ */ d.jsx(Lu, { className: "h-4 w-4" }), "New chat", h),
                  R(
                    /* @__PURE__ */ d.jsx(xw, { className: "h-4 w-4" }),
                    "Previous chats",
                    v
                  ),
                  !e && R(
                    r ? /* @__PURE__ */ d.jsx(Cw, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(ww, { className: "h-4 w-4" }),
                    r ? "Exit full screen" : "Full screen",
                    n
                  ),
                  l === "chat" && !s && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
                    /* @__PURE__ */ d.jsx("div", { className: "my-1 h-px bg-gray-100" }),
                    R(/* @__PURE__ */ d.jsx($w, { className: "h-4 w-4" }), "End chat", g, !0)
                  ] })
                ]
              }
            )
          ] }),
          !e && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: t,
              "aria-label": "Close chat",
              className: w,
              children: /* @__PURE__ */ d.jsx(al, { className: "h-4 w-4" })
            }
          )
        ] })
      ] })
    }
  );
}
function Qw({
  status: e,
  timestamp: t,
  align: n = "end",
  onRetry: r
}) {
  const o = e === "sent" ? /* @__PURE__ */ d.jsx(Sm, { className: "w-3 h-3 text-gray-500" }) : e === "read" ? /* @__PURE__ */ d.jsx(hw, { className: "w-3 h-3 text-blue-500" }) : e === "failed" ? /* @__PURE__ */ d.jsx(km, { className: "w-3 h-3 text-red-500" }) : null;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      className: `flex items-center gap-1 text-xs text-gray-500 ${n === "end" ? "justify-end" : "justify-start"}`,
      children: [
        t ? /* @__PURE__ */ d.jsx("span", { children: Pm(t) }) : null,
        o,
        e === "failed" && r && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsx("span", { className: "text-red-500", children: "Not sent" }),
          /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: r,
              className: "text-blue-500 hover:text-blue-700 underline ml-1",
              children: "Retry"
            }
          )
        ] })
      ]
    }
  );
}
const Yw = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(\[[^\]\n]+\]\((?:https?:\/\/|mailto:)[^\s)]+\))|(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])|(\*[^*\s][^*\n]*\*|\b_[^_\s][^_\n]*_\b)/g, Kw = "underline underline-offset-2 break-words hover:opacity-80";
function Hd(e, t, n) {
  return /* @__PURE__ */ d.jsx(
    "a",
    {
      href: e,
      target: "_blank",
      rel: "noopener noreferrer nofollow",
      className: Kw,
      children: t
    },
    n
  );
}
function Fn(e) {
  const t = [];
  let n = 0, r = 0;
  for (const o of e.matchAll(Yw)) {
    const [i, l, s, a, u, p] = o, h = o.index ?? 0;
    if (h > n && t.push(e.slice(n, h)), n = h + i.length, l)
      t.push(
        /* @__PURE__ */ d.jsx(
          "code",
          {
            className: "px-1 py-0.5 rounded bg-black/[0.06] font-mono text-[0.85em]",
            children: l.slice(1, -1)
          },
          r++
        )
      );
    else if (s)
      t.push(
        /* @__PURE__ */ d.jsx("strong", { className: "font-semibold", children: Fn(s.slice(2, -2)) }, r++)
      );
    else if (a) {
      const g = a.indexOf("](");
      t.push(Hd(a.slice(g + 2, -1), a.slice(1, g), r++));
    } else u ? t.push(Hd(u, u, r++)) : p && t.push(/* @__PURE__ */ d.jsx("em", { children: Fn(p.slice(1, -1)) }, r++));
  }
  return n < e.length && t.push(e.slice(n)), t;
}
const Dr = /^\s*[-*•]\s+(.*)$/, Or = /^\s*(\d+)[.)]\s+(.*)$/, Qd = /^\s*#{1,6}\s+(.*)$/;
function Xw(e) {
  const t = [], n = e.replace(/\r\n?/g, `
`).split(`
`);
  let r = 0;
  for (; r < n.length; ) {
    const o = n[r];
    if (o.trim().startsWith("```")) {
      const s = [];
      for (r++; r < n.length && !n[r].trim().startsWith("```"); )
        s.push(n[r++]);
      r++, t.push({ kind: "code", text: s.join(`
`) });
      continue;
    }
    if (!o.trim()) {
      r++;
      continue;
    }
    const i = o.match(Qd);
    if (i) {
      t.push({ kind: "h", text: i[1] }), r++;
      continue;
    }
    if (Dr.test(o) || Or.test(o)) {
      const s = !Dr.test(o), a = s ? Or : Dr, u = s ? Number(o.match(Or)?.[1] ?? 1) : 1, p = [];
      for (; r < n.length && a.test(n[r]); ) {
        const h = n[r].match(a);
        for (p.push(s ? h[2] : h[1]), r++; r < n.length && /^\s{2,}\S/.test(n[r]) && !Dr.test(n[r]) && !Or.test(n[r]); )
          p[p.length - 1] += " " + n[r].trim(), r++;
      }
      t.push({ kind: s ? "ol" : "ul", items: p, start: u });
      continue;
    }
    const l = [];
    for (; r < n.length && n[r].trim() && !n[r].trim().startsWith("```") && !Qd.test(n[r]) && !Dr.test(n[r]) && !Or.test(n[r]); )
      l.push(n[r++]);
    t.push({ kind: "p", lines: l });
  }
  return t;
}
function Gw({ text: e }) {
  return /* @__PURE__ */ d.jsx(d.Fragment, { children: Fn(e) });
}
function Zw({ text: e }) {
  const t = Xw(e);
  return /* @__PURE__ */ d.jsx("div", { className: "space-y-2", children: t.map((n, r) => {
    switch (n.kind) {
      case "h":
        return /* @__PURE__ */ d.jsx("p", { className: "font-semibold", children: Fn(n.text) }, r);
      case "code":
        return /* @__PURE__ */ d.jsx(
          "pre",
          {
            className: "p-2 rounded-lg bg-black/[0.06] font-mono text-xs overflow-x-auto whitespace-pre",
            children: n.text
          },
          r
        );
      case "ul":
        return /* @__PURE__ */ d.jsx("ul", { className: "list-disc pl-5 space-y-1", children: n.items.map((o, i) => /* @__PURE__ */ d.jsx("li", { children: Fn(o) }, i)) }, r);
      case "ol":
        return /* @__PURE__ */ d.jsx(
          "ol",
          {
            start: n.start,
            className: "list-decimal pl-5 space-y-1",
            children: n.items.map((o, i) => /* @__PURE__ */ d.jsx("li", { children: Fn(o) }, i))
          },
          r
        );
      default:
        return /* @__PURE__ */ d.jsx("p", { className: "whitespace-pre-wrap", children: n.lines.map((o, i) => /* @__PURE__ */ d.jsxs("span", { children: [
          i > 0 && `
`,
          Fn(o)
        ] }, i)) }, r);
    }
  }) });
}
const Yd = 5 * 60 * 1e3, $i = (e) => e.from === "user" ? "user" : e.from === "ai" ? "ai" : e.from === "operator" ? "operator" : e.from === "agent" ? "bot" : "system", Kd = (e, t) => $i(e) === $i(t) && ($i(e) !== "operator" || e.meta?.author_id === t.meta?.author_id);
function qw({
  messages: e,
  config: t,
  chatState: n,
  onSuggestion: r,
  onRetry: o,
  onRate: i,
  showSuggestions: l,
  ended: s
}) {
  const a = C.useRef(null), u = C.useRef(!0), [p, h] = C.useState(!1), [g, v] = C.useState(null), y = (w = "smooth") => {
    const R = a.current;
    R && R.scrollTo({ top: R.scrollHeight, behavior: w });
  };
  C.useLayoutEffect(() => {
    y("auto");
  }, []);
  const k = e[e.length - 1];
  C.useEffect(() => {
    u.current || k?.from === "user" ? y() : k && h(!0);
  }, [e.length, k?.id, n.isTyping]);
  const S = () => {
    const w = a.current;
    if (!w) return;
    const R = w.scrollHeight - w.scrollTop - w.clientHeight < 48;
    u.current = R, R && h(!1);
  }, f = async (w) => {
    await Aw(w.content) && (v(w.id ?? null), setTimeout(() => v((R) => R === w.id ? null : R), 1500));
  }, c = (w) => {
    r({
      from: "user",
      content: w.message || w.label,
      type: "text",
      timestamp: Date.now(),
      status: "sent"
    });
  }, m = Yn(t.color), x = [...e].reverse().find((w) => w.from === "ai" || w.from === "operator")?.id, N = (w) => {
    const R = w.file;
    return R.type?.startsWith("image/") ? /* @__PURE__ */ d.jsx("a", { href: R.url, target: "_blank", rel: "noopener noreferrer", className: "block", children: /* @__PURE__ */ d.jsx(
      "img",
      {
        src: R.url,
        alt: R.name || "Image",
        loading: "lazy",
        className: "max-w-full w-60 rounded-2xl border border-black/5"
      }
    ) }) : R.type?.startsWith("audio/") ? /* @__PURE__ */ d.jsxs("audio", { controls: !0, preload: "metadata", className: "max-w-[240px] h-10", children: [
      /* @__PURE__ */ d.jsx("source", { src: R.url, type: R.type }),
      /* @__PURE__ */ d.jsx("a", { href: R.url, children: "Download audio" })
    ] }) : /* @__PURE__ */ d.jsxs(
      "a",
      {
        href: R.url,
        target: "_blank",
        rel: "noopener noreferrer",
        download: !0,
        className: "flex items-center gap-2 px-3 py-2.5 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 text-sm transition-colors max-w-[240px]",
        children: [
          /* @__PURE__ */ d.jsx("span", { className: "flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex-shrink-0", children: /* @__PURE__ */ d.jsx(vw, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ d.jsx("span", { className: "truncate text-gray-800 font-medium", children: R.name || "Download file" })
        ]
      }
    );
  }, E = [];
  e.forEach((w, R) => {
    const z = e[R - 1], X = e[R + 1], W = $i(w);
    if ((!z || !ms(z.timestamp, w.timestamp)) && E.push(
      /* @__PURE__ */ d.jsxs(
        "div",
        {
          className: "flex items-center gap-3 py-1 text-[11px] font-medium text-gray-400",
          children: [
            /* @__PURE__ */ d.jsx("span", { className: "flex-1 h-px bg-gray-100" }),
            Dw(w.timestamp),
            /* @__PURE__ */ d.jsx("span", { className: "flex-1 h-px bg-gray-100" })
          ]
        },
        `day-${w.id ?? R}`
      )
    ), W === "system") {
      E.push(
        /* @__PURE__ */ d.jsx(
          "div",
          {
            className: "text-center text-xs text-gray-500 px-6 animate-fade-in",
            children: w.content
          },
          w.id || R
        )
      );
      return;
    }
    const F = !z || !Kd(z, w) || w.timestamp - z.timestamp > Yd || !ms(z.timestamp, w.timestamp), te = !X || !Kd(X, w) || X.timestamp - w.timestamp > Yd || !ms(X.timestamp, w.timestamp), ve = W === "user", ie = !!w.file?.url, ke = !ie, $ = w.meta?.author_name || "Support team", M = !!w.id && ke && (W === "ai" || W === "operator"), L = w.meta?.feedback, H = w.id === x;
    if (ve) {
      E.push(
        /* @__PURE__ */ d.jsxs(
          "div",
          {
            className: `flex flex-col items-end ${F ? "mt-3" : ""} animate-fade-in`,
            children: [
              ie ? N(w) : /* @__PURE__ */ d.jsx(
                "div",
                {
                  className: `max-w-[85%] px-3.5 py-2.5 rounded-[20px] whitespace-pre-wrap break-words ${te ? "rounded-br-md" : ""}`,
                  style: { backgroundColor: t.color, color: m },
                  children: /* @__PURE__ */ d.jsx(Gw, { text: w.content || "" })
                }
              ),
              w.channel === "email" && /* @__PURE__ */ d.jsxs("span", { className: "mt-1 inline-flex items-center gap-1 text-[11px] text-gray-400", children: [
                /* @__PURE__ */ d.jsx(xa, { className: "w-3 h-3" }),
                " Sent by email"
              ] }),
              (te || w.status === "failed") && /* @__PURE__ */ d.jsx("div", { className: "mt-1 px-1", children: /* @__PURE__ */ d.jsx(
                Qw,
                {
                  status: w.status,
                  timestamp: w.timestamp,
                  align: "end",
                  onRetry: w.status === "failed" ? () => o(w) : void 0
                }
              ) })
            ]
          },
          w.id || R
        )
      );
      return;
    }
    const G = ke && W !== "bot" ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx(
        gs,
        {
          label: g === w.id ? "Copied" : "Copy",
          onClick: () => f(w),
          children: g === w.id ? /* @__PURE__ */ d.jsx(Sm, { className: "w-3.5 h-3.5 text-green-600" }) : /* @__PURE__ */ d.jsx(yw, { className: "w-3.5 h-3.5" })
        }
      ),
      M && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(
          gs,
          {
            label: "Helpful",
            pressed: L === "like",
            disabled: s,
            onClick: () => i(w.id, "like"),
            children: /* @__PURE__ */ d.jsx(
              Rw,
              {
                className: "w-3.5 h-3.5",
                style: L === "like" ? { color: t.color, fill: "currentColor" } : void 0
              }
            )
          }
        ),
        /* @__PURE__ */ d.jsx(
          gs,
          {
            label: "Not helpful",
            pressed: L === "dislike",
            disabled: s,
            onClick: () => i(w.id, "dislike"),
            children: /* @__PURE__ */ d.jsx(
              Pw,
              {
                className: "w-3.5 h-3.5",
                style: L === "dislike" ? { color: "#dc2626", fill: "currentColor" } : void 0
              }
            )
          }
        )
      ] })
    ] }) : null, Pe = te || !!L;
    E.push(
      /* @__PURE__ */ d.jsxs(
        "div",
        {
          className: `group flex items-end gap-2 ${F ? "mt-3" : ""} animate-fade-in`,
          children: [
            /* @__PURE__ */ d.jsx("div", { className: "w-7 flex-shrink-0", children: te && /* @__PURE__ */ d.jsx(
              Sr,
              {
                ai: W === "ai",
                brand: W === "bot",
                name: W === "operator" ? $ : t.name,
                src: w.meta?.author_avatar,
                color: t.color
              }
            ) }),
            /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-start min-w-0 max-w-[85%]", children: [
              F && /* @__PURE__ */ d.jsxs("div", { className: "mb-1 px-1 flex items-center gap-1.5 text-xs text-gray-500", children: [
                /* @__PURE__ */ d.jsx("span", { className: "font-medium text-gray-700 truncate", children: W === "operator" ? $ : t.name }),
                W === "ai" && /* @__PURE__ */ d.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-0.5 px-1.5 py-px rounded-full bg-gray-100 text-[10px] font-semibold uppercase tracking-wide text-gray-600",
                    title: "This reply was written by AI",
                    children: [
                      /* @__PURE__ */ d.jsx(Fu, { className: "w-2.5 h-2.5" }),
                      " AI"
                    ]
                  }
                ),
                W === "operator" && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] text-gray-400", children: "Support" })
              ] }),
              /* @__PURE__ */ d.jsxs("div", { className: "relative min-w-0 max-w-full", children: [
                ie ? N(w) : /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: `px-3.5 py-2.5 rounded-[20px] bg-gray-100 text-gray-900 break-words min-w-0 max-w-full ${te ? "rounded-bl-md" : ""}`,
                    children: /* @__PURE__ */ d.jsx(Zw, { text: w.content || "" })
                  }
                ),
                G && !Pe && /* @__PURE__ */ d.jsx("div", { className: "absolute -bottom-3 right-2 z-10 flex items-center gap-0.5 rounded-full bg-white px-1 text-gray-400 shadow-sm ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity", children: G })
              ] }),
              w.channel === "email" && /* @__PURE__ */ d.jsxs("span", { className: "mt-1 px-1 inline-flex items-center gap-1 text-[11px] text-gray-400", children: [
                /* @__PURE__ */ d.jsx(xa, { className: "w-3 h-3" }),
                " Replied by email"
              ] }),
              Pe && /* @__PURE__ */ d.jsxs("div", { className: "mt-1 px-1 flex items-center gap-0.5 h-6 text-gray-400", children: [
                te && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] mr-1.5", children: Pm(w.timestamp) }),
                G && /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: `flex items-center gap-0.5 transition-opacity ${H || L ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"}`,
                    children: G
                  }
                )
              ] }),
              L && H && /* @__PURE__ */ d.jsx("span", { className: "px-1 text-[11px] text-gray-400 animate-fade-in", children: "Thanks for your feedback!" })
            ] })
          ]
        },
        w.id || R
      )
    );
  });
  const j = e.some((w) => w.from === "user");
  return /* @__PURE__ */ d.jsxs("div", { className: "relative flex-1 min-h-0", children: [
    /* @__PURE__ */ d.jsxs(
      "div",
      {
        ref: a,
        onScroll: S,
        className: "h-full overflow-y-auto overscroll-contain px-4 pt-4 pb-3 space-y-1 text-[14px] leading-relaxed",
        role: "log",
        "aria-live": "polite",
        "aria-relevant": "additions",
        children: [
          E,
          l && !s && !j && !!t.suggestions?.length && /* @__PURE__ */ d.jsx("div", { className: "flex flex-col items-end gap-1.5 pt-3 animate-fade-in", children: t.suggestions.map((w, R) => /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "max-w-[85%] rounded-full border-[1.5px] bg-white px-3.5 py-1.5 text-sm font-medium text-gray-800 text-left transition-colors hover:bg-gray-50",
              style: { borderColor: t.color },
              onClick: () => c(w),
              children: w.label
            },
            R
          )) }),
          n.isTyping && /* @__PURE__ */ d.jsxs("div", { className: "flex items-end gap-2 mt-3 animate-fade-in", children: [
            /* @__PURE__ */ d.jsx(Sr, { ai: !0, color: t.color }),
            /* @__PURE__ */ d.jsxs(
              "div",
              {
                className: "px-4 py-3 rounded-[20px] rounded-bl-md bg-gray-100 flex items-center gap-1",
                role: "status",
                "aria-label": "Typing",
                children: [
                  /* @__PURE__ */ d.jsx("span", { className: "typing-dot" }),
                  /* @__PURE__ */ d.jsx("span", { className: "typing-dot [animation-delay:0.15s]" }),
                  /* @__PURE__ */ d.jsx("span", { className: "typing-dot [animation-delay:0.3s]" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    p && /* @__PURE__ */ d.jsxs(
      "button",
      {
        type: "button",
        onClick: () => {
          y(), h(!1);
        },
        className: "absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-md ring-1 ring-black/5 hover:bg-gray-50 animate-fade-in",
        children: [
          /* @__PURE__ */ d.jsx(uw, { className: "w-3.5 h-3.5" }),
          " New messages"
        ]
      }
    )
  ] });
}
function gs({
  label: e,
  onClick: t,
  pressed: n,
  disabled: r,
  children: o
}) {
  return /* @__PURE__ */ d.jsx(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-label": e,
      "aria-pressed": n,
      title: e,
      disabled: r,
      className: "p-1 rounded-md hover:bg-gray-100 hover:text-gray-700 transition-colors disabled:pointer-events-none disabled:opacity-60",
      children: o
    }
  );
}
const Jw = [
  "😀",
  "😃",
  "😄",
  "😁",
  "😆",
  "😅",
  "😂",
  "🤣",
  "😊",
  "😇",
  "🙂",
  "🙃",
  "😉",
  "😌",
  "😍",
  "🥰",
  "😘",
  "😗",
  "😙",
  "😚",
  "😋",
  "😛",
  "😝",
  "😜",
  "🤪",
  "🤨",
  "🧐",
  "🤓",
  "😎",
  "🤩",
  "🥳",
  "😏",
  "😒",
  "😞",
  "😔",
  "😟",
  "😕",
  "🙁",
  "☹️",
  "😣",
  "😖",
  "😫",
  "😩",
  "🥺",
  "😢",
  "😭",
  "😤",
  "😠",
  "😡",
  "🤬",
  "👍",
  "👎",
  "👌",
  "✌️",
  "🤞",
  "🤟",
  "🤘",
  "🤙",
  "👈",
  "👉",
  "👆",
  "👇",
  "☝️",
  "👋",
  "🤚",
  "🖐️",
  "✋",
  "🖖",
  "👏",
  "🙌",
  "🤲",
  "🤝",
  "🙏",
  "✍️",
  "💪",
  "🦾",
  "🦿",
  "🦵",
  "🦶",
  "❤️",
  "🧡",
  "💛",
  "💚",
  "💙",
  "💜",
  "🖤",
  "🤍",
  "🤎",
  "💔",
  "❣️",
  "💕",
  "💞",
  "💓",
  "💗",
  "💖",
  "💘",
  "💝",
  "💟",
  "☮️"
];
function ex({ onEmojiSelect: e, onClose: t }) {
  return /* @__PURE__ */ d.jsx("div", { className: "absolute bottom-full left-0 mb-2 bg-white border rounded-lg shadow-lg p-3 w-64 max-h-48 overflow-y-auto z-50", children: /* @__PURE__ */ d.jsx("div", { className: "grid grid-cols-8 gap-1", children: Jw.map((n, r) => /* @__PURE__ */ d.jsx(
    "button",
    {
      type: "button",
      "aria-label": `Insert ${n}`,
      onClick: () => {
        e(n), t();
      },
      className: "p-2 hover:bg-gray-100 rounded text-lg transition-colors",
      children: n
    },
    r
  )) }) });
}
const bm = [
  { mime: "audio/webm;codecs=opus", ext: "webm" },
  { mime: "audio/webm", ext: "webm" },
  { mime: "audio/mp4", ext: "m4a" },
  { mime: "audio/ogg;codecs=opus", ext: "ogg" }
], tx = () => typeof MediaRecorder < "u" && MediaRecorder.isTypeSupported ? bm.find((e) => MediaRecorder.isTypeSupported(e.mime)) : void 0;
function nx({ onAudioRecorded: e, config: t }) {
  const [n, r] = C.useState(!1), [o, i] = C.useState(!1), [l, s] = C.useState(0), [a, u] = C.useState(null), [p, h] = C.useState(!1), [g, v] = C.useState(null), y = C.useRef(null), k = C.useRef([]), S = C.useRef(null), f = C.useRef(null), c = C.useRef(null), m = C.useRef(bm[0]);
  C.useEffect(() => () => {
    S.current && clearInterval(S.current), c.current && c.current.getTracks().forEach((F) => F.stop()), f.current?.pause();
  }, []);
  const x = async () => {
    try {
      const F = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      return c.current = F, v(!0), !0;
    } catch (F) {
      return console.warn("[Ticketdesk AI] Microphone permission denied:", F), v(!1), !1;
    }
  }, N = async () => {
    if (!(!await x() || !c.current))
      try {
        k.current = [];
        const te = tx(), ve = te ? new MediaRecorder(c.current, { mimeType: te.mime }) : new MediaRecorder(c.current);
        m.current = te ?? {
          mime: ve.mimeType || "audio/webm",
          ext: "webm"
        }, y.current = ve, ve.ondataavailable = (ie) => {
          ie.data.size > 0 && k.current.push(ie.data);
        }, ve.onstop = () => {
          const ie = new Blob(k.current, {
            type: m.current.mime
          });
          u(ie), c.current && (c.current.getTracks().forEach((ke) => ke.stop()), c.current = null);
        }, ve.start(100), r(!0), s(0), S.current = setInterval(() => {
          s((ie) => ie + 1);
        }, 1e3);
      } catch (te) {
        console.warn("[Ticketdesk AI] Could not start recording:", te);
      }
  }, E = () => {
    y.current && y.current.state === "recording" && (y.current.pause(), i(!0), S.current && clearInterval(S.current));
  }, j = () => {
    y.current && y.current.state === "paused" && (y.current.resume(), i(!1), S.current = setInterval(() => {
      s((F) => F + 1);
    }, 1e3));
  }, w = () => {
    y.current && y.current.state !== "inactive" && (y.current.stop(), r(!1), i(!1), S.current && clearInterval(S.current));
  }, R = () => {
    if (a && !p) {
      const F = URL.createObjectURL(a);
      f.current = new Audio(F), f.current.onended = () => {
        h(!1), URL.revokeObjectURL(F);
      }, f.current.play(), h(!0);
    } else f.current && p && (f.current.pause(), h(!1));
  }, z = () => {
    if (a) {
      const { mime: F, ext: te } = m.current, ve = new File([a], `recording-${Date.now()}.${te}`, {
        type: F.split(";")[0]
      });
      e(ve), u(null), s(0), h(!1);
    }
  }, X = () => {
    n && w(), u(null), s(0), h(!1), c.current && (c.current.getTracks().forEach((F) => F.stop()), c.current = null);
  }, W = (F) => {
    const te = Math.floor(F / 60), ve = F % 60;
    return `${te}:${ve.toString().padStart(2, "0")}`;
  };
  return typeof MediaRecorder > "u" || !navigator.mediaDevices?.getUserMedia ? null : g === !1 ? /* @__PURE__ */ d.jsx(
    "button",
    {
      type: "button",
      onClick: async () => {
        await x() && (c.current?.getTracks().forEach((F) => F.stop()), c.current = null);
      },
      "aria-label": "Microphone access denied. Click to retry.",
      className: "p-2 text-gray-400 hover:text-gray-600 transition-colors",
      title: "Microphone access denied. Click to retry.",
      children: /* @__PURE__ */ d.jsx(kw, { className: "h-5 w-5" })
    }
  ) : n || a ? /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
    n && /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ d.jsx("div", { className: "w-2 h-2 bg-red-500 rounded-full animate-pulse" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: W(l) })
    ] }),
    a && /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ d.jsx(
        "button",
        {
          type: "button",
          onClick: R,
          className: "p-1 text-gray-600 hover:text-gray-800 transition-colors",
          title: p ? "Pause" : "Play",
          children: p ? /* @__PURE__ */ d.jsx(Bd, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(Vd, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ d.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: W(l) })
    ] }),
    /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      n && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            onClick: o ? j : E,
            className: "p-1 text-gray-600 hover:text-gray-800 transition-colors",
            title: o ? "Resume" : "Pause",
            children: o ? /* @__PURE__ */ d.jsx(Vd, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(Bd, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            onClick: w,
            className: "p-1 text-red-600 hover:text-red-800 transition-colors",
            title: "Stop recording",
            children: /* @__PURE__ */ d.jsx(jw, { className: "h-4 w-4" })
          }
        )
      ] }),
      a && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            onClick: z,
            style: { backgroundColor: t.color },
            className: "px-2 py-1 text-white text-xs rounded hover:opacity-90 transition-opacity",
            title: "Send audio",
            children: "Send"
          }
        ),
        /* @__PURE__ */ d.jsx(
          "button",
          {
            type: "button",
            onClick: X,
            className: "p-1 text-gray-600 hover:text-red-600 transition-colors",
            title: "Delete recording",
            children: /* @__PURE__ */ d.jsx(bw, { className: "h-4 w-4" })
          }
        )
      ] })
    ] })
  ] }) : /* @__PURE__ */ d.jsx(
    "button",
    {
      type: "button",
      onClick: N,
      "aria-label": "Record a voice message",
      className: "p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors",
      title: "Record a voice message",
      children: /* @__PURE__ */ d.jsx(Sw, { className: "h-4 w-4" })
    }
  );
}
const rx = {
  name: { type: "text", autoComplete: "name", placeholder: "Your name", icon: _m },
  email: {
    type: "email",
    autoComplete: "email",
    placeholder: "Email address",
    inputMode: "email",
    icon: xa
  },
  phone: {
    type: "tel",
    autoComplete: "tel",
    placeholder: "Phone number",
    inputMode: "tel",
    icon: Nw
  }
};
function ox({
  fields: e,
  values: t,
  errors: n,
  onChange: r,
  onSubmit: o
}) {
  return /* @__PURE__ */ d.jsx("div", { className: "divide-y divide-gray-100 border-b border-gray-100", children: e.map((i, l) => {
    const s = rx[i] ?? {
      type: "text",
      autoComplete: "off",
      placeholder: i,
      icon: _m
    }, a = s.icon, u = n[i];
    return /* @__PURE__ */ d.jsxs("label", { className: "flex items-center gap-2 px-3.5 py-2", children: [
      /* @__PURE__ */ d.jsx("span", { className: "sr-only", children: s.placeholder }),
      /* @__PURE__ */ d.jsx(
        a,
        {
          className: `w-4 h-4 flex-shrink-0 ${u ? "text-red-500" : "text-gray-400"}`
        }
      ),
      /* @__PURE__ */ d.jsx(
        "input",
        {
          name: i,
          type: s.type,
          inputMode: s.inputMode,
          autoComplete: s.autoComplete,
          placeholder: s.placeholder,
          value: t[i] ?? "",
          "aria-invalid": !!u,
          onChange: (p) => r(i, p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && (p.preventDefault(), l === e.length - 1 ? o?.() : p.currentTarget.closest("label")?.nextElementSibling?.querySelector("input")?.focus());
          },
          className: "flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
        }
      ),
      u && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] text-red-600 flex-shrink-0", role: "alert", children: u })
    ] }, i);
  }) });
}
const ix = "image/*,audio/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.tsv,.xlsm", lx = 120, sx = (e) => e.startsWith("audio/") ? "audio" : e.startsWith("image/") ? "image" : "file";
function ax({
  chatbotId: e,
  sessionId: t,
  config: n,
  onSendMessage: r,
  onTyping: o,
  onError: i,
  missingFields: l,
  ended: s,
  isJoining: a,
  onStartNewChat: u,
  prefill: p
}) {
  const [h, g] = C.useState(""), [v, y] = C.useState({}), [k, S] = C.useState({}), [f, c] = C.useState(!1), [m, x] = C.useState(!1), N = C.useRef(null), E = C.useRef(null), j = C.useRef(null), w = C.useRef(null), R = C.useCallback(() => c(!1), []);
  Rm(w, f, R);
  const z = l.length > 0, X = typeof window < "u" ? window.location.hostname : "", W = Yn(n.color);
  C.useLayoutEffect(() => {
    const T = E.current;
    T && (T.style.height = "auto", T.style.height = `${Math.min(T.scrollHeight, lx)}px`);
  }, [h]), C.useEffect(() => {
    if (!p?.text) return;
    g(p.text);
    const T = l.find((Q) => !v[Q]?.trim());
    (T ? j.current?.querySelector(`input[name="${T}"]`) : E.current)?.focus();
  }, [p?.nonce]);
  const F = () => {
    const T = {}, Z = {};
    for (const ee of l) {
      const le = Vw(ee, v[ee]);
      T[ee] = le, le || (Z[ee] = v[ee].trim());
    }
    S(T);
    const Q = l.find((ee) => T[ee]);
    return Q ? (j.current?.querySelector(`input[name="${Q}"]`)?.focus(), null) : Z;
  }, te = () => {
    const T = h.trim();
    if (!T || m) return;
    let Z;
    if (z) {
      const ee = F();
      if (!ee) return;
      Z = ee;
    }
    const Q = r(
      {
        from: "user",
        content: T,
        type: "text",
        timestamp: Date.now(),
        status: "sent"
      },
      Z
    );
    g(""), Q && (y({}), S({})), E.current?.focus();
  }, ve = (T) => {
    T.preventDefault(), te();
  }, ie = (T) => {
    T.key === "Enter" && !T.shiftKey && !T.nativeEvent.isComposing && (T.preventDefault(), te());
  }, ke = (T) => {
    g((Z) => Z + T), E.current?.focus();
  }, $ = async (T) => {
    const Z = new URLSearchParams({
      session_id: t ?? "",
      chatbot_id: e
    }), Q = new FormData();
    Q.append("file", T);
    const ee = await fetch(`${zw}?${Z}`, {
      method: "POST",
      body: Q
    }), le = await ee.json().catch(() => ({}));
    if (!ee.ok)
      throw new Error(le.message || `Upload failed (${ee.status})`);
    return le;
  }, M = async (T) => {
    if (!t) {
      i("Chat is still connecting. Please try again in a moment.");
      return;
    }
    if (T.size > Wd) {
      i(
        `"${T.name}" is too large. Files must be under ${Wd / 1024 / 1024} MB.`
      );
      return;
    }
    x(!0);
    try {
      const Z = await $(T);
      r({
        from: "user",
        content: T.name,
        type: sx(T.type),
        timestamp: Date.now(),
        status: "sent",
        file: Z
      });
    } catch (Z) {
      i(
        `File upload failed: ${Z instanceof Error ? Z.message : String(Z)}`
      );
    } finally {
      x(!1), N.current && (N.current.value = "");
    }
  }, L = (T) => {
    const Z = T.target.files?.[0];
    Z && M(Z);
  }, H = (T) => {
    const Q = Array.from(T.clipboardData?.items ?? []).find(
      (ee) => ee.kind === "file"
    )?.getAsFile();
    Q && (T.preventDefault(), M(Q));
  }, G = /* @__PURE__ */ d.jsxs(
    "a",
    {
      href: `https://ticketdesk.ai/?utm_source=chat-widget&utm_medium=${encodeURIComponent(X)}&utm_campaign=powered-by`,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "block text-center text-[11px] text-gray-400 hover:text-gray-600 transition-colors",
      children: [
        "Powered by ",
        /* @__PURE__ */ d.jsx("span", { className: "font-semibold", children: "Ticketdesk AI" })
      ]
    }
  );
  if (s)
    return /* @__PURE__ */ d.jsxs("div", { className: "border-t border-gray-100 bg-white px-4 pt-4 pb-2 rounded-b-[inherit]", children: [
      /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-center text-center gap-2 pb-3 animate-fade-in", children: [
        /* @__PURE__ */ d.jsxs("span", { className: "flex items-center gap-1.5 text-sm font-medium text-gray-800", children: [
          /* @__PURE__ */ d.jsx(mw, { className: "w-4 h-4 text-green-600" }),
          "This chat has ended"
        ] }),
        /* @__PURE__ */ d.jsx("p", { className: "text-xs text-gray-500", children: "Need more help? Start a new chat and we'll pick it up from there." }),
        /* @__PURE__ */ d.jsxs(
          "button",
          {
            type: "button",
            onClick: u,
            disabled: a,
            className: "mt-1 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60",
            style: { backgroundColor: n.color, color: W },
            children: [
              a ? /* @__PURE__ */ d.jsx(Ud, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ d.jsx(Lu, { className: "w-4 h-4" }),
              "Start a new chat"
            ]
          }
        )
      ] }),
      G
    ] });
  const Pe = !!h.trim() && !m;
  return /* @__PURE__ */ d.jsxs("div", { className: "border-t border-gray-100 bg-white px-3 pt-3 pb-2 rounded-b-[inherit]", children: [
    /* @__PURE__ */ d.jsxs(
      "form",
      {
        onSubmit: ve,
        noValidate: !0,
        className: "relative rounded-2xl border border-gray-200 bg-white transition-shadow focus-within:border-transparent focus-within:ring-2",
        style: { "--tw-ring-color": `${n.color}66` },
        children: [
          z && /* @__PURE__ */ d.jsx("div", { ref: j, className: "animate-fade-in", children: /* @__PURE__ */ d.jsx(
            ox,
            {
              fields: l,
              values: v,
              errors: k,
              onChange: (T, Z) => {
                y((Q) => ({ ...Q, [T]: Z })), k[T] && S((Q) => ({ ...Q, [T]: null }));
              },
              onSubmit: () => E.current?.focus()
            }
          ) }),
          /* @__PURE__ */ d.jsx(
            "textarea",
            {
              ref: E,
              rows: 1,
              value: h,
              onChange: (T) => {
                g(T.target.value), T.target.value.trim() && o();
              },
              onKeyDown: ie,
              onPaste: H,
              placeholder: z ? "How can we help?" : "Message...",
              "aria-label": "Message",
              maxLength: 4e3,
              disabled: m,
              className: "block w-full resize-none bg-transparent px-3.5 pt-3 pb-1 text-sm leading-5 text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between gap-2 px-1.5 pb-1.5", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "relative flex items-center", ref: w, children: [
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => N.current?.click(),
                  disabled: m,
                  className: "p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50",
                  "aria-label": "Attach a file",
                  title: "Attach a file",
                  children: /* @__PURE__ */ d.jsx(Ew, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => c(!f),
                  className: "p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors",
                  "aria-label": "Insert emoji",
                  "aria-expanded": f,
                  title: "Insert emoji",
                  children: /* @__PURE__ */ d.jsx(Tw, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ d.jsx(nx, { onAudioRecorded: M, config: n }),
              f && /* @__PURE__ */ d.jsx(ex, { onEmojiSelect: ke, onClose: R }),
              m && /* @__PURE__ */ d.jsxs(
                "span",
                {
                  className: "ml-1 inline-flex items-center gap-1 text-xs text-gray-500",
                  "aria-live": "polite",
                  children: [
                    /* @__PURE__ */ d.jsx(Ud, { className: "w-3.5 h-3.5 animate-spin" }),
                    " Uploading..."
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ d.jsx(
              "button",
              {
                type: "submit",
                "aria-label": "Send message",
                title: "Send (Enter)",
                style: Pe ? { backgroundColor: n.color, color: W } : void 0,
                className: `flex items-center justify-center w-8 h-8 rounded-full transition-all ${Pe ? "shadow-sm hover:opacity-90" : "bg-gray-100 text-gray-400"}`,
                disabled: !Pe,
                children: /* @__PURE__ */ d.jsx(dw, { className: "h-4 w-4" })
              }
            )
          ] }),
          /* @__PURE__ */ d.jsx(
            "input",
            {
              type: "file",
              ref: N,
              onChange: L,
              className: "hidden",
              accept: ix
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "pt-2", children: G })
  ] });
}
const ux = (e) => {
  const t = new Date(e), n = (Date.now() - t.getTime()) / (1e3 * 60 * 60);
  return n < 24 ? t.toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  }) : n < 24 * 7 ? t.toLocaleDateString(void 0, { weekday: "short" }) : t.toLocaleDateString(void 0, { month: "short", day: "numeric" });
};
function cx({
  sessions: e,
  currentSessionId: t,
  onLoadSession: n,
  onStartNewChat: r,
  config: o
}) {
  const i = /* @__PURE__ */ d.jsxs(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:opacity-90 transition-opacity",
      style: { backgroundColor: o.color, color: Yn(o.color) },
      children: [
        /* @__PURE__ */ d.jsx(Lu, { className: "h-4 w-4" }),
        " New chat"
      ]
    }
  );
  return e.length === 0 ? /* @__PURE__ */ d.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center gap-3 text-gray-500 p-6 text-center", children: [
    /* @__PURE__ */ d.jsx(Cm, { className: "h-10 w-10 opacity-40" }),
    /* @__PURE__ */ d.jsx("p", { className: "text-sm", children: "No previous chats yet" }),
    i
  ] }) : /* @__PURE__ */ d.jsxs("div", { className: "flex-1 min-h-0 flex flex-col", children: [
    /* @__PURE__ */ d.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.map((l) => {
      const s = l.last_message_from === "user", a = l.state === "resolved", u = l.session_id === t;
      return /* @__PURE__ */ d.jsxs(
        "button",
        {
          type: "button",
          onClick: () => n(l.session_id),
          "aria-current": u || void 0,
          className: `w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left ${u ? "bg-gray-50" : ""}`,
          children: [
            /* @__PURE__ */ d.jsx(
              Sr,
              {
                ai: l.last_message_from === "ai",
                brand: l.last_message_from !== "ai",
                name: o.name,
                color: o.color,
                size: 36
              }
            ),
            /* @__PURE__ */ d.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2 mb-0.5", children: [
                /* @__PURE__ */ d.jsx("span", { className: "text-sm font-medium text-gray-900 truncate", children: o.name }),
                /* @__PURE__ */ d.jsx(
                  "span",
                  {
                    className: `px-1.5 py-px rounded-full text-[10px] font-medium flex-shrink-0 ${a ? "bg-gray-100 text-gray-500" : "bg-green-50 text-green-700"}`,
                    children: a ? "Ended" : "Open"
                  }
                ),
                /* @__PURE__ */ d.jsx("span", { className: "ml-auto text-[11px] text-gray-400 flex-shrink-0", children: ux(l.last_message_at || l.updated_at) })
              ] }),
              /* @__PURE__ */ d.jsxs("p", { className: "text-sm text-gray-500 truncate", children: [
                s && /* @__PURE__ */ d.jsx("span", { className: "text-gray-400", children: "You: " }),
                l.last_message || "No messages yet"
              ] })
            ] }),
            /* @__PURE__ */ d.jsx(gw, { className: "h-4 w-4 text-gray-300 flex-shrink-0" })
          ]
        },
        l.session_id
      );
    }) }),
    /* @__PURE__ */ d.jsx("div", { className: "border-t border-gray-100 p-3 flex justify-center", children: i })
  ] });
}
function dx({
  chatbotId: e,
  inline: t,
  isOpen: n,
  isMaximized: r,
  isConnected: o,
  config: i,
  messages: l,
  sessions: s,
  chatState: a,
  sessionId: u,
  selectedSession: p,
  missingFields: h,
  isJoining: g,
  soundEnabled: v,
  onToggleSound: y,
  onStartNewChat: k,
  onEndChat: S,
  onLoadSession: f,
  onGetRecentChats: c,
  onRate: m,
  onTyping: x,
  errorMessage: N,
  setErrorMessage: E,
  onClose: j,
  onToggleMaximize: w,
  onSendMessage: R
}) {
  const [z, X] = C.useState(
    "chat"
  ), [W, F] = C.useState(!1), [te, ve] = C.useState(
    null
  );
  if (C.useEffect(() => F(!1), [u]), !n) return null;
  const ie = p?.state === "resolved", ke = t ? "relative w-full h-full min-h-0" : r ? "fixed inset-4 w-auto h-auto max-w-none max-h-none min-h-0 rounded-2xl" : `fixed ${jm(i.position)} w-[400px] max-w-[calc(100vw-3rem)] h-[min(720px,calc(100vh-8rem))] min-h-[420px] rounded-2xl`, $ = t ? "" : "max-sm:inset-0 max-sm:w-full max-sm:max-w-none max-sm:h-full max-sm:min-h-0 max-sm:rounded-none", M = () => {
    X("recent-chats"), c();
  }, L = (T) => {
    f(T), X("chat");
  }, H = () => {
    k(), X("chat");
  }, G = (T) => {
    if (h.length) {
      ve({ text: T.content, nonce: Date.now() });
      return;
    }
    R(T);
  }, Pe = Yn(i.color);
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": i.name,
      style: t ? void 0 : { zIndex: ka },
      className: `${ke} ${$} bg-white flex flex-col overflow-hidden ${t ? "" : "shadow-[0_12px_48px_rgba(0,0,0,0.18)] ring-1 ring-black/5 animate-slide-up"}`,
      children: [
        /* @__PURE__ */ d.jsx(
          Hw,
          {
            inline: t,
            onClose: j,
            onToggleMaximize: w,
            isMaximized: r,
            isConnected: o,
            chatState: a,
            currentView: z,
            ended: ie,
            soundEnabled: v,
            onToggleSound: y,
            onBackToChat: () => X("chat"),
            onStartNewChat: H,
            onEndChat: () => F(!0),
            onViewRecentChats: M,
            config: i
          }
        ),
        z === "chat" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsx(
            qw,
            {
              messages: l,
              config: i,
              chatState: a,
              onSuggestion: G,
              onRetry: (T) => R(T),
              onRate: m,
              showSuggestions: !g,
              ended: ie
            },
            u ?? "new"
          ),
          N && /* @__PURE__ */ d.jsxs(
            "div",
            {
              role: "alert",
              className: "mx-3 mb-2 px-3 py-2 rounded-xl bg-red-50 text-sm text-red-800 flex items-center gap-2 animate-fade-in",
              children: [
                /* @__PURE__ */ d.jsx(km, { className: "h-4 w-4 flex-shrink-0 text-red-600" }),
                /* @__PURE__ */ d.jsx("span", { className: "flex-1", children: N }),
                /* @__PURE__ */ d.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => E(null),
                    "aria-label": "Dismiss",
                    className: "p-1 rounded-full hover:bg-red-100 transition-colors",
                    children: /* @__PURE__ */ d.jsx(al, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ d.jsx(
            ax,
            {
              chatbotId: e,
              sessionId: u,
              config: i,
              onSendMessage: R,
              onTyping: x,
              onError: E,
              missingFields: h,
              ended: ie,
              isJoining: g,
              onStartNewChat: H,
              prefill: te
            }
          )
        ] }),
        z === "recent-chats" && /* @__PURE__ */ d.jsx(
          cx,
          {
            sessions: s,
            currentSessionId: u,
            onLoadSession: L,
            onStartNewChat: H,
            config: i
          }
        ),
        W && /* @__PURE__ */ d.jsx(
          "div",
          {
            className: "absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-black/30 p-4 animate-fade-in",
            onClick: () => F(!1),
            children: /* @__PURE__ */ d.jsxs(
              "div",
              {
                role: "alertdialog",
                "aria-modal": "true",
                "aria-labelledby": "td-end-title",
                className: "w-full max-w-xs rounded-2xl bg-white p-5 shadow-xl animate-pop-in",
                onClick: (T) => T.stopPropagation(),
                onKeyDown: (T) => T.key === "Escape" && F(!1),
                children: [
                  /* @__PURE__ */ d.jsx("h4", { id: "td-end-title", className: "text-base font-semibold text-gray-900", children: "End this chat?" }),
                  /* @__PURE__ */ d.jsx("p", { className: "mt-1 text-sm text-gray-600", children: "The conversation will be closed. You can start a new chat any time." }),
                  /* @__PURE__ */ d.jsxs("div", { className: "mt-4 flex gap-2", children: [
                    /* @__PURE__ */ d.jsx(
                      "button",
                      {
                        type: "button",
                        autoFocus: !0,
                        onClick: () => F(!1),
                        className: "flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ d.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          S(), F(!1);
                        },
                        className: "flex-1 rounded-xl px-3 py-2 text-sm font-medium hover:opacity-90",
                        style: { backgroundColor: i.color, color: Pe },
                        children: "End chat"
                      }
                    )
                  ] })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
(!globalThis.EventTarget || !globalThis.Event) && console.error(`
  PartySocket requires a global 'EventTarget' class to be available!
  You can polyfill this global by adding this to your code before any partysocket imports: 
  
  \`\`\`
  import 'partysocket/event-target-polyfill';
  \`\`\`
  Please file an issue at https://github.com/partykit/partykit if you're still having trouble.
`);
var zm = class extends Event {
  // biome-ignore lint/suspicious/noExplicitAny: vibes
  constructor(t, n) {
    super("error", n);
    Y(this, "message");
    Y(this, "error");
    this.message = t.message, this.error = t;
  }
}, Mm = class extends Event {
  // biome-ignore lint/style/useDefaultParameterLast: legacy
  // biome-ignore lint/suspicious/noExplicitAny: legacy
  constructor(t = 1e3, n = "", r) {
    super("close", r);
    Y(this, "code");
    Y(this, "reason");
    Y(this, "wasClean", !0);
    this.code = t, this.reason = n;
  }
}, ys = {
  Event,
  ErrorEvent: zm,
  CloseEvent: Mm
};
function fx(e, t) {
  if (!e)
    throw new Error(t);
}
function px(e) {
  return new e.constructor(e.type, e);
}
function hx(e) {
  return "data" in e ? new MessageEvent(e.type, e) : "code" in e || "reason" in e ? new Mm(
    // @ts-expect-error we need to fix event/listener types
    e.code || 1999,
    // @ts-expect-error we need to fix event/listener types
    e.reason || "unknown reason",
    e
  ) : "error" in e ? new zm(e.error, e) : new Event(e.type, e);
}
var Xd, mx = typeof process < "u" && typeof ((Xd = process.versions) == null ? void 0 : Xd.node) < "u" && typeof document > "u", oi = mx ? hx : px, En = {
  maxReconnectionDelay: 1e4,
  minReconnectionDelay: 1e3 + Math.random() * 4e3,
  minUptime: 5e3,
  reconnectionDelayGrowFactor: 1.3,
  connectionTimeout: 4e3,
  maxRetries: Number.POSITIVE_INFINITY,
  maxEnqueuedMessages: Number.POSITIVE_INFINITY,
  startClosed: !1,
  debug: !1
}, Gd = !1, gx = class Tn extends EventTarget {
  constructor(n, r, o = {}) {
    super();
    Y(this, "_ws");
    Y(this, "_retryCount", -1);
    Y(this, "_uptimeTimeout");
    Y(this, "_connectTimeout");
    Y(this, "_shouldReconnect", !0);
    Y(this, "_connectLock", !1);
    Y(this, "_binaryType", "blob");
    Y(this, "_closeCalled", !1);
    Y(this, "_messageQueue", []);
    Y(this, "_debugLogger", console.log.bind(console));
    Y(this, "_url");
    Y(this, "_protocols");
    Y(this, "_options");
    /**
     * An event listener to be called when the WebSocket connection's readyState changes to CLOSED
     */
    Y(this, "onclose", null);
    /**
     * An event listener to be called when an error occurs
     */
    Y(this, "onerror", null);
    /**
     * An event listener to be called when a message is received from the server
     */
    Y(this, "onmessage", null);
    /**
     * An event listener to be called when the WebSocket connection's readyState changes to OPEN;
     * this indicates that the connection is ready to send and receive data
     */
    Y(this, "onopen", null);
    Y(this, "_handleOpen", (n) => {
      this._debug("open event");
      const { minUptime: r = En.minUptime } = this._options;
      clearTimeout(this._connectTimeout), this._uptimeTimeout = setTimeout(() => this._acceptOpen(), r), fx(this._ws, "WebSocket is not defined"), this._ws.binaryType = this._binaryType, this._messageQueue.forEach((o) => {
        var i;
        return (i = this._ws) == null ? void 0 : i.send(o);
      }), this._messageQueue = [], this.onopen && this.onopen(n), this.dispatchEvent(oi(n));
    });
    Y(this, "_handleMessage", (n) => {
      this._debug("message event"), this.onmessage && this.onmessage(n), this.dispatchEvent(oi(n));
    });
    Y(this, "_handleError", (n) => {
      this._debug("error event", n.message), this._disconnect(void 0, n.message === "TIMEOUT" ? "timeout" : void 0), this.onerror && this.onerror(n), this._debug("exec error listeners"), this.dispatchEvent(oi(n)), this._connect();
    });
    Y(this, "_handleClose", (n) => {
      this._debug("close event"), this._clearTimeouts(), this._shouldReconnect && this._connect(), this.onclose && this.onclose(n), this.dispatchEvent(oi(n));
    });
    this._url = n, this._protocols = r, this._options = o, this._options.startClosed && (this._shouldReconnect = !1), this._options.debugLogger && (this._debugLogger = this._options.debugLogger), this._connect();
  }
  static get CONNECTING() {
    return 0;
  }
  static get OPEN() {
    return 1;
  }
  static get CLOSING() {
    return 2;
  }
  static get CLOSED() {
    return 3;
  }
  get CONNECTING() {
    return Tn.CONNECTING;
  }
  get OPEN() {
    return Tn.OPEN;
  }
  get CLOSING() {
    return Tn.CLOSING;
  }
  get CLOSED() {
    return Tn.CLOSED;
  }
  get binaryType() {
    return this._ws ? this._ws.binaryType : this._binaryType;
  }
  set binaryType(n) {
    this._binaryType = n, this._ws && (this._ws.binaryType = n);
  }
  /**
   * Returns the number or connection retries
   */
  get retryCount() {
    return Math.max(this._retryCount, 0);
  }
  /**
   * The number of bytes of data that have been queued using calls to send() but not yet
   * transmitted to the network. This value resets to zero once all queued data has been sent.
   * This value does not reset to zero when the connection is closed; if you keep calling send(),
   * this will continue to climb. Read only
   */
  get bufferedAmount() {
    return this._messageQueue.reduce((r, o) => (typeof o == "string" ? r += o.length : o instanceof Blob ? r += o.size : r += o.byteLength, r), 0) + (this._ws ? this._ws.bufferedAmount : 0);
  }
  /**
   * The extensions selected by the server. This is currently only the empty string or a list of
   * extensions as negotiated by the connection
   */
  get extensions() {
    return this._ws ? this._ws.extensions : "";
  }
  /**
   * A string indicating the name of the sub-protocol the server selected;
   * this will be one of the strings specified in the protocols parameter when creating the
   * WebSocket object
   */
  get protocol() {
    return this._ws ? this._ws.protocol : "";
  }
  /**
   * The current state of the connection; this is one of the Ready state constants
   */
  get readyState() {
    return this._ws ? this._ws.readyState : this._options.startClosed ? Tn.CLOSED : Tn.CONNECTING;
  }
  /**
   * The URL as resolved by the constructor
   */
  get url() {
    return this._ws ? this._ws.url : "";
  }
  /**
   * Whether the websocket object is now in reconnectable state
   */
  get shouldReconnect() {
    return this._shouldReconnect;
  }
  /**
   * Closes the WebSocket connection or connection attempt, if any. If the connection is already
   * CLOSED, this method does nothing
   */
  close(n = 1e3, r) {
    if (this._closeCalled = !0, this._shouldReconnect = !1, this._clearTimeouts(), !this._ws) {
      this._debug("close enqueued: no ws instance");
      return;
    }
    if (this._ws.readyState === this.CLOSED) {
      this._debug("close: already closed");
      return;
    }
    this._ws.close(n, r);
  }
  /**
   * Closes the WebSocket connection or connection attempt and connects again.
   * Resets retry counter;
   */
  reconnect(n, r) {
    this._shouldReconnect = !0, this._closeCalled = !1, this._retryCount = -1, !this._ws || this._ws.readyState === this.CLOSED ? this._connect() : (this._disconnect(n, r), this._connect());
  }
  /**
   * Enqueue specified data to be transmitted to the server over the WebSocket connection
   */
  send(n) {
    if (this._ws && this._ws.readyState === this.OPEN)
      this._debug("send", n), this._ws.send(n);
    else {
      const { maxEnqueuedMessages: r = En.maxEnqueuedMessages } = this._options;
      this._messageQueue.length < r && (this._debug("enqueue", n), this._messageQueue.push(n));
    }
  }
  _debug(...n) {
    this._options.debug && this._debugLogger("RWS>", ...n);
  }
  _getNextDelay() {
    const {
      reconnectionDelayGrowFactor: n = En.reconnectionDelayGrowFactor,
      minReconnectionDelay: r = En.minReconnectionDelay,
      maxReconnectionDelay: o = En.maxReconnectionDelay
    } = this._options;
    let i = 0;
    return this._retryCount > 0 && (i = r * n ** (this._retryCount - 1), i > o && (i = o)), this._debug("next delay", i), i;
  }
  _wait() {
    return new Promise((n) => {
      setTimeout(n, this._getNextDelay());
    });
  }
  _getNextProtocols(n) {
    if (!n) return Promise.resolve(null);
    if (typeof n == "string" || Array.isArray(n))
      return Promise.resolve(n);
    if (typeof n == "function") {
      const r = n();
      if (!r) return Promise.resolve(null);
      if (typeof r == "string" || Array.isArray(r))
        return Promise.resolve(r);
      if (r.then)
        return r;
    }
    throw Error("Invalid protocols");
  }
  _getNextUrl(n) {
    if (typeof n == "string")
      return Promise.resolve(n);
    if (typeof n == "function") {
      const r = n();
      if (typeof r == "string")
        return Promise.resolve(r);
      if (r.then)
        return r;
    }
    throw Error("Invalid URL");
  }
  _connect() {
    if (this._connectLock || !this._shouldReconnect)
      return;
    this._connectLock = !0;
    const {
      maxRetries: n = En.maxRetries,
      connectionTimeout: r = En.connectionTimeout
    } = this._options;
    if (this._retryCount >= n) {
      this._debug("max retries reached", this._retryCount, ">=", n);
      return;
    }
    this._retryCount++, this._debug("connect", this._retryCount), this._removeListeners(), this._wait().then(
      () => Promise.all([
        this._getNextUrl(this._url),
        this._getNextProtocols(this._protocols || null)
      ])
    ).then(([o, i]) => {
      if (this._closeCalled) {
        this._connectLock = !1;
        return;
      }
      !this._options.WebSocket && typeof WebSocket > "u" && !Gd && (console.error(`‼️ No WebSocket implementation available. You should define options.WebSocket. 

For example, if you're using node.js, run \`npm install ws\`, and then in your code:

import PartySocket from 'partysocket';
import WS from 'ws';

const partysocket = new PartySocket({
  host: "127.0.0.1:1999",
  room: "test-room",
  WebSocket: WS
});

`), Gd = !0);
      const l = this._options.WebSocket || WebSocket;
      this._debug("connect", { url: o, protocols: i }), this._ws = i ? new l(o, i) : new l(o), this._ws.binaryType = this._binaryType, this._connectLock = !1, this._addListeners(), this._connectTimeout = setTimeout(
        () => this._handleTimeout(),
        r
      );
    }).catch((o) => {
      this._connectLock = !1, this._handleError(new ys.ErrorEvent(Error(o.message), this));
    });
  }
  _handleTimeout() {
    this._debug("timeout event"), this._handleError(new ys.ErrorEvent(Error("TIMEOUT"), this));
  }
  _disconnect(n = 1e3, r) {
    if (this._clearTimeouts(), !!this._ws) {
      this._removeListeners();
      try {
        (this._ws.readyState === this.OPEN || this._ws.readyState === this.CONNECTING) && this._ws.close(n, r), this._handleClose(new ys.CloseEvent(n, r, this));
      } catch {
      }
    }
  }
  _acceptOpen() {
    this._debug("accept open"), this._retryCount = 0;
  }
  _removeListeners() {
    this._ws && (this._debug("removeListeners"), this._ws.removeEventListener("open", this._handleOpen), this._ws.removeEventListener("close", this._handleClose), this._ws.removeEventListener("message", this._handleMessage), this._ws.removeEventListener("error", this._handleError));
  }
  _addListeners() {
    this._ws && (this._debug("addListeners"), this._ws.addEventListener("open", this._handleOpen), this._ws.addEventListener("close", this._handleClose), this._ws.addEventListener("message", this._handleMessage), this._ws.addEventListener("error", this._handleError));
  }
  _clearTimeouts() {
    clearTimeout(this._connectTimeout), clearTimeout(this._uptimeTimeout);
  }
};
var yx = (e) => e[1] !== null && e[1] !== void 0;
function vx() {
  if (typeof crypto < "u" && crypto.randomUUID)
    return crypto.randomUUID();
  let e = /* @__PURE__ */ (/* @__PURE__ */ new Date()).getTime(), t = typeof performance < "u" && performance.now && performance.now() * 1e3 || 0;
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(n) {
    let r = Math.random() * 16;
    return e > 0 ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), (n === "x" ? r : r & 3 | 8).toString(16);
  });
}
function Im(e, t, n = {}) {
  const {
    host: r,
    path: o,
    protocol: i,
    room: l,
    party: s,
    basePath: a,
    prefix: u,
    query: p
  } = e;
  let h = r.replace(/^(http|https|ws|wss):\/\//, "");
  if (h.endsWith("/") && (h = h.slice(0, -1)), o?.startsWith("/"))
    throw new Error("path must not start with a slash");
  const g = s ?? "main", v = o ? `/${o}` : "", y = i || (h.startsWith("localhost:") || h.startsWith("127.0.0.1:") || h.startsWith("192.168.") || h.startsWith("10.") || h.startsWith("172.") && h.split(".")[1] >= "16" && h.split(".")[1] <= "31" || h.startsWith("[::ffff:7f00:1]:") ? (
    // http / ws
    t
  ) : (
    // https / wss
    `${t}s`
  )), k = `${y}://${h}/${a || `${u || "parties"}/${g}/${l}`}${v}`, S = (c = {}) => `${k}?${new URLSearchParams([
    ...Object.entries(n),
    ...Object.entries(c).filter(yx)
  ])}`, f = typeof p == "function" ? async () => S(await p()) : S(p);
  return {
    host: h,
    path: v,
    room: l,
    name: g,
    protocol: y,
    partyUrl: k,
    urlProvider: f
  };
}
var wx = class extends gx {
  constructor(t) {
    var n, r;
    const o = Zd(t);
    super(o.urlProvider, o.protocols, o.socketOptions);
    Y(this, "_pk");
    Y(this, "_pkurl");
    Y(this, "name");
    Y(this, "room");
    Y(this, "host");
    Y(this, "path");
    this.partySocketOptions = t, this.setWSProperties(o), t.disableNameValidation || ((n = t.party) != null && n.includes("/") && console.warn(
      `PartySocket: party name "${t.party}" contains forward slash which may cause routing issues. Consider using a name without forward slashes or set disableNameValidation: true to bypass this warning.`
    ), (r = t.room) != null && r.includes("/") && console.warn(
      `PartySocket: room name "${t.room}" contains forward slash which may cause routing issues. Consider using a name without forward slashes or set disableNameValidation: true to bypass this warning.`
    ));
  }
  updateProperties(t) {
    const n = Zd({
      ...this.partySocketOptions,
      ...t,
      host: t.host ?? this.host,
      room: t.room ?? this.room,
      path: t.path ?? this.path
    });
    this._url = n.urlProvider, this._protocols = n.protocols, this._options = n.socketOptions, this.setWSProperties(n);
  }
  setWSProperties(t) {
    const { _pk: n, _pkurl: r, name: o, room: i, host: l, path: s } = t;
    this._pk = n, this._pkurl = r, this.name = o, this.room = i, this.host = l, this.path = s;
  }
  reconnect(t, n) {
    if (!this.room || !this.host)
      throw new Error(
        "The room and host must be set before connecting, use `updateProperties` method to set them or pass them to the constructor."
      );
    super.reconnect(t, n);
  }
  get id() {
    return this._pk;
  }
  /**
   * Exposes the static PartyKit room URL without applying query parameters.
   * To access the currently connected WebSocket url, use PartySocket#url.
   */
  get roomUrl() {
    return this._pkurl;
  }
  // a `fetch` method that uses (almost) the same options as `PartySocket`
  static async fetch(t, n) {
    const r = Im(t, "http"), o = typeof r.urlProvider == "string" ? r.urlProvider : await r.urlProvider();
    return (t.fetch ?? fetch)(o, n);
  }
};
function Zd(e) {
  const {
    id: t,
    host: n,
    path: r,
    party: o,
    room: i,
    protocol: l,
    query: s,
    protocols: a,
    ...u
  } = e, p = t || vx(), h = Im(e, "ws", { _pk: p });
  return {
    _pk: p,
    _pkurl: h.partyUrl,
    name: h.name,
    room: h.room,
    host: h.host,
    path: h.path,
    protocols: a,
    socketOptions: u,
    urlProvider: h.urlProvider
  };
}
const qd = /* @__PURE__ */ new Map();
function xx(e, t) {
  const n = `${t}_${e}`;
  let r = qd.get(n);
  return r || (r = new wx({
    host: Em,
    prefix: "ws",
    party: "chatroom",
    room: e,
    query: {
      chatbot_id: t,
      session_id: hr(To(t).sessionId)
    }
  }), qd.set(n, r)), r;
}
const kx = {
  name: "Chat with us",
  color: "#3b82f6",
  shape: "round",
  position: "bottom-right",
  welcome_message: "Hi there!",
  fields: ["email"],
  suggestions: []
}, Sx = 1e4, Cx = 3e3;
function _x({ roomId: e, chatbotId: t, isOpen: n }) {
  const r = xx(e, t), o = To(t), [i, l] = C.useState(kx), [s, a] = C.useState(!0), [u, p] = C.useState(
    r.readyState === WebSocket.OPEN
  ), [h, g] = C.useState([]), [v, y] = C.useState(
    () => hr(o.sessionId)
  ), [k, S] = C.useState(
    () => hr(o.clientId)
  ), [f, c] = C.useState([]), [m, x] = C.useState(
    null
  ), [N, E] = C.useState(null), [j, w] = C.useState(0), [R, z] = C.useState(null), [X, W] = C.useState(!1), [F, te] = C.useState(
    () => hr(o.sound) !== "off"
  ), [ve, ie] = C.useState({
    lastActive: void 0,
    isTyping: !1,
    operators: []
  }), ke = C.useRef(i), $ = C.useRef(v), M = C.useRef(k), L = C.useRef(m), H = C.useRef(n), G = C.useRef(h);
  G.current = h;
  const Pe = C.useRef(F);
  Pe.current = F, ke.current = i, $.current = v, M.current = k, L.current = m, H.current = n;
  const T = C.useRef(null), Z = C.useRef(null), Q = C.useRef(null), ee = C.useRef(null), le = C.useCallback(
    (A) => {
      r.send(JSON.stringify({ chatbot_id: t, ...A }));
    },
    [r, t]
  );
  C.useEffect(() => {
    n && (w(0), z(null));
  }, [n]), C.useEffect(() => {
    const A = () => {
      Q.current && (clearTimeout(Q.current), Q.current = null), ie(
        (be) => be.isTyping ? { ...be, isTyping: !1 } : be
      );
    }, Ze = () => {
      Pe.current && (ee.current || (ee.current = new Audio(Mw), ee.current.volume = 0.25), ee.current.currentTime = 0, ee.current.play().catch(() => {
      }));
    }, It = (be) => {
      const { suggestions: Tr, welcome_message: J } = ke.current;
      return Tr?.length || !J ? be : [
        {
          id: "welcome",
          from: "agent",
          content: J,
          type: "text",
          timestamp: be[0]?.timestamp ?? Date.now()
        },
        ...be
      ];
    }, Lt = (be) => {
      const { type: Tr, data: J, error: Rl } = be ?? {};
      if (Rl) {
        if (console.warn(`[Ticketdesk AI] ${Rl}`), T.current === "pending") {
          T.current = null, W(!1);
          const ce = Z.current;
          ce && (T.current = ce.joined, g(ce.messages), x(ce.session));
        }
        Z.current = null, E(Rl);
        return;
      }
      switch (Tr) {
        case "session:connected":
          ke.current = { ...ke.current, ...J?.config }, l(ke.current), a(!1), T.current && T.current !== "pending" && le({
            type: "session:join",
            session_id: T.current,
            client_id: M.current
          });
          break;
        case "session:joined": {
          J.session_id && (T.current = J.session_id, y(J.session_id), io(o.sessionId, J.session_id)), J.client_id && (S(J.client_id), io(o.clientId, J.client_id)), Z.current = null, g(It(J.messages || [])), x(J.session ?? null), W(!1), E(null), ie((ce) => ({
            ...ce,
            ...J.last_active && { lastActive: J.last_active },
            ...J.operators && { operators: J.operators }
          }));
          break;
        }
        case "session:updated":
          J?.session_id && J.session_id === $.current && x(
            (ce) => ce && { ...ce, ...J.session }
          );
          break;
        case "session:list":
          c(J.sessions || []);
          break;
        case "message:typing":
          ie((ce) => ({ ...ce, isTyping: !0 })), Q.current && clearTimeout(Q.current), Q.current = setTimeout(A, Sx);
          break;
        case "message:recieved": {
          const ce = J?.message;
          if (!ce || J.session_id && $.current && J.session_id !== $.current)
            break;
          g(
            (Ft) => ce.id && Ft.some((Ym) => Ym.id === ce.id) ? Ft : [...Ft, ce]
          ), A(), (ce.from === "ai" || ce.from === "operator") && (H.current || (w((Ft) => Ft + 1), z(ce)), (!H.current || document.hidden || !document.hasFocus()) && Ze());
          break;
        }
        case "operator:list":
          J?.operators && ie((ce) => ({ ...ce, operators: J.operators }));
          break;
        case "message:read":
          g(
            (ce) => ce.map(
              (Ft) => Ft.id === J.message_id ? { ...Ft, status: J.status } : Ft
            )
          );
          break;
      }
    }, yt = (be) => {
      try {
        Lt(JSON.parse(be.data));
      } catch (Tr) {
        console.warn("[Ticketdesk AI] Invalid message from server", Tr);
      }
    }, Re = () => p(!0), Nt = () => p(!1);
    return r.addEventListener("message", yt), r.addEventListener("open", Re), r.addEventListener("close", Nt), () => {
      r.removeEventListener("message", yt), r.removeEventListener("open", Re), r.removeEventListener("close", Nt), Q.current && clearTimeout(Q.current);
    };
  }, [r, le, o.sessionId, o.clientId]);
  const Fm = C.useCallback(
    (A, Ze) => {
      const It = { ...A, id: A.id ?? Lw() }, Lt = (Re) => g(
        (Nt) => Nt.some((be) => be.id === Re.id) ? Nt.map((be) => be.id === Re.id ? Re : be) : [...Nt, Re]
      ), yt = $.current;
      return !yt || T.current !== yt ? (Lt({ ...It, status: "failed" }), E("Still connecting to chat. Please try again in a moment."), !1) : r.readyState !== WebSocket.OPEN ? (Lt({ ...It, status: "failed" }), E("Connection lost. Reconnecting..."), !1) : (Ze && Object.keys(Ze).length && (le({
        type: "session:update",
        client_id: M.current,
        session_id: yt,
        data: Ze,
        silent: !0
      }), x((Re) => Re && { ...Re, ...Ze })), Lt({ ...It, status: "sent" }), le({
        type: "message:new",
        session_id: yt,
        client_id: M.current,
        message: { ...It, status: "sent" }
      }), !0);
    },
    [le, r]
  ), Dm = C.useCallback(
    (A) => {
      A && T.current === A || !A && T.current === "pending" || (T.current = "pending", W(!0), le({
        type: A ? "session:join" : "session:new",
        session_id: A,
        client_id: M.current
      }), A && y(A));
    },
    [le]
  ), Om = C.useCallback(() => {
    const A = T.current;
    Z.current = A && A !== "pending" ? {
      joined: A,
      messages: G.current,
      session: L.current
    } : null, T.current = "pending", W(!0), g([]), x(null), E(null), le({ type: "session:new", client_id: M.current });
  }, [le]), Am = C.useCallback(() => {
    $.current && (le({
      type: "session:state",
      session_id: $.current,
      client_id: M.current,
      state: "resolved"
    }), x((A) => A && { ...A, state: "resolved" }));
  }, [le]), Um = C.useCallback(() => {
    M.current && le({ type: "session:list", client_id: M.current });
  }, [le]), Bm = C.useCallback(
    (A) => {
      M.current && $.current && le({
        type: "session:update",
        client_id: M.current,
        session_id: $.current,
        data: A
      }), x((Ze) => Ze && { ...Ze, ...A });
    },
    [le]
  ), Vm = C.useCallback(
    (A, Ze) => {
      const It = G.current.find((yt) => yt.id === A);
      if (!It) return;
      const Lt = It.meta?.feedback === Ze ? null : Ze;
      g(
        (yt) => yt.map((Re) => {
          if (Re.id !== A) return Re;
          const Nt = { ...Re.meta ?? {} };
          return Lt ? Nt.feedback = Lt : delete Nt.feedback, { ...Re, meta: Nt };
        })
      ), !(!$.current || !M.current) && le({
        type: "message:feedback",
        session_id: $.current,
        client_id: M.current,
        message_id: A,
        rating: Lt
      });
    },
    [le]
  ), Du = C.useRef(0), Wm = C.useCallback(() => {
    const A = Date.now();
    A - Du.current < Cx || !$.current || T.current !== $.current || r.readyState === WebSocket.OPEN && (Du.current = A, le({
      type: "message:typing",
      session_id: $.current,
      client_id: M.current
    }));
  }, [le, r]), Hm = C.useCallback(() => {
    te((A) => (io(o.sound, A ? "off" : "on"), !A));
  }, [o.sound]), Qm = m ? (i.fields || []).filter((A) => !m[A]) : [];
  return {
    messages: h,
    sendMessage: Fm,
    startNewChat: Om,
    endCurrentChat: Am,
    getRecentChats: Um,
    updateProfile: Bm,
    rateMessage: Vm,
    sendTyping: Wm,
    loadSession: Dm,
    missingFields: Qm,
    isJoining: X,
    soundEnabled: F,
    toggleSound: Hm,
    unreadPreview: R,
    sessions: f,
    selectedSession: m,
    isConnected: u,
    errorMessage: N,
    setErrorMessage: E,
    chatState: ve,
    isLoading: s,
    config: i,
    sessionId: v,
    clientId: k,
    unreadCount: j
  };
}
const Ex = '@keyframes slide-up{0%{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes fade-in{0%{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}@keyframes pop-in{0%{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}@keyframes typing-bounce{0%,60%,to{transform:translateY(0);opacity:.4}30%{transform:translateY(-4px);opacity:1}}.animate-fade-in{animation:fade-in .2s ease-out}.animate-pop-in{animation:pop-in .15s ease-out}.typing-dot{display:inline-block;width:6px;height:6px;border-radius:9999px;background-color:#6b7280;animation:typing-bounce 1.2s infinite ease-in-out}@media (prefers-reduced-motion: reduce){.animate-slide-up,.animate-fade-in,.animate-pop-in,.typing-dot{animation:none}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}input{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}input::-moz-placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input::placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input:disabled{cursor:not-allowed;--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.container{width:100%}@media (min-width: 640px){.container{max-width:640px}}@media (min-width: 768px){.container{max-width:768px}}@media (min-width: 1024px){.container{max-width:1024px}}@media (min-width: 1280px){.container{max-width:1280px}}@media (min-width: 1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.invisible{visibility:hidden}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.inset-4{inset:1rem}.-bottom-0\\.5{bottom:-.125rem}.-bottom-3{bottom:-.75rem}.-right-0\\.5{right:-.125rem}.-right-1{right:-.25rem}.-right-2{right:-.5rem}.-top-1{top:-.25rem}.-top-2{top:-.5rem}.bottom-24{bottom:6rem}.bottom-3{bottom:.75rem}.bottom-6{bottom:1.5rem}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-6{left:1.5rem}.right-0{right:0}.right-2{right:.5rem}.right-6{right:1.5rem}.top-24{top:6rem}.top-6{top:1.5rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.mx-3{margin-left:.75rem;margin-right:.75rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.ml-1{margin-left:.25rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-3{margin-top:.75rem}.mt-4{margin-top:1rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.\\!inline{display:inline!important}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-\\[min\\(720px\\,calc\\(100vh-8rem\\)\\)\\]{height:min(720px,calc(100vh - 8rem))}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:12rem}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-\\[420px\\]{min-height:420px}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-14{width:3.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-60{width:15rem}.w-64{width:16rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-\\[300px\\]{width:300px}.w-\\[400px\\]{width:400px}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-5{min-width:1.25rem}.min-w-52{min-width:13rem}.min-w-\\[32px\\]{min-width:32px}.max-w-3xl{max-width:48rem}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[calc\\(100vw-3rem\\)\\]{max-width:calc(100vw - 3rem)}.max-w-full{max-width:100%}.max-w-none{max-width:none}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.flex-shrink-0{flex-shrink:0}.origin-top-right{transform-origin:top right}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-0{--tw-rotate: 0deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-90{--tw-rotate: 90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}.animate-slide-up{animation:slide-up .25s cubic-bezier(.2,.8,.2,1)}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.list-inside{list-style-position:inside}.list-decimal{list-style-type:decimal}.list-disc{list-style-type:disc}.grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}.flex-col{flex-direction:column}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.-space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(-.5rem * var(--tw-space-x-reverse));margin-left:calc(-.5rem * calc(1 - var(--tw-space-x-reverse)))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-gray-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(243 244 246 / var(--tw-divide-opacity, 1))}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[20px\\]{border-radius:20px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-xl{border-radius:.75rem}.rounded-b-\\[inherit\\]{border-bottom-right-radius:inherit;border-bottom-left-radius:inherit}.rounded-t-\\[inherit\\]{border-top-left-radius:inherit;border-top-right-radius:inherit}.rounded-bl-md{border-bottom-left-radius:.375rem}.rounded-br-md{border-bottom-right-radius:.375rem}.border{border-width:1px}.border-\\[1\\.5px\\]{border-width:1.5px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-black\\/5{border-color:#0000000d}.border-gray-100{--tw-border-opacity: 1;border-color:rgb(243 244 246 / var(--tw-border-opacity, 1))}.border-gray-200{--tw-border-opacity: 1;border-color:rgb(229 231 235 / var(--tw-border-opacity, 1))}.bg-black\\/30{background-color:#0000004d}.bg-black\\/\\[0\\.06\\]{background-color:#0000000f}.bg-gray-100{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.bg-gray-200{--tw-bg-opacity: 1;background-color:rgb(229 231 235 / var(--tw-bg-opacity, 1))}.bg-gray-50{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.bg-gray-900{--tw-bg-opacity: 1;background-color:rgb(17 24 39 / var(--tw-bg-opacity, 1))}.bg-green-50{--tw-bg-opacity: 1;background-color:rgb(240 253 244 / var(--tw-bg-opacity, 1))}.bg-red-50{--tw-bg-opacity: 1;background-color:rgb(254 242 242 / var(--tw-bg-opacity, 1))}.bg-red-500{--tw-bg-opacity: 1;background-color:rgb(239 68 68 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/20{background-color:#fff3}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-px{padding-top:1px;padding-bottom:1px}.pb-1{padding-bottom:.25rem}.pb-1\\.5{padding-bottom:.375rem}.pb-2{padding-bottom:.5rem}.pb-3{padding-bottom:.75rem}.pl-5{padding-left:1.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[0\\.85em\\]{font-size:.85em}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[14px\\]{font-size:14px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-5{line-height:1.25rem}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-wide{letter-spacing:.025em}.text-blue-500{--tw-text-opacity: 1;color:rgb(59 130 246 / var(--tw-text-opacity, 1))}.text-blue-600{--tw-text-opacity: 1;color:rgb(37 99 235 / var(--tw-text-opacity, 1))}.text-gray-300{--tw-text-opacity: 1;color:rgb(209 213 219 / var(--tw-text-opacity, 1))}.text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.text-gray-500{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.text-gray-600{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.text-gray-700{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.text-gray-800{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.text-gray-900{--tw-text-opacity: 1;color:rgb(17 24 39 / var(--tw-text-opacity, 1))}.text-green-300{--tw-text-opacity: 1;color:rgb(134 239 172 / var(--tw-text-opacity, 1))}.text-green-600{--tw-text-opacity: 1;color:rgb(22 163 74 / var(--tw-text-opacity, 1))}.text-green-700{--tw-text-opacity: 1;color:rgb(21 128 61 / var(--tw-text-opacity, 1))}.text-red-500{--tw-text-opacity: 1;color:rgb(239 68 68 / var(--tw-text-opacity, 1))}.text-red-600{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.text-red-800{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-40{opacity:.4}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_12px_48px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]{--tw-shadow: 0 12px 48px rgba(0,0,0,.18);--tw-shadow-colored: 0 12px 48px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_6px_24px_rgba\\(0\\,0\\,0\\,0\\.2\\)\\]{--tw-shadow: 0 6px 24px rgba(0,0,0,.2);--tw-shadow-colored: 0 6px 24px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.16\\)\\]{--tw-shadow: 0 8px 32px rgba(0,0,0,.16);--tw-shadow-colored: 0 8px 32px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-black\\/5{--tw-ring-color: rgb(0 0 0 / .05)}.ring-white{--tw-ring-opacity: 1;--tw-ring-color: rgb(255 255 255 / var(--tw-ring-opacity, 1))}.ring-white\\/70{--tw-ring-color: rgb(255 255 255 / .7)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-200{transition-duration:.2s}.\\[animation-delay\\:0\\.15s\\]{animation-delay:.15s}.\\[animation-delay\\:0\\.3s\\]{animation-delay:.3s}.placeholder\\:text-gray-400::-moz-placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.placeholder\\:text-gray-400::placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.focus-within\\:border-transparent:focus-within{border-color:transparent}.focus-within\\:opacity-100:focus-within{opacity:1}.focus-within\\:ring-2:focus-within{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.hover\\:scale-105:hover{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.hover\\:bg-black\\/10:hover{background-color:#0000001a}.hover\\:bg-gray-100:hover{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.hover\\:bg-gray-50:hover{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.hover\\:bg-red-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 226 226 / var(--tw-bg-opacity, 1))}.hover\\:bg-red-50:hover{--tw-bg-opacity: 1;background-color:rgb(254 242 242 / var(--tw-bg-opacity, 1))}.hover\\:text-blue-700:hover{--tw-text-opacity: 1;color:rgb(29 78 216 / var(--tw-text-opacity, 1))}.hover\\:text-gray-600:hover{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.hover\\:text-gray-700:hover{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.hover\\:text-gray-800:hover{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.hover\\:text-red-600:hover{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.hover\\:text-red-800:hover{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.hover\\:opacity-80:hover{opacity:.8}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-\\[0_10px_36px_rgba\\(0\\,0\\,0\\,0\\.2\\)\\]:hover{--tw-shadow: 0 10px 36px rgba(0,0,0,.2);--tw-shadow-colored: 0 10px 36px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.focus\\:opacity-100:focus{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-4:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-black\\/20:focus-visible{--tw-ring-color: rgb(0 0 0 / .2)}.focus-visible\\:ring-current:focus-visible{--tw-ring-color: currentColor}.active\\:scale-95:active{--tw-scale-x: .95;--tw-scale-y: .95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.group:hover .group-hover\\:opacity-100{opacity:1}@media not all and (min-width: 640px){.max-sm\\:inset-0{inset:0}.max-sm\\:hidden{display:none}.max-sm\\:h-full{height:100%}.max-sm\\:min-h-0{min-height:0px}.max-sm\\:w-full{width:100%}.max-sm\\:max-w-none{max-width:none}.max-sm\\:rounded-none{border-radius:0}}@media (min-width: 640px){.sm\\:items-center{align-items:center}}';
function Nx(e) {
  return e.replace(/:root\b/g, ":host").replace(
    /(^|[^\w.-])(-?\d*\.?\d+)rem\b/g,
    (t, n, r) => `${n}${parseFloat((parseFloat(r) * 16).toFixed(4))}px`
  ).replaceAll("((-webkit-hyphens:none)) and ", "").replaceAll("(-webkit-hyphens: none) and ", "");
}
const $x = `
  :host {
    all: initial;
    font-family: system-ui, -apple-system, BlinkMacSystemFont,
      "Segoe UI", Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: #111;
    -webkit-font-smoothing: antialiased;
    display: block;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }
`, Tx = $x + Nx(Ex);
function Lm({
  ticketdeskId: e,
  inline: t = !1
}) {
  const n = Nm(e);
  return n ? /* @__PURE__ */ d.jsx(
    jx,
    {
      roomId: n.roomId,
      chatbotId: n.chatbotId,
      inline: t
    }
  ) : (console.warn(
    `[Ticketdesk AI] Invalid Ticketdesk ID "${e}". Copy it from Settings > Chatbots; it looks like "d-xxxxxx_s-xxxxxxxx".`
  ), null);
}
function jx({
  roomId: e,
  chatbotId: t,
  inline: n
}) {
  const [r, o] = C.useState(!1), [i, l] = C.useState(!1), s = n || r, a = _x({ roomId: e, chatbotId: t, isOpen: s }), { isLoading: u, loadSession: p } = a;
  C.useEffect(() => {
    n && !u && p(hr(To(t).sessionId));
  }, [n, u, p, t]);
  const h = (g) => {
    g && a.loadSession(hr(To(t).sessionId)), o(g);
  };
  return a.isLoading ? null : /* @__PURE__ */ d.jsxs(lw.div, { style: { display: "block", height: n ? "100%" : void 0 }, children: [
    /* @__PURE__ */ d.jsx("style", { children: Tx }),
    !n && /* @__PURE__ */ d.jsx(
      Ww,
      {
        isOpen: s,
        onClick: () => h(!s),
        config: a.config,
        unreadCount: a.unreadCount,
        preview: a.unreadPreview
      }
    ),
    /* @__PURE__ */ d.jsx(
      dx,
      {
        chatbotId: t,
        inline: n,
        isOpen: s,
        isMaximized: i,
        isConnected: a.isConnected,
        config: a.config,
        chatState: a.chatState,
        messages: a.messages,
        sessions: a.sessions,
        sessionId: a.sessionId,
        selectedSession: a.selectedSession,
        missingFields: a.missingFields,
        isJoining: a.isJoining,
        soundEnabled: a.soundEnabled,
        onToggleSound: a.toggleSound,
        onStartNewChat: a.startNewChat,
        onEndChat: a.endCurrentChat,
        onLoadSession: a.loadSession,
        onGetRecentChats: a.getRecentChats,
        onRate: a.rateMessage,
        onTyping: a.sendTyping,
        errorMessage: a.errorMessage,
        setErrorMessage: a.setErrorMessage,
        onClose: () => o(!1),
        onToggleMaximize: () => l(!i),
        onSendMessage: a.sendMessage
      }
    )
  ] });
}
const Px = "ticketdesk-ai";
let tn = null;
function Jd(e) {
  if (tn !== e) return;
  const { container: t, sessionId: n, clientId: r } = e.options, o = Nm(e.ticketdeskId);
  if (o && n && r) {
    const l = To(o.chatbotId);
    io(l.sessionId, n), io(l.clientId, r);
  }
  const i = document.createElement("div");
  i.id = Px, i.setAttribute(
    "style",
    t ? "color-scheme: light; height: 100%;" : "color-scheme: light;"
  ), (t ?? document.body).appendChild(i), e.container = i, e.root = yu(i), e.root.render(
    /* @__PURE__ */ d.jsx(Lm, { ticketdeskId: e.ticketdeskId, inline: !!t })
  );
}
function ef(e, t = {}) {
  if (typeof document > "u") return { close: () => {
  } };
  if (tn) {
    if (tn.ticketdeskId === e) return tn.handle;
    tn.handle.close();
  }
  const n = {
    ticketdeskId: e,
    options: t,
    root: null,
    container: null,
    handle: {
      close: () => {
        n.root?.unmount(), n.container?.remove(), n.root = null, n.container = null, tn === n && (tn = null);
      }
    }
  };
  return tn = n, document.body ? Jd(n) : document.addEventListener("DOMContentLoaded", () => Jd(n), {
    once: !0
  }), n.handle;
}
const Rx = "0.4.1";
function bx() {
  window.ticketdesk?.initChatbot || (window.customElements && !customElements.get("ticketdesk-chatbot") && customElements.define(
    "ticketdesk-chatbot",
    T1(Lm, { props: { ticketdeskId: "string" } })
  ), window.ticketdesk = { initChatbot: ef, version: Rx }, window.TICKETDESK_ID && ef(window.TICKETDESK_ID));
}
typeof window < "u" && bx();
export {
  ef as initChatbot,
  Rx as version
};
