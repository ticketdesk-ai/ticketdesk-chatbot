var Qm = Object.defineProperty;
var Ym = (e, t, n) => t in e ? Qm(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var O = (e, t, n) => Ym(e, typeof t != "symbol" ? t + "" : t, n);
function ef(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var tf = { exports: {} }, V = {};
var To = Symbol.for("react.element"), Km = Symbol.for("react.portal"), Gm = Symbol.for("react.fragment"), Xm = Symbol.for("react.strict_mode"), Zm = Symbol.for("react.profiler"), qm = Symbol.for("react.provider"), Jm = Symbol.for("react.context"), e0 = Symbol.for("react.forward_ref"), t0 = Symbol.for("react.suspense"), n0 = Symbol.for("react.memo"), r0 = Symbol.for("react.lazy"), Du = Symbol.iterator;
function o0(e) {
  return e === null || typeof e != "object" ? null : (e = Du && e[Du] || e["@@iterator"], typeof e == "function" ? e : null);
}
var nf = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, rf = Object.assign, of = {};
function Cr(e, t, n) {
  this.props = e, this.context = t, this.refs = of, this.updater = n || nf;
}
Cr.prototype.isReactComponent = {};
Cr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Cr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function lf() {
}
lf.prototype = Cr.prototype;
function Sa(e, t, n) {
  this.props = e, this.context = t, this.refs = of, this.updater = n || nf;
}
var Ca = Sa.prototype = new lf();
Ca.constructor = Sa;
rf(Ca, Cr.prototype);
Ca.isPureReactComponent = !0;
var Ou = Array.isArray, sf = Object.prototype.hasOwnProperty, _a = { current: null }, af = { key: !0, ref: !0, __self: !0, __source: !0 };
function uf(e, t, n) {
  var r, o = {}, l = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (l = "" + t.key), t) sf.call(t, r) && !af.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var a = Array(s), u = 0; u < s; u++) a[u] = arguments[u + 2];
    o.children = a;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: To, type: e, key: l, ref: i, props: o, _owner: _a.current };
}
function l0(e, t) {
  return { $$typeof: To, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Ea(e) {
  return typeof e == "object" && e !== null && e.$$typeof === To;
}
function i0(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Au = /\/+/g;
function bi(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? i0("" + e.key) : t.toString(36);
}
function ol(e, t, n, r, o) {
  var l = typeof e;
  (l === "undefined" || l === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else switch (l) {
    case "string":
    case "number":
      i = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case To:
        case Km:
          i = !0;
      }
  }
  if (i) return i = e, o = o(i), e = r === "" ? "." + bi(i, 0) : r, Ou(o) ? (n = "", e != null && (n = e.replace(Au, "$&/") + "/"), ol(o, t, n, "", function(u) {
    return u;
  })) : o != null && (Ea(o) && (o = l0(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(Au, "$&/") + "/") + e)), t.push(o)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Ou(e)) for (var s = 0; s < e.length; s++) {
    l = e[s];
    var a = r + bi(l, s);
    i += ol(l, t, n, a, o);
  }
  else if (a = o0(e), typeof a == "function") for (e = a.call(e), s = 0; !(l = e.next()).done; ) l = l.value, a = r + bi(l, s++), i += ol(l, t, n, a, o);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function zo(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return ol(e, r, "", "", function(l) {
    return t.call(n, l, o++);
  }), r;
}
function s0(e) {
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
var Ae = { current: null }, ll = { transition: null }, a0 = { ReactCurrentDispatcher: Ae, ReactCurrentBatchConfig: ll, ReactCurrentOwner: _a };
function cf() {
  throw Error("act(...) is not supported in production builds of React.");
}
V.Children = { map: zo, forEach: function(e, t, n) {
  zo(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return zo(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return zo(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Ea(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
V.Component = Cr;
V.Fragment = Gm;
V.Profiler = Zm;
V.PureComponent = Sa;
V.StrictMode = Xm;
V.Suspense = t0;
V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = a0;
V.act = cf;
V.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = rf({}, e.props), o = e.key, l = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, i = _a.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (a in t) sf.call(t, a) && !af.hasOwnProperty(a) && (r[a] = t[a] === void 0 && s !== void 0 ? s[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    s = Array(a);
    for (var u = 0; u < a; u++) s[u] = arguments[u + 2];
    r.children = s;
  }
  return { $$typeof: To, type: e.type, key: o, ref: l, props: r, _owner: i };
};
V.createContext = function(e) {
  return e = { $$typeof: Jm, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: qm, _context: e }, e.Consumer = e;
};
V.createElement = uf;
V.createFactory = function(e) {
  var t = uf.bind(null, e);
  return t.type = e, t;
};
V.createRef = function() {
  return { current: null };
};
V.forwardRef = function(e) {
  return { $$typeof: e0, render: e };
};
V.isValidElement = Ea;
V.lazy = function(e) {
  return { $$typeof: r0, _payload: { _status: -1, _result: e }, _init: s0 };
};
V.memo = function(e, t) {
  return { $$typeof: n0, type: e, compare: t === void 0 ? null : t };
};
V.startTransition = function(e) {
  var t = ll.transition;
  ll.transition = {};
  try {
    e();
  } finally {
    ll.transition = t;
  }
};
V.unstable_act = cf;
V.useCallback = function(e, t) {
  return Ae.current.useCallback(e, t);
};
V.useContext = function(e) {
  return Ae.current.useContext(e);
};
V.useDebugValue = function() {
};
V.useDeferredValue = function(e) {
  return Ae.current.useDeferredValue(e);
};
V.useEffect = function(e, t) {
  return Ae.current.useEffect(e, t);
};
V.useId = function() {
  return Ae.current.useId();
};
V.useImperativeHandle = function(e, t, n) {
  return Ae.current.useImperativeHandle(e, t, n);
};
V.useInsertionEffect = function(e, t) {
  return Ae.current.useInsertionEffect(e, t);
};
V.useLayoutEffect = function(e, t) {
  return Ae.current.useLayoutEffect(e, t);
};
V.useMemo = function(e, t) {
  return Ae.current.useMemo(e, t);
};
V.useReducer = function(e, t, n) {
  return Ae.current.useReducer(e, t, n);
};
V.useRef = function(e) {
  return Ae.current.useRef(e);
};
V.useState = function(e) {
  return Ae.current.useState(e);
};
V.useSyncExternalStore = function(e, t, n) {
  return Ae.current.useSyncExternalStore(e, t, n);
};
V.useTransition = function() {
  return Ae.current.useTransition();
};
V.version = "18.3.1";
tf.exports = V;
var C = tf.exports;
const At = /* @__PURE__ */ ef(C);
var df = { exports: {} }, at = {}, ff = { exports: {} }, pf = {};
(function(e) {
  function t($, M) {
    var L = $.length;
    $.push(M);
    e: for (; 0 < L; ) {
      var Q = L - 1 >>> 1, X = $[Q];
      if (0 < o(X, M)) $[Q] = M, $[L] = X, L = Q;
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
      e: for (var Q = 0, X = $.length, Pe = X >>> 1; Q < Pe; ) {
        var T = 2 * (Q + 1) - 1, Z = $[T], Y = T + 1, ee = $[Y];
        if (0 > o(Z, L)) Y < X && 0 > o(ee, Z) ? ($[Q] = ee, $[Y] = L, Q = Y) : ($[Q] = Z, $[T] = L, Q = T);
        else if (Y < X && 0 > o(ee, L)) $[Q] = ee, $[Y] = L, Q = Y;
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
    var l = performance;
    e.unstable_now = function() {
      return l.now();
    };
  } else {
    var i = Date, s = i.now();
    e.unstable_now = function() {
      return i.now() - s;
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
  function w($) {
    if (k = !1, m($), !y) if (n(a) !== null) y = !0, le(N);
    else {
      var M = n(u);
      M !== null && ke(w, M.startTime - $);
    }
  }
  function N($, M) {
    y = !1, k && (k = !1, f(x), x = -1), v = !0;
    var L = g;
    try {
      for (m(M), h = n(a); h !== null && (!(h.expirationTime > M) || $ && !G()); ) {
        var Q = h.callback;
        if (typeof Q == "function") {
          h.callback = null, g = h.priorityLevel;
          var X = Q(h.expirationTime <= M);
          M = e.unstable_now(), typeof X == "function" ? h.callback = X : h === n(a) && r(a), m(M);
        } else r(a);
        h = n(a);
      }
      if (h !== null) var Pe = !0;
      else {
        var T = n(u);
        T !== null && ke(w, T.startTime - M), Pe = !1;
      }
      return Pe;
    } finally {
      h = null, g = L, v = !1;
    }
  }
  var E = !1, j = null, x = -1, b = 5, z = -1;
  function G() {
    return !(e.unstable_now() - z < b);
  }
  function H() {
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
    c(H);
  };
  else if (typeof MessageChannel < "u") {
    var te = new MessageChannel(), ve = te.port2;
    te.port1.onmessage = H, F = function() {
      ve.postMessage(null);
    };
  } else F = function() {
    S(H, 0);
  };
  function le($) {
    j = $, E || (E = !0, F());
  }
  function ke($, M) {
    x = S(function() {
      $(e.unstable_now());
    }, M);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function($) {
    $.callback = null;
  }, e.unstable_continueExecution = function() {
    y || v || (y = !0, le(N));
  }, e.unstable_forceFrameRate = function($) {
    0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : b = 0 < $ ? Math.floor(1e3 / $) : 5;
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
    var Q = e.unstable_now();
    switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? Q + L : Q) : L = Q, $) {
      case 1:
        var X = -1;
        break;
      case 2:
        X = 250;
        break;
      case 5:
        X = 1073741823;
        break;
      case 4:
        X = 1e4;
        break;
      default:
        X = 5e3;
    }
    return X = L + X, $ = { id: p++, callback: M, priorityLevel: $, startTime: L, expirationTime: X, sortIndex: -1 }, L > Q ? ($.sortIndex = L, t(u, $), n(a) === null && $ === n(u) && (k ? (f(x), x = -1) : k = !0, ke(w, L - Q))) : ($.sortIndex = X, t(a, $), y || v || (y = !0, le(N))), $;
  }, e.unstable_shouldYield = G, e.unstable_wrapCallback = function($) {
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
})(pf);
ff.exports = pf;
var u0 = ff.exports;
var c0 = C, st = u0;
function _(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var hf = /* @__PURE__ */ new Set(), lo = {};
function Hn(e, t) {
  mr(e, t), mr(e + "Capture", t);
}
function mr(e, t) {
  for (lo[e] = t, e = 0; e < t.length; e++) hf.add(t[e]);
}
var Ht = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ys = Object.prototype.hasOwnProperty, d0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Uu = {}, Bu = {};
function f0(e) {
  return ys.call(Bu, e) ? !0 : ys.call(Uu, e) ? !1 : d0.test(e) ? Bu[e] = !0 : (Uu[e] = !0, !1);
}
function p0(e, t, n, r) {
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
function h0(e, t, n, r) {
  if (t === null || typeof t > "u" || p0(e, t, n, r)) return !0;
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
function Ue(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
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
var Na = /[\-:]([a-z])/g;
function $a(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Na,
    $a
  );
  $e[t] = new Ue(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Na, $a);
  $e[t] = new Ue(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Na, $a);
  $e[t] = new Ue(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  $e[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
$e.xlinkHref = new Ue("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  $e[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ta(e, t, n, r) {
  var o = $e.hasOwnProperty(t) ? $e[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (h0(t, n, o, r) && (n = null), r || o === null ? f0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Zt = c0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Mo = Symbol.for("react.element"), Xn = Symbol.for("react.portal"), Zn = Symbol.for("react.fragment"), ja = Symbol.for("react.strict_mode"), vs = Symbol.for("react.profiler"), mf = Symbol.for("react.provider"), gf = Symbol.for("react.context"), Pa = Symbol.for("react.forward_ref"), ws = Symbol.for("react.suspense"), xs = Symbol.for("react.suspense_list"), ba = Symbol.for("react.memo"), rn = Symbol.for("react.lazy"), yf = Symbol.for("react.offscreen"), Vu = Symbol.iterator;
function jr(e) {
  return e === null || typeof e != "object" ? null : (e = Vu && e[Vu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var he = Object.assign, Ri;
function Or(e) {
  if (Ri === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Ri = t && t[1] || "";
  }
  return `
` + Ri + e;
}
var zi = !1;
function Mi(e, t) {
  if (!e || zi) return "";
  zi = !0;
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
`), l = r.stack.split(`
`), i = o.length - 1, s = l.length - 1; 1 <= i && 0 <= s && o[i] !== l[s]; ) s--;
      for (; 1 <= i && 0 <= s; i--, s--) if (o[i] !== l[s]) {
        if (i !== 1 || s !== 1)
          do
            if (i--, s--, 0 > s || o[i] !== l[s]) {
              var a = `
` + o[i].replace(" at new ", " at ");
              return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    zi = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Or(e) : "";
}
function m0(e) {
  switch (e.tag) {
    case 5:
      return Or(e.type);
    case 16:
      return Or("Lazy");
    case 13:
      return Or("Suspense");
    case 19:
      return Or("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Mi(e.type, !1), e;
    case 11:
      return e = Mi(e.type.render, !1), e;
    case 1:
      return e = Mi(e.type, !0), e;
    default:
      return "";
  }
}
function ks(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Zn:
      return "Fragment";
    case Xn:
      return "Portal";
    case vs:
      return "Profiler";
    case ja:
      return "StrictMode";
    case ws:
      return "Suspense";
    case xs:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case gf:
      return (e.displayName || "Context") + ".Consumer";
    case mf:
      return (e._context.displayName || "Context") + ".Provider";
    case Pa:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case ba:
      return t = e.displayName || null, t !== null ? t : ks(e.type) || "Memo";
    case rn:
      t = e._payload, e = e._init;
      try {
        return ks(e(t));
      } catch {
      }
  }
  return null;
}
function g0(e) {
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
      return ks(t);
    case 8:
      return t === ja ? "StrictMode" : "Mode";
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
function xn(e) {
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
function vf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function y0(e) {
  var t = vf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var o = n.get, l = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return o.call(this);
    }, set: function(i) {
      r = "" + i, l.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Io(e) {
  e._valueTracker || (e._valueTracker = y0(e));
}
function wf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = vf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function $l(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ss(e, t) {
  var n = t.checked;
  return he({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Wu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = xn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function xf(e, t) {
  t = t.checked, t != null && Ta(e, "checked", t, !1);
}
function Cs(e, t) {
  xf(e, t);
  var n = xn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? _s(e, t.type, n) : t.hasOwnProperty("defaultValue") && _s(e, t.type, xn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Hu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function _s(e, t, n) {
  (t !== "number" || $l(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Ar = Array.isArray;
function ar(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + xn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function Es(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(_(91));
  return he({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Qu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(_(92));
      if (Ar(n)) {
        if (1 < n.length) throw Error(_(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: xn(n) };
}
function kf(e, t) {
  var n = xn(t.value), r = xn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Yu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Sf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ns(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? Sf(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Lo, Cf = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Lo = Lo || document.createElement("div"), Lo.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Lo.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function io(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Yr = {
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
}, v0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(Yr).forEach(function(e) {
  v0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Yr[t] = Yr[e];
  });
});
function _f(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Yr.hasOwnProperty(e) && Yr[e] ? ("" + t).trim() : t + "px";
}
function Ef(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = _f(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var w0 = he({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function $s(e, t) {
  if (t) {
    if (w0[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(_(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(_(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(_(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(_(62));
  }
}
function Ts(e, t) {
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
var js = null;
function Ra(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Ps = null, ur = null, cr = null;
function Ku(e) {
  if (e = bo(e)) {
    if (typeof Ps != "function") throw Error(_(280));
    var t = e.stateNode;
    t && (t = fi(t), Ps(e.stateNode, e.type, t));
  }
}
function Nf(e) {
  ur ? cr ? cr.push(e) : cr = [e] : ur = e;
}
function $f() {
  if (ur) {
    var e = ur, t = cr;
    if (cr = ur = null, Ku(e), t) for (e = 0; e < t.length; e++) Ku(t[e]);
  }
}
function Tf(e, t) {
  return e(t);
}
function jf() {
}
var Ii = !1;
function Pf(e, t, n) {
  if (Ii) return e(t, n);
  Ii = !0;
  try {
    return Tf(e, t, n);
  } finally {
    Ii = !1, (ur !== null || cr !== null) && (jf(), $f());
  }
}
function so(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = fi(n);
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
function x0(e, t, n, r, o, l, i, s, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var Kr = !1, Tl = null, jl = !1, Rs = null, k0 = { onError: function(e) {
  Kr = !0, Tl = e;
} };
function S0(e, t, n, r, o, l, i, s, a) {
  Kr = !1, Tl = null, x0.apply(k0, arguments);
}
function C0(e, t, n, r, o, l, i, s, a) {
  if (S0.apply(this, arguments), Kr) {
    if (Kr) {
      var u = Tl;
      Kr = !1, Tl = null;
    } else throw Error(_(198));
    jl || (jl = !0, Rs = u);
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
function _0(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Qn(e), t === null) throw Error(_(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var l = o.alternate;
    if (l === null) {
      if (r = o.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === l.child) {
      for (l = o.child; l; ) {
        if (l === n) return Gu(o), e;
        if (l === r) return Gu(o), t;
        l = l.sibling;
      }
      throw Error(_(188));
    }
    if (n.return !== r.return) n = o, r = l;
    else {
      for (var i = !1, s = o.child; s; ) {
        if (s === n) {
          i = !0, n = o, r = l;
          break;
        }
        if (s === r) {
          i = !0, r = o, n = l;
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = l.child; s; ) {
          if (s === n) {
            i = !0, n = l, r = o;
            break;
          }
          if (s === r) {
            i = !0, r = l, n = o;
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(_(189));
      }
    }
    if (n.alternate !== r) throw Error(_(190));
  }
  if (n.tag !== 3) throw Error(_(188));
  return n.stateNode.current === n ? e : t;
}
function Rf(e) {
  return e = _0(e), e !== null ? zf(e) : null;
}
function zf(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = zf(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Mf = st.unstable_scheduleCallback, Xu = st.unstable_cancelCallback, E0 = st.unstable_shouldYield, N0 = st.unstable_requestPaint, ge = st.unstable_now, $0 = st.unstable_getCurrentPriorityLevel, za = st.unstable_ImmediatePriority, If = st.unstable_UserBlockingPriority, Pl = st.unstable_NormalPriority, T0 = st.unstable_LowPriority, Lf = st.unstable_IdlePriority, ai = null, zt = null;
function j0(e) {
  if (zt && typeof zt.onCommitFiberRoot == "function") try {
    zt.onCommitFiberRoot(ai, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var St = Math.clz32 ? Math.clz32 : R0, P0 = Math.log, b0 = Math.LN2;
function R0(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (P0(e) / b0 | 0) | 0;
}
var Fo = 64, Do = 4194304;
function Ur(e) {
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
function bl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, l = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~o;
    s !== 0 ? r = Ur(s) : (l &= i, l !== 0 && (r = Ur(l)));
  } else i = n & ~o, i !== 0 ? r = Ur(i) : l !== 0 && (r = Ur(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, l = t & -t, o >= l || o === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - St(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function z0(e, t) {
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
function M0(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var i = 31 - St(l), s = 1 << i, a = o[i];
    a === -1 ? (!(s & n) || s & r) && (o[i] = z0(s, t)) : a <= t && (e.expiredLanes |= s), l &= ~s;
  }
}
function zs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Ff() {
  var e = Fo;
  return Fo <<= 1, !(Fo & 4194240) && (Fo = 64), e;
}
function Li(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function jo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - St(t), e[t] = n;
}
function I0(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - St(n), l = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~l;
  }
}
function Ma(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - St(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var q = 0;
function Df(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Of, Ia, Af, Uf, Bf, Ms = !1, Oo = [], fn = null, pn = null, hn = null, ao = /* @__PURE__ */ new Map(), uo = /* @__PURE__ */ new Map(), ln = [], L0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Zu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      fn = null;
      break;
    case "dragenter":
    case "dragleave":
      pn = null;
      break;
    case "mouseover":
    case "mouseout":
      hn = null;
      break;
    case "pointerover":
    case "pointerout":
      ao.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      uo.delete(t.pointerId);
  }
}
function br(e, t, n, r, o, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [o] }, t !== null && (t = bo(t), t !== null && Ia(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function F0(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return fn = br(fn, e, t, n, r, o), !0;
    case "dragenter":
      return pn = br(pn, e, t, n, r, o), !0;
    case "mouseover":
      return hn = br(hn, e, t, n, r, o), !0;
    case "pointerover":
      var l = o.pointerId;
      return ao.set(l, br(ao.get(l) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return l = o.pointerId, uo.set(l, br(uo.get(l) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Vf(e) {
  var t = Rn(e.target);
  if (t !== null) {
    var n = Qn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = bf(n), t !== null) {
          e.blockedOn = t, Bf(e.priority, function() {
            Af(n);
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
function il(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Is(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      js = r, n.target.dispatchEvent(r), js = null;
    } else return t = bo(n), t !== null && Ia(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function qu(e, t, n) {
  il(e) && n.delete(t);
}
function D0() {
  Ms = !1, fn !== null && il(fn) && (fn = null), pn !== null && il(pn) && (pn = null), hn !== null && il(hn) && (hn = null), ao.forEach(qu), uo.forEach(qu);
}
function Rr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ms || (Ms = !0, st.unstable_scheduleCallback(st.unstable_NormalPriority, D0)));
}
function co(e) {
  function t(o) {
    return Rr(o, e);
  }
  if (0 < Oo.length) {
    Rr(Oo[0], e);
    for (var n = 1; n < Oo.length; n++) {
      var r = Oo[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (fn !== null && Rr(fn, e), pn !== null && Rr(pn, e), hn !== null && Rr(hn, e), ao.forEach(t), uo.forEach(t), n = 0; n < ln.length; n++) r = ln[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < ln.length && (n = ln[0], n.blockedOn === null); ) Vf(n), n.blockedOn === null && ln.shift();
}
var dr = Zt.ReactCurrentBatchConfig, Rl = !0;
function O0(e, t, n, r) {
  var o = q, l = dr.transition;
  dr.transition = null;
  try {
    q = 1, La(e, t, n, r);
  } finally {
    q = o, dr.transition = l;
  }
}
function A0(e, t, n, r) {
  var o = q, l = dr.transition;
  dr.transition = null;
  try {
    q = 4, La(e, t, n, r);
  } finally {
    q = o, dr.transition = l;
  }
}
function La(e, t, n, r) {
  if (Rl) {
    var o = Is(e, t, n, r);
    if (o === null) Qi(e, t, r, zl, n), Zu(e, r);
    else if (F0(o, e, t, n, r)) r.stopPropagation();
    else if (Zu(e, r), t & 4 && -1 < L0.indexOf(e)) {
      for (; o !== null; ) {
        var l = bo(o);
        if (l !== null && Of(l), l = Is(e, t, n, r), l === null && Qi(e, t, r, zl, n), l === o) break;
        o = l;
      }
      o !== null && r.stopPropagation();
    } else Qi(e, t, r, null, n);
  }
}
var zl = null;
function Is(e, t, n, r) {
  if (zl = null, e = Ra(r), e = Rn(e), e !== null) if (t = Qn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = bf(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return zl = e, null;
}
function Wf(e) {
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
      switch ($0()) {
        case za:
          return 1;
        case If:
          return 4;
        case Pl:
        case T0:
          return 16;
        case Lf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var an = null, Fa = null, sl = null;
function Hf() {
  if (sl) return sl;
  var e, t = Fa, n = t.length, r, o = "value" in an ? an.value : an.textContent, l = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[l - r]; r++) ;
  return sl = o.slice(e, 1 < r ? 1 - r : void 0);
}
function al(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Ao() {
  return !0;
}
function Ju() {
  return !1;
}
function ut(e) {
  function t(n, r, o, l, i) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = l, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? Ao : Ju, this.isPropagationStopped = Ju, this;
  }
  return he(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ao);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ao);
  }, persist: function() {
  }, isPersistent: Ao }), t;
}
var _r = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Da = ut(_r), Po = he({}, _r, { view: 0, detail: 0 }), U0 = ut(Po), Fi, Di, zr, ui = he({}, Po, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Oa, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== zr && (zr && e.type === "mousemove" ? (Fi = e.screenX - zr.screenX, Di = e.screenY - zr.screenY) : Di = Fi = 0, zr = e), Fi);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Di;
} }), ec = ut(ui), B0 = he({}, ui, { dataTransfer: 0 }), V0 = ut(B0), W0 = he({}, Po, { relatedTarget: 0 }), Oi = ut(W0), H0 = he({}, _r, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Q0 = ut(H0), Y0 = he({}, _r, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), K0 = ut(Y0), G0 = he({}, _r, { data: 0 }), tc = ut(G0), X0 = {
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
}, Z0 = {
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
}, q0 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function J0(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = q0[e]) ? !!t[e] : !1;
}
function Oa() {
  return J0;
}
var eg = he({}, Po, { key: function(e) {
  if (e.key) {
    var t = X0[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = al(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Z0[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Oa, charCode: function(e) {
  return e.type === "keypress" ? al(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? al(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), tg = ut(eg), ng = he({}, ui, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), nc = ut(ng), rg = he({}, Po, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Oa }), og = ut(rg), lg = he({}, _r, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ig = ut(lg), sg = he({}, ui, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), ag = ut(sg), ug = [9, 13, 27, 32], Aa = Ht && "CompositionEvent" in window, Gr = null;
Ht && "documentMode" in document && (Gr = document.documentMode);
var cg = Ht && "TextEvent" in window && !Gr, Qf = Ht && (!Aa || Gr && 8 < Gr && 11 >= Gr), rc = " ", oc = !1;
function Yf(e, t) {
  switch (e) {
    case "keyup":
      return ug.indexOf(t.keyCode) !== -1;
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
function Kf(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var qn = !1;
function dg(e, t) {
  switch (e) {
    case "compositionend":
      return Kf(t);
    case "keypress":
      return t.which !== 32 ? null : (oc = !0, rc);
    case "textInput":
      return e = t.data, e === rc && oc ? null : e;
    default:
      return null;
  }
}
function fg(e, t) {
  if (qn) return e === "compositionend" || !Aa && Yf(e, t) ? (e = Hf(), sl = Fa = an = null, qn = !1, e) : null;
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
      return Qf && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var pg = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function lc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!pg[e.type] : t === "textarea";
}
function Gf(e, t, n, r) {
  Nf(r), t = Ml(t, "onChange"), 0 < t.length && (n = new Da("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Xr = null, fo = null;
function hg(e) {
  ip(e, 0);
}
function ci(e) {
  var t = tr(e);
  if (wf(t)) return e;
}
function mg(e, t) {
  if (e === "change") return t;
}
var Xf = !1;
if (Ht) {
  var Ai;
  if (Ht) {
    var Ui = "oninput" in document;
    if (!Ui) {
      var ic = document.createElement("div");
      ic.setAttribute("oninput", "return;"), Ui = typeof ic.oninput == "function";
    }
    Ai = Ui;
  } else Ai = !1;
  Xf = Ai && (!document.documentMode || 9 < document.documentMode);
}
function sc() {
  Xr && (Xr.detachEvent("onpropertychange", Zf), fo = Xr = null);
}
function Zf(e) {
  if (e.propertyName === "value" && ci(fo)) {
    var t = [];
    Gf(t, fo, e, Ra(e)), Pf(hg, t);
  }
}
function gg(e, t, n) {
  e === "focusin" ? (sc(), Xr = t, fo = n, Xr.attachEvent("onpropertychange", Zf)) : e === "focusout" && sc();
}
function yg(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return ci(fo);
}
function vg(e, t) {
  if (e === "click") return ci(t);
}
function wg(e, t) {
  if (e === "input" || e === "change") return ci(t);
}
function xg(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var _t = typeof Object.is == "function" ? Object.is : xg;
function po(e, t) {
  if (_t(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!ys.call(t, o) || !_t(e[o], t[o])) return !1;
  }
  return !0;
}
function ac(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function uc(e, t) {
  var n = ac(e);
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
    n = ac(n);
  }
}
function qf(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? qf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Jf() {
  for (var e = window, t = $l(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = $l(e.document);
  }
  return t;
}
function Ua(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function kg(e) {
  var t = Jf(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && qf(n.ownerDocument.documentElement, n)) {
    if (r !== null && Ua(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, l = Math.min(r.start, o);
        r = r.end === void 0 ? l : Math.min(r.end, o), !e.extend && l > r && (o = r, r = l, l = o), o = uc(n, l);
        var i = uc(
          n,
          r
        );
        o && i && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(o.node, o.offset), e.removeAllRanges(), l > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Sg = Ht && "documentMode" in document && 11 >= document.documentMode, Jn = null, Ls = null, Zr = null, Fs = !1;
function cc(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Fs || Jn == null || Jn !== $l(r) || (r = Jn, "selectionStart" in r && Ua(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Zr && po(Zr, r) || (Zr = r, r = Ml(Ls, "onSelect"), 0 < r.length && (t = new Da("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Jn)));
}
function Uo(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var er = { animationend: Uo("Animation", "AnimationEnd"), animationiteration: Uo("Animation", "AnimationIteration"), animationstart: Uo("Animation", "AnimationStart"), transitionend: Uo("Transition", "TransitionEnd") }, Bi = {}, ep = {};
Ht && (ep = document.createElement("div").style, "AnimationEvent" in window || (delete er.animationend.animation, delete er.animationiteration.animation, delete er.animationstart.animation), "TransitionEvent" in window || delete er.transitionend.transition);
function di(e) {
  if (Bi[e]) return Bi[e];
  if (!er[e]) return e;
  var t = er[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in ep) return Bi[e] = t[n];
  return e;
}
var tp = di("animationend"), np = di("animationiteration"), rp = di("animationstart"), op = di("transitionend"), lp = /* @__PURE__ */ new Map(), dc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Sn(e, t) {
  lp.set(e, t), Hn(t, [e]);
}
for (var Vi = 0; Vi < dc.length; Vi++) {
  var Wi = dc[Vi], Cg = Wi.toLowerCase(), _g = Wi[0].toUpperCase() + Wi.slice(1);
  Sn(Cg, "on" + _g);
}
Sn(tp, "onAnimationEnd");
Sn(np, "onAnimationIteration");
Sn(rp, "onAnimationStart");
Sn("dblclick", "onDoubleClick");
Sn("focusin", "onFocus");
Sn("focusout", "onBlur");
Sn(op, "onTransitionEnd");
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
var Br = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Eg = new Set("cancel close invalid load scroll toggle".split(" ").concat(Br));
function fc(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, C0(r, t, void 0, e), e.currentTarget = null;
}
function ip(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], a = s.instance, u = s.currentTarget;
        if (s = s.listener, a !== l && o.isPropagationStopped()) break e;
        fc(o, s, u), l = a;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], a = s.instance, u = s.currentTarget, s = s.listener, a !== l && o.isPropagationStopped()) break e;
        fc(o, s, u), l = a;
      }
    }
  }
  if (jl) throw e = Rs, jl = !1, Rs = null, e;
}
function se(e, t) {
  var n = t[Bs];
  n === void 0 && (n = t[Bs] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (sp(t, e, 2, !1), n.add(r));
}
function Hi(e, t, n) {
  var r = 0;
  t && (r |= 4), sp(n, e, r, t);
}
var Bo = "_reactListening" + Math.random().toString(36).slice(2);
function ho(e) {
  if (!e[Bo]) {
    e[Bo] = !0, hf.forEach(function(n) {
      n !== "selectionchange" && (Eg.has(n) || Hi(n, !1, e), Hi(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Bo] || (t[Bo] = !0, Hi("selectionchange", !1, t));
  }
}
function sp(e, t, n, r) {
  switch (Wf(t)) {
    case 1:
      var o = O0;
      break;
    case 4:
      o = A0;
      break;
    default:
      o = La;
  }
  n = o.bind(null, t, n, e), o = void 0, !bs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Qi(e, t, n, r, o) {
  var l = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === o || s.nodeType === 8 && s.parentNode === o) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var a = i.tag;
        if ((a === 3 || a === 4) && (a = i.stateNode.containerInfo, a === o || a.nodeType === 8 && a.parentNode === o)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = Rn(s), i === null) return;
        if (a = i.tag, a === 5 || a === 6) {
          r = l = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  Pf(function() {
    var u = l, p = Ra(n), h = [];
    e: {
      var g = lp.get(e);
      if (g !== void 0) {
        var v = Da, y = e;
        switch (e) {
          case "keypress":
            if (al(n) === 0) break e;
          case "keydown":
          case "keyup":
            v = tg;
            break;
          case "focusin":
            y = "focus", v = Oi;
            break;
          case "focusout":
            y = "blur", v = Oi;
            break;
          case "beforeblur":
          case "afterblur":
            v = Oi;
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
            v = ec;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            v = V0;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            v = og;
            break;
          case tp:
          case np:
          case rp:
            v = Q0;
            break;
          case op:
            v = ig;
            break;
          case "scroll":
            v = U0;
            break;
          case "wheel":
            v = ag;
            break;
          case "copy":
          case "cut":
          case "paste":
            v = K0;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            v = nc;
        }
        var k = (t & 4) !== 0, S = !k && e === "scroll", f = k ? g !== null ? g + "Capture" : null : g;
        k = [];
        for (var c = u, m; c !== null; ) {
          m = c;
          var w = m.stateNode;
          if (m.tag === 5 && w !== null && (m = w, f !== null && (w = so(c, f), w != null && k.push(mo(c, w, m)))), S) break;
          c = c.return;
        }
        0 < k.length && (g = new v(g, y, null, n, p), h.push({ event: g, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (g = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", g && n !== js && (y = n.relatedTarget || n.fromElement) && (Rn(y) || y[Qt])) break e;
        if ((v || g) && (g = p.window === p ? p : (g = p.ownerDocument) ? g.defaultView || g.parentWindow : window, v ? (y = n.relatedTarget || n.toElement, v = u, y = y ? Rn(y) : null, y !== null && (S = Qn(y), y !== S || y.tag !== 5 && y.tag !== 6) && (y = null)) : (v = null, y = u), v !== y)) {
          if (k = ec, w = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (k = nc, w = "onPointerLeave", f = "onPointerEnter", c = "pointer"), S = v == null ? g : tr(v), m = y == null ? g : tr(y), g = new k(w, c + "leave", v, n, p), g.target = S, g.relatedTarget = m, w = null, Rn(p) === u && (k = new k(f, c + "enter", y, n, p), k.target = m, k.relatedTarget = S, w = k), S = w, v && y) t: {
            for (k = v, f = y, c = 0, m = k; m; m = Kn(m)) c++;
            for (m = 0, w = f; w; w = Kn(w)) m++;
            for (; 0 < c - m; ) k = Kn(k), c--;
            for (; 0 < m - c; ) f = Kn(f), m--;
            for (; c--; ) {
              if (k === f || f !== null && k === f.alternate) break t;
              k = Kn(k), f = Kn(f);
            }
            k = null;
          }
          else k = null;
          v !== null && pc(h, g, v, k, !1), y !== null && S !== null && pc(h, S, y, k, !0);
        }
      }
      e: {
        if (g = u ? tr(u) : window, v = g.nodeName && g.nodeName.toLowerCase(), v === "select" || v === "input" && g.type === "file") var N = mg;
        else if (lc(g)) if (Xf) N = wg;
        else {
          N = yg;
          var E = gg;
        }
        else (v = g.nodeName) && v.toLowerCase() === "input" && (g.type === "checkbox" || g.type === "radio") && (N = vg);
        if (N && (N = N(e, u))) {
          Gf(h, N, n, p);
          break e;
        }
        E && E(e, g, u), e === "focusout" && (E = g._wrapperState) && E.controlled && g.type === "number" && _s(g, "number", g.value);
      }
      switch (E = u ? tr(u) : window, e) {
        case "focusin":
          (lc(E) || E.contentEditable === "true") && (Jn = E, Ls = u, Zr = null);
          break;
        case "focusout":
          Zr = Ls = Jn = null;
          break;
        case "mousedown":
          Fs = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Fs = !1, cc(h, n, p);
          break;
        case "selectionchange":
          if (Sg) break;
        case "keydown":
        case "keyup":
          cc(h, n, p);
      }
      var j;
      if (Aa) e: {
        switch (e) {
          case "compositionstart":
            var x = "onCompositionStart";
            break e;
          case "compositionend":
            x = "onCompositionEnd";
            break e;
          case "compositionupdate":
            x = "onCompositionUpdate";
            break e;
        }
        x = void 0;
      }
      else qn ? Yf(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
      x && (Qf && n.locale !== "ko" && (qn || x !== "onCompositionStart" ? x === "onCompositionEnd" && qn && (j = Hf()) : (an = p, Fa = "value" in an ? an.value : an.textContent, qn = !0)), E = Ml(u, x), 0 < E.length && (x = new tc(x, e, null, n, p), h.push({ event: x, listeners: E }), j ? x.data = j : (j = Kf(n), j !== null && (x.data = j)))), (j = cg ? dg(e, n) : fg(e, n)) && (u = Ml(u, "onBeforeInput"), 0 < u.length && (p = new tc("onBeforeInput", "beforeinput", null, n, p), h.push({ event: p, listeners: u }), p.data = j));
    }
    ip(h, t);
  });
}
function mo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ml(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, l = o.stateNode;
    o.tag === 5 && l !== null && (o = l, l = so(e, n), l != null && r.unshift(mo(e, l, o)), l = so(e, t), l != null && r.push(mo(e, l, o))), e = e.return;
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
function pc(e, t, n, r, o) {
  for (var l = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, a = s.alternate, u = s.stateNode;
    if (a !== null && a === r) break;
    s.tag === 5 && u !== null && (s = u, o ? (a = so(n, l), a != null && i.unshift(mo(n, a, s))) : o || (a = so(n, l), a != null && i.push(mo(n, a, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Ng = /\r\n?/g, $g = /\u0000|\uFFFD/g;
function hc(e) {
  return (typeof e == "string" ? e : "" + e).replace(Ng, `
`).replace($g, "");
}
function Vo(e, t, n) {
  if (t = hc(t), hc(e) !== t && n) throw Error(_(425));
}
function Il() {
}
var Ds = null, Os = null;
function As(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Us = typeof setTimeout == "function" ? setTimeout : void 0, Tg = typeof clearTimeout == "function" ? clearTimeout : void 0, mc = typeof Promise == "function" ? Promise : void 0, jg = typeof queueMicrotask == "function" ? queueMicrotask : typeof mc < "u" ? function(e) {
  return mc.resolve(null).then(e).catch(Pg);
} : Us;
function Pg(e) {
  setTimeout(function() {
    throw e;
  });
}
function Yi(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), co(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  co(t);
}
function mn(e) {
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
function gc(e) {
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
var Er = Math.random().toString(36).slice(2), Rt = "__reactFiber$" + Er, go = "__reactProps$" + Er, Qt = "__reactContainer$" + Er, Bs = "__reactEvents$" + Er, bg = "__reactListeners$" + Er, Rg = "__reactHandles$" + Er;
function Rn(e) {
  var t = e[Rt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Qt] || n[Rt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = gc(e); e !== null; ) {
        if (n = e[Rt]) return n;
        e = gc(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function bo(e) {
  return e = e[Rt] || e[Qt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function tr(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(_(33));
}
function fi(e) {
  return e[go] || null;
}
var Vs = [], nr = -1;
function Cn(e) {
  return { current: e };
}
function ue(e) {
  0 > nr || (e.current = Vs[nr], Vs[nr] = null, nr--);
}
function oe(e, t) {
  nr++, Vs[nr] = e.current, e.current = t;
}
var kn = {}, Le = Cn(kn), Ke = Cn(!1), An = kn;
function gr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return kn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, l;
  for (l in n) o[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Ge(e) {
  return e = e.childContextTypes, e != null;
}
function Ll() {
  ue(Ke), ue(Le);
}
function yc(e, t, n) {
  if (Le.current !== kn) throw Error(_(168));
  oe(Le, t), oe(Ke, n);
}
function ap(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(_(108, g0(e) || "Unknown", o));
  return he({}, n, r);
}
function Fl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || kn, An = Le.current, oe(Le, e), oe(Ke, Ke.current), !0;
}
function vc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(_(169));
  n ? (e = ap(e, t, An), r.__reactInternalMemoizedMergedChildContext = e, ue(Ke), ue(Le), oe(Le, e)) : ue(Ke), oe(Ke, n);
}
var Ut = null, pi = !1, Ki = !1;
function up(e) {
  Ut === null ? Ut = [e] : Ut.push(e);
}
function zg(e) {
  pi = !0, up(e);
}
function _n() {
  if (!Ki && Ut !== null) {
    Ki = !0;
    var e = 0, t = q;
    try {
      var n = Ut;
      for (q = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ut = null, pi = !1;
    } catch (o) {
      throw Ut !== null && (Ut = Ut.slice(e + 1)), Mf(za, _n), o;
    } finally {
      q = t, Ki = !1;
    }
  }
  return null;
}
var rr = [], or = 0, Dl = null, Ol = 0, ct = [], dt = 0, Un = null, Bt = 1, Vt = "";
function $n(e, t) {
  rr[or++] = Ol, rr[or++] = Dl, Dl = e, Ol = t;
}
function cp(e, t, n) {
  ct[dt++] = Bt, ct[dt++] = Vt, ct[dt++] = Un, Un = e;
  var r = Bt;
  e = Vt;
  var o = 32 - St(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - St(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, Bt = 1 << 32 - St(t) + o | n << o | r, Vt = l + e;
  } else Bt = 1 << l | n << o | r, Vt = e;
}
function Ba(e) {
  e.return !== null && ($n(e, 1), cp(e, 1, 0));
}
function Va(e) {
  for (; e === Dl; ) Dl = rr[--or], rr[or] = null, Ol = rr[--or], rr[or] = null;
  for (; e === Un; ) Un = ct[--dt], ct[dt] = null, Vt = ct[--dt], ct[dt] = null, Bt = ct[--dt], ct[dt] = null;
}
var it = null, lt = null, de = !1, xt = null;
function dp(e, t) {
  var n = ft(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function wc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, it = e, lt = mn(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, it = e, lt = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Un !== null ? { id: Bt, overflow: Vt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = ft(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, it = e, lt = null, !0) : !1;
    default:
      return !1;
  }
}
function Ws(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Hs(e) {
  if (de) {
    var t = lt;
    if (t) {
      var n = t;
      if (!wc(e, t)) {
        if (Ws(e)) throw Error(_(418));
        t = mn(n.nextSibling);
        var r = it;
        t && wc(e, t) ? dp(r, n) : (e.flags = e.flags & -4097 | 2, de = !1, it = e);
      }
    } else {
      if (Ws(e)) throw Error(_(418));
      e.flags = e.flags & -4097 | 2, de = !1, it = e;
    }
  }
}
function xc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  it = e;
}
function Wo(e) {
  if (e !== it) return !1;
  if (!de) return xc(e), de = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !As(e.type, e.memoizedProps)), t && (t = lt)) {
    if (Ws(e)) throw fp(), Error(_(418));
    for (; t; ) dp(e, t), t = mn(t.nextSibling);
  }
  if (xc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(_(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              lt = mn(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      lt = null;
    }
  } else lt = it ? mn(e.stateNode.nextSibling) : null;
  return !0;
}
function fp() {
  for (var e = lt; e; ) e = mn(e.nextSibling);
}
function yr() {
  lt = it = null, de = !1;
}
function Wa(e) {
  xt === null ? xt = [e] : xt.push(e);
}
var Mg = Zt.ReactCurrentBatchConfig;
function Mr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(_(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(_(147, e));
      var o = r, l = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(i) {
        var s = o.refs;
        i === null ? delete s[l] : s[l] = i;
      }, t._stringRef = l, t);
    }
    if (typeof e != "string") throw Error(_(284));
    if (!n._owner) throw Error(_(290, e));
  }
  return e;
}
function Ho(e, t) {
  throw e = Object.prototype.toString.call(t), Error(_(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function kc(e) {
  var t = e._init;
  return t(e._payload);
}
function pp(e) {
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
    return f = wn(f, c), f.index = 0, f.sibling = null, f;
  }
  function l(f, c, m) {
    return f.index = m, e ? (m = f.alternate, m !== null ? (m = m.index, m < c ? (f.flags |= 2, c) : m) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, m, w) {
    return c === null || c.tag !== 6 ? (c = ts(m, f.mode, w), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function a(f, c, m, w) {
    var N = m.type;
    return N === Zn ? p(f, c, m.props.children, w, m.key) : c !== null && (c.elementType === N || typeof N == "object" && N !== null && N.$$typeof === rn && kc(N) === c.type) ? (w = o(c, m.props), w.ref = Mr(f, c, m), w.return = f, w) : (w = ml(m.type, m.key, m.props, null, f.mode, w), w.ref = Mr(f, c, m), w.return = f, w);
  }
  function u(f, c, m, w) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = ns(m, f.mode, w), c.return = f, c) : (c = o(c, m.children || []), c.return = f, c);
  }
  function p(f, c, m, w, N) {
    return c === null || c.tag !== 7 ? (c = On(m, f.mode, w, N), c.return = f, c) : (c = o(c, m), c.return = f, c);
  }
  function h(f, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = ts("" + c, f.mode, m), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Mo:
          return m = ml(c.type, c.key, c.props, null, f.mode, m), m.ref = Mr(f, null, c), m.return = f, m;
        case Xn:
          return c = ns(c, f.mode, m), c.return = f, c;
        case rn:
          var w = c._init;
          return h(f, w(c._payload), m);
      }
      if (Ar(c) || jr(c)) return c = On(c, f.mode, m, null), c.return = f, c;
      Ho(f, c);
    }
    return null;
  }
  function g(f, c, m, w) {
    var N = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return N !== null ? null : s(f, c, "" + m, w);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Mo:
          return m.key === N ? a(f, c, m, w) : null;
        case Xn:
          return m.key === N ? u(f, c, m, w) : null;
        case rn:
          return N = m._init, g(
            f,
            c,
            N(m._payload),
            w
          );
      }
      if (Ar(m) || jr(m)) return N !== null ? null : p(f, c, m, w, null);
      Ho(f, m);
    }
    return null;
  }
  function v(f, c, m, w, N) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(m) || null, s(c, f, "" + w, N);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Mo:
          return f = f.get(w.key === null ? m : w.key) || null, a(c, f, w, N);
        case Xn:
          return f = f.get(w.key === null ? m : w.key) || null, u(c, f, w, N);
        case rn:
          var E = w._init;
          return v(f, c, m, E(w._payload), N);
      }
      if (Ar(w) || jr(w)) return f = f.get(m) || null, p(c, f, w, N, null);
      Ho(c, w);
    }
    return null;
  }
  function y(f, c, m, w) {
    for (var N = null, E = null, j = c, x = c = 0, b = null; j !== null && x < m.length; x++) {
      j.index > x ? (b = j, j = null) : b = j.sibling;
      var z = g(f, j, m[x], w);
      if (z === null) {
        j === null && (j = b);
        break;
      }
      e && j && z.alternate === null && t(f, j), c = l(z, c, x), E === null ? N = z : E.sibling = z, E = z, j = b;
    }
    if (x === m.length) return n(f, j), de && $n(f, x), N;
    if (j === null) {
      for (; x < m.length; x++) j = h(f, m[x], w), j !== null && (c = l(j, c, x), E === null ? N = j : E.sibling = j, E = j);
      return de && $n(f, x), N;
    }
    for (j = r(f, j); x < m.length; x++) b = v(j, f, x, m[x], w), b !== null && (e && b.alternate !== null && j.delete(b.key === null ? x : b.key), c = l(b, c, x), E === null ? N = b : E.sibling = b, E = b);
    return e && j.forEach(function(G) {
      return t(f, G);
    }), de && $n(f, x), N;
  }
  function k(f, c, m, w) {
    var N = jr(m);
    if (typeof N != "function") throw Error(_(150));
    if (m = N.call(m), m == null) throw Error(_(151));
    for (var E = N = null, j = c, x = c = 0, b = null, z = m.next(); j !== null && !z.done; x++, z = m.next()) {
      j.index > x ? (b = j, j = null) : b = j.sibling;
      var G = g(f, j, z.value, w);
      if (G === null) {
        j === null && (j = b);
        break;
      }
      e && j && G.alternate === null && t(f, j), c = l(G, c, x), E === null ? N = G : E.sibling = G, E = G, j = b;
    }
    if (z.done) return n(
      f,
      j
    ), de && $n(f, x), N;
    if (j === null) {
      for (; !z.done; x++, z = m.next()) z = h(f, z.value, w), z !== null && (c = l(z, c, x), E === null ? N = z : E.sibling = z, E = z);
      return de && $n(f, x), N;
    }
    for (j = r(f, j); !z.done; x++, z = m.next()) z = v(j, f, x, z.value, w), z !== null && (e && z.alternate !== null && j.delete(z.key === null ? x : z.key), c = l(z, c, x), E === null ? N = z : E.sibling = z, E = z);
    return e && j.forEach(function(H) {
      return t(f, H);
    }), de && $n(f, x), N;
  }
  function S(f, c, m, w) {
    if (typeof m == "object" && m !== null && m.type === Zn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Mo:
          e: {
            for (var N = m.key, E = c; E !== null; ) {
              if (E.key === N) {
                if (N = m.type, N === Zn) {
                  if (E.tag === 7) {
                    n(f, E.sibling), c = o(E, m.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (E.elementType === N || typeof N == "object" && N !== null && N.$$typeof === rn && kc(N) === E.type) {
                  n(f, E.sibling), c = o(E, m.props), c.ref = Mr(f, E, m), c.return = f, f = c;
                  break e;
                }
                n(f, E);
                break;
              } else t(f, E);
              E = E.sibling;
            }
            m.type === Zn ? (c = On(m.props.children, f.mode, w, m.key), c.return = f, f = c) : (w = ml(m.type, m.key, m.props, null, f.mode, w), w.ref = Mr(f, c, m), w.return = f, f = w);
          }
          return i(f);
        case Xn:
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
            c = ns(m, f.mode, w), c.return = f, f = c;
          }
          return i(f);
        case rn:
          return E = m._init, S(f, c, E(m._payload), w);
      }
      if (Ar(m)) return y(f, c, m, w);
      if (jr(m)) return k(f, c, m, w);
      Ho(f, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, m), c.return = f, f = c) : (n(f, c), c = ts(m, f.mode, w), c.return = f, f = c), i(f)) : n(f, c);
  }
  return S;
}
var vr = pp(!0), hp = pp(!1), Al = Cn(null), Ul = null, lr = null, Ha = null;
function Qa() {
  Ha = lr = Ul = null;
}
function Ya(e) {
  var t = Al.current;
  ue(Al), e._currentValue = t;
}
function Qs(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function fr(e, t) {
  Ul = e, Ha = lr = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ye = !0), e.firstContext = null);
}
function ht(e) {
  var t = e._currentValue;
  if (Ha !== e) if (e = { context: e, memoizedValue: t, next: null }, lr === null) {
    if (Ul === null) throw Error(_(308));
    lr = e, Ul.dependencies = { lanes: 0, firstContext: e };
  } else lr = lr.next = e;
  return t;
}
var zn = null;
function Ka(e) {
  zn === null ? zn = [e] : zn.push(e);
}
function mp(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, Ka(t)) : (n.next = o.next, o.next = n), t.interleaved = n, Yt(e, r);
}
function Yt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var on = !1;
function Ga(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function gp(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Wt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function gn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, K & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, Yt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, Ka(r)) : (t.next = o.next, o.next = t), r.interleaved = t, Yt(e, n);
}
function ul(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ma(e, n);
  }
}
function Sc(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var o = null, l = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        l === null ? o = l = i : l = l.next = i, n = n.next;
      } while (n !== null);
      l === null ? o = l = t : l = l.next = t;
    } else o = l = t;
    n = { baseState: r.baseState, firstBaseUpdate: o, lastBaseUpdate: l, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Bl(e, t, n, r) {
  var o = e.updateQueue;
  on = !1;
  var l = o.firstBaseUpdate, i = o.lastBaseUpdate, s = o.shared.pending;
  if (s !== null) {
    o.shared.pending = null;
    var a = s, u = a.next;
    a.next = null, i === null ? l = u : i.next = u, i = a;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, s = p.lastBaseUpdate, s !== i && (s === null ? p.firstBaseUpdate = u : s.next = u, p.lastBaseUpdate = a));
  }
  if (l !== null) {
    var h = o.baseState;
    i = 0, p = u = a = null, s = l;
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
              on = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, g = o.effects, g === null ? o.effects = [s] : g.push(s));
      } else v = { eventTime: v, lane: g, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, p === null ? (u = p = v, a = h) : p = p.next = v, i |= g;
      if (s = s.next, s === null) {
        if (s = o.shared.pending, s === null) break;
        g = s, s = g.next, g.next = null, o.lastBaseUpdate = g, o.shared.pending = null;
      }
    } while (!0);
    if (p === null && (a = h), o.baseState = a, o.firstBaseUpdate = u, o.lastBaseUpdate = p, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        i |= o.lane, o = o.next;
      while (o !== t);
    } else l === null && (o.shared.lanes = 0);
    Vn |= i, e.lanes = i, e.memoizedState = h;
  }
}
function Cc(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(_(191, o));
      o.call(r);
    }
  }
}
var Ro = {}, Mt = Cn(Ro), yo = Cn(Ro), vo = Cn(Ro);
function Mn(e) {
  if (e === Ro) throw Error(_(174));
  return e;
}
function Xa(e, t) {
  switch (oe(vo, t), oe(yo, e), oe(Mt, Ro), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ns(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ns(t, e);
  }
  ue(Mt), oe(Mt, t);
}
function wr() {
  ue(Mt), ue(yo), ue(vo);
}
function yp(e) {
  Mn(vo.current);
  var t = Mn(Mt.current), n = Ns(t, e.type);
  t !== n && (oe(yo, e), oe(Mt, n));
}
function Za(e) {
  yo.current === e && (ue(Mt), ue(yo));
}
var fe = Cn(0);
function Vl(e) {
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
var Gi = [];
function qa() {
  for (var e = 0; e < Gi.length; e++) Gi[e]._workInProgressVersionPrimary = null;
  Gi.length = 0;
}
var cl = Zt.ReactCurrentDispatcher, Xi = Zt.ReactCurrentBatchConfig, Bn = 0, pe = null, we = null, Se = null, Wl = !1, qr = !1, wo = 0, Ig = 0;
function ze() {
  throw Error(_(321));
}
function Ja(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!_t(e[n], t[n])) return !1;
  return !0;
}
function eu(e, t, n, r, o, l) {
  if (Bn = l, pe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, cl.current = e === null || e.memoizedState === null ? Og : Ag, e = n(r, o), qr) {
    l = 0;
    do {
      if (qr = !1, wo = 0, 25 <= l) throw Error(_(301));
      l += 1, Se = we = null, t.updateQueue = null, cl.current = Ug, e = n(r, o);
    } while (qr);
  }
  if (cl.current = Hl, t = we !== null && we.next !== null, Bn = 0, Se = we = pe = null, Wl = !1, t) throw Error(_(300));
  return e;
}
function tu() {
  var e = wo !== 0;
  return wo = 0, e;
}
function bt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return Se === null ? pe.memoizedState = Se = e : Se = Se.next = e, Se;
}
function mt() {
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
function xo(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Zi(e) {
  var t = mt(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = we, o = r.baseQueue, l = n.pending;
  if (l !== null) {
    if (o !== null) {
      var i = o.next;
      o.next = l.next, l.next = i;
    }
    r.baseQueue = o = l, n.pending = null;
  }
  if (o !== null) {
    l = o.next, r = r.baseState;
    var s = i = null, a = null, u = l;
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
        a === null ? (s = a = h, i = r) : a = a.next = h, pe.lanes |= p, Vn |= p;
      }
      u = u.next;
    } while (u !== null && u !== l);
    a === null ? i = r : a.next = s, _t(r, t.memoizedState) || (Ye = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      l = o.lane, pe.lanes |= l, Vn |= l, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function qi(e) {
  var t = mt(), n = t.queue;
  if (n === null) throw Error(_(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, l = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var i = o = o.next;
    do
      l = e(l, i.action), i = i.next;
    while (i !== o);
    _t(l, t.memoizedState) || (Ye = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function vp() {
}
function wp(e, t) {
  var n = pe, r = mt(), o = t(), l = !_t(r.memoizedState, o);
  if (l && (r.memoizedState = o, Ye = !0), r = r.queue, nu(Sp.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || Se !== null && Se.memoizedState.tag & 1) {
    if (n.flags |= 2048, ko(9, kp.bind(null, n, r, o, t), void 0, null), Ce === null) throw Error(_(349));
    Bn & 30 || xp(n, t, o);
  }
  return o;
}
function xp(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = pe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, pe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function kp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Cp(t) && _p(e);
}
function Sp(e, t, n) {
  return n(function() {
    Cp(t) && _p(e);
  });
}
function Cp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !_t(e, n);
  } catch {
    return !0;
  }
}
function _p(e) {
  var t = Yt(e, 1);
  t !== null && Ct(t, e, 1, -1);
}
function _c(e) {
  var t = bt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: xo, lastRenderedState: e }, t.queue = e, e = e.dispatch = Dg.bind(null, pe, e), [t.memoizedState, e];
}
function ko(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = pe.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, pe.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Ep() {
  return mt().memoizedState;
}
function dl(e, t, n, r) {
  var o = bt();
  pe.flags |= e, o.memoizedState = ko(1 | t, n, void 0, r === void 0 ? null : r);
}
function hi(e, t, n, r) {
  var o = mt();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (we !== null) {
    var i = we.memoizedState;
    if (l = i.destroy, r !== null && Ja(r, i.deps)) {
      o.memoizedState = ko(t, n, l, r);
      return;
    }
  }
  pe.flags |= e, o.memoizedState = ko(1 | t, n, l, r);
}
function Ec(e, t) {
  return dl(8390656, 8, e, t);
}
function nu(e, t) {
  return hi(2048, 8, e, t);
}
function Np(e, t) {
  return hi(4, 2, e, t);
}
function $p(e, t) {
  return hi(4, 4, e, t);
}
function Tp(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function jp(e, t, n) {
  return n = n != null ? n.concat([e]) : null, hi(4, 4, Tp.bind(null, t, e), n);
}
function ru() {
}
function Pp(e, t) {
  var n = mt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ja(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function bp(e, t) {
  var n = mt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ja(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Rp(e, t, n) {
  return Bn & 21 ? (_t(n, t) || (n = Ff(), pe.lanes |= n, Vn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ye = !0), e.memoizedState = n);
}
function Lg(e, t) {
  var n = q;
  q = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Xi.transition;
  Xi.transition = {};
  try {
    e(!1), t();
  } finally {
    q = n, Xi.transition = r;
  }
}
function zp() {
  return mt().memoizedState;
}
function Fg(e, t, n) {
  var r = vn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Mp(e)) Ip(t, n);
  else if (n = mp(e, t, n, r), n !== null) {
    var o = Oe();
    Ct(n, e, r, o), Lp(n, t, r);
  }
}
function Dg(e, t, n) {
  var r = vn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Mp(e)) Ip(t, o);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var i = t.lastRenderedState, s = l(i, n);
      if (o.hasEagerState = !0, o.eagerState = s, _t(s, i)) {
        var a = t.interleaved;
        a === null ? (o.next = o, Ka(t)) : (o.next = a.next, a.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = mp(e, t, o, r), n !== null && (o = Oe(), Ct(n, e, r, o), Lp(n, t, r));
  }
}
function Mp(e) {
  var t = e.alternate;
  return e === pe || t !== null && t === pe;
}
function Ip(e, t) {
  qr = Wl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Lp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Ma(e, n);
  }
}
var Hl = { readContext: ht, useCallback: ze, useContext: ze, useEffect: ze, useImperativeHandle: ze, useInsertionEffect: ze, useLayoutEffect: ze, useMemo: ze, useReducer: ze, useRef: ze, useState: ze, useDebugValue: ze, useDeferredValue: ze, useTransition: ze, useMutableSource: ze, useSyncExternalStore: ze, useId: ze, unstable_isNewReconciler: !1 }, Og = { readContext: ht, useCallback: function(e, t) {
  return bt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ht, useEffect: Ec, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, dl(
    4194308,
    4,
    Tp.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return dl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return dl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = bt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = bt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Fg.bind(null, pe, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = bt();
  return e = { current: e }, t.memoizedState = e;
}, useState: _c, useDebugValue: ru, useDeferredValue: function(e) {
  return bt().memoizedState = e;
}, useTransition: function() {
  var e = _c(!1), t = e[0];
  return e = Lg.bind(null, e[1]), bt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = pe, o = bt();
  if (de) {
    if (n === void 0) throw Error(_(407));
    n = n();
  } else {
    if (n = t(), Ce === null) throw Error(_(349));
    Bn & 30 || xp(r, t, n);
  }
  o.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return o.queue = l, Ec(Sp.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, ko(9, kp.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = bt(), t = Ce.identifierPrefix;
  if (de) {
    var n = Vt, r = Bt;
    n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = wo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = Ig++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Ag = {
  readContext: ht,
  useCallback: Pp,
  useContext: ht,
  useEffect: nu,
  useImperativeHandle: jp,
  useInsertionEffect: Np,
  useLayoutEffect: $p,
  useMemo: bp,
  useReducer: Zi,
  useRef: Ep,
  useState: function() {
    return Zi(xo);
  },
  useDebugValue: ru,
  useDeferredValue: function(e) {
    var t = mt();
    return Rp(t, we.memoizedState, e);
  },
  useTransition: function() {
    var e = Zi(xo)[0], t = mt().memoizedState;
    return [e, t];
  },
  useMutableSource: vp,
  useSyncExternalStore: wp,
  useId: zp,
  unstable_isNewReconciler: !1
}, Ug = { readContext: ht, useCallback: Pp, useContext: ht, useEffect: nu, useImperativeHandle: jp, useInsertionEffect: Np, useLayoutEffect: $p, useMemo: bp, useReducer: qi, useRef: Ep, useState: function() {
  return qi(xo);
}, useDebugValue: ru, useDeferredValue: function(e) {
  var t = mt();
  return we === null ? t.memoizedState = e : Rp(t, we.memoizedState, e);
}, useTransition: function() {
  var e = qi(xo)[0], t = mt().memoizedState;
  return [e, t];
}, useMutableSource: vp, useSyncExternalStore: wp, useId: zp, unstable_isNewReconciler: !1 };
function vt(e, t) {
  if (e && e.defaultProps) {
    t = he({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ys(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : he({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var mi = { isMounted: function(e) {
  return (e = e._reactInternals) ? Qn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Oe(), o = vn(e), l = Wt(r, o);
  l.payload = t, n != null && (l.callback = n), t = gn(e, l, o), t !== null && (Ct(t, e, o, r), ul(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Oe(), o = vn(e), l = Wt(r, o);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = gn(e, l, o), t !== null && (Ct(t, e, o, r), ul(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Oe(), r = vn(e), o = Wt(n, r);
  o.tag = 2, t != null && (o.callback = t), t = gn(e, o, r), t !== null && (Ct(t, e, r, n), ul(t, e, r));
} };
function Nc(e, t, n, r, o, l, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, i) : t.prototype && t.prototype.isPureReactComponent ? !po(n, r) || !po(o, l) : !0;
}
function Fp(e, t, n) {
  var r = !1, o = kn, l = t.contextType;
  return typeof l == "object" && l !== null ? l = ht(l) : (o = Ge(t) ? An : Le.current, r = t.contextTypes, l = (r = r != null) ? gr(e, o) : kn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = mi, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function $c(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && mi.enqueueReplaceState(t, t.state, null);
}
function Ks(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Ga(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? o.context = ht(l) : (l = Ge(t) ? An : Le.current, o.context = gr(e, l)), o.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Ys(e, t, l, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && mi.enqueueReplaceState(o, o.state, null), Bl(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function xr(e, t) {
  try {
    var n = "", r = t;
    do
      n += m0(r), r = r.return;
    while (r);
    var o = n;
  } catch (l) {
    o = `
Error generating stack: ` + l.message + `
` + l.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Ji(e, t, n) {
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
var Bg = typeof WeakMap == "function" ? WeakMap : Map;
function Dp(e, t, n) {
  n = Wt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Yl || (Yl = !0, la = r), Gs(e, t);
  }, n;
}
function Op(e, t, n) {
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
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Gs(e, t), typeof r != "function" && (yn === null ? yn = /* @__PURE__ */ new Set([this]) : yn.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Tc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Bg();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = ny.bind(null, e, t, n), t.then(e, e));
}
function jc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Pc(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Wt(-1, 1), t.tag = 2, gn(n, t, 1))), n.lanes |= 1), e);
}
var Vg = Zt.ReactCurrentOwner, Ye = !1;
function Fe(e, t, n, r) {
  t.child = e === null ? hp(t, null, n, r) : vr(t, e.child, n, r);
}
function bc(e, t, n, r, o) {
  n = n.render;
  var l = t.ref;
  return fr(t, o), r = eu(e, t, n, r, l, o), n = tu(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Kt(e, t, o)) : (de && n && Ba(t), t.flags |= 1, Fe(e, t, r, o), t.child);
}
function Rc(e, t, n, r, o) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !du(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, Ap(e, t, l, r, o)) : (e = ml(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & o)) {
    var i = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : po, n(i, r) && e.ref === t.ref) return Kt(e, t, o);
  }
  return t.flags |= 1, e = wn(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Ap(e, t, n, r, o) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (po(l, r) && e.ref === t.ref) if (Ye = !1, t.pendingProps = r = l, (e.lanes & o) !== 0) e.flags & 131072 && (Ye = !0);
    else return t.lanes = e.lanes, Kt(e, t, o);
  }
  return Xs(e, t, n, r, o);
}
function Up(e, t, n) {
  var r = t.pendingProps, o = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, oe(sr, et), et |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, oe(sr, et), et |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, oe(sr, et), et |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, oe(sr, et), et |= r;
  return Fe(e, t, o, n), t.child;
}
function Bp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Xs(e, t, n, r, o) {
  var l = Ge(n) ? An : Le.current;
  return l = gr(t, l), fr(t, o), n = eu(e, t, n, r, l, o), r = tu(), e !== null && !Ye ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, Kt(e, t, o)) : (de && r && Ba(t), t.flags |= 1, Fe(e, t, n, o), t.child);
}
function zc(e, t, n, r, o) {
  if (Ge(n)) {
    var l = !0;
    Fl(t);
  } else l = !1;
  if (fr(t, o), t.stateNode === null) fl(e, t), Fp(t, n, r), Ks(t, n, r, o), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var a = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = ht(u) : (u = Ge(n) ? An : Le.current, u = gr(t, u));
    var p = n.getDerivedStateFromProps, h = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    h || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || a !== u) && $c(t, i, r, u), on = !1;
    var g = t.memoizedState;
    i.state = g, Bl(t, r, i, o), a = t.memoizedState, s !== r || g !== a || Ke.current || on ? (typeof p == "function" && (Ys(t, n, p, r), a = t.memoizedState), (s = on || Nc(t, n, s, r, g, a, u)) ? (h || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), i.props = r, i.state = a, i.context = u, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, gp(e, t), s = t.memoizedProps, u = t.type === t.elementType ? s : vt(t.type, s), i.props = u, h = t.pendingProps, g = i.context, a = n.contextType, typeof a == "object" && a !== null ? a = ht(a) : (a = Ge(n) ? An : Le.current, a = gr(t, a));
    var v = n.getDerivedStateFromProps;
    (p = typeof v == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== h || g !== a) && $c(t, i, r, a), on = !1, g = t.memoizedState, i.state = g, Bl(t, r, i, o);
    var y = t.memoizedState;
    s !== h || g !== y || Ke.current || on ? (typeof v == "function" && (Ys(t, n, v, r), y = t.memoizedState), (u = on || Nc(t, n, u, r, g, y, a) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, y, a), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, y, a)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = y), i.props = r, i.state = y, i.context = a, r = u) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Zs(e, t, n, r, l, o);
}
function Zs(e, t, n, r, o, l) {
  Bp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return o && vc(t, n, !1), Kt(e, t, l);
  r = t.stateNode, Vg.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = vr(t, e.child, null, l), t.child = vr(t, null, s, l)) : Fe(e, t, s, l), t.memoizedState = r.state, o && vc(t, n, !0), t.child;
}
function Vp(e) {
  var t = e.stateNode;
  t.pendingContext ? yc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && yc(e, t.context, !1), Xa(e, t.containerInfo);
}
function Mc(e, t, n, r, o) {
  return yr(), Wa(o), t.flags |= 256, Fe(e, t, n, r), t.child;
}
var qs = { dehydrated: null, treeContext: null, retryLane: 0 };
function Js(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Wp(e, t, n) {
  var r = t.pendingProps, o = fe.current, l = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), oe(fe, o & 1), e === null)
    return Hs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, i = { mode: "hidden", children: i }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = i) : l = vi(i, r, 0, null), e = On(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = Js(n), t.memoizedState = qs, e) : ou(t, i));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return Wg(e, t, i, r, s, o, n);
  if (l) {
    l = r.fallback, i = t.mode, o = e.child, s = o.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = wn(o, a), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? l = wn(s, l) : (l = On(l, i, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, i = e.child.memoizedState, i = i === null ? Js(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, l.memoizedState = i, l.childLanes = e.childLanes & ~n, t.memoizedState = qs, r;
  }
  return l = e.child, e = l.sibling, r = wn(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function ou(e, t) {
  return t = vi({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Qo(e, t, n, r) {
  return r !== null && Wa(r), vr(t, e.child, null, n), e = ou(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Wg(e, t, n, r, o, l, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ji(Error(_(422))), Qo(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, o = t.mode, r = vi({ mode: "visible", children: r.children }, o, 0, null), l = On(l, o, i, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && vr(t, e.child, null, i), t.child.memoizedState = Js(i), t.memoizedState = qs, l);
  if (!(t.mode & 1)) return Qo(e, t, i, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, l = Error(_(419)), r = Ji(l, r, void 0), Qo(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ye || s) {
    if (r = Ce, r !== null) {
      switch (i & -i) {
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
      o = o & (r.suspendedLanes | i) ? 0 : o, o !== 0 && o !== l.retryLane && (l.retryLane = o, Yt(e, o), Ct(r, e, o, -1));
    }
    return cu(), r = Ji(Error(_(421))), Qo(e, t, i, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = ry.bind(null, e), o._reactRetry = t, null) : (e = l.treeContext, lt = mn(o.nextSibling), it = t, de = !0, xt = null, e !== null && (ct[dt++] = Bt, ct[dt++] = Vt, ct[dt++] = Un, Bt = e.id, Vt = e.overflow, Un = t), t = ou(t, r.children), t.flags |= 4096, t);
}
function Ic(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Qs(e.return, t, n);
}
function es(e, t, n, r, o) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = o);
}
function Hp(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, l = r.tail;
  if (Fe(e, t, r.children, n), r = fe.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Ic(e, n, t);
      else if (e.tag === 19) Ic(e, n, t);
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
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && Vl(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), es(t, !1, o, n, l);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && Vl(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      es(t, !0, n, null, l);
      break;
    case "together":
      es(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function fl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Kt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Vn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(_(153));
  if (t.child !== null) {
    for (e = t.child, n = wn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = wn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Hg(e, t, n) {
  switch (t.tag) {
    case 3:
      Vp(t), yr();
      break;
    case 5:
      yp(t);
      break;
    case 1:
      Ge(t.type) && Fl(t);
      break;
    case 4:
      Xa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      oe(Al, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (oe(fe, fe.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Wp(e, t, n) : (oe(fe, fe.current & 1), e = Kt(e, t, n), e !== null ? e.sibling : null);
      oe(fe, fe.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Hp(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), oe(fe, fe.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Up(e, t, n);
  }
  return Kt(e, t, n);
}
var Qp, ea, Yp, Kp;
Qp = function(e, t) {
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
ea = function() {
};
Yp = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, Mn(Mt.current);
    var l = null;
    switch (n) {
      case "input":
        o = Ss(e, o), r = Ss(e, r), l = [];
        break;
      case "select":
        o = he({}, o, { value: void 0 }), r = he({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        o = Es(e, o), r = Es(e, r), l = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Il);
    }
    $s(n, r);
    var i;
    n = null;
    for (u in o) if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null) if (u === "style") {
      var s = o[u];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (lo.hasOwnProperty(u) ? l || (l = []) : (l = l || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (s = o?.[u], r.hasOwnProperty(u) && a !== s && (a != null || s != null)) if (u === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || a && a.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in a) a.hasOwnProperty(i) && s[i] !== a[i] && (n || (n = {}), n[i] = a[i]);
      } else n || (l || (l = []), l.push(
        u,
        n
      )), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, s = s ? s.__html : void 0, a != null && s !== a && (l = l || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (l = l || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (lo.hasOwnProperty(u) ? (a != null && u === "onScroll" && se("scroll", e), l || s === a || (l = [])) : (l = l || []).push(u, a));
    }
    n && (l = l || []).push("style", n);
    var u = l;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Kp = function(e, t, n, r) {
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
function Qg(e, t, n) {
  var r = t.pendingProps;
  switch (Va(t), t.tag) {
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
      return Ge(t.type) && Ll(), Me(t), null;
    case 3:
      return r = t.stateNode, wr(), ue(Ke), ue(Le), qa(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Wo(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, xt !== null && (aa(xt), xt = null))), ea(e, t), Me(t), null;
    case 5:
      Za(t);
      var o = Mn(vo.current);
      if (n = t.type, e !== null && t.stateNode != null) Yp(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(_(166));
          return Me(t), null;
        }
        if (e = Mn(Mt.current), Wo(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[Rt] = t, r[go] = l, e = (t.mode & 1) !== 0, n) {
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
              for (o = 0; o < Br.length; o++) se(Br[o], r);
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
              Wu(r, l), se("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, se("invalid", r);
              break;
            case "textarea":
              Qu(r, l), se("invalid", r);
          }
          $s(n, l), o = null;
          for (var i in l) if (l.hasOwnProperty(i)) {
            var s = l[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (l.suppressHydrationWarning !== !0 && Vo(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (l.suppressHydrationWarning !== !0 && Vo(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : lo.hasOwnProperty(i) && s != null && i === "onScroll" && se("scroll", r);
          }
          switch (n) {
            case "input":
              Io(r), Hu(r, l, !0);
              break;
            case "textarea":
              Io(r), Yu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Il);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Sf(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Rt] = t, e[go] = r, Qp(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Ts(n, r), n) {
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
                for (o = 0; o < Br.length; o++) se(Br[o], e);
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
                Wu(e, r), o = Ss(e, r), se("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = he({}, r, { value: void 0 }), se("invalid", e);
                break;
              case "textarea":
                Qu(e, r), o = Es(e, r), se("invalid", e);
                break;
              default:
                o = r;
            }
            $s(n, o), s = o;
            for (l in s) if (s.hasOwnProperty(l)) {
              var a = s[l];
              l === "style" ? Ef(e, a) : l === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && Cf(e, a)) : l === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && io(e, a) : typeof a == "number" && io(e, "" + a) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (lo.hasOwnProperty(l) ? a != null && l === "onScroll" && se("scroll", e) : a != null && Ta(e, l, a, i));
            }
            switch (n) {
              case "input":
                Io(e), Hu(e, r, !1);
                break;
              case "textarea":
                Io(e), Yu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + xn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? ar(e, !!r.multiple, l, !1) : r.defaultValue != null && ar(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Il);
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
      if (e && t.stateNode != null) Kp(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(_(166));
        if (n = Mn(vo.current), Mn(Mt.current), Wo(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Rt] = t, (l = r.nodeValue !== n) && (e = it, e !== null)) switch (e.tag) {
            case 3:
              Vo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Vo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Rt] = t, t.stateNode = r;
      }
      return Me(t), null;
    case 13:
      if (ue(fe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (de && lt !== null && t.mode & 1 && !(t.flags & 128)) fp(), yr(), t.flags |= 98560, l = !1;
        else if (l = Wo(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(_(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(_(317));
            l[Rt] = t;
          } else yr(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Me(t), l = !1;
        } else xt !== null && (aa(xt), xt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || fe.current & 1 ? xe === 0 && (xe = 3) : cu())), t.updateQueue !== null && (t.flags |= 4), Me(t), null);
    case 4:
      return wr(), ea(e, t), e === null && ho(t.stateNode.containerInfo), Me(t), null;
    case 10:
      return Ya(t.type._context), Me(t), null;
    case 17:
      return Ge(t.type) && Ll(), Me(t), null;
    case 19:
      if (ue(fe), l = t.memoizedState, l === null) return Me(t), null;
      if (r = (t.flags & 128) !== 0, i = l.rendering, i === null) if (r) Ir(l, !1);
      else {
        if (xe !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Vl(e), i !== null) {
            for (t.flags |= 128, Ir(l, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, i = l.alternate, i === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = i.childLanes, l.lanes = i.lanes, l.child = i.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = i.memoizedProps, l.memoizedState = i.memoizedState, l.updateQueue = i.updateQueue, l.type = i.type, e = i.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return oe(fe, fe.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && ge() > kr && (t.flags |= 128, r = !0, Ir(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Vl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ir(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !de) return Me(t), null;
        } else 2 * ge() - l.renderingStartTime > kr && n !== 1073741824 && (t.flags |= 128, r = !0, Ir(l, !1), t.lanes = 4194304);
        l.isBackwards ? (i.sibling = t.child, t.child = i) : (n = l.last, n !== null ? n.sibling = i : t.child = i, l.last = i);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = ge(), t.sibling = null, n = fe.current, oe(fe, r ? n & 1 | 2 : n & 1), t) : (Me(t), null);
    case 22:
    case 23:
      return uu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? et & 1073741824 && (Me(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Me(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(_(156, t.tag));
}
function Yg(e, t) {
  switch (Va(t), t.tag) {
    case 1:
      return Ge(t.type) && Ll(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return wr(), ue(Ke), ue(Le), qa(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Za(t), null;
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
      return Ya(t.type._context), null;
    case 22:
    case 23:
      return uu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Yo = !1, Ie = !1, Kg = typeof WeakSet == "function" ? WeakSet : Set, R = null;
function ir(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    me(e, t, r);
  }
  else n.current = null;
}
function ta(e, t, n) {
  try {
    n();
  } catch (r) {
    me(e, t, r);
  }
}
var Lc = !1;
function Gg(e, t) {
  if (Ds = Rl, e = Jf(), Ua(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var o = r.anchorOffset, l = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, l.nodeType;
        } catch {
          n = null;
          break e;
        }
        var i = 0, s = -1, a = -1, u = 0, p = 0, h = e, g = null;
        t: for (; ; ) {
          for (var v; h !== n || o !== 0 && h.nodeType !== 3 || (s = i + o), h !== l || r !== 0 && h.nodeType !== 3 || (a = i + r), h.nodeType === 3 && (i += h.nodeValue.length), (v = h.firstChild) !== null; )
            g = h, h = v;
          for (; ; ) {
            if (h === e) break t;
            if (g === n && ++u === o && (s = i), g === l && ++p === r && (a = i), (v = h.nextSibling) !== null) break;
            h = g, g = h.parentNode;
          }
          h = v;
        }
        n = s === -1 || a === -1 ? null : { start: s, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Os = { focusedElem: e, selectionRange: n }, Rl = !1, R = t; R !== null; ) if (t = R, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, R = e;
  else for (; R !== null; ) {
    t = R;
    try {
      var y = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (y !== null) {
            var k = y.memoizedProps, S = y.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? k : vt(t.type, k), S);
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
    } catch (w) {
      me(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, R = e;
      break;
    }
    R = t.return;
  }
  return y = Lc, Lc = !1, y;
}
function Jr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var l = o.destroy;
        o.destroy = void 0, l !== void 0 && ta(t, n, l);
      }
      o = o.next;
    } while (o !== r);
  }
}
function gi(e, t) {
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
function na(e) {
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
  t !== null && (e.alternate = null, Gp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Rt], delete t[go], delete t[Bs], delete t[bg], delete t[Rg])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Xp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Fc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Xp(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ra(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Il));
  else if (r !== 4 && (e = e.child, e !== null)) for (ra(e, t, n), e = e.sibling; e !== null; ) ra(e, t, n), e = e.sibling;
}
function oa(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (oa(e, t, n), e = e.sibling; e !== null; ) oa(e, t, n), e = e.sibling;
}
var _e = null, wt = !1;
function qt(e, t, n) {
  for (n = n.child; n !== null; ) Zp(e, t, n), n = n.sibling;
}
function Zp(e, t, n) {
  if (zt && typeof zt.onCommitFiberUnmount == "function") try {
    zt.onCommitFiberUnmount(ai, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      Ie || ir(n, t);
    case 6:
      var r = _e, o = wt;
      _e = null, qt(e, t, n), _e = r, wt = o, _e !== null && (wt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : _e.removeChild(n.stateNode));
      break;
    case 18:
      _e !== null && (wt ? (e = _e, n = n.stateNode, e.nodeType === 8 ? Yi(e.parentNode, n) : e.nodeType === 1 && Yi(e, n), co(e)) : Yi(_e, n.stateNode));
      break;
    case 4:
      r = _e, o = wt, _e = n.stateNode.containerInfo, wt = !0, qt(e, t, n), _e = r, wt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!Ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var l = o, i = l.destroy;
          l = l.tag, i !== void 0 && (l & 2 || l & 4) && ta(n, t, i), o = o.next;
        } while (o !== r);
      }
      qt(e, t, n);
      break;
    case 1:
      if (!Ie && (ir(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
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
function Dc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new Kg()), t.forEach(function(r) {
      var o = oy.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function yt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var l = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            _e = s.stateNode, wt = !1;
            break e;
          case 3:
            _e = s.stateNode.containerInfo, wt = !0;
            break e;
          case 4:
            _e = s.stateNode.containerInfo, wt = !0;
            break e;
        }
        s = s.return;
      }
      if (_e === null) throw Error(_(160));
      Zp(l, i, o), _e = null, wt = !1;
      var a = o.alternate;
      a !== null && (a.return = null), o.return = null;
    } catch (u) {
      me(o, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) qp(t, e), t = t.sibling;
}
function qp(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (yt(t, e), Nt(e), r & 4) {
        try {
          Jr(3, e, e.return), gi(3, e);
        } catch (k) {
          me(e, e.return, k);
        }
        try {
          Jr(5, e, e.return);
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 1:
      yt(t, e), Nt(e), r & 512 && n !== null && ir(n, n.return);
      break;
    case 5:
      if (yt(t, e), Nt(e), r & 512 && n !== null && ir(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          io(o, "");
        } catch (k) {
          me(e, e.return, k);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var l = e.memoizedProps, i = n !== null ? n.memoizedProps : l, s = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          s === "input" && l.type === "radio" && l.name != null && xf(o, l), Ts(s, i);
          var u = Ts(s, l);
          for (i = 0; i < a.length; i += 2) {
            var p = a[i], h = a[i + 1];
            p === "style" ? Ef(o, h) : p === "dangerouslySetInnerHTML" ? Cf(o, h) : p === "children" ? io(o, h) : Ta(o, p, h, u);
          }
          switch (s) {
            case "input":
              Cs(o, l);
              break;
            case "textarea":
              kf(o, l);
              break;
            case "select":
              var g = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!l.multiple;
              var v = l.value;
              v != null ? ar(o, !!l.multiple, v, !1) : g !== !!l.multiple && (l.defaultValue != null ? ar(
                o,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : ar(o, !!l.multiple, l.multiple ? [] : "", !1));
          }
          o[go] = l;
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 6:
      if (yt(t, e), Nt(e), r & 4) {
        if (e.stateNode === null) throw Error(_(162));
        o = e.stateNode, l = e.memoizedProps;
        try {
          o.nodeValue = l;
        } catch (k) {
          me(e, e.return, k);
        }
      }
      break;
    case 3:
      if (yt(t, e), Nt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        co(t.containerInfo);
      } catch (k) {
        me(e, e.return, k);
      }
      break;
    case 4:
      yt(t, e), Nt(e);
      break;
    case 13:
      yt(t, e), Nt(e), o = e.child, o.flags & 8192 && (l = o.memoizedState !== null, o.stateNode.isHidden = l, !l || o.alternate !== null && o.alternate.memoizedState !== null || (su = ge())), r & 4 && Dc(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ie = (u = Ie) || p, yt(t, e), Ie = u) : yt(t, e), Nt(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1) for (R = e, p = e.child; p !== null; ) {
          for (h = R = p; R !== null; ) {
            switch (g = R, v = g.child, g.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Jr(4, g, g.return);
                break;
              case 1:
                ir(g, g.return);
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
                ir(g, g.return);
                break;
              case 22:
                if (g.memoizedState !== null) {
                  Ac(h);
                  continue;
                }
            }
            v !== null ? (v.return = g, R = v) : Ac(h);
          }
          p = p.sibling;
        }
        e: for (p = null, h = e; ; ) {
          if (h.tag === 5) {
            if (p === null) {
              p = h;
              try {
                o = h.stateNode, u ? (l = o.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (s = h.stateNode, a = h.memoizedProps.style, i = a != null && a.hasOwnProperty("display") ? a.display : null, s.style.display = _f("display", i));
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
      yt(t, e), Nt(e), r & 4 && Dc(e);
      break;
    case 21:
      break;
    default:
      yt(
        t,
        e
      ), Nt(e);
  }
}
function Nt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Xp(n)) {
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
          r.flags & 32 && (io(o, ""), r.flags &= -33);
          var l = Fc(e);
          oa(e, l, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = Fc(e);
          ra(e, s, i);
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
function Xg(e, t, n) {
  R = e, Jp(e);
}
function Jp(e, t, n) {
  for (var r = (e.mode & 1) !== 0; R !== null; ) {
    var o = R, l = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || Yo;
      if (!i) {
        var s = o.alternate, a = s !== null && s.memoizedState !== null || Ie;
        s = Yo;
        var u = Ie;
        if (Yo = i, (Ie = a) && !u) for (R = o; R !== null; ) i = R, a = i.child, i.tag === 22 && i.memoizedState !== null ? Uc(o) : a !== null ? (a.return = i, R = a) : Uc(o);
        for (; l !== null; ) R = l, Jp(l), l = l.sibling;
        R = o, Yo = s, Ie = u;
      }
      Oc(e);
    } else o.subtreeFlags & 8772 && l !== null ? (l.return = o, R = l) : Oc(e);
  }
}
function Oc(e) {
  for (; R !== null; ) {
    var t = R;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            Ie || gi(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !Ie) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : vt(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && Cc(t, l, r);
            break;
          case 3:
            var i = t.updateQueue;
            if (i !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              Cc(t, i, n);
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
                  h !== null && co(h);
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
        Ie || t.flags & 512 && na(t);
      } catch (g) {
        me(t, t.return, g);
      }
    }
    if (t === e) {
      R = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, R = n;
      break;
    }
    R = t.return;
  }
}
function Ac(e) {
  for (; R !== null; ) {
    var t = R;
    if (t === e) {
      R = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, R = n;
      break;
    }
    R = t.return;
  }
}
function Uc(e) {
  for (; R !== null; ) {
    var t = R;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            gi(4, t);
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
          var l = t.return;
          try {
            na(t);
          } catch (a) {
            me(t, l, a);
          }
          break;
        case 5:
          var i = t.return;
          try {
            na(t);
          } catch (a) {
            me(t, i, a);
          }
      }
    } catch (a) {
      me(t, t.return, a);
    }
    if (t === e) {
      R = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, R = s;
      break;
    }
    R = t.return;
  }
}
var Zg = Math.ceil, Ql = Zt.ReactCurrentDispatcher, lu = Zt.ReactCurrentOwner, pt = Zt.ReactCurrentBatchConfig, K = 0, Ce = null, ye = null, Ne = 0, et = 0, sr = Cn(0), xe = 0, So = null, Vn = 0, yi = 0, iu = 0, eo = null, Qe = null, su = 0, kr = 1 / 0, Ot = null, Yl = !1, la = null, yn = null, Ko = !1, un = null, Kl = 0, to = 0, ia = null, pl = -1, hl = 0;
function Oe() {
  return K & 6 ? ge() : pl !== -1 ? pl : pl = ge();
}
function vn(e) {
  return e.mode & 1 ? K & 2 && Ne !== 0 ? Ne & -Ne : Mg.transition !== null ? (hl === 0 && (hl = Ff()), hl) : (e = q, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Wf(e.type)), e) : 1;
}
function Ct(e, t, n, r) {
  if (50 < to) throw to = 0, ia = null, Error(_(185));
  jo(e, n, r), (!(K & 2) || e !== Ce) && (e === Ce && (!(K & 2) && (yi |= n), xe === 4 && sn(e, Ne)), Xe(e, r), n === 1 && K === 0 && !(t.mode & 1) && (kr = ge() + 500, pi && _n()));
}
function Xe(e, t) {
  var n = e.callbackNode;
  M0(e, t);
  var r = bl(e, e === Ce ? Ne : 0);
  if (r === 0) n !== null && Xu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Xu(n), t === 1) e.tag === 0 ? zg(Bc.bind(null, e)) : up(Bc.bind(null, e)), jg(function() {
      !(K & 6) && _n();
    }), n = null;
    else {
      switch (Df(r)) {
        case 1:
          n = za;
          break;
        case 4:
          n = If;
          break;
        case 16:
          n = Pl;
          break;
        case 536870912:
          n = Lf;
          break;
        default:
          n = Pl;
      }
      n = sh(n, eh.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function eh(e, t) {
  if (pl = -1, hl = 0, K & 6) throw Error(_(327));
  var n = e.callbackNode;
  if (pr() && e.callbackNode !== n) return null;
  var r = bl(e, e === Ce ? Ne : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Gl(e, r);
  else {
    t = r;
    var o = K;
    K |= 2;
    var l = nh();
    (Ce !== e || Ne !== t) && (Ot = null, kr = ge() + 500, Dn(e, t));
    do
      try {
        ey();
        break;
      } catch (s) {
        th(e, s);
      }
    while (!0);
    Qa(), Ql.current = l, K = o, ye !== null ? t = 0 : (Ce = null, Ne = 0, t = xe);
  }
  if (t !== 0) {
    if (t === 2 && (o = zs(e), o !== 0 && (r = o, t = sa(e, o))), t === 1) throw n = So, Dn(e, 0), sn(e, r), Xe(e, ge()), n;
    if (t === 6) sn(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !qg(o) && (t = Gl(e, r), t === 2 && (l = zs(e), l !== 0 && (r = l, t = sa(e, l))), t === 1)) throw n = So, Dn(e, 0), sn(e, r), Xe(e, ge()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(_(345));
        case 2:
          Tn(e, Qe, Ot);
          break;
        case 3:
          if (sn(e, r), (r & 130023424) === r && (t = su + 500 - ge(), 10 < t)) {
            if (bl(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              Oe(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Us(Tn.bind(null, e, Qe, Ot), t);
            break;
          }
          Tn(e, Qe, Ot);
          break;
        case 4:
          if (sn(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - St(r);
            l = 1 << i, i = t[i], i > o && (o = i), r &= ~l;
          }
          if (r = o, r = ge() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Zg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Us(Tn.bind(null, e, Qe, Ot), r);
            break;
          }
          Tn(e, Qe, Ot);
          break;
        case 5:
          Tn(e, Qe, Ot);
          break;
        default:
          throw Error(_(329));
      }
    }
  }
  return Xe(e, ge()), e.callbackNode === n ? eh.bind(null, e) : null;
}
function sa(e, t) {
  var n = eo;
  return e.current.memoizedState.isDehydrated && (Dn(e, t).flags |= 256), e = Gl(e, t), e !== 2 && (t = Qe, Qe = n, t !== null && aa(t)), e;
}
function aa(e) {
  Qe === null ? Qe = e : Qe.push.apply(Qe, e);
}
function qg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], l = o.getSnapshot;
        o = o.value;
        try {
          if (!_t(l(), o)) return !1;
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
function sn(e, t) {
  for (t &= ~iu, t &= ~yi, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - St(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Bc(e) {
  if (K & 6) throw Error(_(327));
  pr();
  var t = bl(e, 0);
  if (!(t & 1)) return Xe(e, ge()), null;
  var n = Gl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = zs(e);
    r !== 0 && (t = r, n = sa(e, r));
  }
  if (n === 1) throw n = So, Dn(e, 0), sn(e, t), Xe(e, ge()), n;
  if (n === 6) throw Error(_(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Tn(e, Qe, Ot), Xe(e, ge()), null;
}
function au(e, t) {
  var n = K;
  K |= 1;
  try {
    return e(t);
  } finally {
    K = n, K === 0 && (kr = ge() + 500, pi && _n());
  }
}
function Wn(e) {
  un !== null && un.tag === 0 && !(K & 6) && pr();
  var t = K;
  K |= 1;
  var n = pt.transition, r = q;
  try {
    if (pt.transition = null, q = 1, e) return e();
  } finally {
    q = r, pt.transition = n, K = t, !(K & 6) && _n();
  }
}
function uu() {
  et = sr.current, ue(sr);
}
function Dn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Tg(n)), ye !== null) for (n = ye.return; n !== null; ) {
    var r = n;
    switch (Va(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ll();
        break;
      case 3:
        wr(), ue(Ke), ue(Le), qa();
        break;
      case 5:
        Za(r);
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
        Ya(r.type._context);
        break;
      case 22:
      case 23:
        uu();
    }
    n = n.return;
  }
  if (Ce = e, ye = e = wn(e.current, null), Ne = et = t, xe = 0, So = null, iu = yi = Vn = 0, Qe = eo = null, zn !== null) {
    for (t = 0; t < zn.length; t++) if (n = zn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, l = n.pending;
      if (l !== null) {
        var i = l.next;
        l.next = o, r.next = i;
      }
      n.pending = r;
    }
    zn = null;
  }
  return e;
}
function th(e, t) {
  do {
    var n = ye;
    try {
      if (Qa(), cl.current = Hl, Wl) {
        for (var r = pe.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        Wl = !1;
      }
      if (Bn = 0, Se = we = pe = null, qr = !1, wo = 0, lu.current = null, n === null || n.return === null) {
        xe = 1, So = t, ye = null;
        break;
      }
      e: {
        var l = e, i = n.return, s = n, a = t;
        if (t = Ne, s.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, p = s, h = p.tag;
          if (!(p.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var g = p.alternate;
            g ? (p.updateQueue = g.updateQueue, p.memoizedState = g.memoizedState, p.lanes = g.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var v = jc(i);
          if (v !== null) {
            v.flags &= -257, Pc(v, i, s, l, t), v.mode & 1 && Tc(l, u, t), t = v, a = u;
            var y = t.updateQueue;
            if (y === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else y.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              Tc(l, u, t), cu();
              break e;
            }
            a = Error(_(426));
          }
        } else if (de && s.mode & 1) {
          var S = jc(i);
          if (S !== null) {
            !(S.flags & 65536) && (S.flags |= 256), Pc(S, i, s, l, t), Wa(xr(a, s));
            break e;
          }
        }
        l = a = xr(a, s), xe !== 4 && (xe = 2), eo === null ? eo = [l] : eo.push(l), l = i;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var f = Dp(l, a, t);
              Sc(l, f);
              break e;
            case 1:
              s = a;
              var c = l.type, m = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (yn === null || !yn.has(m)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = Op(l, s, t);
                Sc(l, w);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      oh(n);
    } catch (N) {
      t = N, ye === n && n !== null && (ye = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function nh() {
  var e = Ql.current;
  return Ql.current = Hl, e === null ? Hl : e;
}
function cu() {
  (xe === 0 || xe === 3 || xe === 2) && (xe = 4), Ce === null || !(Vn & 268435455) && !(yi & 268435455) || sn(Ce, Ne);
}
function Gl(e, t) {
  var n = K;
  K |= 2;
  var r = nh();
  (Ce !== e || Ne !== t) && (Ot = null, Dn(e, t));
  do
    try {
      Jg();
      break;
    } catch (o) {
      th(e, o);
    }
  while (!0);
  if (Qa(), K = n, Ql.current = r, ye !== null) throw Error(_(261));
  return Ce = null, Ne = 0, xe;
}
function Jg() {
  for (; ye !== null; ) rh(ye);
}
function ey() {
  for (; ye !== null && !E0(); ) rh(ye);
}
function rh(e) {
  var t = ih(e.alternate, e, et);
  e.memoizedProps = e.pendingProps, t === null ? oh(e) : ye = t, lu.current = null;
}
function oh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = Yg(n, t), n !== null) {
        n.flags &= 32767, ye = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        xe = 6, ye = null;
        return;
      }
    } else if (n = Qg(n, t, et), n !== null) {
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
function Tn(e, t, n) {
  var r = q, o = pt.transition;
  try {
    pt.transition = null, q = 1, ty(e, t, n, r);
  } finally {
    pt.transition = o, q = r;
  }
  return null;
}
function ty(e, t, n, r) {
  do
    pr();
  while (un !== null);
  if (K & 6) throw Error(_(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(_(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (I0(e, l), e === Ce && (ye = Ce = null, Ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ko || (Ko = !0, sh(Pl, function() {
    return pr(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = pt.transition, pt.transition = null;
    var i = q;
    q = 1;
    var s = K;
    K |= 4, lu.current = null, Gg(e, n), qp(n, e), kg(Os), Rl = !!Ds, Os = Ds = null, e.current = n, Xg(n), N0(), K = s, q = i, pt.transition = l;
  } else e.current = n;
  if (Ko && (Ko = !1, un = e, Kl = o), l = e.pendingLanes, l === 0 && (yn = null), j0(n.stateNode), Xe(e, ge()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Yl) throw Yl = !1, e = la, la = null, e;
  return Kl & 1 && e.tag !== 0 && pr(), l = e.pendingLanes, l & 1 ? e === ia ? to++ : (to = 0, ia = e) : to = 0, _n(), null;
}
function pr() {
  if (un !== null) {
    var e = Df(Kl), t = pt.transition, n = q;
    try {
      if (pt.transition = null, q = 16 > e ? 16 : e, un === null) var r = !1;
      else {
        if (e = un, un = null, Kl = 0, K & 6) throw Error(_(331));
        var o = K;
        for (K |= 4, R = e.current; R !== null; ) {
          var l = R, i = l.child;
          if (R.flags & 16) {
            var s = l.deletions;
            if (s !== null) {
              for (var a = 0; a < s.length; a++) {
                var u = s[a];
                for (R = u; R !== null; ) {
                  var p = R;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Jr(8, p, l);
                  }
                  var h = p.child;
                  if (h !== null) h.return = p, R = h;
                  else for (; R !== null; ) {
                    p = R;
                    var g = p.sibling, v = p.return;
                    if (Gp(p), p === u) {
                      R = null;
                      break;
                    }
                    if (g !== null) {
                      g.return = v, R = g;
                      break;
                    }
                    R = v;
                  }
                }
              }
              var y = l.alternate;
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
              R = l;
            }
          }
          if (l.subtreeFlags & 2064 && i !== null) i.return = l, R = i;
          else e: for (; R !== null; ) {
            if (l = R, l.flags & 2048) switch (l.tag) {
              case 0:
              case 11:
              case 15:
                Jr(9, l, l.return);
            }
            var f = l.sibling;
            if (f !== null) {
              f.return = l.return, R = f;
              break e;
            }
            R = l.return;
          }
        }
        var c = e.current;
        for (R = c; R !== null; ) {
          i = R;
          var m = i.child;
          if (i.subtreeFlags & 2064 && m !== null) m.return = i, R = m;
          else e: for (i = c; R !== null; ) {
            if (s = R, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  gi(9, s);
              }
            } catch (N) {
              me(s, s.return, N);
            }
            if (s === i) {
              R = null;
              break e;
            }
            var w = s.sibling;
            if (w !== null) {
              w.return = s.return, R = w;
              break e;
            }
            R = s.return;
          }
        }
        if (K = o, _n(), zt && typeof zt.onPostCommitFiberRoot == "function") try {
          zt.onPostCommitFiberRoot(ai, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      q = n, pt.transition = t;
    }
  }
  return !1;
}
function Vc(e, t, n) {
  t = xr(n, t), t = Dp(e, t, 1), e = gn(e, t, 1), t = Oe(), e !== null && (jo(e, 1, t), Xe(e, t));
}
function me(e, t, n) {
  if (e.tag === 3) Vc(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Vc(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (yn === null || !yn.has(r))) {
        e = xr(n, e), e = Op(t, e, 1), t = gn(t, e, 1), e = Oe(), t !== null && (jo(t, 1, e), Xe(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function ny(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Oe(), e.pingedLanes |= e.suspendedLanes & n, Ce === e && (Ne & n) === n && (xe === 4 || xe === 3 && (Ne & 130023424) === Ne && 500 > ge() - su ? Dn(e, 0) : iu |= n), Xe(e, t);
}
function lh(e, t) {
  t === 0 && (e.mode & 1 ? (t = Do, Do <<= 1, !(Do & 130023424) && (Do = 4194304)) : t = 1);
  var n = Oe();
  e = Yt(e, t), e !== null && (jo(e, t, n), Xe(e, n));
}
function ry(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), lh(e, n);
}
function oy(e, t) {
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
var ih;
ih = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ke.current) Ye = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ye = !1, Hg(e, t, n);
    Ye = !!(e.flags & 131072);
  }
  else Ye = !1, de && t.flags & 1048576 && cp(t, Ol, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      fl(e, t), e = t.pendingProps;
      var o = gr(t, Le.current);
      fr(t, n), o = eu(null, t, r, e, o, n);
      var l = tu();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ge(r) ? (l = !0, Fl(t)) : l = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Ga(t), o.updater = mi, t.stateNode = o, o._reactInternals = t, Ks(t, r, e, n), t = Zs(null, t, r, !0, l, n)) : (t.tag = 0, de && l && Ba(t), Fe(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (fl(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = iy(r), e = vt(r, e), o) {
          case 0:
            t = Xs(null, t, r, e, n);
            break e;
          case 1:
            t = zc(null, t, r, e, n);
            break e;
          case 11:
            t = bc(null, t, r, e, n);
            break e;
          case 14:
            t = Rc(null, t, r, vt(r.type, e), n);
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
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : vt(r, o), Xs(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : vt(r, o), zc(e, t, r, o, n);
    case 3:
      e: {
        if (Vp(t), e === null) throw Error(_(387));
        r = t.pendingProps, l = t.memoizedState, o = l.element, gp(e, t), Bl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          o = xr(Error(_(423)), t), t = Mc(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = xr(Error(_(424)), t), t = Mc(e, t, r, n, o);
          break e;
        } else for (lt = mn(t.stateNode.containerInfo.firstChild), it = t, de = !0, xt = null, n = hp(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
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
      return yp(t), e === null && Hs(t), r = t.type, o = t.pendingProps, l = e !== null ? e.memoizedProps : null, i = o.children, As(r, o) ? i = null : l !== null && As(r, l) && (t.flags |= 32), Bp(e, t), Fe(e, t, i, n), t.child;
    case 6:
      return e === null && Hs(t), null;
    case 13:
      return Wp(e, t, n);
    case 4:
      return Xa(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = vr(t, null, r, n) : Fe(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : vt(r, o), bc(e, t, r, o, n);
    case 7:
      return Fe(e, t, t.pendingProps, n), t.child;
    case 8:
      return Fe(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Fe(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, l = t.memoizedProps, i = o.value, oe(Al, r._currentValue), r._currentValue = i, l !== null) if (_t(l.value, i)) {
          if (l.children === o.children && !Ke.current) {
            t = Kt(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var s = l.dependencies;
          if (s !== null) {
            i = l.child;
            for (var a = s.firstContext; a !== null; ) {
              if (a.context === r) {
                if (l.tag === 1) {
                  a = Wt(-1, n & -n), a.tag = 2;
                  var u = l.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var p = u.pending;
                    p === null ? a.next = a : (a.next = p.next, p.next = a), u.pending = a;
                  }
                }
                l.lanes |= n, a = l.alternate, a !== null && (a.lanes |= n), Qs(
                  l.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (l.tag === 10) i = l.type === t.type ? null : l.child;
          else if (l.tag === 18) {
            if (i = l.return, i === null) throw Error(_(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Qs(i, n, t), i = l.sibling;
          } else i = l.child;
          if (i !== null) i.return = l;
          else for (i = l; i !== null; ) {
            if (i === t) {
              i = null;
              break;
            }
            if (l = i.sibling, l !== null) {
              l.return = i.return, i = l;
              break;
            }
            i = i.return;
          }
          l = i;
        }
        Fe(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, fr(t, n), o = ht(o), r = r(o), t.flags |= 1, Fe(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = vt(r, t.pendingProps), o = vt(r.type, o), Rc(e, t, r, o, n);
    case 15:
      return Ap(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : vt(r, o), fl(e, t), t.tag = 1, Ge(r) ? (e = !0, Fl(t)) : e = !1, fr(t, n), Fp(t, r, o), Ks(t, r, o, n), Zs(null, t, r, !0, e, n);
    case 19:
      return Hp(e, t, n);
    case 22:
      return Up(e, t, n);
  }
  throw Error(_(156, t.tag));
};
function sh(e, t) {
  return Mf(e, t);
}
function ly(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function ft(e, t, n, r) {
  return new ly(e, t, n, r);
}
function du(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function iy(e) {
  if (typeof e == "function") return du(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Pa) return 11;
    if (e === ba) return 14;
  }
  return 2;
}
function wn(e, t) {
  var n = e.alternate;
  return n === null ? (n = ft(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function ml(e, t, n, r, o, l) {
  var i = 2;
  if (r = e, typeof e == "function") du(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Zn:
      return On(n.children, o, l, t);
    case ja:
      i = 8, o |= 8;
      break;
    case vs:
      return e = ft(12, n, t, o | 2), e.elementType = vs, e.lanes = l, e;
    case ws:
      return e = ft(13, n, t, o), e.elementType = ws, e.lanes = l, e;
    case xs:
      return e = ft(19, n, t, o), e.elementType = xs, e.lanes = l, e;
    case yf:
      return vi(n, o, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case mf:
          i = 10;
          break e;
        case gf:
          i = 9;
          break e;
        case Pa:
          i = 11;
          break e;
        case ba:
          i = 14;
          break e;
        case rn:
          i = 16, r = null;
          break e;
      }
      throw Error(_(130, e == null ? e : typeof e, ""));
  }
  return t = ft(i, n, t, o), t.elementType = e, t.type = r, t.lanes = l, t;
}
function On(e, t, n, r) {
  return e = ft(7, e, r, t), e.lanes = n, e;
}
function vi(e, t, n, r) {
  return e = ft(22, e, r, t), e.elementType = yf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function ts(e, t, n) {
  return e = ft(6, e, null, t), e.lanes = n, e;
}
function ns(e, t, n) {
  return t = ft(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function sy(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Li(0), this.expirationTimes = Li(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Li(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function fu(e, t, n, r, o, l, i, s, a) {
  return e = new sy(e, t, n, s, a), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = ft(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ga(l), e;
}
function ay(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Xn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function ah(e) {
  if (!e) return kn;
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
          if (Ge(t.type)) {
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
    if (Ge(n)) return ap(e, n, t);
  }
  return t;
}
function uh(e, t, n, r, o, l, i, s, a) {
  return e = fu(n, r, !0, e, o, l, i, s, a), e.context = ah(null), n = e.current, r = Oe(), o = vn(n), l = Wt(r, o), l.callback = t ?? null, gn(n, l, o), e.current.lanes = o, jo(e, o, r), Xe(e, r), e;
}
function wi(e, t, n, r) {
  var o = t.current, l = Oe(), i = vn(o);
  return n = ah(n), t.context === null ? t.context = n : t.pendingContext = n, t = Wt(l, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = gn(o, t, i), e !== null && (Ct(e, o, i, l), ul(e, o, i)), i;
}
function Xl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function pu(e, t) {
  Wc(e, t), (e = e.alternate) && Wc(e, t);
}
function uy() {
  return null;
}
var ch = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function hu(e) {
  this._internalRoot = e;
}
xi.prototype.render = hu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(_(409));
  wi(e, t, null, null);
};
xi.prototype.unmount = hu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Wn(function() {
      wi(null, e, null, null);
    }), t[Qt] = null;
  }
};
function xi(e) {
  this._internalRoot = e;
}
xi.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Uf();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < ln.length && t !== 0 && t < ln[n].priority; n++) ;
    ln.splice(n, 0, e), n === 0 && Vf(e);
  }
};
function mu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ki(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Hc() {
}
function cy(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var u = Xl(i);
        l.call(u);
      };
    }
    var i = uh(t, r, e, 0, null, !1, !1, "", Hc);
    return e._reactRootContainer = i, e[Qt] = i.current, ho(e.nodeType === 8 ? e.parentNode : e), Wn(), i;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var u = Xl(a);
      s.call(u);
    };
  }
  var a = fu(e, 0, !1, null, null, !1, !1, "", Hc);
  return e._reactRootContainer = a, e[Qt] = a.current, ho(e.nodeType === 8 ? e.parentNode : e), Wn(function() {
    wi(t, a, n, r);
  }), a;
}
function Si(e, t, n, r, o) {
  var l = n._reactRootContainer;
  if (l) {
    var i = l;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var a = Xl(i);
        s.call(a);
      };
    }
    wi(t, i, e, o);
  } else i = cy(n, t, e, o, r);
  return Xl(i);
}
Of = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Ur(t.pendingLanes);
        n !== 0 && (Ma(t, n | 1), Xe(t, ge()), !(K & 6) && (kr = ge() + 500, _n()));
      }
      break;
    case 13:
      Wn(function() {
        var r = Yt(e, 1);
        if (r !== null) {
          var o = Oe();
          Ct(r, e, 1, o);
        }
      }), pu(e, 1);
  }
};
Ia = function(e) {
  if (e.tag === 13) {
    var t = Yt(e, 134217728);
    if (t !== null) {
      var n = Oe();
      Ct(t, e, 134217728, n);
    }
    pu(e, 134217728);
  }
};
Af = function(e) {
  if (e.tag === 13) {
    var t = vn(e), n = Yt(e, t);
    if (n !== null) {
      var r = Oe();
      Ct(n, e, t, r);
    }
    pu(e, t);
  }
};
Uf = function() {
  return q;
};
Bf = function(e, t) {
  var n = q;
  try {
    return q = e, t();
  } finally {
    q = n;
  }
};
Ps = function(e, t, n) {
  switch (t) {
    case "input":
      if (Cs(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = fi(r);
            if (!o) throw Error(_(90));
            wf(r), Cs(r, o);
          }
        }
      }
      break;
    case "textarea":
      kf(e, n);
      break;
    case "select":
      t = n.value, t != null && ar(e, !!n.multiple, t, !1);
  }
};
Tf = au;
jf = Wn;
var dy = { usingClientEntryPoint: !1, Events: [bo, tr, fi, Nf, $f, au] }, Lr = { findFiberByHostInstance: Rn, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, fy = { bundleType: Lr.bundleType, version: Lr.version, rendererPackageName: Lr.rendererPackageName, rendererConfig: Lr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Zt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Rf(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Lr.findFiberByHostInstance || uy, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Go = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Go.isDisabled && Go.supportsFiber) try {
    ai = Go.inject(fy), zt = Go;
  } catch {
  }
}
at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = dy;
at.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!mu(t)) throw Error(_(200));
  return ay(e, t, null, n);
};
at.createRoot = function(e, t) {
  if (!mu(e)) throw Error(_(299));
  var n = !1, r = "", o = ch;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = fu(e, 1, !1, null, null, n, !1, r, o), e[Qt] = t.current, ho(e.nodeType === 8 ? e.parentNode : e), new hu(t);
};
at.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(_(188)) : (e = Object.keys(e).join(","), Error(_(268, e)));
  return e = Rf(t), e = e === null ? null : e.stateNode, e;
};
at.flushSync = function(e) {
  return Wn(e);
};
at.hydrate = function(e, t, n) {
  if (!ki(t)) throw Error(_(200));
  return Si(null, e, t, !0, n);
};
at.hydrateRoot = function(e, t, n) {
  if (!mu(e)) throw Error(_(405));
  var r = n != null && n.hydratedSources || null, o = !1, l = "", i = ch;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = uh(t, null, e, 1, n ?? null, o, !1, l, i), e[Qt] = t.current, ho(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new xi(t);
};
at.render = function(e, t, n) {
  if (!ki(t)) throw Error(_(200));
  return Si(null, e, t, !1, n);
};
at.unmountComponentAtNode = function(e) {
  if (!ki(e)) throw Error(_(40));
  return e._reactRootContainer ? (Wn(function() {
    Si(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Qt] = null;
    });
  }), !0) : !1;
};
at.unstable_batchedUpdates = au;
at.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ki(n)) throw Error(_(200));
  if (e == null || e._reactInternals === void 0) throw Error(_(38));
  return Si(e, t, n, !1, r);
};
at.version = "18.3.1-next-f1338f8080-20240426";
function dh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dh);
    } catch (e) {
      console.error(e);
    }
}
dh(), df.exports = at;
var fh = df.exports, gu, Qc = fh;
gu = Qc.createRoot, Qc.hydrateRoot;
const py = {
  stringify: (e) => e ? "true" : "false",
  parse: (e) => /^[ty1-9]/i.test(e)
}, hy = {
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
}, my = {
  stringify: (e) => JSON.stringify(e),
  parse: (e) => JSON.parse(e)
};
function gy(e) {
  return e.replace(
    /([a-z0-9])([A-Z])/g,
    (t, n, r) => `${n}-${r.toLowerCase()}`
  );
}
function yy(e) {
  return e.replace(/[-:]([a-z])/g, (t, n) => `${n.toUpperCase()}`);
}
const Yc = /* @__PURE__ */ Symbol.for("r2wc.bound"), vy = {
  parse: (e, t, n) => {
    const r = yy(t), o = n;
    if (typeof o < "u" && r in o && typeof o[r] < "u") {
      let l = o[r];
      return Yc in o[r] || (l = l.bind(o), Object.defineProperty(l, Yc, { value: !0 })), l;
    } else
      return;
  }
}, wy = {
  stringify: (e) => `${e}`,
  parse: (e) => parseFloat(e)
}, xy = {
  stringify: (e) => e,
  parse: (e) => e
}, rs = {
  string: xy,
  number: wy,
  boolean: py,
  function: hy,
  method: vy,
  json: my
}, Xo = /* @__PURE__ */ Symbol.for("r2wc.render"), Zo = /* @__PURE__ */ Symbol.for("r2wc.connected"), En = /* @__PURE__ */ Symbol.for("r2wc.context"), $t = /* @__PURE__ */ Symbol.for("r2wc.props");
function ky(e, t, n) {
  var p, h, g;
  t.props || (t.props = e.propTypes ? Object.keys(e.propTypes) : []), t.events || (t.events = []);
  const r = Array.isArray(t.props) ? t.props.slice() : Object.keys(t.props), o = Array.isArray(t.events) ? t.events.slice() : Object.keys(t.events), l = {}, i = {}, s = {}, a = {};
  for (const v of r) {
    l[v] = Array.isArray(t.props) ? "string" : t.props[v];
    const y = gy(v);
    s[v] = y, a[y] = v;
  }
  for (const v of o)
    i[v] = Array.isArray(t.events) ? {} : t.events[v];
  class u extends HTMLElement {
    constructor() {
      super();
      O(this, g, !0);
      O(this, h);
      O(this, p, {});
      O(this, "container");
      t.shadow ? this.container = this.attachShadow({
        mode: t.shadow
      }) : this.container = this, this[$t].container = this.container;
      for (const k of r) {
        const S = s[k], f = this.getAttribute(S), c = l[k], m = c ? rs[c] : null;
        m?.parse && (f || c === "method") && (this[$t][k] = m.parse(f, S, this));
      }
      for (const k of o)
        this[$t][k] = (S) => {
          const f = k.replace(/^on/, "").toLowerCase();
          this.dispatchEvent(
            new CustomEvent(f, { detail: S, ...i[k] })
          );
        };
    }
    static get observedAttributes() {
      return Object.keys(a);
    }
    connectedCallback() {
      this[Zo] = !0, this[Xo]();
    }
    disconnectedCallback() {
      this[Zo] = !1, this[En] && n.unmount(this[En]), delete this[En];
    }
    attributeChangedCallback(k, S, f) {
      const c = a[k], m = l[c], w = m ? rs[m] : null;
      c in l && w?.parse && (f || m === "method") && (this[$t][c] = w.parse(f, k, this), this[Xo]());
    }
    [(g = Zo, h = En, p = $t, Xo)]() {
      this[Zo] && (this[En] ? n.update(this[En], this[$t]) : this[En] = n.mount(
        this.container,
        e,
        this[$t]
      ));
    }
  }
  for (const v of r) {
    const y = s[v], k = l[v];
    Object.defineProperty(u.prototype, v, {
      enumerable: !0,
      configurable: !0,
      get() {
        return this[$t][v];
      },
      set(S) {
        this[$t][v] = S;
        const f = k ? rs[k] : null;
        if (f?.stringify) {
          const c = f.stringify(S, y, this);
          this.getAttribute(y) !== c && (c == null ? this.removeAttribute(y) : this.setAttribute(y, c));
        } else
          v in l && f?.parse && (S || k === "method") && (this[$t][v] = f.parse(S, y, this)), this[Xo]();
      }
    });
  }
  return u;
}
function Sy(e, t, n) {
  const r = gu(e), o = At.createElement(t, n);
  return r.render(o), {
    root: r,
    ReactComponent: t
  };
}
function Cy({ root: e, ReactComponent: t }, n) {
  const r = At.createElement(t, n);
  e.render(r);
}
function _y({ root: e }) {
  e.unmount();
}
function Ey(e, t = {}) {
  return ky(e, t, { mount: Sy, update: Cy, unmount: _y });
}
var ph = { exports: {} }, Ci = {};
var Ny = C, $y = Symbol.for("react.element"), Ty = Symbol.for("react.fragment"), jy = Object.prototype.hasOwnProperty, Py = Ny.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, by = { key: !0, ref: !0, __self: !0, __source: !0 };
function hh(e, t, n) {
  var r, o = {}, l = null, i = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) jy.call(t, r) && !by.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: $y, type: e, key: l, ref: i, props: o, _owner: Py.current };
}
Ci.Fragment = Ty;
Ci.jsx = hh;
Ci.jsxs = hh;
ph.exports = Ci;
var d = ph.exports, Nr = {};
var mh = C;
function D(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var We = Object.prototype.hasOwnProperty, Ry = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Kc = {}, Gc = {};
function gh(e) {
  return We.call(Gc, e) ? !0 : We.call(Kc, e) ? !1 : Ry.test(e) ? Gc[e] = !0 : (Kc[e] = !0, !1);
}
function Be(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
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
var yu = /[\-:]([a-z])/g;
function vu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    yu,
    vu
  );
  Te[t] = new Be(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(yu, vu);
  Te[t] = new Be(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(yu, vu);
  Te[t] = new Be(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Te[e] = new Be(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Te.xlinkHref = new Be("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Te[e] = new Be(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var gl = {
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
}, zy = ["Webkit", "ms", "Moz", "O"];
Object.keys(gl).forEach(function(e) {
  zy.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), gl[t] = gl[e];
  });
});
var My = /["'&<>]/;
function De(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = My.exec(e);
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
var Iy = /([A-Z])/g, Ly = /^ms-/, ua = Array.isArray;
function Dt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function Fy(e, t, n) {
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
var Xc = /* @__PURE__ */ new Map();
function yh(e, t, n) {
  if (typeof n != "object") throw Error(D(62));
  t = !0;
  for (var r in n) if (We.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var l = De(r);
        o = De(("" + o).trim());
      } else {
        l = r;
        var i = Xc.get(l);
        i !== void 0 || (i = De(l.replace(Iy, "-$1").toLowerCase().replace(Ly, "-ms-")), Xc.set(l, i)), l = i, o = typeof o == "number" ? o === 0 || We.call(gl, r) ? "" + o : o + "px" : De(("" + o).trim());
      }
      t ? (t = !1, e.push(' style="', l, ":", o)) : e.push(";", l, ":", o);
    }
  }
  t || e.push('"');
}
function qe(e, t, n, r) {
  switch (n) {
    case "style":
      yh(e, t, r);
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
    } else if (gh(n)) {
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
function yl(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(D(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(D(61));
    t = t.__html, t != null && e.push("" + t);
  }
}
function Dy(e) {
  var t = "";
  return mh.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
function os(e, t, n, r) {
  e.push(Tt(n));
  var o = n = null, l;
  for (l in t) if (We.call(t, l)) {
    var i = t[l];
    if (i != null) switch (l) {
      case "children":
        n = i;
        break;
      case "dangerouslySetInnerHTML":
        o = i;
        break;
      default:
        qe(e, r, l, i);
    }
  }
  return e.push(">"), yl(e, o, n), typeof n == "string" ? (e.push(De(n)), null) : n;
}
var Oy = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Zc = /* @__PURE__ */ new Map();
function Tt(e) {
  var t = Zc.get(e);
  if (t === void 0) {
    if (!Oy.test(e)) throw Error(D(65, e));
    t = "<" + e, Zc.set(e, t);
  }
  return t;
}
function Ay(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(Tt("select"));
      var l = null, i = null;
      for (p in n) if (We.call(n, p)) {
        var s = n[p];
        if (s != null) switch (p) {
          case "children":
            l = s;
            break;
          case "dangerouslySetInnerHTML":
            i = s;
            break;
          case "defaultValue":
          case "value":
            break;
          default:
            qe(e, r, p, s);
        }
      }
      return e.push(">"), yl(e, i, l), l;
    case "option":
      i = o.selectedValue, e.push(Tt("option"));
      var a = s = null, u = null, p = null;
      for (l in n) if (We.call(n, l)) {
        var h = n[l];
        if (h != null) switch (l) {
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
            qe(e, r, l, h);
        }
      }
      if (i != null) if (n = a !== null ? "" + a : Dy(s), ua(i)) {
        for (r = 0; r < i.length; r++)
          if ("" + i[r] === n) {
            e.push(' selected=""');
            break;
          }
      } else "" + i === n && e.push(' selected=""');
      else u && e.push(' selected=""');
      return e.push(">"), yl(e, p, s), s;
    case "textarea":
      e.push(Tt("textarea")), p = i = l = null;
      for (s in n) if (We.call(n, s) && (a = n[s], a != null)) switch (s) {
        case "children":
          p = a;
          break;
        case "value":
          l = a;
          break;
        case "defaultValue":
          i = a;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(91));
        default:
          qe(
            e,
            r,
            s,
            a
          );
      }
      if (l === null && i !== null && (l = i), e.push(">"), p != null) {
        if (l != null) throw Error(D(92));
        if (ua(p) && 1 < p.length) throw Error(D(93));
        l = "" + p;
      }
      return typeof l == "string" && l[0] === `
` && e.push(`
`), l !== null && e.push(De("" + l)), null;
    case "input":
      e.push(Tt("input")), a = p = s = l = null;
      for (i in n) if (We.call(n, i) && (u = n[i], u != null)) switch (i) {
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
          l = u;
          break;
        default:
          qe(e, r, i, u);
      }
      return p !== null ? qe(e, r, "checked", p) : a !== null && qe(e, r, "checked", a), l !== null ? qe(e, r, "value", l) : s !== null && qe(e, r, "value", s), e.push("/>"), null;
    case "menuitem":
      e.push(Tt("menuitem"));
      for (var g in n) if (We.call(n, g) && (l = n[g], l != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(400));
        default:
          qe(e, r, g, l);
      }
      return e.push(">"), null;
    case "title":
      e.push(Tt("title")), l = null;
      for (h in n) if (We.call(n, h) && (i = n[h], i != null)) switch (h) {
        case "children":
          l = i;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(434));
        default:
          qe(e, r, h, i);
      }
      return e.push(">"), l;
    case "listing":
    case "pre":
      e.push(Tt(t)), i = l = null;
      for (a in n) if (We.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        default:
          qe(e, r, a, s);
      }
      if (e.push(">"), i != null) {
        if (l != null) throw Error(D(60));
        if (typeof i != "object" || !("__html" in i)) throw Error(D(61));
        n = i.__html, n != null && (typeof n == "string" && 0 < n.length && n[0] === `
` ? e.push(`
`, n) : e.push("" + n));
      }
      return typeof l == "string" && l[0] === `
` && e.push(`
`), l;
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
      for (var v in n) if (We.call(n, v) && (l = n[v], l != null)) switch (v) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(399, t));
        default:
          qe(e, r, v, l);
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
      return os(
        e,
        n,
        t,
        r
      );
    case "html":
      return o.insertionMode === 0 && e.push("<!DOCTYPE html>"), os(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return os(e, n, t, r);
      e.push(Tt(t)), i = l = null;
      for (u in n) if (We.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        case "style":
          yh(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          gh(u) && typeof s != "function" && typeof s != "symbol" && e.push(" ", u, '="', De(s), '"');
      }
      return e.push(">"), yl(e, i, l), l;
  }
}
function qc(e, t, n) {
  if (e.push('<!--$?--><template id="'), n === null) throw Error(D(395));
  return e.push(n), e.push('"></template>');
}
function Uy(e, t, n, r) {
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
function By(e, t) {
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
var Vy = /[<\u2028\u2029]/g;
function ls(e) {
  return JSON.stringify(e).replace(Vy, function(t) {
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
function Wy(e, t) {
  return t = t === void 0 ? "" : t, { bootstrapChunks: [], startInlineScript: "<script>", placeholderPrefix: t + "P:", segmentPrefix: t + "S:", boundaryPrefix: t + "B:", idPrefix: t, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1, generateStaticMarkup: e };
}
function Jc(e, t, n, r) {
  return n.generateStaticMarkup ? (e.push(De(t)), !1) : (t === "" ? e = r : (r && e.push("<!-- -->"), e.push(De(t)), e = !0), e);
}
var no = Object.assign, Hy = Symbol.for("react.element"), vh = Symbol.for("react.portal"), wh = Symbol.for("react.fragment"), xh = Symbol.for("react.strict_mode"), kh = Symbol.for("react.profiler"), Sh = Symbol.for("react.provider"), Ch = Symbol.for("react.context"), _h = Symbol.for("react.forward_ref"), Eh = Symbol.for("react.suspense"), Nh = Symbol.for("react.suspense_list"), $h = Symbol.for("react.memo"), wu = Symbol.for("react.lazy"), Qy = Symbol.for("react.scope"), Yy = Symbol.for("react.debug_trace_mode"), Ky = Symbol.for("react.legacy_hidden"), Gy = Symbol.for("react.default_value"), ed = Symbol.iterator;
function ca(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case wh:
      return "Fragment";
    case vh:
      return "Portal";
    case kh:
      return "Profiler";
    case xh:
      return "StrictMode";
    case Eh:
      return "Suspense";
    case Nh:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ch:
      return (e.displayName || "Context") + ".Consumer";
    case Sh:
      return (e._context.displayName || "Context") + ".Provider";
    case _h:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case $h:
      return t = e.displayName || null, t !== null ? t : ca(e.type) || "Memo";
    case wu:
      t = e._payload, e = e._init;
      try {
        return ca(e(t));
      } catch {
      }
  }
  return null;
}
var Th = {};
function td(e, t) {
  if (e = e.contextTypes, !e) return Th;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var In = null;
function _i(e, t) {
  if (e !== t) {
    e.context._currentValue2 = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(D(401));
    } else {
      if (n === null) throw Error(D(401));
      _i(e, n);
    }
    t.context._currentValue2 = t.value;
  }
}
function jh(e) {
  e.context._currentValue2 = e.parentValue, e = e.parent, e !== null && jh(e);
}
function Ph(e) {
  var t = e.parent;
  t !== null && Ph(t), e.context._currentValue2 = e.value;
}
function bh(e, t) {
  if (e.context._currentValue2 = e.parentValue, e = e.parent, e === null) throw Error(D(402));
  e.depth === t.depth ? _i(e, t) : bh(e, t);
}
function Rh(e, t) {
  var n = t.parent;
  if (n === null) throw Error(D(402));
  e.depth === n.depth ? _i(e, n) : Rh(e, n), t.context._currentValue2 = t.value;
}
function Zl(e) {
  var t = In;
  t !== e && (t === null ? Ph(e) : e === null ? jh(t) : t.depth === e.depth ? _i(t, e) : t.depth > e.depth ? bh(t, e) : Rh(t, e), In = e);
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
  var l = { queue: [], replace: !1 };
  e._reactInternals = l;
  var i = t.contextType;
  if (e.context = typeof i == "object" && i !== null ? i._currentValue2 : r, i = t.getDerivedStateFromProps, typeof i == "function" && (i = i(n, o), o = i == null ? o : no({}, o, i), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && nd.enqueueReplaceState(e, e.state, null), l.queue !== null && 0 < l.queue.length) if (t = l.queue, i = l.replace, l.queue = null, l.replace = !1, i && t.length === 1) e.state = t[0];
  else {
    for (l = i ? t[0] : e.state, o = !0, i = i ? 1 : 0; i < t.length; i++) {
      var s = t[i];
      s = typeof s == "function" ? s.call(e, l, n, r) : s, s != null && (o ? (o = !1, l = no({}, l, s)) : no(l, s));
    }
    e.state = l;
  }
  else l.queue = null;
}
var Xy = { id: 1, overflow: "" };
function da(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - vl(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - vl(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    return l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, { id: 1 << 32 - vl(t) + o | n << o | r, overflow: l + e };
  }
  return { id: 1 << l | n << o | r, overflow: e };
}
var vl = Math.clz32 ? Math.clz32 : Jy, Zy = Math.log, qy = Math.LN2;
function Jy(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Zy(e) / qy | 0) | 0;
}
function ev(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var tv = typeof Object.is == "function" ? Object.is : ev, Gt = null, xu = null, wl = null, ne = null, Vr = !1, ql = !1, Co = 0, cn = null, Ei = 0;
function jn() {
  if (Gt === null) throw Error(D(321));
  return Gt;
}
function od() {
  if (0 < Ei) throw Error(D(312));
  return { memoizedState: null, queue: null, next: null };
}
function ku() {
  return ne === null ? wl === null ? (Vr = !1, wl = ne = od()) : (Vr = !0, ne = wl) : ne.next === null ? (Vr = !1, ne = ne.next = od()) : (Vr = !0, ne = ne.next), ne;
}
function Su() {
  xu = Gt = null, ql = !1, wl = null, Ei = 0, ne = cn = null;
}
function zh(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function ld(e, t, n) {
  if (Gt = jn(), ne = ku(), Vr) {
    var r = ne.queue;
    if (t = r.dispatch, cn !== null && (n = cn.get(r), n !== void 0)) {
      cn.delete(r), r = ne.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return ne.memoizedState = r, [r, t];
    }
    return [ne.memoizedState, t];
  }
  return e = e === zh ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, ne.memoizedState = e, e = ne.queue = { last: null, dispatch: null }, e = e.dispatch = nv.bind(null, Gt, e), [ne.memoizedState, e];
}
function id(e, t) {
  if (Gt = jn(), ne = ku(), t = t === void 0 ? null : t, ne !== null) {
    var n = ne.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!tv(t[o], r[o])) {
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
function nv(e, t, n) {
  if (25 <= Ei) throw Error(D(301));
  if (e === Gt) if (ql = !0, e = { action: n, next: null }, cn === null && (cn = /* @__PURE__ */ new Map()), n = cn.get(t), n === void 0) cn.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function rv() {
  throw Error(D(394));
}
function qo() {
}
var sd = { readContext: function(e) {
  return e._currentValue2;
}, useContext: function(e) {
  return jn(), e._currentValue2;
}, useMemo: id, useReducer: ld, useRef: function(e) {
  Gt = jn(), ne = ku();
  var t = ne.memoizedState;
  return t === null ? (e = { current: e }, ne.memoizedState = e) : t;
}, useState: function(e) {
  return ld(zh, e);
}, useInsertionEffect: qo, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return id(function() {
    return e;
  }, t);
}, useImperativeHandle: qo, useEffect: qo, useDebugValue: qo, useDeferredValue: function(e) {
  return jn(), e;
}, useTransition: function() {
  return jn(), [
    !1,
    rv
  ];
}, useId: function() {
  var e = xu.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - vl(e) - 1)).toString(32) + t;
  var n = xl;
  if (n === null) throw Error(D(404));
  return t = Co++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return jn(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(D(407));
  return n();
} }, xl = null, is = mh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function ov(e) {
  return console.error(e), null;
}
function Wr() {
}
function lv(e, t, n, r, o, l, i, s, a) {
  var u = [], p = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: p, pingedTasks: u, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? ov : o, onAllReady: Wr, onShellReady: i === void 0 ? Wr : i, onShellError: Wr, onFatalError: Wr }, n = Jl(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = Cu(t, e, null, n, p, Th, null, Xy), u.push(e), t;
}
function Cu(e, t, n, r, o, l, i, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var a = { node: t, ping: function() {
    var u = e.pingedTasks;
    u.push(a), u.length === 1 && Lh(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: l, context: i, treeContext: s };
  return o.add(a), a;
}
function Jl(e, t, n, r, o, l) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: l };
}
function _o(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function ei(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, e.destination.destroy(t)) : (e.status = 1, e.fatalError = t);
}
function ad(e, t, n, r, o) {
  for (Gt = {}, xu = t, Co = 0, e = n(r, o); ql; ) ql = !1, Co = 0, Ei += 1, ne = null, e = n(r, o);
  return Su(), e;
}
function ud(e, t, n, r) {
  var o = n.render(), l = r.childContextTypes;
  if (l != null) {
    var i = t.legacyContext;
    if (typeof n.getChildContext != "function") r = i;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in l)) throw Error(D(108, ca(r) || "Unknown", s));
      r = no({}, i, n);
    }
    t.legacyContext = r, tt(e, t, o), t.legacyContext = i;
  } else tt(e, t, o);
}
function cd(e, t) {
  if (e && e.defaultProps) {
    t = no({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function fa(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = td(n, t.legacyContext);
    var l = n.contextType;
    l = new n(r, typeof l == "object" && l !== null ? l._currentValue2 : o), rd(l, n, r, o), ud(e, t, l, n);
  } else {
    l = td(n, t.legacyContext), o = ad(e, t, n, r, l);
    var i = Co !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) rd(o, n, r, l), ud(e, t, o, n);
    else if (i) {
      r = t.treeContext, t.treeContext = da(r, 1, 0);
      try {
        tt(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else tt(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, l = Ay(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, i = o.formatContext, o.formatContext = Fy(i, n, r), pa(e, t, l), o.formatContext = i, n) {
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
      case Ky:
      case Yy:
      case xh:
      case kh:
      case wh:
        tt(e, t, r.children);
        return;
      case Nh:
        tt(e, t, r.children);
        return;
      case Qy:
        throw Error(D(343));
      case Eh:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, l = r.fallback, r = r.children, i = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: i, errorDigest: null }, a = Jl(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(a), o.lastPushedText = !1;
          var u = Jl(e, 0, null, o.formatContext, !1, !1);
          u.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = u;
          try {
            if (pa(
              e,
              t,
              r
            ), e.responseState.generateStaticMarkup || u.lastPushedText && u.textEmbedded && u.chunks.push("<!-- -->"), u.status = 1, ti(s, u), s.pendingTasks === 0) break e;
          } catch (p) {
            u.status = 4, s.forceClientRender = !0, s.errorDigest = _o(e, p);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = Cu(e, l, n, a, i, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case _h:
        if (r = ad(e, t, n.render, r, o), Co !== 0) {
          n = t.treeContext, t.treeContext = da(n, 1, 0);
          try {
            tt(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else tt(e, t, r);
        return;
      case $h:
        n = n.type, r = cd(n, r), fa(e, t, n, r, o);
        return;
      case Sh:
        if (o = r.children, n = n._context, r = r.value, l = n._currentValue2, n._currentValue2 = r, i = In, In = r = { parent: i, depth: i === null ? 0 : i.depth + 1, context: n, parentValue: l, value: r }, t.context = r, tt(e, t, o), e = In, e === null) throw Error(D(403));
        r = e.parentValue, e.context._currentValue2 = r === Gy ? e.context._defaultValue : r, e = In = e.parent, t.context = e;
        return;
      case Ch:
        r = r.children, r = r(n._currentValue2), tt(e, t, r);
        return;
      case wu:
        o = n._init, n = o(n._payload), r = cd(n, r), fa(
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
function tt(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case Hy:
        fa(e, t, n.type, n.props, n.ref);
        return;
      case vh:
        throw Error(D(257));
      case wu:
        var r = n._init;
        n = r(n._payload), tt(e, t, n);
        return;
    }
    if (ua(n)) {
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
    var l = t.treeContext;
    t.treeContext = da(l, r, o);
    try {
      pa(e, t, n[o]);
    } finally {
      t.treeContext = l;
    }
  }
}
function pa(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, l = t.context;
  try {
    return tt(e, t, n);
  } catch (a) {
    if (Su(), typeof a == "object" && a !== null && typeof a.then == "function") {
      n = a;
      var i = t.blockedSegment, s = Jl(e, i.chunks.length, null, i.formatContext, i.lastPushedText, !0);
      i.children.push(s), i.lastPushedText = !1, e = Cu(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, Zl(l);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, Zl(l), a;
  }
}
function iv(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, Ih(this, t, e);
}
function Mh(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.push(null))) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(D(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return Mh(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function ti(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && ti(e, n);
  } else e.completedSegments.push(t);
}
function Ih(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(D(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Wr, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && ti(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(iv, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (ti(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function Lh(e) {
  if (e.status !== 2) {
    var t = In, n = is.current;
    is.current = sd;
    var r = xl;
    xl = e.responseState;
    try {
      var o = e.pingedTasks, l;
      for (l = 0; l < o.length; l++) {
        var i = o[l], s = e, a = i.blockedSegment;
        if (a.status === 0) {
          Zl(i.context);
          try {
            tt(s, i, i.node), s.responseState.generateStaticMarkup || a.lastPushedText && a.textEmbedded && a.chunks.push("<!-- -->"), i.abortSet.delete(i), a.status = 1, Ih(s, i.blockedBoundary, a);
          } catch (y) {
            if (Su(), typeof y == "object" && y !== null && typeof y.then == "function") {
              var u = i.ping;
              y.then(u, u);
            } else {
              i.abortSet.delete(i), a.status = 4;
              var p = i.blockedBoundary, h = y, g = _o(s, h);
              if (p === null ? ei(s, h) : (p.pendingTasks--, p.forceClientRender || (p.forceClientRender = !0, p.errorDigest = g, p.parentFlushed && s.clientRenderedBoundaries.push(p))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var v = s.onAllReady;
                v();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, l), e.destination !== null && _u(e, e.destination);
    } catch (y) {
      _o(e, y), ei(e, y);
    } finally {
      xl = r, is.current = n, n === sd && Zl(t);
    }
  }
}
function Jo(e, t, n) {
  switch (n.parentFlushed = !0, n.status) {
    case 0:
      var r = n.id = e.nextSegmentId++;
      return n.lastPushedText = !1, n.textEmbedded = !1, e = e.responseState, t.push('<template id="'), t.push(e.placeholderPrefix), e = r.toString(16), t.push(e), t.push('"></template>');
    case 1:
      n.status = 2;
      var o = !0;
      r = n.chunks;
      var l = 0;
      n = n.children;
      for (var i = 0; i < n.length; i++) {
        for (o = n[i]; l < o.index; l++) t.push(r[l]);
        o = Ni(e, t, o);
      }
      for (; l < r.length - 1; l++) t.push(r[l]);
      return l < r.length && (o = t.push(r[l])), o;
    default:
      throw Error(D(390));
  }
}
function Ni(e, t, n) {
  var r = n.boundary;
  if (r === null) return Jo(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) return e.responseState.generateStaticMarkup || (r = r.errorDigest, t.push("<!--$!-->"), t.push("<template"), r && (t.push(' data-dgst="'), r = De(r), t.push(r), t.push('"')), t.push("></template>")), Jo(e, t, n), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
  if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, l = o.nextSuspenseID++;
    return o = o.boundaryPrefix + l.toString(16), r = r.id = o, qc(t, e.responseState, r), Jo(e, t, n), t.push("<!--/$-->");
  }
  if (r.byteSize > e.progressiveChunkSize) return r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), qc(t, e.responseState, r.id), Jo(e, t, n), t.push("<!--/$-->");
  if (e.responseState.generateStaticMarkup || t.push("<!--$-->"), n = r.completedSegments, n.length !== 1) throw Error(D(391));
  return Ni(e, t, n[0]), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
}
function fd(e, t, n) {
  return Uy(t, e.responseState, n.formatContext, n.id), Ni(e, t, n), By(t, n.formatContext);
}
function pd(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) Fh(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, t.push(e.startInlineScript), e.sentCompleteBoundaryFunction ? t.push('$RC("') : (e.sentCompleteBoundaryFunction = !0, t.push('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("')), r === null) throw Error(D(395));
  return n = n.toString(16), t.push(r), t.push('","'), t.push(e.segmentPrefix), t.push(n), t.push('")<\/script>');
}
function Fh(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(D(392));
    return fd(e, t, r);
  }
  return fd(e, t, r), e = e.responseState, t.push(e.startInlineScript), e.sentCompleteSegmentFunction ? t.push('$RS("') : (e.sentCompleteSegmentFunction = !0, t.push('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("')), t.push(e.segmentPrefix), o = o.toString(16), t.push(o), t.push('","'), t.push(e.placeholderPrefix), t.push(o), t.push('")<\/script>');
}
function _u(e, t) {
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      Ni(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) t.push(r[n]);
      n < r.length && t.push(r[n]);
    }
    var o = e.clientRenderedBoundaries, l;
    for (l = 0; l < o.length; l++) {
      var i = o[l];
      r = t;
      var s = e.responseState, a = i.id, u = i.errorDigest, p = i.errorMessage, h = i.errorComponentStack;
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
        e.destination = null, l++, o.splice(0, l);
        return;
      }
    }
    o.splice(0, l);
    var k = e.completedBoundaries;
    for (l = 0; l < k.length; l++) if (!pd(e, t, k[l])) {
      e.destination = null, l++, k.splice(0, l);
      return;
    }
    k.splice(0, l);
    var S = e.partialBoundaries;
    for (l = 0; l < S.length; l++) {
      var f = S[l];
      e: {
        o = e, i = t;
        var c = f.completedSegments;
        for (s = 0; s < c.length; s++) if (!Fh(o, i, f, c[s])) {
          s++, c.splice(0, s);
          var m = !1;
          break e;
        }
        c.splice(0, s), m = !0;
      }
      if (!m) {
        e.destination = null, l++, S.splice(0, l);
        return;
      }
    }
    S.splice(0, l);
    var w = e.completedBoundaries;
    for (l = 0; l < w.length; l++) if (!pd(e, t, w[l])) {
      e.destination = null, l++, w.splice(0, l);
      return;
    }
    w.splice(0, l);
  } finally {
    e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.push(null);
  }
}
function sv(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return Mh(r, e, t);
    }), n.clear(), e.destination !== null && _u(e, e.destination);
  } catch (r) {
    _o(e, r), ei(e, r);
  }
}
function av() {
}
function Dh(e, t, n, r) {
  var o = !1, l = null, i = "", s = { push: function(u) {
    return u !== null && (i += u), !0;
  }, destroy: function(u) {
    o = !0, l = u;
  } }, a = !1;
  if (e = lv(e, Wy(n, t ? t.identifierPrefix : void 0), { insertionMode: 1, selectedValue: null }, 1 / 0, av, void 0, function() {
    a = !0;
  }), Lh(e), sv(e, r), e.status === 1) e.status = 2, s.destroy(e.fatalError);
  else if (e.status !== 2 && e.destination === null) {
    e.destination = s;
    try {
      _u(e, s);
    } catch (u) {
      _o(e, u), ei(e, u);
    }
  }
  if (o) throw l;
  if (!a) throw Error(D(426));
  return i;
}
Nr.renderToNodeStream = function() {
  throw Error(D(207));
};
Nr.renderToStaticMarkup = function(e, t) {
  return Dh(e, t, !0, 'The server used "renderToStaticMarkup" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
Nr.renderToStaticNodeStream = function() {
  throw Error(D(208));
};
Nr.renderToString = function(e, t) {
  return Dh(e, t, !1, 'The server used "renderToString" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
Nr.version = "18.3.1";
var Eu = {};
var Oh = C;
function A(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var nt = null, rt = 0;
function I(e, t) {
  if (t.length !== 0) if (512 < t.length) 0 < rt && (e.enqueue(new Uint8Array(nt.buffer, 0, rt)), nt = new Uint8Array(512), rt = 0), e.enqueue(t);
  else {
    var n = nt.length - rt;
    n < t.length && (n === 0 ? e.enqueue(nt) : (nt.set(t.subarray(0, n), rt), e.enqueue(nt), t = t.subarray(n)), nt = new Uint8Array(512), rt = 0), nt.set(t, rt), rt += t.length;
  }
}
function ae(e, t) {
  return I(e, t), !0;
}
function hd(e) {
  nt && 0 < rt && (e.enqueue(new Uint8Array(nt.buffer, 0, rt)), nt = null, rt = 0);
}
var Ah = new TextEncoder();
function B(e) {
  return Ah.encode(e);
}
function P(e) {
  return Ah.encode(e);
}
function Uh(e, t) {
  typeof e.error == "function" ? e.error(t) : e.close();
}
var He = Object.prototype.hasOwnProperty, uv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, md = {}, gd = {};
function Bh(e) {
  return He.call(gd, e) ? !0 : He.call(md, e) ? !1 : uv.test(e) ? gd[e] = !0 : (md[e] = !0, !1);
}
function Ve(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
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
var Nu = /[\-:]([a-z])/g;
function $u(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Nu,
    $u
  );
  je[t] = new Ve(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Nu, $u);
  je[t] = new Ve(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Nu, $u);
  je[t] = new Ve(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  je[e] = new Ve(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
je.xlinkHref = new Ve("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  je[e] = new Ve(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var kl = {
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
}, cv = ["Webkit", "ms", "Moz", "O"];
Object.keys(kl).forEach(function(e) {
  cv.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), kl[t] = kl[e];
  });
});
var dv = /["'&<>]/;
function Ee(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = dv.exec(e);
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
var fv = /([A-Z])/g, pv = /^ms-/, ha = Array.isArray, hv = P("<script>"), mv = P("<\/script>"), gv = P('<script src="'), yv = P('<script type="module" src="'), yd = P('" async=""><\/script>'), vv = /(<\/|<)(s)(cript)/gi;
function wv(e, t, n, r) {
  return "" + t + (n === "s" ? "\\u0073" : "\\u0053") + r;
}
function xv(e, t, n, r, o) {
  e = e === void 0 ? "" : e, t = t === void 0 ? hv : P('<script nonce="' + Ee(t) + '">');
  var l = [];
  if (n !== void 0 && l.push(t, B(("" + n).replace(vv, wv)), mv), r !== void 0) for (n = 0; n < r.length; n++) l.push(gv, B(Ee(r[n])), yd);
  if (o !== void 0) for (r = 0; r < o.length; r++) l.push(yv, B(Ee(o[r])), yd);
  return { bootstrapChunks: l, startInlineScript: t, placeholderPrefix: P(e + "P:"), segmentPrefix: P(e + "S:"), boundaryPrefix: e + "B:", idPrefix: e, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1 };
}
function jt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function kv(e) {
  return jt(e === "http://www.w3.org/2000/svg" ? 2 : e === "http://www.w3.org/1998/Math/MathML" ? 3 : 0, null);
}
function Sv(e, t, n) {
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
var Tu = P("<!-- -->");
function vd(e, t, n, r) {
  return t === "" ? r : (r && e.push(Tu), e.push(B(Ee(t))), !0);
}
var wd = /* @__PURE__ */ new Map(), Cv = P(' style="'), xd = P(":"), _v = P(";");
function Vh(e, t, n) {
  if (typeof n != "object") throw Error(A(62));
  t = !0;
  for (var r in n) if (He.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var l = B(Ee(r));
        o = B(Ee(("" + o).trim()));
      } else {
        l = r;
        var i = wd.get(l);
        i !== void 0 || (i = P(Ee(l.replace(fv, "-$1").toLowerCase().replace(pv, "-ms-"))), wd.set(l, i)), l = i, o = typeof o == "number" ? o === 0 || He.call(kl, r) ? B("" + o) : B(o + "px") : B(Ee(("" + o).trim()));
      }
      t ? (t = !1, e.push(Cv, l, xd, o)) : e.push(_v, l, xd, o);
    }
  }
  t || e.push(Pn);
}
var Jt = P(" "), Gn = P('="'), Pn = P('"'), kd = P('=""');
function Je(e, t, n, r) {
  switch (n) {
    case "style":
      Vh(e, t, r);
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
      switch (n = B(t.attributeName), t.type) {
        case 3:
          r && e.push(Jt, n, kd);
          break;
        case 4:
          r === !0 ? e.push(Jt, n, kd) : r !== !1 && e.push(Jt, n, Gn, B(Ee(r)), Pn);
          break;
        case 5:
          isNaN(r) || e.push(Jt, n, Gn, B(Ee(r)), Pn);
          break;
        case 6:
          !isNaN(r) && 1 <= r && e.push(Jt, n, Gn, B(Ee(r)), Pn);
          break;
        default:
          t.sanitizeURL && (r = "" + r), e.push(Jt, n, Gn, B(Ee(r)), Pn);
      }
    } else if (Bh(n)) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (t = n.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-") return;
      }
      e.push(Jt, B(n), Gn, B(Ee(r)), Pn);
    }
  }
}
var en = P(">"), Sd = P("/>");
function Sl(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(A(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(A(61));
    t = t.__html, t != null && e.push(B("" + t));
  }
}
function Ev(e) {
  var t = "";
  return Oh.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
var ss = P(' selected=""');
function as(e, t, n, r) {
  e.push(Pt(n));
  var o = n = null, l;
  for (l in t) if (He.call(t, l)) {
    var i = t[l];
    if (i != null) switch (l) {
      case "children":
        n = i;
        break;
      case "dangerouslySetInnerHTML":
        o = i;
        break;
      default:
        Je(e, r, l, i);
    }
  }
  return e.push(en), Sl(e, o, n), typeof n == "string" ? (e.push(B(Ee(n))), null) : n;
}
var us = P(`
`), Nv = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Cd = /* @__PURE__ */ new Map();
function Pt(e) {
  var t = Cd.get(e);
  if (t === void 0) {
    if (!Nv.test(e)) throw Error(A(65, e));
    t = P("<" + e), Cd.set(e, t);
  }
  return t;
}
var $v = P("<!DOCTYPE html>");
function Tv(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(Pt("select"));
      var l = null, i = null;
      for (p in n) if (He.call(n, p)) {
        var s = n[p];
        if (s != null) switch (p) {
          case "children":
            l = s;
            break;
          case "dangerouslySetInnerHTML":
            i = s;
            break;
          case "defaultValue":
          case "value":
            break;
          default:
            Je(e, r, p, s);
        }
      }
      return e.push(en), Sl(e, i, l), l;
    case "option":
      i = o.selectedValue, e.push(Pt("option"));
      var a = s = null, u = null, p = null;
      for (l in n) if (He.call(n, l)) {
        var h = n[l];
        if (h != null) switch (l) {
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
            Je(e, r, l, h);
        }
      }
      if (i != null) if (n = a !== null ? "" + a : Ev(s), ha(i)) {
        for (r = 0; r < i.length; r++)
          if ("" + i[r] === n) {
            e.push(ss);
            break;
          }
      } else "" + i === n && e.push(ss);
      else u && e.push(ss);
      return e.push(en), Sl(e, p, s), s;
    case "textarea":
      e.push(Pt("textarea")), p = i = l = null;
      for (s in n) if (He.call(n, s) && (a = n[s], a != null)) switch (s) {
        case "children":
          p = a;
          break;
        case "value":
          l = a;
          break;
        case "defaultValue":
          i = a;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(A(91));
        default:
          Je(e, r, s, a);
      }
      if (l === null && i !== null && (l = i), e.push(en), p != null) {
        if (l != null) throw Error(A(92));
        if (ha(p) && 1 < p.length) throw Error(A(93));
        l = "" + p;
      }
      return typeof l == "string" && l[0] === `
` && e.push(us), l !== null && e.push(B(Ee("" + l))), null;
    case "input":
      e.push(Pt("input")), a = p = s = l = null;
      for (i in n) if (He.call(n, i) && (u = n[i], u != null)) switch (i) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(A(399, "input"));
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
          l = u;
          break;
        default:
          Je(e, r, i, u);
      }
      return p !== null ? Je(
        e,
        r,
        "checked",
        p
      ) : a !== null && Je(e, r, "checked", a), l !== null ? Je(e, r, "value", l) : s !== null && Je(e, r, "value", s), e.push(Sd), null;
    case "menuitem":
      e.push(Pt("menuitem"));
      for (var g in n) if (He.call(n, g) && (l = n[g], l != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(A(400));
        default:
          Je(e, r, g, l);
      }
      return e.push(en), null;
    case "title":
      e.push(Pt("title")), l = null;
      for (h in n) if (He.call(n, h) && (i = n[h], i != null)) switch (h) {
        case "children":
          l = i;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(A(434));
        default:
          Je(e, r, h, i);
      }
      return e.push(en), l;
    case "listing":
    case "pre":
      e.push(Pt(t)), i = l = null;
      for (a in n) if (He.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        default:
          Je(e, r, a, s);
      }
      if (e.push(en), i != null) {
        if (l != null) throw Error(A(60));
        if (typeof i != "object" || !("__html" in i)) throw Error(A(61));
        n = i.__html, n != null && (typeof n == "string" && 0 < n.length && n[0] === `
` ? e.push(us, B(n)) : e.push(B("" + n)));
      }
      return typeof l == "string" && l[0] === `
` && e.push(us), l;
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
      for (var v in n) if (He.call(n, v) && (l = n[v], l != null)) switch (v) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(A(399, t));
        default:
          Je(e, r, v, l);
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
      return as(e, n, t, r);
    case "html":
      return o.insertionMode === 0 && e.push($v), as(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return as(e, n, t, r);
      e.push(Pt(t)), i = l = null;
      for (u in n) if (He.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        case "style":
          Vh(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          Bh(u) && typeof s != "function" && typeof s != "symbol" && e.push(Jt, B(u), Gn, B(Ee(s)), Pn);
      }
      return e.push(en), Sl(e, i, l), l;
  }
}
var jv = P("</"), Pv = P(">"), bv = P('<template id="'), Rv = P('"></template>'), zv = P("<!--$-->"), Mv = P('<!--$?--><template id="'), Iv = P('"></template>'), Lv = P("<!--$!-->"), Fv = P("<!--/$-->"), Dv = P("<template"), Ov = P('"'), Av = P(' data-dgst="');
P(' data-msg="');
P(' data-stck="');
var Uv = P("></template>");
function _d(e, t, n) {
  if (I(e, Mv), n === null) throw Error(A(395));
  return I(e, n), ae(e, Iv);
}
var Bv = P('<div hidden id="'), Vv = P('">'), Wv = P("</div>"), Hv = P('<svg aria-hidden="true" style="display:none" id="'), Qv = P('">'), Yv = P("</svg>"), Kv = P('<math aria-hidden="true" style="display:none" id="'), Gv = P('">'), Xv = P("</math>"), Zv = P('<table hidden id="'), qv = P('">'), Jv = P("</table>"), e1 = P('<table hidden><tbody id="'), t1 = P('">'), n1 = P("</tbody></table>"), r1 = P('<table hidden><tr id="'), o1 = P('">'), l1 = P("</tr></table>"), i1 = P('<table hidden><colgroup id="'), s1 = P('">'), a1 = P("</colgroup></table>");
function u1(e, t, n, r) {
  switch (n.insertionMode) {
    case 0:
    case 1:
      return I(e, Bv), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, Vv);
    case 2:
      return I(e, Hv), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, Qv);
    case 3:
      return I(e, Kv), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, Gv);
    case 4:
      return I(e, Zv), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, qv);
    case 5:
      return I(e, e1), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, t1);
    case 6:
      return I(e, r1), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, o1);
    case 7:
      return I(
        e,
        i1
      ), I(e, t.segmentPrefix), I(e, B(r.toString(16))), ae(e, s1);
    default:
      throw Error(A(397));
  }
}
function c1(e, t) {
  switch (t.insertionMode) {
    case 0:
    case 1:
      return ae(e, Wv);
    case 2:
      return ae(e, Yv);
    case 3:
      return ae(e, Xv);
    case 4:
      return ae(e, Jv);
    case 5:
      return ae(e, n1);
    case 6:
      return ae(e, l1);
    case 7:
      return ae(e, a1);
    default:
      throw Error(A(397));
  }
}
var d1 = P('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("'), f1 = P('$RS("'), p1 = P('","'), h1 = P('")<\/script>'), m1 = P('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("'), g1 = P('$RC("'), y1 = P('","'), v1 = P('")<\/script>'), w1 = P('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("'), x1 = P('$RX("'), k1 = P('"'), S1 = P(")<\/script>"), cs = P(","), C1 = /[<\u2028\u2029]/g;
function ds(e) {
  return JSON.stringify(e).replace(C1, function(t) {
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
var ro = Object.assign, _1 = Symbol.for("react.element"), Wh = Symbol.for("react.portal"), Hh = Symbol.for("react.fragment"), Qh = Symbol.for("react.strict_mode"), Yh = Symbol.for("react.profiler"), Kh = Symbol.for("react.provider"), Gh = Symbol.for("react.context"), Xh = Symbol.for("react.forward_ref"), Zh = Symbol.for("react.suspense"), qh = Symbol.for("react.suspense_list"), Jh = Symbol.for("react.memo"), ju = Symbol.for("react.lazy"), E1 = Symbol.for("react.scope"), N1 = Symbol.for("react.debug_trace_mode"), $1 = Symbol.for("react.legacy_hidden"), T1 = Symbol.for("react.default_value"), Ed = Symbol.iterator;
function ma(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Hh:
      return "Fragment";
    case Wh:
      return "Portal";
    case Yh:
      return "Profiler";
    case Qh:
      return "StrictMode";
    case Zh:
      return "Suspense";
    case qh:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Gh:
      return (e.displayName || "Context") + ".Consumer";
    case Kh:
      return (e._context.displayName || "Context") + ".Provider";
    case Xh:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Jh:
      return t = e.displayName || null, t !== null ? t : ma(e.type) || "Memo";
    case ju:
      t = e._payload, e = e._init;
      try {
        return ma(e(t));
      } catch {
      }
  }
  return null;
}
var em = {};
function Nd(e, t) {
  if (e = e.contextTypes, !e) return em;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var Ln = null;
function $i(e, t) {
  if (e !== t) {
    e.context._currentValue = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(A(401));
    } else {
      if (n === null) throw Error(A(401));
      $i(e, n);
    }
    t.context._currentValue = t.value;
  }
}
function tm(e) {
  e.context._currentValue = e.parentValue, e = e.parent, e !== null && tm(e);
}
function nm(e) {
  var t = e.parent;
  t !== null && nm(t), e.context._currentValue = e.value;
}
function rm(e, t) {
  if (e.context._currentValue = e.parentValue, e = e.parent, e === null) throw Error(A(402));
  e.depth === t.depth ? $i(e, t) : rm(e, t);
}
function om(e, t) {
  var n = t.parent;
  if (n === null) throw Error(A(402));
  e.depth === n.depth ? $i(e, n) : om(e, n), t.context._currentValue = t.value;
}
function ni(e) {
  var t = Ln;
  t !== e && (t === null ? nm(e) : e === null ? tm(t) : t.depth === e.depth ? $i(t, e) : t.depth > e.depth ? rm(t, e) : om(t, e), Ln = e);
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
  var l = { queue: [], replace: !1 };
  e._reactInternals = l;
  var i = t.contextType;
  if (e.context = typeof i == "object" && i !== null ? i._currentValue : r, i = t.getDerivedStateFromProps, typeof i == "function" && (i = i(n, o), o = i == null ? o : ro({}, o, i), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && $d.enqueueReplaceState(e, e.state, null), l.queue !== null && 0 < l.queue.length) if (t = l.queue, i = l.replace, l.queue = null, l.replace = !1, i && t.length === 1) e.state = t[0];
  else {
    for (l = i ? t[0] : e.state, o = !0, i = i ? 1 : 0; i < t.length; i++) {
      var s = t[i];
      s = typeof s == "function" ? s.call(e, l, n, r) : s, s != null && (o ? (o = !1, l = ro({}, l, s)) : ro(l, s));
    }
    e.state = l;
  }
  else l.queue = null;
}
var j1 = { id: 1, overflow: "" };
function ga(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - Cl(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - Cl(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    return l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, { id: 1 << 32 - Cl(t) + o | n << o | r, overflow: l + e };
  }
  return { id: 1 << l | n << o | r, overflow: e };
}
var Cl = Math.clz32 ? Math.clz32 : R1, P1 = Math.log, b1 = Math.LN2;
function R1(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (P1(e) / b1 | 0) | 0;
}
function z1(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var M1 = typeof Object.is == "function" ? Object.is : z1, Xt = null, Pu = null, _l = null, re = null, Hr = !1, ri = !1, Eo = 0, dn = null, Ti = 0;
function bn() {
  if (Xt === null) throw Error(A(321));
  return Xt;
}
function jd() {
  if (0 < Ti) throw Error(A(312));
  return { memoizedState: null, queue: null, next: null };
}
function bu() {
  return re === null ? _l === null ? (Hr = !1, _l = re = jd()) : (Hr = !0, re = _l) : re.next === null ? (Hr = !1, re = re.next = jd()) : (Hr = !0, re = re.next), re;
}
function Ru() {
  Pu = Xt = null, ri = !1, _l = null, Ti = 0, re = dn = null;
}
function lm(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Pd(e, t, n) {
  if (Xt = bn(), re = bu(), Hr) {
    var r = re.queue;
    if (t = r.dispatch, dn !== null && (n = dn.get(r), n !== void 0)) {
      dn.delete(r), r = re.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return re.memoizedState = r, [r, t];
    }
    return [re.memoizedState, t];
  }
  return e = e === lm ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, re.memoizedState = e, e = re.queue = { last: null, dispatch: null }, e = e.dispatch = I1.bind(null, Xt, e), [re.memoizedState, e];
}
function bd(e, t) {
  if (Xt = bn(), re = bu(), t = t === void 0 ? null : t, re !== null) {
    var n = re.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!M1(t[o], r[o])) {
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
function I1(e, t, n) {
  if (25 <= Ti) throw Error(A(301));
  if (e === Xt) if (ri = !0, e = { action: n, next: null }, dn === null && (dn = /* @__PURE__ */ new Map()), n = dn.get(t), n === void 0) dn.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function L1() {
  throw Error(A(394));
}
function el() {
}
var Rd = { readContext: function(e) {
  return e._currentValue;
}, useContext: function(e) {
  return bn(), e._currentValue;
}, useMemo: bd, useReducer: Pd, useRef: function(e) {
  Xt = bn(), re = bu();
  var t = re.memoizedState;
  return t === null ? (e = { current: e }, re.memoizedState = e) : t;
}, useState: function(e) {
  return Pd(lm, e);
}, useInsertionEffect: el, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return bd(function() {
    return e;
  }, t);
}, useImperativeHandle: el, useEffect: el, useDebugValue: el, useDeferredValue: function(e) {
  return bn(), e;
}, useTransition: function() {
  return bn(), [!1, L1];
}, useId: function() {
  var e = Pu.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - Cl(e) - 1)).toString(32) + t;
  var n = El;
  if (n === null) throw Error(A(404));
  return t = Eo++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return bn(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(A(407));
  return n();
} }, El = null, fs = Oh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function F1(e) {
  return console.error(e), null;
}
function Qr() {
}
function D1(e, t, n, r, o, l, i, s, a) {
  var u = [], p = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: p, pingedTasks: u, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? F1 : o, onAllReady: l === void 0 ? Qr : l, onShellReady: i === void 0 ? Qr : i, onShellError: s === void 0 ? Qr : s, onFatalError: a === void 0 ? Qr : a }, n = oi(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = zu(t, e, null, n, p, em, null, j1), u.push(e), t;
}
function zu(e, t, n, r, o, l, i, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var a = { node: t, ping: function() {
    var u = e.pingedTasks;
    u.push(a), u.length === 1 && am(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: l, context: i, treeContext: s };
  return o.add(a), a;
}
function oi(e, t, n, r, o, l) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: l };
}
function No(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function li(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, Uh(e.destination, t)) : (e.status = 1, e.fatalError = t);
}
function zd(e, t, n, r, o) {
  for (Xt = {}, Pu = t, Eo = 0, e = n(r, o); ri; ) ri = !1, Eo = 0, Ti += 1, re = null, e = n(r, o);
  return Ru(), e;
}
function Md(e, t, n, r) {
  var o = n.render(), l = r.childContextTypes;
  if (l != null) {
    var i = t.legacyContext;
    if (typeof n.getChildContext != "function") r = i;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in l)) throw Error(A(108, ma(r) || "Unknown", s));
      r = ro({}, i, n);
    }
    t.legacyContext = r, ot(e, t, o), t.legacyContext = i;
  } else ot(e, t, o);
}
function Id(e, t) {
  if (e && e.defaultProps) {
    t = ro({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ya(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = Nd(n, t.legacyContext);
    var l = n.contextType;
    l = new n(r, typeof l == "object" && l !== null ? l._currentValue : o), Td(l, n, r, o), Md(e, t, l, n);
  } else {
    l = Nd(n, t.legacyContext), o = zd(e, t, n, r, l);
    var i = Eo !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) Td(o, n, r, l), Md(e, t, o, n);
    else if (i) {
      r = t.treeContext, t.treeContext = ga(r, 1, 0);
      try {
        ot(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else ot(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, l = Tv(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, i = o.formatContext, o.formatContext = Sv(i, n, r), va(e, t, l), o.formatContext = i, n) {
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
        o.chunks.push(jv, B(n), Pv);
    }
    o.lastPushedText = !1;
  } else {
    switch (n) {
      case $1:
      case N1:
      case Qh:
      case Yh:
      case Hh:
        ot(e, t, r.children);
        return;
      case qh:
        ot(e, t, r.children);
        return;
      case E1:
        throw Error(A(343));
      case Zh:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, l = r.fallback, r = r.children, i = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: i, errorDigest: null }, a = oi(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(a), o.lastPushedText = !1;
          var u = oi(e, 0, null, o.formatContext, !1, !1);
          u.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = u;
          try {
            if (va(
              e,
              t,
              r
            ), u.lastPushedText && u.textEmbedded && u.chunks.push(Tu), u.status = 1, ii(s, u), s.pendingTasks === 0) break e;
          } catch (p) {
            u.status = 4, s.forceClientRender = !0, s.errorDigest = No(e, p);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = zu(e, l, n, a, i, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case Xh:
        if (r = zd(e, t, n.render, r, o), Eo !== 0) {
          n = t.treeContext, t.treeContext = ga(n, 1, 0);
          try {
            ot(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else ot(e, t, r);
        return;
      case Jh:
        n = n.type, r = Id(n, r), ya(e, t, n, r, o);
        return;
      case Kh:
        if (o = r.children, n = n._context, r = r.value, l = n._currentValue, n._currentValue = r, i = Ln, Ln = r = { parent: i, depth: i === null ? 0 : i.depth + 1, context: n, parentValue: l, value: r }, t.context = r, ot(e, t, o), e = Ln, e === null) throw Error(A(403));
        r = e.parentValue, e.context._currentValue = r === T1 ? e.context._defaultValue : r, e = Ln = e.parent, t.context = e;
        return;
      case Gh:
        r = r.children, r = r(n._currentValue), ot(e, t, r);
        return;
      case ju:
        o = n._init, n = o(n._payload), r = Id(n, r), ya(e, t, n, r, void 0);
        return;
    }
    throw Error(A(
      130,
      n == null ? n : typeof n,
      ""
    ));
  }
}
function ot(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case _1:
        ya(e, t, n.type, n.props, n.ref);
        return;
      case Wh:
        throw Error(A(257));
      case ju:
        var r = n._init;
        n = r(n._payload), ot(e, t, n);
        return;
    }
    if (ha(n)) {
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
    throw e = Object.prototype.toString.call(n), Error(A(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  typeof n == "string" ? (r = t.blockedSegment, r.lastPushedText = vd(t.blockedSegment.chunks, n, e.responseState, r.lastPushedText)) : typeof n == "number" && (r = t.blockedSegment, r.lastPushedText = vd(t.blockedSegment.chunks, "" + n, e.responseState, r.lastPushedText));
}
function Ld(e, t, n) {
  for (var r = n.length, o = 0; o < r; o++) {
    var l = t.treeContext;
    t.treeContext = ga(l, r, o);
    try {
      va(e, t, n[o]);
    } finally {
      t.treeContext = l;
    }
  }
}
function va(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, l = t.context;
  try {
    return ot(e, t, n);
  } catch (a) {
    if (Ru(), typeof a == "object" && a !== null && typeof a.then == "function") {
      n = a;
      var i = t.blockedSegment, s = oi(e, i.chunks.length, null, i.formatContext, i.lastPushedText, !0);
      i.children.push(s), i.lastPushedText = !1, e = zu(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, ni(l);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, ni(l), a;
  }
}
function O1(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, sm(this, t, e);
}
function im(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.close())) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(A(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return im(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function ii(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && ii(e, n);
  } else e.completedSegments.push(t);
}
function sm(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(A(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Qr, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && ii(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(O1, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (ii(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function am(e) {
  if (e.status !== 2) {
    var t = Ln, n = fs.current;
    fs.current = Rd;
    var r = El;
    El = e.responseState;
    try {
      var o = e.pingedTasks, l;
      for (l = 0; l < o.length; l++) {
        var i = o[l], s = e, a = i.blockedSegment;
        if (a.status === 0) {
          ni(i.context);
          try {
            ot(s, i, i.node), a.lastPushedText && a.textEmbedded && a.chunks.push(Tu), i.abortSet.delete(i), a.status = 1, sm(s, i.blockedBoundary, a);
          } catch (y) {
            if (Ru(), typeof y == "object" && y !== null && typeof y.then == "function") {
              var u = i.ping;
              y.then(u, u);
            } else {
              i.abortSet.delete(i), a.status = 4;
              var p = i.blockedBoundary, h = y, g = No(s, h);
              if (p === null ? li(s, h) : (p.pendingTasks--, p.forceClientRender || (p.forceClientRender = !0, p.errorDigest = g, p.parentFlushed && s.clientRenderedBoundaries.push(p))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var v = s.onAllReady;
                v();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, l), e.destination !== null && Mu(e, e.destination);
    } catch (y) {
      No(e, y), li(e, y);
    } finally {
      El = r, fs.current = n, n === Rd && ni(t);
    }
  }
}
function tl(e, t, n) {
  switch (n.parentFlushed = !0, n.status) {
    case 0:
      var r = n.id = e.nextSegmentId++;
      return n.lastPushedText = !1, n.textEmbedded = !1, e = e.responseState, I(t, bv), I(t, e.placeholderPrefix), e = B(r.toString(16)), I(t, e), ae(t, Rv);
    case 1:
      n.status = 2;
      var o = !0;
      r = n.chunks;
      var l = 0;
      n = n.children;
      for (var i = 0; i < n.length; i++) {
        for (o = n[i]; l < o.index; l++) I(t, r[l]);
        o = ji(e, t, o);
      }
      for (; l < r.length - 1; l++) I(t, r[l]);
      return l < r.length && (o = ae(t, r[l])), o;
    default:
      throw Error(A(390));
  }
}
function ji(e, t, n) {
  var r = n.boundary;
  if (r === null) return tl(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) r = r.errorDigest, ae(t, Lv), I(t, Dv), r && (I(t, Av), I(t, B(Ee(r))), I(t, Ov)), ae(t, Uv), tl(e, t, n);
  else if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, l = o.nextSuspenseID++;
    o = P(o.boundaryPrefix + l.toString(16)), r = r.id = o, _d(t, e.responseState, r), tl(e, t, n);
  } else if (r.byteSize > e.progressiveChunkSize) r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), _d(t, e.responseState, r.id), tl(e, t, n);
  else {
    if (ae(t, zv), n = r.completedSegments, n.length !== 1) throw Error(A(391));
    ji(e, t, n[0]);
  }
  return ae(t, Fv);
}
function Fd(e, t, n) {
  return u1(t, e.responseState, n.formatContext, n.id), ji(e, t, n), c1(t, n.formatContext);
}
function Dd(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) um(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, I(t, e.startInlineScript), e.sentCompleteBoundaryFunction ? I(t, g1) : (e.sentCompleteBoundaryFunction = !0, I(t, m1)), r === null) throw Error(A(395));
  return n = B(n.toString(16)), I(t, r), I(t, y1), I(t, e.segmentPrefix), I(t, n), ae(t, v1);
}
function um(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(A(392));
    return Fd(e, t, r);
  }
  return Fd(e, t, r), e = e.responseState, I(t, e.startInlineScript), e.sentCompleteSegmentFunction ? I(t, f1) : (e.sentCompleteSegmentFunction = !0, I(t, d1)), I(t, e.segmentPrefix), o = B(o.toString(16)), I(t, o), I(t, p1), I(t, e.placeholderPrefix), I(t, o), ae(t, h1);
}
function Mu(e, t) {
  nt = new Uint8Array(512), rt = 0;
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      ji(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) I(t, r[n]);
      n < r.length && ae(t, r[n]);
    }
    var o = e.clientRenderedBoundaries, l;
    for (l = 0; l < o.length; l++) {
      var i = o[l];
      r = t;
      var s = e.responseState, a = i.id, u = i.errorDigest, p = i.errorMessage, h = i.errorComponentStack;
      if (I(r, s.startInlineScript), s.sentClientRenderFunction ? I(r, x1) : (s.sentClientRenderFunction = !0, I(
        r,
        w1
      )), a === null) throw Error(A(395));
      I(r, a), I(r, k1), (u || p || h) && (I(r, cs), I(r, B(ds(u || "")))), (p || h) && (I(r, cs), I(r, B(ds(p || "")))), h && (I(r, cs), I(r, B(ds(h)))), ae(r, S1);
    }
    o.splice(0, l);
    var g = e.completedBoundaries;
    for (l = 0; l < g.length; l++) Dd(e, t, g[l]);
    g.splice(0, l), hd(t), nt = new Uint8Array(512), rt = 0;
    var v = e.partialBoundaries;
    for (l = 0; l < v.length; l++) {
      var y = v[l];
      e: {
        o = e, i = t;
        var k = y.completedSegments;
        for (s = 0; s < k.length; s++) if (!um(
          o,
          i,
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
        e.destination = null, l++, v.splice(0, l);
        return;
      }
    }
    v.splice(0, l);
    var f = e.completedBoundaries;
    for (l = 0; l < f.length; l++) Dd(e, t, f[l]);
    f.splice(0, l);
  } finally {
    hd(t), e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.close();
  }
}
function Od(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return im(r, e, t);
    }), n.clear(), e.destination !== null && Mu(e, e.destination);
  } catch (r) {
    No(e, r), li(e, r);
  }
}
Eu.renderToReadableStream = function(e, t) {
  return new Promise(function(n, r) {
    var o, l, i = new Promise(function(p, h) {
      l = p, o = h;
    }), s = D1(e, xv(t ? t.identifierPrefix : void 0, t ? t.nonce : void 0, t ? t.bootstrapScriptContent : void 0, t ? t.bootstrapScripts : void 0, t ? t.bootstrapModules : void 0), kv(t ? t.namespaceURI : void 0), t ? t.progressiveChunkSize : void 0, t ? t.onError : void 0, l, function() {
      var p = new ReadableStream({ type: "bytes", pull: function(h) {
        if (s.status === 1) s.status = 2, Uh(h, s.fatalError);
        else if (s.status !== 2 && s.destination === null) {
          s.destination = h;
          try {
            Mu(s, h);
          } catch (g) {
            No(s, g), li(s, g);
          }
        }
      }, cancel: function() {
        Od(s);
      } }, { highWaterMark: 0 });
      p.allReady = i, n(p);
    }, function(p) {
      i.catch(function() {
      }), r(p);
    }, o);
    if (t && t.signal) {
      var a = t.signal, u = function() {
        Od(s, a.reason), a.removeEventListener("abort", u);
      };
      a.addEventListener("abort", u);
    }
    am(s);
  });
};
Eu.version = "18.3.1";
var $r, cm;
$r = Nr, cm = Eu;
$r.version;
var A1 = $r.renderToString;
$r.renderToStaticMarkup;
$r.renderToNodeStream;
$r.renderToStaticNodeStream;
cm.renderToReadableStream;
var dm = { exports: {} }, U1 = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED", B1 = U1, V1 = B1;
function fm() {
}
function pm() {
}
pm.resetWarningCache = fm;
var W1 = function() {
  function e(r, o, l, i, s, a) {
    if (a !== V1) {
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
    checkPropTypes: pm,
    resetWarningCache: fm
  };
  return n.PropTypes = n, n;
};
dm.exports = W1();
var H1 = dm.exports;
const kt = /* @__PURE__ */ ef(H1);
var Q1 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function hm(e, t) {
  return e(t = { exports: {} }, t.exports), t.exports;
}
var Y1 = hm(function(e) {
  (function(t) {
    var n = function(S, f, c) {
      if (!a(f) || p(f) || h(f) || g(f) || s(f)) return f;
      var m, w = 0, N = 0;
      if (u(f)) for (m = [], N = f.length; w < N; w++) m.push(n(S, f[w], c));
      else for (var E in m = {}, f) Object.prototype.hasOwnProperty.call(f, E) && (m[S(E, c)] = n(S, f[E], c));
      return m;
    }, r = function(S) {
      return v(S) ? S : (S = S.replace(/[\-_\s]+(.)?/g, function(f, c) {
        return c ? c.toUpperCase() : "";
      })).substr(0, 1).toLowerCase() + S.substr(1);
    }, o = function(S) {
      var f = r(S);
      return f.substr(0, 1).toUpperCase() + f.substr(1);
    }, l = function(S, f) {
      return function(c, m) {
        var w = (m = m || {}).separator || "_", N = m.split || /(?=[A-Z])/;
        return c.split(N).join(w);
      }(S, f).toLowerCase();
    }, i = Object.prototype.toString, s = function(S) {
      return typeof S == "function";
    }, a = function(S) {
      return S === Object(S);
    }, u = function(S) {
      return i.call(S) == "[object Array]";
    }, p = function(S) {
      return i.call(S) == "[object Date]";
    }, h = function(S) {
      return i.call(S) == "[object RegExp]";
    }, g = function(S) {
      return i.call(S) == "[object Boolean]";
    }, v = function(S) {
      return (S -= 0) == S;
    }, y = function(S, f) {
      var c = f && "process" in f ? f.process : f;
      return typeof c != "function" ? S : function(m, w) {
        return c(m, S, w);
      };
    }, k = { camelize: r, decamelize: l, pascalize: o, depascalize: l, camelizeKeys: function(S, f) {
      return n(y(r, f), S);
    }, decamelizeKeys: function(S, f) {
      return n(y(l, f), S, f);
    }, pascalizeKeys: function(S, f) {
      return n(y(o, f), S);
    }, depascalizeKeys: function() {
      return this.decamelizeKeys.apply(this, arguments);
    } };
    e.exports ? e.exports = k : t.humps = k;
  })(Q1);
}).decamelize, K1 = function(e) {
  if (Array.isArray(e)) return e;
}, G1 = function(e, t) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) {
    var n = [], r = !0, o = !1, l = void 0;
    try {
      for (var i, s = e[Symbol.iterator](); !(r = (i = s.next()).done) && (n.push(i.value), !t || n.length !== t); r = !0) ;
    } catch (a) {
      o = !0, l = a;
    } finally {
      try {
        r || s.return == null || s.return();
      } finally {
        if (o) throw l;
      }
    }
    return n;
  }
}, Ad = function(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
  return r;
}, X1 = function(e, t) {
  if (e) {
    if (typeof e == "string") return Ad(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ad(e, t) : void 0;
  }
}, Z1 = function() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}, q1 = function(e, t) {
  return K1(e) || G1(e, t) || X1(e, t) || Z1();
}, mm = hm(function(e) {
  function t() {
    return e.exports = t = Object.assign || function(n) {
      for (var r = 1; r < arguments.length; r++) {
        var o = arguments[r];
        for (var l in o) Object.prototype.hasOwnProperty.call(o, l) && (n[l] = o[l]);
      }
      return n;
    }, t.apply(this, arguments);
  }
  e.exports = t;
}), J1 = function(e, t) {
  if (e == null) return {};
  var n, r, o = {}, l = Object.keys(e);
  for (r = 0; r < l.length; r++) n = l[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
  return o;
}, gm = function(e, t) {
  if (e == null) return {};
  var n, r, o = J1(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (r = 0; r < l.length; r++) n = l[r], t.indexOf(n) >= 0 || Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n]);
  }
  return o;
}, ew = C.createContext(null);
function ym(e) {
  var t = e.children, n = t === void 0 ? "" : t, r = gm(e, ["children"]);
  return typeof n != "string" && (n = A1(n)), At.createElement("template", mm({}, r, { dangerouslySetInnerHTML: { __html: n } }));
}
function vm(e) {
  var t = e.root, n = e.children;
  return fh.createPortal(n === void 0 ? null : n, t);
}
function tw(e) {
  var t = C.forwardRef(function(n, r) {
    var o, l, i = n.mode, s = i === void 0 ? "open" : i, a = n.delegatesFocus, u = a !== void 0 && a, p = n.styleSheets, h = p === void 0 ? [] : p, g = n.ssr, v = g !== void 0 && g, y = n.children, k = gm(n, ["mode", "delegatesFocus", "styleSheets", "ssr", "children"]), S = (l = C.useRef((o = r) && o.current), C.useEffect(function() {
      o && (o.current = l.current);
    }, [o]), l), f = C.useState(null), c = q1(f, 2), m = c[0], w = c[1], N = "node_".concat(s).concat(u);
    return C.useLayoutEffect(function() {
      if (S.current) try {
        if (typeof r == "function" && r(S.current), v) {
          var E = S.current.shadowRoot;
          return void w(E);
        }
        var j = S.current.attachShadow({ mode: s, delegatesFocus: u });
        h.length > 0 && (j.adoptedStyleSheets = h), w(j);
      } catch (x) {
        (function(b) {
          var z = b.error, G = b.styleSheets, H = b.root;
          switch (z.name) {
            case "NotSupportedError":
              G.length > 0 && (H.adoptedStyleSheets = G);
              break;
            default:
              throw z;
          }
        })({ error: x, styleSheets: h, root: m });
      }
    }, [r, S, h]), At.createElement(At.Fragment, null, At.createElement(e.tag, mm({ key: N, ref: S }, k), (m || v) && At.createElement(ew.Provider, { value: m }, v ? At.createElement(ym, { shadowroot: s, shadowrootmode: s }, e.render({ root: m, ssr: v, children: y })) : At.createElement(vm, { root: m }, e.render({ root: m, ssr: v, children: y })))));
  });
  return t.propTypes = { mode: kt.oneOf(["open", "closed"]), delegatesFocus: kt.bool, styleSheets: kt.arrayOf(kt.instanceOf(globalThis.CSSStyleSheet)), ssr: kt.bool, children: kt.node }, t;
}
ym.propTypes = { children: kt.oneOfType([kt.string, kt.node]) }, vm.propTypes = { root: kt.object.isRequired, children: kt.node };
var ps = /* @__PURE__ */ new Map();
function nw() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "core", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function(r) {
    return r.children;
  };
  return new Proxy(e, { get: function(r, o) {
    var l = Y1(o, { separator: "-" }), i = "".concat(t, "-").concat(l);
    return ps.has(i) || ps.set(i, tw({ tag: l, render: n })), ps.get(i);
  } });
}
var rw = nw();
var ow = {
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
const lw = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(), W = (e, t) => {
  const n = C.forwardRef(
    ({
      color: r = "currentColor",
      size: o = 24,
      strokeWidth: l = 2,
      absoluteStrokeWidth: i,
      className: s = "",
      children: a,
      ...u
    }, p) => C.createElement(
      "svg",
      {
        ref: p,
        ...ow,
        width: o,
        height: o,
        stroke: r,
        strokeWidth: i ? Number(l) * 24 / Number(o) : l,
        className: ["lucide", `lucide-${lw(e)}`, s].join(" "),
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
const wm = W("AlertCircle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const iw = W("ArrowDown", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
const sw = W("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
const aw = W("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const uw = W("BellOff", [
  ["path", { d: "M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5", key: "o7mx20" }],
  ["path", { d: "M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7", key: "16f1lm" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
const cw = W("Bell", [
  ["path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", key: "1qo2s2" }],
  ["path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0", key: "qgo35s" }]
]);
const dw = W("CheckCheck", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const fw = W("CheckCircle2", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
const xm = W("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const pw = W("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
const hw = W("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const mw = W("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
const Ud = W("Loader2", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);
const wa = W("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const gw = W("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const km = W("MessageCircle", [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
]);
const yw = W("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
const vw = W("MicOff", [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", key: "80xlxr" }],
  ["path", { d: "M5 10v2a7 7 0 0 0 12 5", key: "p2k8kg" }],
  ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
  ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const ww = W("Mic", [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const xw = W("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const kw = W("MoreHorizontal", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
const Sw = W("Paperclip", [
  [
    "path",
    {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
      key: "1u3ebp"
    }
  ]
]);
const Bd = W("Pause", [
  ["rect", { width: "4", height: "16", x: "6", y: "4", key: "iffhe4" }],
  ["rect", { width: "4", height: "16", x: "14", y: "4", key: "sjin7j" }]
]);
const Cw = W("Phone", [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }
  ]
]);
const Vd = W("Play", [
  ["polygon", { points: "5 3 19 12 5 21 5 3", key: "191637" }]
]);
const Iu = W("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const _w = W("Power", [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
]);
const Ew = W("Smile", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
]);
const Lu = W("Sparkles", [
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
const Nw = W("Square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const $w = W("ThumbsDown", [
  ["path", { d: "M17 14V2", key: "8ymqnk" }],
  [
    "path",
    {
      d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22h0a3.13 3.13 0 0 1-3-3.88Z",
      key: "s6e0r"
    }
  ]
]);
const Tw = W("ThumbsUp", [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z",
      key: "y3tblf"
    }
  ]
]);
const jw = W("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const Sm = W("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
const si = W("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Cm = "https://api.ticketdesk.ai", Pw = `${Cm}/v1/public/upload`, bw = "https://ticketdesk.ai/sounds/pop-up-off.mp3", Wd = 10 * 1024 * 1024, xa = 2147483e3;
function _m(e) {
  const t = (e || "").trim().split("_");
  return t.length !== 2 || !t[0] || !t[1] ? null : { roomId: t[0], chatbotId: t[1] };
}
const $o = (e) => ({
  sessionId: `ti_${e}_session_id`,
  clientId: `ti_${e}_client_id`,
  // "off" when the visitor muted new-reply sounds
  sound: `ti_${e}_sound`
}), Em = (e) => e === "top-right" || e === "top-left", Nm = (e) => e === "bottom-left" || e === "top-left", Rw = (e) => `${Em(e) ? "top-6" : "bottom-6"} ${Nm(e) ? "left-6" : "right-6"}`, $m = (e) => `${Em(e) ? "top-24" : "bottom-24"} ${Nm(e) ? "left-6" : "right-6"}`, oo = (e, t) => {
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
}, zw = () => "m_" + crypto.randomUUID(), nl = (() => {
  try {
    return new Intl.RelativeTimeFormat(void 0, { numeric: "auto" });
  } catch {
    return null;
  }
})(), Mw = (e) => {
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
      const l = Math.round(t / o);
      return nl ? nl.format(l, r) : `${Math.abs(l)} ${r}${Math.abs(l) === 1 ? "" : "s"} ago`;
    }
  return nl ? nl.format(0, "second") : "just now";
}, Tm = (e) => new Intl.DateTimeFormat(void 0, {
  hour: "numeric",
  minute: "2-digit"
}).format(new Date(e)), ka = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), Iw = (e) => {
  const t = new Date(e), n = /* @__PURE__ */ new Date();
  if (ka(t, n)) return "Today";
  const r = new Date(n);
  return r.setDate(n.getDate() - 1), ka(t, r) ? "Yesterday" : t.toLocaleDateString(void 0, {
    weekday: t.getFullYear() === n.getFullYear() ? "short" : void 0,
    month: "short",
    day: "numeric",
    year: t.getFullYear() === n.getFullYear() ? void 0 : "numeric"
  });
}, hs = (e, t) => ka(new Date(e), new Date(t)), Yn = (e) => {
  const t = (e || "").replace("#", ""), n = t.length === 3 ? t.split("").map((s) => s + s).join("") : t;
  if (!/^[0-9a-f]{6}$/i.test(n)) return "#ffffff";
  const [r, o, l] = [0, 2, 4].map((s) => {
    const a = parseInt(n.slice(s, s + 2), 16) / 255;
    return a <= 0.03928 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * o + 0.0722 * l > 0.45 ? "#111827" : "#ffffff";
}, Lw = (e) => (e || "").trim().split(/\s+/).slice(0, 2).map((t) => t.charAt(0).toUpperCase()).join("") || "?", Fw = async (e) => {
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
}, Dw = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, Ow = /^\+?[0-9\s().-]{6,20}$/, Aw = (e, t) => {
  const n = (t || "").trim();
  return n ? e === "email" && !Dw.test(n) ? "Enter a valid email" : e === "phone" && !Ow.test(n) ? "Enter a valid phone number" : e === "name" && n.length > 64 ? "Name is too long" : null : "Required";
};
function Sr({
  ai: e,
  brand: t,
  name: n,
  src: r,
  color: o,
  foreground: l,
  size: i = 28,
  className: s = ""
}) {
  const [a, u] = C.useState(!1), p = { width: i, height: i, fontSize: i * 0.4 }, h = e || t;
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
        color: l ?? (h ? Yn(o) : "#374151")
      },
      className: `rounded-full flex items-center justify-center flex-shrink-0 font-semibold select-none ${s}`,
      children: e ? /* @__PURE__ */ d.jsx(Lu, { style: { width: i * 0.5, height: i * 0.5 } }) : Lw(n)
    }
  );
}
function Uw({
  isOpen: e,
  onClick: t,
  config: n,
  unreadCount: r,
  preview: o
}) {
  const [l, i] = C.useState(null);
  C.useEffect(() => {
    o?.id !== l && i(null);
  }, [o?.id]);
  const s = e ? "Close chat" : r > 0 ? `Open chat, ${r} unread` : "Open chat", a = Yn(n.color), u = !e && !!o && !!o.id && o.id !== l, p = o?.from === "ai", h = p ? n.name : o?.meta?.author_name || n.name, g = o?.file?.url ? `Sent ${o.file.type?.startsWith("image/") ? "an image" : "a file"}` : o?.content;
  return /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
    u && /* @__PURE__ */ d.jsx(
      "div",
      {
        style: { zIndex: xa },
        className: `fixed ${$m(n.position)} w-[300px] max-w-[calc(100vw-3rem)] animate-slide-up`,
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
                    /* @__PURE__ */ d.jsx(Lu, { className: "w-2.5 h-2.5" }),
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
              onClick: () => i(o.id),
              "aria-label": "Dismiss message preview",
              className: "absolute -top-2 -right-2 p-1 rounded-full bg-white text-gray-500 shadow ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity",
              children: /* @__PURE__ */ d.jsx(si, { className: "w-3 h-3" })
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
        style: { backgroundColor: n.color, color: a, zIndex: xa },
        className: `fixed ${Rw(n.position)} w-14 h-14 flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20 ${n.shape === "square" ? "rounded-2xl" : "rounded-full"} ${e ? "max-sm:hidden" : ""}`,
        children: [
          /* @__PURE__ */ d.jsx(
            "span",
            {
              className: `absolute transition-all duration-200 ${e ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"}`,
              children: /* @__PURE__ */ d.jsx(km, { className: "h-6 w-6" })
            }
          ),
          /* @__PURE__ */ d.jsx(
            "span",
            {
              className: `absolute transition-all duration-200 ${e ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"}`,
              children: /* @__PURE__ */ d.jsx(si, { className: "h-6 w-6" })
            }
          ),
          !e && r > 0 && /* @__PURE__ */ d.jsx("span", { className: "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white animate-pop-in", children: r > 9 ? "9+" : r })
        ]
      }
    )
  ] });
}
function jm(e, t, n) {
  C.useEffect(() => {
    if (!t) return;
    const r = (l) => {
      e.current && !l.composedPath().includes(e.current) && n();
    }, o = (l) => {
      l.key === "Escape" && n();
    };
    return document.addEventListener("pointerdown", r), document.addEventListener("keydown", o), () => {
      document.removeEventListener("pointerdown", r), document.removeEventListener("keydown", o);
    };
  }, [e, t, n]);
}
function Bw({
  inline: e,
  onClose: t,
  onToggleMaximize: n,
  isMaximized: r,
  isConnected: o,
  chatState: l,
  currentView: i,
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
  jm(f, k, c);
  const m = Yn(y.color), w = l.operators ?? [], N = w.length > 0, E = !!y.ai?.is_enabled && y.ai.reply_mode !== "fallback", j = o ? N ? { text: "We're online", dot: "#4ade80" } : E ? { text: "AI agent replies instantly", dot: "#4ade80" } : l.lastActive ? {
    text: `Team last seen ${Mw(l.lastActive)}`,
    dot: "#d1d5db"
  } : { text: "We'll reply as soon as we can", dot: "#d1d5db" } : { text: "Connecting...", dot: "#facc15" }, x = "p-2 rounded-full transition-colors hover:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-current", b = (z, G, H, F = !1) => /* @__PURE__ */ d.jsxs(
    "button",
    {
      type: "button",
      role: "menuitem",
      onClick: () => {
        H(), c();
      },
      className: `w-full px-3 py-2 text-left text-sm flex items-center gap-2.5 rounded-lg transition-colors ${F ? "text-red-600 hover:bg-red-50" : "text-gray-700 hover:bg-gray-100"}`,
      children: [
        z,
        G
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
          i !== "chat" && /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              onClick: p,
              "aria-label": "Back to chat",
              className: x,
              children: /* @__PURE__ */ d.jsx(sw, { className: "h-5 w-5" })
            }
          ),
          i === "chat" && /* @__PURE__ */ d.jsxs("div", { className: "relative flex-shrink-0 flex -space-x-2", children: [
            N ? w.slice(0, 3).map((z) => /* @__PURE__ */ d.jsx(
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
            /* @__PURE__ */ d.jsx("h3", { className: "font-semibold text-base leading-tight truncate", children: i === "recent-chats" ? "Your conversations" : y.name }),
            i === "chat" && /* @__PURE__ */ d.jsx("p", { className: "text-xs opacity-80 truncate mt-0.5", "aria-live": "polite", children: j.text })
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
              className: x,
              children: a ? /* @__PURE__ */ d.jsx(cw, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(uw, { className: "h-4 w-4 opacity-70" })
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
                className: x,
                children: /* @__PURE__ */ d.jsx(kw, { className: "h-4 w-4" })
              }
            ),
            k && /* @__PURE__ */ d.jsxs(
              "div",
              {
                role: "menu",
                className: "absolute right-0 top-full mt-2 bg-white rounded-xl shadow-xl ring-1 ring-black/5 p-1.5 min-w-52 z-50 animate-pop-in origin-top-right",
                children: [
                  b(/* @__PURE__ */ d.jsx(Iu, { className: "h-4 w-4" }), "New chat", h),
                  b(
                    /* @__PURE__ */ d.jsx(yw, { className: "h-4 w-4" }),
                    "Previous chats",
                    v
                  ),
                  !e && b(
                    r ? /* @__PURE__ */ d.jsx(xw, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(gw, { className: "h-4 w-4" }),
                    r ? "Exit full screen" : "Full screen",
                    n
                  ),
                  i === "chat" && !s && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
                    /* @__PURE__ */ d.jsx("div", { className: "my-1 h-px bg-gray-100" }),
                    b(/* @__PURE__ */ d.jsx(_w, { className: "h-4 w-4" }), "End chat", g, !0)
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
              className: x,
              children: /* @__PURE__ */ d.jsx(si, { className: "h-4 w-4" })
            }
          )
        ] })
      ] })
    }
  );
}
function Vw({
  status: e,
  timestamp: t,
  align: n = "end",
  onRetry: r
}) {
  const o = e === "sent" ? /* @__PURE__ */ d.jsx(xm, { className: "w-3 h-3 text-gray-500" }) : e === "read" ? /* @__PURE__ */ d.jsx(dw, { className: "w-3 h-3 text-blue-500" }) : e === "failed" ? /* @__PURE__ */ d.jsx(wm, { className: "w-3 h-3 text-red-500" }) : null;
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      className: `flex items-center gap-1 text-xs text-gray-500 ${n === "end" ? "justify-end" : "justify-start"}`,
      children: [
        t ? /* @__PURE__ */ d.jsx("span", { children: Tm(t) }) : null,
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
const Ww = /(`[^`\n]+`)|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(\[[^\]\n]+\]\((?:https?:\/\/|mailto:)[^\s)]+\))|(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])|(\*[^*\s][^*\n]*\*|\b_[^_\s][^_\n]*_\b)/g, Hw = "underline underline-offset-2 break-words hover:opacity-80";
function Hd(e, t, n) {
  return /* @__PURE__ */ d.jsx(
    "a",
    {
      href: e,
      target: "_blank",
      rel: "noopener noreferrer nofollow",
      className: Hw,
      children: t
    },
    n
  );
}
function Fn(e) {
  const t = [];
  let n = 0, r = 0;
  for (const o of e.matchAll(Ww)) {
    const [l, i, s, a, u, p] = o, h = o.index ?? 0;
    if (h > n && t.push(e.slice(n, h)), n = h + l.length, i)
      t.push(
        /* @__PURE__ */ d.jsx(
          "code",
          {
            className: "px-1 py-0.5 rounded bg-black/[0.06] font-mono text-[0.85em]",
            children: i.slice(1, -1)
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
const Fr = /^\s*[-*•]\s+(.*)$/, Dr = /^\s*(\d+)[.)]\s+(.*)$/, Qd = /^\s*#{1,6}\s+(.*)$/;
function Qw(e) {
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
    const l = o.match(Qd);
    if (l) {
      t.push({ kind: "h", text: l[1] }), r++;
      continue;
    }
    if (Fr.test(o) || Dr.test(o)) {
      const s = !Fr.test(o), a = s ? Dr : Fr, u = s ? Number(o.match(Dr)?.[1] ?? 1) : 1, p = [];
      for (; r < n.length && a.test(n[r]); ) {
        const h = n[r].match(a);
        for (p.push(s ? h[2] : h[1]), r++; r < n.length && /^\s{2,}\S/.test(n[r]) && !Fr.test(n[r]) && !Dr.test(n[r]); )
          p[p.length - 1] += " " + n[r].trim(), r++;
      }
      t.push({ kind: s ? "ol" : "ul", items: p, start: u });
      continue;
    }
    const i = [];
    for (; r < n.length && n[r].trim() && !n[r].trim().startsWith("```") && !Qd.test(n[r]) && !Fr.test(n[r]) && !Dr.test(n[r]); )
      i.push(n[r++]);
    t.push({ kind: "p", lines: i });
  }
  return t;
}
function Yw({ text: e }) {
  return /* @__PURE__ */ d.jsx(d.Fragment, { children: Fn(e) });
}
function Kw({ text: e }) {
  const t = Qw(e);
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
        return /* @__PURE__ */ d.jsx("ul", { className: "list-disc pl-5 space-y-1", children: n.items.map((o, l) => /* @__PURE__ */ d.jsx("li", { children: Fn(o) }, l)) }, r);
      case "ol":
        return /* @__PURE__ */ d.jsx(
          "ol",
          {
            start: n.start,
            className: "list-decimal pl-5 space-y-1",
            children: n.items.map((o, l) => /* @__PURE__ */ d.jsx("li", { children: Fn(o) }, l))
          },
          r
        );
      default:
        return /* @__PURE__ */ d.jsx("p", { className: "whitespace-pre-wrap", children: n.lines.map((o, l) => /* @__PURE__ */ d.jsxs("span", { children: [
          l > 0 && `
`,
          Fn(o)
        ] }, l)) }, r);
    }
  }) });
}
const Yd = 5 * 60 * 1e3, Nl = (e) => e.from === "user" ? "user" : e.from === "ai" ? "ai" : e.from === "operator" ? "operator" : e.from === "agent" ? "bot" : "system", Kd = (e, t) => Nl(e) === Nl(t) && (Nl(e) !== "operator" || e.meta?.author_id === t.meta?.author_id);
function Gw({
  messages: e,
  config: t,
  chatState: n,
  onSuggestion: r,
  onRetry: o,
  onRate: l,
  showSuggestions: i,
  ended: s
}) {
  const a = C.useRef(null), u = C.useRef(!0), [p, h] = C.useState(!1), [g, v] = C.useState(null), y = (x = "smooth") => {
    const b = a.current;
    b && b.scrollTo({ top: b.scrollHeight, behavior: x });
  };
  C.useLayoutEffect(() => {
    y("auto");
  }, []);
  const k = e[e.length - 1];
  C.useEffect(() => {
    u.current || k?.from === "user" ? y() : k && h(!0);
  }, [e.length, k?.id, n.isTyping]);
  const S = () => {
    const x = a.current;
    if (!x) return;
    const b = x.scrollHeight - x.scrollTop - x.clientHeight < 48;
    u.current = b, b && h(!1);
  }, f = async (x) => {
    await Fw(x.content) && (v(x.id ?? null), setTimeout(() => v((b) => b === x.id ? null : b), 1500));
  }, c = (x) => {
    r({
      from: "user",
      content: x.message || x.label,
      type: "text",
      timestamp: Date.now(),
      status: "sent"
    });
  }, m = Yn(t.color), w = [...e].reverse().find((x) => x.from === "ai" || x.from === "operator")?.id, N = (x) => {
    const b = x.file;
    return b.type?.startsWith("image/") ? /* @__PURE__ */ d.jsx("a", { href: b.url, target: "_blank", rel: "noopener noreferrer", className: "block", children: /* @__PURE__ */ d.jsx(
      "img",
      {
        src: b.url,
        alt: b.name || "Image",
        loading: "lazy",
        className: "max-w-full w-60 rounded-2xl border border-black/5"
      }
    ) }) : b.type?.startsWith("audio/") ? /* @__PURE__ */ d.jsxs("audio", { controls: !0, preload: "metadata", className: "max-w-[240px] h-10", children: [
      /* @__PURE__ */ d.jsx("source", { src: b.url, type: b.type }),
      /* @__PURE__ */ d.jsx("a", { href: b.url, children: "Download audio" })
    ] }) : /* @__PURE__ */ d.jsxs(
      "a",
      {
        href: b.url,
        target: "_blank",
        rel: "noopener noreferrer",
        download: !0,
        className: "flex items-center gap-2 px-3 py-2.5 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 text-sm transition-colors max-w-[240px]",
        children: [
          /* @__PURE__ */ d.jsx("span", { className: "flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex-shrink-0", children: /* @__PURE__ */ d.jsx(mw, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ d.jsx("span", { className: "truncate text-gray-800 font-medium", children: b.name || "Download file" })
        ]
      }
    );
  }, E = [];
  e.forEach((x, b) => {
    const z = e[b - 1], G = e[b + 1], H = Nl(x);
    if ((!z || !hs(z.timestamp, x.timestamp)) && E.push(
      /* @__PURE__ */ d.jsxs(
        "div",
        {
          className: "flex items-center gap-3 py-1 text-[11px] font-medium text-gray-400",
          children: [
            /* @__PURE__ */ d.jsx("span", { className: "flex-1 h-px bg-gray-100" }),
            Iw(x.timestamp),
            /* @__PURE__ */ d.jsx("span", { className: "flex-1 h-px bg-gray-100" })
          ]
        },
        `day-${x.id ?? b}`
      )
    ), H === "system") {
      E.push(
        /* @__PURE__ */ d.jsx(
          "div",
          {
            className: "text-center text-xs text-gray-500 px-6 animate-fade-in",
            children: x.content
          },
          x.id || b
        )
      );
      return;
    }
    const F = !z || !Kd(z, x) || x.timestamp - z.timestamp > Yd || !hs(z.timestamp, x.timestamp), te = !G || !Kd(G, x) || G.timestamp - x.timestamp > Yd || !hs(G.timestamp, x.timestamp), ve = H === "user", le = !!x.file?.url, ke = !le, $ = x.meta?.author_name || "Support team", M = !!x.id && ke && (H === "ai" || H === "operator"), L = x.meta?.feedback, Q = x.id === w;
    if (ve) {
      E.push(
        /* @__PURE__ */ d.jsxs(
          "div",
          {
            className: `flex flex-col items-end ${F ? "mt-3" : ""} animate-fade-in`,
            children: [
              le ? N(x) : /* @__PURE__ */ d.jsx(
                "div",
                {
                  className: `max-w-[85%] px-3.5 py-2.5 rounded-[20px] whitespace-pre-wrap break-words ${te ? "rounded-br-md" : ""}`,
                  style: { backgroundColor: t.color, color: m },
                  children: /* @__PURE__ */ d.jsx(Yw, { text: x.content || "" })
                }
              ),
              x.channel === "email" && /* @__PURE__ */ d.jsxs("span", { className: "mt-1 inline-flex items-center gap-1 text-[11px] text-gray-400", children: [
                /* @__PURE__ */ d.jsx(wa, { className: "w-3 h-3" }),
                " Sent by email"
              ] }),
              (te || x.status === "failed") && /* @__PURE__ */ d.jsx("div", { className: "mt-1 px-1", children: /* @__PURE__ */ d.jsx(
                Vw,
                {
                  status: x.status,
                  timestamp: x.timestamp,
                  align: "end",
                  onRetry: x.status === "failed" ? () => o(x) : void 0
                }
              ) })
            ]
          },
          x.id || b
        )
      );
      return;
    }
    const X = ke && H !== "bot" ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
      /* @__PURE__ */ d.jsx(
        ms,
        {
          label: g === x.id ? "Copied" : "Copy",
          onClick: () => f(x),
          children: g === x.id ? /* @__PURE__ */ d.jsx(xm, { className: "w-3.5 h-3.5 text-green-600" }) : /* @__PURE__ */ d.jsx(hw, { className: "w-3.5 h-3.5" })
        }
      ),
      M && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
        /* @__PURE__ */ d.jsx(
          ms,
          {
            label: "Helpful",
            pressed: L === "like",
            disabled: s,
            onClick: () => l(x.id, "like"),
            children: /* @__PURE__ */ d.jsx(
              Tw,
              {
                className: "w-3.5 h-3.5",
                style: L === "like" ? { color: t.color, fill: "currentColor" } : void 0
              }
            )
          }
        ),
        /* @__PURE__ */ d.jsx(
          ms,
          {
            label: "Not helpful",
            pressed: L === "dislike",
            disabled: s,
            onClick: () => l(x.id, "dislike"),
            children: /* @__PURE__ */ d.jsx(
              $w,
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
                ai: H === "ai",
                brand: H === "bot",
                name: H === "operator" ? $ : t.name,
                src: x.meta?.author_avatar,
                color: t.color
              }
            ) }),
            /* @__PURE__ */ d.jsxs("div", { className: "flex flex-col items-start min-w-0 max-w-[85%]", children: [
              F && /* @__PURE__ */ d.jsxs("div", { className: "mb-1 px-1 flex items-center gap-1.5 text-xs text-gray-500", children: [
                /* @__PURE__ */ d.jsx("span", { className: "font-medium text-gray-700 truncate", children: H === "operator" ? $ : t.name }),
                H === "ai" && /* @__PURE__ */ d.jsxs(
                  "span",
                  {
                    className: "inline-flex items-center gap-0.5 px-1.5 py-px rounded-full bg-gray-100 text-[10px] font-semibold uppercase tracking-wide text-gray-600",
                    title: "This reply was written by AI",
                    children: [
                      /* @__PURE__ */ d.jsx(Lu, { className: "w-2.5 h-2.5" }),
                      " AI"
                    ]
                  }
                ),
                H === "operator" && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] text-gray-400", children: "Support" })
              ] }),
              /* @__PURE__ */ d.jsxs("div", { className: "relative min-w-0 max-w-full", children: [
                le ? N(x) : /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: `px-3.5 py-2.5 rounded-[20px] bg-gray-100 text-gray-900 break-words min-w-0 max-w-full ${te ? "rounded-bl-md" : ""}`,
                    children: /* @__PURE__ */ d.jsx(Kw, { text: x.content || "" })
                  }
                ),
                X && !Pe && /* @__PURE__ */ d.jsx("div", { className: "absolute -bottom-3 right-2 z-10 flex items-center gap-0.5 rounded-full bg-white px-1 text-gray-400 shadow-sm ring-1 ring-black/5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity", children: X })
              ] }),
              x.channel === "email" && /* @__PURE__ */ d.jsxs("span", { className: "mt-1 px-1 inline-flex items-center gap-1 text-[11px] text-gray-400", children: [
                /* @__PURE__ */ d.jsx(wa, { className: "w-3 h-3" }),
                " Replied by email"
              ] }),
              Pe && /* @__PURE__ */ d.jsxs("div", { className: "mt-1 px-1 flex items-center gap-0.5 h-6 text-gray-400", children: [
                te && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] mr-1.5", children: Tm(x.timestamp) }),
                X && /* @__PURE__ */ d.jsx(
                  "div",
                  {
                    className: `flex items-center gap-0.5 transition-opacity ${Q || L ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-within:opacity-100"}`,
                    children: X
                  }
                )
              ] }),
              L && Q && /* @__PURE__ */ d.jsx("span", { className: "px-1 text-[11px] text-gray-400 animate-fade-in", children: "Thanks for your feedback!" })
            ] })
          ]
        },
        x.id || b
      )
    );
  });
  const j = e.some((x) => x.from === "user");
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
          i && !s && !j && !!t.suggestions?.length && /* @__PURE__ */ d.jsx("div", { className: "flex flex-col items-end gap-1.5 pt-3 animate-fade-in", children: t.suggestions.map((x, b) => /* @__PURE__ */ d.jsx(
            "button",
            {
              type: "button",
              className: "max-w-[85%] rounded-full border-[1.5px] bg-white px-3.5 py-1.5 text-sm font-medium text-gray-800 text-left transition-colors hover:bg-gray-50",
              style: { borderColor: t.color },
              onClick: () => c(x),
              children: x.label
            },
            b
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
          /* @__PURE__ */ d.jsx(iw, { className: "w-3.5 h-3.5" }),
          " New messages"
        ]
      }
    )
  ] });
}
function ms({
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
const Xw = [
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
function Zw({ onEmojiSelect: e, onClose: t }) {
  return /* @__PURE__ */ d.jsx("div", { className: "absolute bottom-full left-0 mb-2 bg-white border rounded-lg shadow-lg p-3 w-64 max-h-48 overflow-y-auto z-50", children: /* @__PURE__ */ d.jsx("div", { className: "grid grid-cols-8 gap-1", children: Xw.map((n, r) => /* @__PURE__ */ d.jsx(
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
const Pm = [
  { mime: "audio/webm;codecs=opus", ext: "webm" },
  { mime: "audio/webm", ext: "webm" },
  { mime: "audio/mp4", ext: "m4a" },
  { mime: "audio/ogg;codecs=opus", ext: "ogg" }
], qw = () => typeof MediaRecorder < "u" && MediaRecorder.isTypeSupported ? Pm.find((e) => MediaRecorder.isTypeSupported(e.mime)) : void 0;
function Jw({ onAudioRecorded: e, config: t }) {
  const [n, r] = C.useState(!1), [o, l] = C.useState(!1), [i, s] = C.useState(0), [a, u] = C.useState(null), [p, h] = C.useState(!1), [g, v] = C.useState(null), y = C.useRef(null), k = C.useRef([]), S = C.useRef(null), f = C.useRef(null), c = C.useRef(null), m = C.useRef(Pm[0]);
  C.useEffect(() => () => {
    S.current && clearInterval(S.current), c.current && c.current.getTracks().forEach((F) => F.stop()), f.current?.pause();
  }, []);
  const w = async () => {
    try {
      const F = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      return c.current = F, v(!0), !0;
    } catch (F) {
      return console.warn("[Ticketdesk AI] Microphone permission denied:", F), v(!1), !1;
    }
  }, N = async () => {
    if (!(!await w() || !c.current))
      try {
        k.current = [];
        const te = qw(), ve = te ? new MediaRecorder(c.current, { mimeType: te.mime }) : new MediaRecorder(c.current);
        m.current = te ?? {
          mime: ve.mimeType || "audio/webm",
          ext: "webm"
        }, y.current = ve, ve.ondataavailable = (le) => {
          le.data.size > 0 && k.current.push(le.data);
        }, ve.onstop = () => {
          const le = new Blob(k.current, {
            type: m.current.mime
          });
          u(le), c.current && (c.current.getTracks().forEach((ke) => ke.stop()), c.current = null);
        }, ve.start(100), r(!0), s(0), S.current = setInterval(() => {
          s((le) => le + 1);
        }, 1e3);
      } catch (te) {
        console.warn("[Ticketdesk AI] Could not start recording:", te);
      }
  }, E = () => {
    y.current && y.current.state === "recording" && (y.current.pause(), l(!0), S.current && clearInterval(S.current));
  }, j = () => {
    y.current && y.current.state === "paused" && (y.current.resume(), l(!1), S.current = setInterval(() => {
      s((F) => F + 1);
    }, 1e3));
  }, x = () => {
    y.current && y.current.state !== "inactive" && (y.current.stop(), r(!1), l(!1), S.current && clearInterval(S.current));
  }, b = () => {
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
  }, G = () => {
    n && x(), u(null), s(0), h(!1), c.current && (c.current.getTracks().forEach((F) => F.stop()), c.current = null);
  }, H = (F) => {
    const te = Math.floor(F / 60), ve = F % 60;
    return `${te}:${ve.toString().padStart(2, "0")}`;
  };
  return typeof MediaRecorder > "u" || !navigator.mediaDevices?.getUserMedia ? null : g === !1 ? /* @__PURE__ */ d.jsx(
    "button",
    {
      type: "button",
      onClick: async () => {
        await w() && (c.current?.getTracks().forEach((F) => F.stop()), c.current = null);
      },
      "aria-label": "Microphone access denied. Click to retry.",
      className: "p-2 text-gray-400 hover:text-gray-600 transition-colors",
      title: "Microphone access denied. Click to retry.",
      children: /* @__PURE__ */ d.jsx(vw, { className: "h-5 w-5" })
    }
  ) : n || a ? /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-2", children: [
    n && /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ d.jsx("div", { className: "w-2 h-2 bg-red-500 rounded-full animate-pulse" }),
      /* @__PURE__ */ d.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: H(i) })
    ] }),
    a && /* @__PURE__ */ d.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ d.jsx(
        "button",
        {
          type: "button",
          onClick: b,
          className: "p-1 text-gray-600 hover:text-gray-800 transition-colors",
          title: p ? "Pause" : "Play",
          children: p ? /* @__PURE__ */ d.jsx(Bd, { className: "h-4 w-4" }) : /* @__PURE__ */ d.jsx(Vd, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ d.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: H(i) })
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
            onClick: x,
            className: "p-1 text-red-600 hover:text-red-800 transition-colors",
            title: "Stop recording",
            children: /* @__PURE__ */ d.jsx(Nw, { className: "h-4 w-4" })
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
            onClick: G,
            className: "p-1 text-gray-600 hover:text-red-600 transition-colors",
            title: "Delete recording",
            children: /* @__PURE__ */ d.jsx(jw, { className: "h-4 w-4" })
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
      children: /* @__PURE__ */ d.jsx(ww, { className: "h-4 w-4" })
    }
  );
}
const ex = {
  name: { type: "text", autoComplete: "name", placeholder: "Your name", icon: Sm },
  email: {
    type: "email",
    autoComplete: "email",
    placeholder: "Email address",
    inputMode: "email",
    icon: wa
  },
  phone: {
    type: "tel",
    autoComplete: "tel",
    placeholder: "Phone number",
    inputMode: "tel",
    icon: Cw
  }
};
function tx({
  fields: e,
  values: t,
  errors: n,
  onChange: r,
  onSubmit: o
}) {
  return /* @__PURE__ */ d.jsx("div", { className: "divide-y divide-gray-100 border-b border-gray-100", children: e.map((l, i) => {
    const s = ex[l] ?? {
      type: "text",
      autoComplete: "off",
      placeholder: l,
      icon: Sm
    }, a = s.icon, u = n[l];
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
          name: l,
          type: s.type,
          inputMode: s.inputMode,
          autoComplete: s.autoComplete,
          placeholder: s.placeholder,
          value: t[l] ?? "",
          "aria-invalid": !!u,
          onChange: (p) => r(l, p.target.value),
          onKeyDown: (p) => {
            p.key === "Enter" && (p.preventDefault(), i === e.length - 1 ? o?.() : p.currentTarget.closest("label")?.nextElementSibling?.querySelector("input")?.focus());
          },
          className: "flex-1 min-w-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
        }
      ),
      u && /* @__PURE__ */ d.jsx("span", { className: "text-[11px] text-red-600 flex-shrink-0", role: "alert", children: u })
    ] }, l);
  }) });
}
const nx = "image/*,audio/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.tsv,.xlsm", rx = 120, ox = (e) => e.startsWith("audio/") ? "audio" : e.startsWith("image/") ? "image" : "file";
function lx({
  chatbotId: e,
  sessionId: t,
  config: n,
  onSendMessage: r,
  onTyping: o,
  onError: l,
  missingFields: i,
  ended: s,
  isJoining: a,
  onStartNewChat: u,
  prefill: p
}) {
  const [h, g] = C.useState(""), [v, y] = C.useState({}), [k, S] = C.useState({}), [f, c] = C.useState(!1), [m, w] = C.useState(!1), N = C.useRef(null), E = C.useRef(null), j = C.useRef(null), x = C.useRef(null), b = C.useCallback(() => c(!1), []);
  jm(x, f, b);
  const z = i.length > 0, G = typeof window < "u" ? window.location.hostname : "", H = Yn(n.color);
  C.useLayoutEffect(() => {
    const T = E.current;
    T && (T.style.height = "auto", T.style.height = `${Math.min(T.scrollHeight, rx)}px`);
  }, [h]), C.useEffect(() => {
    if (!p?.text) return;
    g(p.text);
    const T = i.find((Y) => !v[Y]?.trim());
    (T ? j.current?.querySelector(`input[name="${T}"]`) : E.current)?.focus();
  }, [p?.nonce]);
  const F = () => {
    const T = {}, Z = {};
    for (const ee of i) {
      const ie = Aw(ee, v[ee]);
      T[ee] = ie, ie || (Z[ee] = v[ee].trim());
    }
    S(T);
    const Y = i.find((ee) => T[ee]);
    return Y ? (j.current?.querySelector(`input[name="${Y}"]`)?.focus(), null) : Z;
  }, te = () => {
    const T = h.trim();
    if (!T || m) return;
    let Z;
    if (z) {
      const ee = F();
      if (!ee) return;
      Z = ee;
    }
    const Y = r(
      {
        from: "user",
        content: T,
        type: "text",
        timestamp: Date.now(),
        status: "sent"
      },
      Z
    );
    g(""), Y && (y({}), S({})), E.current?.focus();
  }, ve = (T) => {
    T.preventDefault(), te();
  }, le = (T) => {
    T.key === "Enter" && !T.shiftKey && !T.nativeEvent.isComposing && (T.preventDefault(), te());
  }, ke = (T) => {
    g((Z) => Z + T), E.current?.focus();
  }, $ = async (T) => {
    const Z = new URLSearchParams({
      session_id: t ?? "",
      chatbot_id: e
    }), Y = new FormData();
    Y.append("file", T);
    const ee = await fetch(`${Pw}?${Z}`, {
      method: "POST",
      body: Y
    }), ie = await ee.json().catch(() => ({}));
    if (!ee.ok)
      throw new Error(ie.message || `Upload failed (${ee.status})`);
    return ie;
  }, M = async (T) => {
    if (!t) {
      l("Chat is still connecting. Please try again in a moment.");
      return;
    }
    if (T.size > Wd) {
      l(
        `"${T.name}" is too large. Files must be under ${Wd / 1024 / 1024} MB.`
      );
      return;
    }
    w(!0);
    try {
      const Z = await $(T);
      r({
        from: "user",
        content: T.name,
        type: ox(T.type),
        timestamp: Date.now(),
        status: "sent",
        file: Z
      });
    } catch (Z) {
      l(
        `File upload failed: ${Z instanceof Error ? Z.message : String(Z)}`
      );
    } finally {
      w(!1), N.current && (N.current.value = "");
    }
  }, L = (T) => {
    const Z = T.target.files?.[0];
    Z && M(Z);
  }, Q = (T) => {
    const Y = Array.from(T.clipboardData?.items ?? []).find(
      (ee) => ee.kind === "file"
    )?.getAsFile();
    Y && (T.preventDefault(), M(Y));
  }, X = /* @__PURE__ */ d.jsxs(
    "a",
    {
      href: `https://ticketdesk.ai/?utm_source=chat-widget&utm_medium=${encodeURIComponent(G)}&utm_campaign=powered-by`,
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
          /* @__PURE__ */ d.jsx(fw, { className: "w-4 h-4 text-green-600" }),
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
            style: { backgroundColor: n.color, color: H },
            children: [
              a ? /* @__PURE__ */ d.jsx(Ud, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ d.jsx(Iu, { className: "w-4 h-4" }),
              "Start a new chat"
            ]
          }
        )
      ] }),
      X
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
            tx,
            {
              fields: i,
              values: v,
              errors: k,
              onChange: (T, Z) => {
                y((Y) => ({ ...Y, [T]: Z })), k[T] && S((Y) => ({ ...Y, [T]: null }));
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
              onKeyDown: le,
              onPaste: Q,
              placeholder: z ? "How can we help?" : "Message...",
              "aria-label": "Message",
              maxLength: 4e3,
              disabled: m,
              className: "block w-full resize-none bg-transparent px-3.5 pt-3 pb-1 text-sm leading-5 text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ d.jsxs("div", { className: "flex items-center justify-between gap-2 px-1.5 pb-1.5", children: [
            /* @__PURE__ */ d.jsxs("div", { className: "relative flex items-center", ref: x, children: [
              /* @__PURE__ */ d.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => N.current?.click(),
                  disabled: m,
                  className: "p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-50",
                  "aria-label": "Attach a file",
                  title: "Attach a file",
                  children: /* @__PURE__ */ d.jsx(Sw, { className: "h-4 w-4" })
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
                  children: /* @__PURE__ */ d.jsx(Ew, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ d.jsx(Jw, { onAudioRecorded: M, config: n }),
              f && /* @__PURE__ */ d.jsx(Zw, { onEmojiSelect: ke, onClose: b }),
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
                style: Pe ? { backgroundColor: n.color, color: H } : void 0,
                className: `flex items-center justify-center w-8 h-8 rounded-full transition-all ${Pe ? "shadow-sm hover:opacity-90" : "bg-gray-100 text-gray-400"}`,
                disabled: !Pe,
                children: /* @__PURE__ */ d.jsx(aw, { className: "h-4 w-4" })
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
              accept: nx
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "pt-2", children: X })
  ] });
}
const ix = (e) => {
  const t = new Date(e), n = (Date.now() - t.getTime()) / (1e3 * 60 * 60);
  return n < 24 ? t.toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  }) : n < 24 * 7 ? t.toLocaleDateString(void 0, { weekday: "short" }) : t.toLocaleDateString(void 0, { month: "short", day: "numeric" });
};
function sx({
  sessions: e,
  currentSessionId: t,
  onLoadSession: n,
  onStartNewChat: r,
  config: o
}) {
  const l = /* @__PURE__ */ d.jsxs(
    "button",
    {
      type: "button",
      onClick: r,
      className: "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium shadow-sm hover:opacity-90 transition-opacity",
      style: { backgroundColor: o.color, color: Yn(o.color) },
      children: [
        /* @__PURE__ */ d.jsx(Iu, { className: "h-4 w-4" }),
        " New chat"
      ]
    }
  );
  return e.length === 0 ? /* @__PURE__ */ d.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center gap-3 text-gray-500 p-6 text-center", children: [
    /* @__PURE__ */ d.jsx(km, { className: "h-10 w-10 opacity-40" }),
    /* @__PURE__ */ d.jsx("p", { className: "text-sm", children: "No previous chats yet" }),
    l
  ] }) : /* @__PURE__ */ d.jsxs("div", { className: "flex-1 min-h-0 flex flex-col", children: [
    /* @__PURE__ */ d.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.map((i) => {
      const s = i.last_message_from === "user", a = i.state === "resolved", u = i.session_id === t;
      return /* @__PURE__ */ d.jsxs(
        "button",
        {
          type: "button",
          onClick: () => n(i.session_id),
          "aria-current": u || void 0,
          className: `w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left ${u ? "bg-gray-50" : ""}`,
          children: [
            /* @__PURE__ */ d.jsx(
              Sr,
              {
                ai: i.last_message_from === "ai",
                brand: i.last_message_from !== "ai",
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
                /* @__PURE__ */ d.jsx("span", { className: "ml-auto text-[11px] text-gray-400 flex-shrink-0", children: ix(i.last_message_at || i.updated_at) })
              ] }),
              /* @__PURE__ */ d.jsxs("p", { className: "text-sm text-gray-500 truncate", children: [
                s && /* @__PURE__ */ d.jsx("span", { className: "text-gray-400", children: "You: " }),
                i.last_message || "No messages yet"
              ] })
            ] }),
            /* @__PURE__ */ d.jsx(pw, { className: "h-4 w-4 text-gray-300 flex-shrink-0" })
          ]
        },
        i.session_id
      );
    }) }),
    /* @__PURE__ */ d.jsx("div", { className: "border-t border-gray-100 p-3 flex justify-center", children: l })
  ] });
}
function ax({
  chatbotId: e,
  inline: t,
  isOpen: n,
  isMaximized: r,
  isConnected: o,
  config: l,
  messages: i,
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
  onTyping: w,
  errorMessage: N,
  setErrorMessage: E,
  onClose: j,
  onToggleMaximize: x,
  onSendMessage: b
}) {
  const [z, G] = C.useState(
    "chat"
  ), [H, F] = C.useState(!1), [te, ve] = C.useState(
    null
  );
  if (C.useEffect(() => F(!1), [u]), !n) return null;
  const le = p?.state === "resolved", ke = t ? "relative w-full h-full min-h-0" : r ? "fixed inset-4 w-auto h-auto max-w-none max-h-none min-h-0 rounded-2xl" : `fixed ${$m(l.position)} w-[400px] max-w-[calc(100vw-3rem)] h-[min(720px,calc(100vh-8rem))] min-h-[420px] rounded-2xl`, $ = t ? "" : "max-sm:inset-0 max-sm:w-full max-sm:max-w-none max-sm:h-full max-sm:min-h-0 max-sm:rounded-none", M = () => {
    G("recent-chats"), c();
  }, L = (T) => {
    f(T), G("chat");
  }, Q = () => {
    k(), G("chat");
  }, X = (T) => {
    if (h.length) {
      ve({ text: T.content, nonce: Date.now() });
      return;
    }
    b(T);
  }, Pe = Yn(l.color);
  return /* @__PURE__ */ d.jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": l.name,
      style: t ? void 0 : { zIndex: xa },
      className: `${ke} ${$} bg-white flex flex-col overflow-hidden ${t ? "" : "shadow-[0_12px_48px_rgba(0,0,0,0.18)] ring-1 ring-black/5 animate-slide-up"}`,
      children: [
        /* @__PURE__ */ d.jsx(
          Bw,
          {
            inline: t,
            onClose: j,
            onToggleMaximize: x,
            isMaximized: r,
            isConnected: o,
            chatState: a,
            currentView: z,
            ended: le,
            soundEnabled: v,
            onToggleSound: y,
            onBackToChat: () => G("chat"),
            onStartNewChat: Q,
            onEndChat: () => F(!0),
            onViewRecentChats: M,
            config: l
          }
        ),
        z === "chat" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
          /* @__PURE__ */ d.jsx(
            Gw,
            {
              messages: i,
              config: l,
              chatState: a,
              onSuggestion: X,
              onRetry: (T) => b(T),
              onRate: m,
              showSuggestions: !g,
              ended: le
            },
            u ?? "new"
          ),
          N && /* @__PURE__ */ d.jsxs(
            "div",
            {
              role: "alert",
              className: "mx-3 mb-2 px-3 py-2 rounded-xl bg-red-50 text-sm text-red-800 flex items-center gap-2 animate-fade-in",
              children: [
                /* @__PURE__ */ d.jsx(wm, { className: "h-4 w-4 flex-shrink-0 text-red-600" }),
                /* @__PURE__ */ d.jsx("span", { className: "flex-1", children: N }),
                /* @__PURE__ */ d.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => E(null),
                    "aria-label": "Dismiss",
                    className: "p-1 rounded-full hover:bg-red-100 transition-colors",
                    children: /* @__PURE__ */ d.jsx(si, { className: "h-3.5 w-3.5" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ d.jsx(
            lx,
            {
              chatbotId: e,
              sessionId: u,
              config: l,
              onSendMessage: b,
              onTyping: w,
              onError: E,
              missingFields: h,
              ended: le,
              isJoining: g,
              onStartNewChat: Q,
              prefill: te
            }
          )
        ] }),
        z === "recent-chats" && /* @__PURE__ */ d.jsx(
          sx,
          {
            sessions: s,
            currentSessionId: u,
            onLoadSession: L,
            onStartNewChat: Q,
            config: l
          }
        ),
        H && /* @__PURE__ */ d.jsx(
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
                        style: { backgroundColor: l.color, color: Pe },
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
var bm = class extends Event {
  constructor(t, n) {
    super("error", n);
    O(this, "message");
    O(this, "error");
    this.message = t.message, this.error = t;
  }
}, Rm = class extends Event {
  constructor(t = 1e3, n = "", r) {
    super("close", r);
    O(this, "code");
    O(this, "reason");
    O(this, "wasClean", !0);
    this.code = t, this.reason = n;
  }
};
const gs = {
  Event,
  ErrorEvent: bm,
  CloseEvent: Rm
};
function ux(e, t) {
  if (!e) throw new Error(t);
}
function cx(e) {
  return new e.constructor(e.type, e);
}
function dx(e) {
  return "data" in e ? new MessageEvent(e.type, e) : "code" in e || "reason" in e ? new Rm(e.code || 1999, e.reason || "unknown reason", e) : "error" in e ? new bm(e.error, e) : new Event(e.type, e);
}
const fx = typeof process < "u" && typeof process.versions?.node < "u", px = typeof navigator < "u" && navigator.product === "ReactNative", rl = fx || px ? dx : cx, Nn = {
  maxReconnectionDelay: 1e4,
  minReconnectionDelay: 3e3,
  minUptime: 5e3,
  reconnectionDelayGrowFactor: 1.3,
  connectionTimeout: 4e3,
  maxRetries: Number.POSITIVE_INFINITY,
  maxEnqueuedMessages: Number.POSITIVE_INFINITY
};
let Gd = !1;
function hx() {
}
var mx = class tn extends EventTarget {
  constructor(n, r, o = {}) {
    super();
    O(this, "_ws");
    O(this, "_retryCount", -1);
    O(this, "_uptimeTimeout");
    O(this, "_connectTimeout");
    O(this, "_shouldReconnect", !0);
    O(this, "_connectLock", !1);
    O(this, "_binaryType", "blob");
    O(this, "_closeCalled", !1);
    O(this, "_didWarnAboutClosedSend", !1);
    O(this, "_messageQueue", []);
    O(this, "_debugLogger", console.log.bind(console));
    O(this, "_url");
    O(this, "_protocols");
    O(this, "_options");
    /**
     * An event listener to be called when the WebSocket connection's readyState changes to CLOSED
     */
    O(this, "onclose", null);
    /**
     * An event listener to be called when an error occurs
     */
    O(this, "onerror", null);
    /**
     * An event listener to be called when a message is received from the server
     */
    O(this, "onmessage", null);
    /**
     * An event listener to be called when the WebSocket connection's readyState changes to OPEN;
     * this indicates that the connection is ready to send and receive data
     */
    O(this, "onopen", null);
    O(this, "_handleOpen", (n) => {
      this._debug("open event");
      const { minUptime: r = Nn.minUptime } = this._options;
      clearTimeout(this._connectTimeout), this._uptimeTimeout = setTimeout(() => this._acceptOpen(), r), ux(this._ws, "WebSocket is not defined"), this._ws.binaryType = this._binaryType, this._messageQueue.forEach((o) => {
        this._ws?.send(o);
      }), this._messageQueue = [], this.onopen && this.onopen(n), this.dispatchEvent(rl(n));
    });
    O(this, "_handleMessage", (n) => {
      this._debug("message event"), this.onmessage && this.onmessage(n), this.dispatchEvent(rl(n));
    });
    O(this, "_handleError", (n) => {
      this._debug("error event", n.message), this._disconnect(void 0, n.message === "TIMEOUT" ? "timeout" : void 0), this.onerror && this.onerror(n), this._debug("exec error listeners"), this.dispatchEvent(rl(n)), this._connect();
    });
    O(this, "_handleClose", (n) => {
      this._debug("close event"), this._clearTimeouts(), this._options.shouldReconnectOnClose && !this._options.shouldReconnectOnClose(n) && (this._shouldReconnect = !1), this._shouldReconnect && this._connect(), this.onclose && this.onclose(n), this.dispatchEvent(rl(n));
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
    return tn.CONNECTING;
  }
  get OPEN() {
    return tn.OPEN;
  }
  get CLOSING() {
    return tn.CLOSING;
  }
  get CLOSED() {
    return tn.CLOSED;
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
    return this._messageQueue.reduce((n, r) => (typeof r == "string" ? n += r.length : r instanceof Blob ? n += r.size : n += r.byteLength, n), 0) + (this._ws ? this._ws.bufferedAmount : 0);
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
    return this._closeCalled ? tn.CLOSED : this._ws ? this._ws.readyState : this._options.startClosed ? tn.CLOSED : tn.CONNECTING;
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
   * CLOSED or CLOSING, this method does nothing.
   *
   * The `close` event is dispatched synchronously (mirroring how
   * `reconnect()` dispatches its synthetic close). This guarantees
   * consumers observe a terminal event for every explicit close, even
   * if their listeners are detached right after this call — previously
   * the real (asynchronous) browser close event could fire after
   * listeners were removed and go unobserved entirely.
   */
  close(n = 1e3, r) {
    if (this._closeCalled = !0, this._shouldReconnect = !1, this._clearTimeouts(), !this._ws) {
      this._debug("close enqueued: no ws instance");
      return;
    }
    if (this._ws.readyState === this.CLOSED || this._ws.readyState === this.CLOSING) {
      this._debug("close: already closing or closed");
      return;
    }
    this._disconnect(n, r);
  }
  /**
   * Closes the WebSocket connection or connection attempt and connects again.
   * Resets retry counter;
   */
  reconnect(n, r) {
    this._shouldReconnect = !0, this._closeCalled = !1, this._didWarnAboutClosedSend = !1, this._retryCount = -1, !this._ws || this._ws.readyState === this.CLOSED || this._ws.readyState === this.CLOSING ? this._connect() : (this._disconnect(n, r), this._connect());
  }
  /**
   * Enqueue specified data to be transmitted to the server over the WebSocket connection.
   *
   * @returns `true` if the message was transmitted immediately over an open
   * connection; `false` if it was buffered (sent when the connection next
   * opens — the buffer is always flushed before the `open` event is
   * dispatched) or dropped because `maxEnqueuedMessages` was reached.
   */
  send(n) {
    if (this._ws && this._ws.readyState === this.OPEN)
      return this._debug("send", n), this._ws.send(n), !0;
    this._closeCalled && !this._didWarnAboutClosedSend && (this._didWarnAboutClosedSend = !0, console.warn(
      "ReconnectingWebSocket: send() was called after close(). The message has been buffered, but it will only be delivered if reconnect() is called on this socket. If this socket has been discarded, the message is lost — this usually means a stale socket reference is being used."
    ));
    const { maxEnqueuedMessages: r = Nn.maxEnqueuedMessages } = this._options;
    return this._messageQueue.length < r && (this._debug("enqueue", n), this._messageQueue.push(n)), !1;
  }
  /**
   * Removes and returns all messages that were passed to send() but never
   * transmitted (they were buffered while the connection wasn't open).
   *
   * Useful when a socket is being discarded and replaced (e.g. the React
   * hooks recreate the socket when connection options change): the
   * replacement socket can re-send these messages, instead of them being
   * silently lost with the old instance.
   */
  drainQueuedMessages() {
    const n = this._messageQueue;
    return this._messageQueue = [], n;
  }
  _debug(...n) {
    this._options.debug && this._debugLogger("RWS>", ...n);
  }
  _getNextDelay() {
    const {
      reconnectionDelayGrowFactor: n = Nn.reconnectionDelayGrowFactor,
      minReconnectionDelay: r = Nn.minReconnectionDelay,
      maxReconnectionDelay: o = Nn.maxReconnectionDelay
    } = this._options;
    let l = 0;
    return this._retryCount > 0 && (l = r * n ** (this._retryCount - 1), l > o && (l = o)), this._debug("next delay", l), l;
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
      if (r.then) return r;
    }
    throw Error("Invalid protocols");
  }
  _getNextUrl(n) {
    if (typeof n == "string") return Promise.resolve(n);
    if (typeof n == "function") {
      const r = n();
      if (typeof r == "string") return Promise.resolve(r);
      if (r.then) return r;
    }
    throw Error("Invalid URL");
  }
  _connect() {
    if (this._connectLock || !this._shouldReconnect) return;
    this._connectLock = !0;
    const {
      maxRetries: n = Nn.maxRetries,
      connectionTimeout: r = Nn.connectionTimeout
    } = this._options;
    if (this._retryCount >= n) {
      this._debug("max retries reached", this._retryCount, ">=", n), this._connectLock = !1;
      return;
    }
    this._retryCount++, this._debug("connect", this._retryCount), this._removeListeners(), this._wait().then(
      () => Promise.all([
        this._getNextUrl(this._url),
        this._getNextProtocols(this._protocols || null)
      ])
    ).then(([o, l]) => {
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
      const i = this._options.WebSocket || WebSocket;
      this._debug("connect", {
        url: o,
        protocols: l
      }), this._ws = l ? new i(o, l) : new i(o), this._ws.binaryType = this._binaryType, this._connectLock = !1, this._addListeners(), this._connectTimeout = setTimeout(
        () => this._handleTimeout(),
        r
      );
    }).catch((o) => {
      this._connectLock = !1, this._handleError(new gs.ErrorEvent(Error(o.message), this));
    });
  }
  _handleTimeout() {
    this._debug("timeout event"), this._handleError(new gs.ErrorEvent(Error("TIMEOUT"), this));
  }
  _disconnect(n = 1e3, r) {
    if (this._clearTimeouts(), !!this._ws) {
      this._removeListeners();
      try {
        (this._ws.readyState === this.OPEN || this._ws.readyState === this.CONNECTING) && this._ws.close(n, r), this._handleClose(new gs.CloseEvent(n, r, this));
      } catch {
      }
    }
  }
  _acceptOpen() {
    this._debug("accept open"), this._retryCount = 0;
  }
  _removeListeners() {
    this._ws && (this._debug("removeListeners"), this._ws.removeEventListener("open", this._handleOpen), this._ws.removeEventListener("close", this._handleClose), this._ws.removeEventListener("message", this._handleMessage), this._ws.removeEventListener("error", this._handleError), this._ws.addEventListener("error", hx));
  }
  _addListeners() {
    this._ws && (this._debug("addListeners"), this._ws.addEventListener("open", this._handleOpen), this._ws.addEventListener("close", this._handleClose), this._ws.addEventListener("message", this._handleMessage), this._ws.addEventListener("error", this._handleError));
  }
  _clearTimeouts() {
    clearTimeout(this._connectTimeout), clearTimeout(this._uptimeTimeout);
  }
};
const gx = (e) => e[1] !== null && e[1] !== void 0;
function yx() {
  if (crypto?.randomUUID) return crypto.randomUUID();
  let e = Date.now(), t = performance?.now && performance.now() * 1e3 || 0;
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(n) {
    let r = Math.random() * 16;
    return e > 0 ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), (n === "x" ? r : r & 3 | 8).toString(16);
  });
}
function zm(e, t, n = {}) {
  const {
    host: r,
    path: o,
    protocol: l,
    room: i,
    party: s,
    basePath: a,
    prefix: u,
    query: p
  } = e;
  let h = r.replace(/^(http|https|ws|wss):\/\//, "");
  if (h.endsWith("/") && (h = h.slice(0, -1)), o?.startsWith("/"))
    throw new Error("path must not start with a slash");
  const g = s ?? "main", v = o ? `/${o}` : "", y = l || (h.startsWith("localhost:") || h.startsWith("127.0.0.1:") || h.startsWith("192.168.") || h.startsWith("10.") || h.startsWith("172.") && h.split(".")[1] >= "16" && h.split(".")[1] <= "31" || h.startsWith("[::ffff:7f00:1]:") ? t : `${t}s`), k = `${y}://${h}/${a || `${u || "parties"}/${g}/${i}`}${v}`, S = (c = {}) => `${k}?${new URLSearchParams([...Object.entries(n), ...Object.entries(c).filter(gx)])}`, f = typeof p == "function" ? async () => S(await p()) : S(p);
  return {
    host: h,
    path: v,
    room: i,
    name: g,
    protocol: y,
    partyUrl: k,
    urlProvider: f
  };
}
var vx = class extends mx {
  constructor(t) {
    const n = Xd(t);
    super(n.urlProvider, n.protocols, n.socketOptions);
    O(this, "_pk");
    O(this, "_pkurl");
    O(this, "name");
    O(this, "room");
    O(this, "host");
    O(this, "path");
    O(this, "basePath");
    if (this.partySocketOptions = t, this.setWSProperties(n), !t.startClosed && !this.room && !this.basePath)
      throw this.close(), new Error(
        "Either room or basePath must be provided to connect. Use startClosed: true to create a socket and set them via updateProperties before calling reconnect()."
      );
    t.disableNameValidation || (t.party?.includes("/") && console.warn(
      `PartySocket: party name "${t.party}" contains forward slash which may cause routing issues. Consider using a name without forward slashes or set disableNameValidation: true to bypass this warning.`
    ), t.room?.includes("/") && console.warn(
      `PartySocket: room name "${t.room}" contains forward slash which may cause routing issues. Consider using a name without forward slashes or set disableNameValidation: true to bypass this warning.`
    ));
  }
  updateProperties(t) {
    const n = Xd({
      ...this.partySocketOptions,
      ...t,
      host: t.host ?? this.host,
      room: t.room ?? this.room,
      path: t.path ?? this.path,
      basePath: t.basePath ?? this.basePath
    });
    this._url = n.urlProvider, this._protocols = n.protocols, this._options = n.socketOptions, this.setWSProperties(n);
  }
  setWSProperties(t) {
    const { _pk: n, _pkurl: r, name: o, room: l, host: i, path: s, basePath: a } = t;
    this._pk = n, this._pkurl = r, this.name = o, this.room = l, this.host = i, this.path = s, this.basePath = a;
  }
  reconnect(t, n) {
    if (!this.host)
      throw new Error(
        "The host must be set before connecting, use `updateProperties` method to set it or pass it to the constructor."
      );
    if (!this.room && !this.basePath)
      throw new Error(
        "The room (or basePath) must be set before connecting, use `updateProperties` method to set it or pass it to the constructor."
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
  static async fetch(t, n) {
    const r = zm(t, "http"), o = typeof r.urlProvider == "string" ? r.urlProvider : await r.urlProvider();
    return (t.fetch ?? fetch)(o, n);
  }
};
function Xd(e) {
  const {
    id: t,
    host: n,
    path: r,
    party: o,
    room: l,
    protocol: i,
    query: s,
    protocols: a,
    ...u
  } = e, p = t || yx(), h = zm(e, "ws", { _pk: p });
  return {
    _pk: p,
    _pkurl: h.partyUrl,
    name: h.name,
    room: h.room,
    host: h.host,
    path: h.path,
    basePath: e.basePath,
    protocols: a,
    socketOptions: u,
    urlProvider: h.urlProvider
  };
}
const Zd = /* @__PURE__ */ new Map();
function wx(e, t) {
  const n = `${t}_${e}`;
  let r = Zd.get(n);
  return r || (r = new vx({
    host: Cm,
    prefix: "ws",
    party: "chatroom",
    room: e,
    query: {
      chatbot_id: t,
      session_id: hr($o(t).sessionId)
    }
  }), Zd.set(n, r)), r;
}
const xx = {
  name: "Chat with us",
  color: "#3b82f6",
  shape: "round",
  position: "bottom-right",
  welcome_message: "Hi there!",
  fields: ["email"],
  suggestions: []
}, kx = 1e4, Sx = 3e3;
function Cx({ roomId: e, chatbotId: t, isOpen: n }) {
  const r = wx(e, t), o = $o(t), [l, i] = C.useState(xx), [s, a] = C.useState(!0), [u, p] = C.useState(
    r.readyState === WebSocket.OPEN
  ), [h, g] = C.useState([]), [v, y] = C.useState(
    () => hr(o.sessionId)
  ), [k, S] = C.useState(
    () => hr(o.clientId)
  ), [f, c] = C.useState([]), [m, w] = C.useState(
    null
  ), [N, E] = C.useState(null), [j, x] = C.useState(0), [b, z] = C.useState(null), [G, H] = C.useState(!1), [F, te] = C.useState(
    () => hr(o.sound) !== "off"
  ), [ve, le] = C.useState({
    lastActive: void 0,
    isTyping: !1,
    operators: []
  }), ke = C.useRef(l), $ = C.useRef(v), M = C.useRef(k), L = C.useRef(m), Q = C.useRef(n), X = C.useRef(h);
  X.current = h;
  const Pe = C.useRef(F);
  Pe.current = F, ke.current = l, $.current = v, M.current = k, L.current = m, Q.current = n;
  const T = C.useRef(null), Z = C.useRef(null), Y = C.useRef(null), ee = C.useRef(null), ie = C.useCallback(
    (U) => {
      r.send(JSON.stringify({ chatbot_id: t, ...U }));
    },
    [r, t]
  );
  C.useEffect(() => {
    n && (x(0), z(null));
  }, [n]), C.useEffect(() => {
    const U = () => {
      Y.current && (clearTimeout(Y.current), Y.current = null), le(
        (Re) => Re.isTyping ? { ...Re, isTyping: !1 } : Re
      );
    }, Ze = () => {
      Pe.current && (ee.current || (ee.current = new Audio(bw), ee.current.volume = 0.25), ee.current.currentTime = 0, ee.current.play().catch(() => {
      }));
    }, It = (Re) => {
      const { suggestions: Tr, welcome_message: J } = ke.current;
      return Tr?.length || !J ? Re : [
        {
          id: "welcome",
          from: "agent",
          content: J,
          type: "text",
          timestamp: Re[0]?.timestamp ?? Date.now()
        },
        ...Re
      ];
    }, Lt = (Re) => {
      const { type: Tr, data: J, error: Pi } = Re ?? {};
      if (Pi) {
        if (console.warn(`[Ticketdesk AI] ${Pi}`), T.current === "pending") {
          T.current = null, H(!1);
          const ce = Z.current;
          ce && (T.current = ce.joined, g(ce.messages), w(ce.session));
        }
        Z.current = null, E(Pi);
        return;
      }
      switch (Tr) {
        case "session:connected":
          ke.current = { ...ke.current, ...J?.config }, i(ke.current), a(!1), T.current && T.current !== "pending" && ie({
            type: "session:join",
            session_id: T.current,
            client_id: M.current
          });
          break;
        case "session:joined": {
          J.session_id && (T.current = J.session_id, y(J.session_id), oo(o.sessionId, J.session_id)), J.client_id && (S(J.client_id), oo(o.clientId, J.client_id)), Z.current = null, g(It(J.messages || [])), w(J.session ?? null), H(!1), E(null), le((ce) => ({
            ...ce,
            ...J.last_active && { lastActive: J.last_active },
            ...J.operators && { operators: J.operators }
          }));
          break;
        }
        case "session:updated":
          J?.session_id && J.session_id === $.current && w(
            (ce) => ce && { ...ce, ...J.session }
          );
          break;
        case "session:list":
          c(J.sessions || []);
          break;
        case "message:typing":
          le((ce) => ({ ...ce, isTyping: !0 })), Y.current && clearTimeout(Y.current), Y.current = setTimeout(U, kx);
          break;
        case "message:recieved": {
          const ce = J?.message;
          if (!ce || J.session_id && $.current && J.session_id !== $.current)
            break;
          g(
            (Ft) => ce.id && Ft.some((Hm) => Hm.id === ce.id) ? Ft : [...Ft, ce]
          ), U(), (ce.from === "ai" || ce.from === "operator") && (Q.current || (x((Ft) => Ft + 1), z(ce)), (!Q.current || document.hidden || !document.hasFocus()) && Ze());
          break;
        }
        case "operator:list":
          J?.operators && le((ce) => ({ ...ce, operators: J.operators }));
          break;
        case "message:read":
          g(
            (ce) => ce.map(
              (Ft) => Ft.id === J.message_id ? { ...Ft, status: J.status } : Ft
            )
          );
          break;
      }
    }, gt = (Re) => {
      try {
        Lt(JSON.parse(Re.data));
      } catch (Tr) {
        console.warn("[Ticketdesk AI] Invalid message from server", Tr);
      }
    }, be = () => p(!0), Et = () => p(!1);
    return r.addEventListener("message", gt), r.addEventListener("open", be), r.addEventListener("close", Et), () => {
      r.removeEventListener("message", gt), r.removeEventListener("open", be), r.removeEventListener("close", Et), Y.current && clearTimeout(Y.current);
    };
  }, [r, ie, o.sessionId, o.clientId]);
  const Im = C.useCallback(
    (U, Ze) => {
      const It = { ...U, id: U.id ?? zw() }, Lt = (be) => g(
        (Et) => Et.some((Re) => Re.id === be.id) ? Et.map((Re) => Re.id === be.id ? be : Re) : [...Et, be]
      ), gt = $.current;
      return !gt || T.current !== gt ? (Lt({ ...It, status: "failed" }), E("Still connecting to chat. Please try again in a moment."), !1) : r.readyState !== WebSocket.OPEN ? (Lt({ ...It, status: "failed" }), E("Connection lost. Reconnecting..."), !1) : (Ze && Object.keys(Ze).length && (ie({
        type: "session:update",
        client_id: M.current,
        session_id: gt,
        data: Ze,
        silent: !0
      }), w((be) => be && { ...be, ...Ze })), Lt({ ...It, status: "sent" }), ie({
        type: "message:new",
        session_id: gt,
        client_id: M.current,
        message: { ...It, status: "sent" }
      }), !0);
    },
    [ie, r]
  ), Lm = C.useCallback(
    (U) => {
      U && T.current === U || !U && T.current === "pending" || (T.current = "pending", H(!0), ie({
        type: U ? "session:join" : "session:new",
        session_id: U,
        client_id: M.current
      }), U && y(U));
    },
    [ie]
  ), Fm = C.useCallback(() => {
    const U = T.current;
    Z.current = U && U !== "pending" ? {
      joined: U,
      messages: X.current,
      session: L.current
    } : null, T.current = "pending", H(!0), g([]), w(null), E(null), ie({ type: "session:new", client_id: M.current });
  }, [ie]), Dm = C.useCallback(() => {
    $.current && (ie({
      type: "session:state",
      session_id: $.current,
      client_id: M.current,
      state: "resolved"
    }), w((U) => U && { ...U, state: "resolved" }));
  }, [ie]), Om = C.useCallback(() => {
    M.current && ie({ type: "session:list", client_id: M.current });
  }, [ie]), Am = C.useCallback(
    (U) => {
      M.current && $.current && ie({
        type: "session:update",
        client_id: M.current,
        session_id: $.current,
        data: U
      }), w((Ze) => Ze && { ...Ze, ...U });
    },
    [ie]
  ), Um = C.useCallback(
    (U, Ze) => {
      const It = X.current.find((gt) => gt.id === U);
      if (!It) return;
      const Lt = It.meta?.feedback === Ze ? null : Ze;
      g(
        (gt) => gt.map((be) => {
          if (be.id !== U) return be;
          const Et = { ...be.meta ?? {} };
          return Lt ? Et.feedback = Lt : delete Et.feedback, { ...be, meta: Et };
        })
      ), !(!$.current || !M.current) && ie({
        type: "message:feedback",
        session_id: $.current,
        client_id: M.current,
        message_id: U,
        rating: Lt
      });
    },
    [ie]
  ), Fu = C.useRef(0), Bm = C.useCallback(() => {
    const U = Date.now();
    U - Fu.current < Sx || !$.current || T.current !== $.current || r.readyState === WebSocket.OPEN && (Fu.current = U, ie({
      type: "message:typing",
      session_id: $.current,
      client_id: M.current
    }));
  }, [ie, r]), Vm = C.useCallback(() => {
    te((U) => (oo(o.sound, U ? "off" : "on"), !U));
  }, [o.sound]), Wm = m ? (l.fields || []).filter((U) => !m[U]) : [];
  return {
    messages: h,
    sendMessage: Im,
    startNewChat: Fm,
    endCurrentChat: Dm,
    getRecentChats: Om,
    updateProfile: Am,
    rateMessage: Um,
    sendTyping: Bm,
    loadSession: Lm,
    missingFields: Wm,
    isJoining: G,
    soundEnabled: F,
    toggleSound: Vm,
    unreadPreview: b,
    sessions: f,
    selectedSession: m,
    isConnected: u,
    errorMessage: N,
    setErrorMessage: E,
    chatState: ve,
    isLoading: s,
    config: l,
    sessionId: v,
    clientId: k,
    unreadCount: j
  };
}
const _x = '@keyframes slide-up{0%{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes fade-in{0%{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}@keyframes pop-in{0%{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}@keyframes typing-bounce{0%,60%,to{transform:translateY(0);opacity:.4}30%{transform:translateY(-4px);opacity:1}}.animate-fade-in{animation:fade-in .2s ease-out}.animate-pop-in{animation:pop-in .15s ease-out}.typing-dot{display:inline-block;width:6px;height:6px;border-radius:9999px;background-color:#6b7280;animation:typing-bounce 1.2s infinite ease-in-out}@media (prefers-reduced-motion: reduce){.animate-slide-up,.animate-fade-in,.animate-pop-in,.typing-dot{animation:none}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}input{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}input::-moz-placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input::placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input:disabled{cursor:not-allowed;--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.container{width:100%}@media (min-width: 640px){.container{max-width:640px}}@media (min-width: 768px){.container{max-width:768px}}@media (min-width: 1024px){.container{max-width:1024px}}@media (min-width: 1280px){.container{max-width:1280px}}@media (min-width: 1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.invisible{visibility:hidden}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.inset-4{inset:1rem}.-bottom-0\\.5{bottom:-.125rem}.-bottom-3{bottom:-.75rem}.-right-0\\.5{right:-.125rem}.-right-1{right:-.25rem}.-right-2{right:-.5rem}.-top-1{top:-.25rem}.-top-2{top:-.5rem}.bottom-24{bottom:6rem}.bottom-3{bottom:.75rem}.bottom-6{bottom:1.5rem}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-6{left:1.5rem}.right-0{right:0}.right-2{right:.5rem}.right-6{right:1.5rem}.top-24{top:6rem}.top-6{top:1.5rem}.top-full{top:100%}.z-10{z-index:10}.z-50{z-index:50}.mx-3{margin-left:.75rem;margin-right:.75rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.ml-1{margin-left:.25rem}.ml-auto{margin-left:auto}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-3{margin-top:.75rem}.mt-4{margin-top:1rem}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.\\!inline{display:inline!important}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-14{height:3.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-\\[min\\(720px\\,calc\\(100vh-8rem\\)\\)\\]{height:min(720px,calc(100vh - 8rem))}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.max-h-48{max-height:12rem}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-\\[420px\\]{min-height:420px}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-14{width:3.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-60{width:15rem}.w-64{width:16rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-\\[300px\\]{width:300px}.w-\\[400px\\]{width:400px}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-5{min-width:1.25rem}.min-w-52{min-width:13rem}.min-w-\\[32px\\]{min-width:32px}.max-w-3xl{max-width:48rem}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[calc\\(100vw-3rem\\)\\]{max-width:calc(100vw - 3rem)}.max-w-full{max-width:100%}.max-w-none{max-width:none}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.flex-shrink-0{flex-shrink:0}.origin-top-right{transform-origin:top right}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-rotate-90{--tw-rotate: -90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-0{--tw-rotate: 0deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-90{--tw-rotate: 90deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-100{--tw-scale-x: 1;--tw-scale-y: 1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-50{--tw-scale-x: .5;--tw-scale-y: .5;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}.animate-slide-up{animation:slide-up .25s cubic-bezier(.2,.8,.2,1)}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.list-inside{list-style-position:inside}.list-decimal{list-style-type:decimal}.list-disc{list-style-type:disc}.grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}.flex-col{flex-direction:column}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.-space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(-.5rem * var(--tw-space-x-reverse));margin-left:calc(-.5rem * calc(1 - var(--tw-space-x-reverse)))}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-gray-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(243 244 246 / var(--tw-divide-opacity, 1))}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-pre{white-space:pre}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-\\[20px\\]{border-radius:20px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-xl{border-radius:.75rem}.rounded-b-\\[inherit\\]{border-bottom-right-radius:inherit;border-bottom-left-radius:inherit}.rounded-t-\\[inherit\\]{border-top-left-radius:inherit;border-top-right-radius:inherit}.rounded-bl-md{border-bottom-left-radius:.375rem}.rounded-br-md{border-bottom-right-radius:.375rem}.border{border-width:1px}.border-\\[1\\.5px\\]{border-width:1.5px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-black\\/5{border-color:#0000000d}.border-gray-100{--tw-border-opacity: 1;border-color:rgb(243 244 246 / var(--tw-border-opacity, 1))}.border-gray-200{--tw-border-opacity: 1;border-color:rgb(229 231 235 / var(--tw-border-opacity, 1))}.bg-black\\/30{background-color:#0000004d}.bg-black\\/\\[0\\.06\\]{background-color:#0000000f}.bg-gray-100{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.bg-gray-200{--tw-bg-opacity: 1;background-color:rgb(229 231 235 / var(--tw-bg-opacity, 1))}.bg-gray-50{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.bg-gray-900{--tw-bg-opacity: 1;background-color:rgb(17 24 39 / var(--tw-bg-opacity, 1))}.bg-green-50{--tw-bg-opacity: 1;background-color:rgb(240 253 244 / var(--tw-bg-opacity, 1))}.bg-red-50{--tw-bg-opacity: 1;background-color:rgb(254 242 242 / var(--tw-bg-opacity, 1))}.bg-red-500{--tw-bg-opacity: 1;background-color:rgb(239 68 68 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/20{background-color:#fff3}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-px{padding-top:1px;padding-bottom:1px}.pb-1{padding-bottom:.25rem}.pb-1\\.5{padding-bottom:.375rem}.pb-2{padding-bottom:.5rem}.pb-3{padding-bottom:.75rem}.pl-5{padding-left:1.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.pt-4{padding-top:1rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[0\\.85em\\]{font-size:.85em}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[14px\\]{font-size:14px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.capitalize{text-transform:capitalize}.italic{font-style:italic}.leading-5{line-height:1.25rem}.leading-relaxed{line-height:1.625}.leading-tight{line-height:1.25}.tracking-wide{letter-spacing:.025em}.text-blue-500{--tw-text-opacity: 1;color:rgb(59 130 246 / var(--tw-text-opacity, 1))}.text-blue-600{--tw-text-opacity: 1;color:rgb(37 99 235 / var(--tw-text-opacity, 1))}.text-gray-300{--tw-text-opacity: 1;color:rgb(209 213 219 / var(--tw-text-opacity, 1))}.text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.text-gray-500{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.text-gray-600{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.text-gray-700{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.text-gray-800{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.text-gray-900{--tw-text-opacity: 1;color:rgb(17 24 39 / var(--tw-text-opacity, 1))}.text-green-300{--tw-text-opacity: 1;color:rgb(134 239 172 / var(--tw-text-opacity, 1))}.text-green-600{--tw-text-opacity: 1;color:rgb(22 163 74 / var(--tw-text-opacity, 1))}.text-green-700{--tw-text-opacity: 1;color:rgb(21 128 61 / var(--tw-text-opacity, 1))}.text-red-500{--tw-text-opacity: 1;color:rgb(239 68 68 / var(--tw-text-opacity, 1))}.text-red-600{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.text-red-800{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-40{opacity:.4}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_12px_48px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]{--tw-shadow: 0 12px 48px rgba(0,0,0,.18);--tw-shadow-colored: 0 12px 48px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_6px_24px_rgba\\(0\\,0\\,0\\,0\\.2\\)\\]{--tw-shadow: 0 6px 24px rgba(0,0,0,.2);--tw-shadow-colored: 0 6px 24px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.16\\)\\]{--tw-shadow: 0 8px 32px rgba(0,0,0,.16);--tw-shadow-colored: 0 8px 32px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-black\\/5{--tw-ring-color: rgb(0 0 0 / .05)}.ring-white{--tw-ring-opacity: 1;--tw-ring-color: rgb(255 255 255 / var(--tw-ring-opacity, 1))}.ring-white\\/70{--tw-ring-color: rgb(255 255 255 / .7)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-200{transition-duration:.2s}.\\[animation-delay\\:0\\.15s\\]{animation-delay:.15s}.\\[animation-delay\\:0\\.3s\\]{animation-delay:.3s}.placeholder\\:text-gray-400::-moz-placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.placeholder\\:text-gray-400::placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.focus-within\\:border-transparent:focus-within{border-color:transparent}.focus-within\\:opacity-100:focus-within{opacity:1}.focus-within\\:ring-2:focus-within{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.hover\\:scale-105:hover{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.hover\\:bg-black\\/10:hover{background-color:#0000001a}.hover\\:bg-gray-100:hover{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.hover\\:bg-gray-50:hover{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.hover\\:bg-red-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 226 226 / var(--tw-bg-opacity, 1))}.hover\\:bg-red-50:hover{--tw-bg-opacity: 1;background-color:rgb(254 242 242 / var(--tw-bg-opacity, 1))}.hover\\:text-blue-700:hover{--tw-text-opacity: 1;color:rgb(29 78 216 / var(--tw-text-opacity, 1))}.hover\\:text-gray-600:hover{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.hover\\:text-gray-700:hover{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.hover\\:text-gray-800:hover{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.hover\\:text-red-600:hover{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.hover\\:text-red-800:hover{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.hover\\:opacity-80:hover{opacity:.8}.hover\\:opacity-90:hover{opacity:.9}.hover\\:shadow-\\[0_10px_36px_rgba\\(0\\,0\\,0\\,0\\.2\\)\\]:hover{--tw-shadow: 0 10px 36px rgba(0,0,0,.2);--tw-shadow-colored: 0 10px 36px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.focus\\:opacity-100:focus{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-4:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-black\\/20:focus-visible{--tw-ring-color: rgb(0 0 0 / .2)}.focus-visible\\:ring-current:focus-visible{--tw-ring-color: currentColor}.active\\:scale-95:active{--tw-scale-x: .95;--tw-scale-y: .95;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}.group:hover .group-hover\\:opacity-100{opacity:1}@media not all and (min-width: 640px){.max-sm\\:inset-0{inset:0}.max-sm\\:hidden{display:none}.max-sm\\:h-full{height:100%}.max-sm\\:min-h-0{min-height:0px}.max-sm\\:w-full{width:100%}.max-sm\\:max-w-none{max-width:none}.max-sm\\:rounded-none{border-radius:0}}@media (min-width: 640px){.sm\\:items-center{align-items:center}}';
function Ex(e) {
  return e.replace(/:root\b/g, ":host").replaceAll("((-webkit-hyphens:none)) and ", "").replaceAll("(-webkit-hyphens: none) and ", "");
}
const Nx = `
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
`, $x = Nx + Ex(_x);
function Mm({
  ticketdeskId: e,
  inline: t = !1
}) {
  const n = _m(e);
  return n ? /* @__PURE__ */ d.jsx(
    Tx,
    {
      roomId: n.roomId,
      chatbotId: n.chatbotId,
      inline: t
    }
  ) : (console.warn(
    `[Ticketdesk AI] Invalid Ticketdesk ID "${e}". Copy it from Settings > Chatbots; it looks like "d-xxxxxx_s-xxxxxxxx".`
  ), null);
}
function Tx({
  roomId: e,
  chatbotId: t,
  inline: n
}) {
  const [r, o] = C.useState(!1), [l, i] = C.useState(!1), s = n || r, a = Cx({ roomId: e, chatbotId: t, isOpen: s }), { isLoading: u, loadSession: p } = a;
  C.useEffect(() => {
    n && !u && p(hr($o(t).sessionId));
  }, [n, u, p, t]);
  const h = (g) => {
    g && a.loadSession(hr($o(t).sessionId)), o(g);
  };
  return a.isLoading ? null : /* @__PURE__ */ d.jsxs(rw.div, { style: { display: "block", height: n ? "100%" : void 0 }, children: [
    /* @__PURE__ */ d.jsx("style", { children: $x }),
    !n && /* @__PURE__ */ d.jsx(
      Uw,
      {
        isOpen: s,
        onClick: () => h(!s),
        config: a.config,
        unreadCount: a.unreadCount,
        preview: a.unreadPreview
      }
    ),
    /* @__PURE__ */ d.jsx(
      ax,
      {
        chatbotId: t,
        inline: n,
        isOpen: s,
        isMaximized: l,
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
        onToggleMaximize: () => i(!l),
        onSendMessage: a.sendMessage
      }
    )
  ] });
}
const jx = "ticketdesk-ai";
let nn = null;
function qd(e) {
  if (nn !== e) return;
  const { container: t, sessionId: n, clientId: r } = e.options, o = _m(e.ticketdeskId);
  if (o && n && r) {
    const i = $o(o.chatbotId);
    oo(i.sessionId, n), oo(i.clientId, r);
  }
  const l = document.createElement("div");
  l.id = jx, l.setAttribute(
    "style",
    t ? "color-scheme: light; height: 100%;" : "color-scheme: light;"
  ), (t ?? document.body).appendChild(l), e.container = l, e.root = gu(l), e.root.render(
    /* @__PURE__ */ d.jsx(Mm, { ticketdeskId: e.ticketdeskId, inline: !!t })
  );
}
function Jd(e, t = {}) {
  if (typeof document > "u") return { close: () => {
  } };
  if (nn) {
    if (nn.ticketdeskId === e) return nn.handle;
    nn.handle.close();
  }
  const n = {
    ticketdeskId: e,
    options: t,
    root: null,
    container: null,
    handle: {
      close: () => {
        n.root?.unmount(), n.container?.remove(), n.root = null, n.container = null, nn === n && (nn = null);
      }
    }
  };
  return nn = n, document.body ? qd(n) : document.addEventListener("DOMContentLoaded", () => qd(n), {
    once: !0
  }), n.handle;
}
const Px = "0.4.0";
function bx() {
  window.ticketdesk?.initChatbot || (window.customElements && !customElements.get("ticketdesk-chatbot") && customElements.define(
    "ticketdesk-chatbot",
    Ey(Mm, { props: { ticketdeskId: "string" } })
  ), window.ticketdesk = { initChatbot: Jd, version: Px }, window.TICKETDESK_ID && Jd(window.TICKETDESK_ID));
}
typeof window < "u" && bx();
export {
  Jd as initChatbot,
  Px as version
};
