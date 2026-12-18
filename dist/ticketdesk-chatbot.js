var pm = Object.defineProperty;
var hm = (e, t, n) => t in e ? pm(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var O = (e, t, n) => hm(e, typeof t != "symbol" ? t + "" : t, n);
function Mf(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Ff = { exports: {} }, U = {};
var go = Symbol.for("react.element"), mm = Symbol.for("react.portal"), ym = Symbol.for("react.fragment"), gm = Symbol.for("react.strict_mode"), vm = Symbol.for("react.profiler"), wm = Symbol.for("react.provider"), xm = Symbol.for("react.context"), km = Symbol.for("react.forward_ref"), Sm = Symbol.for("react.suspense"), Cm = Symbol.for("react.memo"), Em = Symbol.for("react.lazy"), ka = Symbol.iterator;
function _m(e) {
  return e === null || typeof e != "object" ? null : (e = ka && e[ka] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Of = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Df = Object.assign, bf = {};
function hr(e, t, n) {
  this.props = e, this.context = t, this.refs = bf, this.updater = n || Of;
}
hr.prototype.isReactComponent = {};
hr.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
hr.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Af() {
}
Af.prototype = hr.prototype;
function iu(e, t, n) {
  this.props = e, this.context = t, this.refs = bf, this.updater = n || Of;
}
var su = iu.prototype = new Af();
su.constructor = iu;
Df(su, hr.prototype);
su.isPureReactComponent = !0;
var Sa = Array.isArray, Uf = Object.prototype.hasOwnProperty, uu = { current: null }, Bf = { key: !0, ref: !0, __self: !0, __source: !0 };
function Vf(e, t, n) {
  var r, o = {}, l = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (l = "" + t.key), t) Uf.call(t, r) && !Bf.hasOwnProperty(r) && (o[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) o.children = n;
  else if (1 < s) {
    for (var u = Array(s), a = 0; a < s; a++) u[a] = arguments[a + 2];
    o.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) o[r] === void 0 && (o[r] = s[r]);
  return { $$typeof: go, type: e, key: l, ref: i, props: o, _owner: uu.current };
}
function $m(e, t) {
  return { $$typeof: go, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function au(e) {
  return typeof e == "object" && e !== null && e.$$typeof === go;
}
function Tm(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Ca = /\/+/g;
function wi(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Tm("" + e.key) : t.toString(36);
}
function Yo(e, t, n, r, o) {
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
        case go:
        case mm:
          i = !0;
      }
  }
  if (i) return i = e, o = o(i), e = r === "" ? "." + wi(i, 0) : r, Sa(o) ? (n = "", e != null && (n = e.replace(Ca, "$&/") + "/"), Yo(o, t, n, "", function(a) {
    return a;
  })) : o != null && (au(o) && (o = $m(o, n + (!o.key || i && i.key === o.key ? "" : ("" + o.key).replace(Ca, "$&/") + "/") + e)), t.push(o)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Sa(e)) for (var s = 0; s < e.length; s++) {
    l = e[s];
    var u = r + wi(l, s);
    i += Yo(l, t, n, u, o);
  }
  else if (u = _m(e), typeof u == "function") for (e = u.call(e), s = 0; !(l = e.next()).done; ) l = l.value, u = r + wi(l, s++), i += Yo(l, t, n, u, o);
  else if (l === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function So(e, t, n) {
  if (e == null) return e;
  var r = [], o = 0;
  return Yo(e, r, "", "", function(l) {
    return t.call(n, l, o++);
  }), r;
}
function Nm(e) {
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
var Ie = { current: null }, Ko = { transition: null }, Pm = { ReactCurrentDispatcher: Ie, ReactCurrentBatchConfig: Ko, ReactCurrentOwner: uu };
function Wf() {
  throw Error("act(...) is not supported in production builds of React.");
}
U.Children = { map: So, forEach: function(e, t, n) {
  So(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return So(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return So(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!au(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
U.Component = hr;
U.Fragment = ym;
U.Profiler = vm;
U.PureComponent = iu;
U.StrictMode = gm;
U.Suspense = Sm;
U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Pm;
U.act = Wf;
U.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Df({}, e.props), o = e.key, l = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (l = t.ref, i = uu.current), t.key !== void 0 && (o = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Uf.call(t, u) && !Bf.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var a = 0; a < u; a++) s[a] = arguments[a + 2];
    r.children = s;
  }
  return { $$typeof: go, type: e.type, key: o, ref: l, props: r, _owner: i };
};
U.createContext = function(e) {
  return e = { $$typeof: xm, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: wm, _context: e }, e.Consumer = e;
};
U.createElement = Vf;
U.createFactory = function(e) {
  var t = Vf.bind(null, e);
  return t.type = e, t;
};
U.createRef = function() {
  return { current: null };
};
U.forwardRef = function(e) {
  return { $$typeof: km, render: e };
};
U.isValidElement = au;
U.lazy = function(e) {
  return { $$typeof: Em, _payload: { _status: -1, _result: e }, _init: Nm };
};
U.memo = function(e, t) {
  return { $$typeof: Cm, type: e, compare: t === void 0 ? null : t };
};
U.startTransition = function(e) {
  var t = Ko.transition;
  Ko.transition = {};
  try {
    e();
  } finally {
    Ko.transition = t;
  }
};
U.unstable_act = Wf;
U.useCallback = function(e, t) {
  return Ie.current.useCallback(e, t);
};
U.useContext = function(e) {
  return Ie.current.useContext(e);
};
U.useDebugValue = function() {
};
U.useDeferredValue = function(e) {
  return Ie.current.useDeferredValue(e);
};
U.useEffect = function(e, t) {
  return Ie.current.useEffect(e, t);
};
U.useId = function() {
  return Ie.current.useId();
};
U.useImperativeHandle = function(e, t, n) {
  return Ie.current.useImperativeHandle(e, t, n);
};
U.useInsertionEffect = function(e, t) {
  return Ie.current.useInsertionEffect(e, t);
};
U.useLayoutEffect = function(e, t) {
  return Ie.current.useLayoutEffect(e, t);
};
U.useMemo = function(e, t) {
  return Ie.current.useMemo(e, t);
};
U.useReducer = function(e, t, n) {
  return Ie.current.useReducer(e, t, n);
};
U.useRef = function(e) {
  return Ie.current.useRef(e);
};
U.useState = function(e) {
  return Ie.current.useState(e);
};
U.useSyncExternalStore = function(e, t, n) {
  return Ie.current.useSyncExternalStore(e, t, n);
};
U.useTransition = function() {
  return Ie.current.useTransition();
};
U.version = "18.3.1";
Ff.exports = U;
var $ = Ff.exports;
const zt = /* @__PURE__ */ Mf($);
var Hf = { exports: {} }, nt = {}, Qf = { exports: {} }, Yf = {};
(function(e) {
  function t(N, z) {
    var F = N.length;
    N.push(z);
    e: for (; 0 < F; ) {
      var te = F - 1 >>> 1, ae = N[te];
      if (0 < o(ae, z)) N[te] = z, N[F] = ae, F = te;
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var z = N[0], F = N.pop();
    if (F !== z) {
      N[0] = F;
      e: for (var te = 0, ae = N.length, bn = ae >>> 1; te < bn; ) {
        var Tt = 2 * (te + 1) - 1, wr = N[Tt], V = Tt + 1, me = N[V];
        if (0 > o(wr, F)) V < ae && 0 > o(me, wr) ? (N[te] = me, N[V] = F, te = V) : (N[te] = wr, N[Tt] = F, te = Tt);
        else if (V < ae && 0 > o(me, F)) N[te] = me, N[V] = F, te = V;
        else break e;
      }
    }
    return z;
  }
  function o(N, z) {
    var F = N.sortIndex - z.sortIndex;
    return F !== 0 ? F : N.id - z.id;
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
  var u = [], a = [], d = 1, p = null, m = 3, g = !1, v = !1, x = !1, k = typeof setTimeout == "function" ? setTimeout : null, f = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(N) {
    for (var z = n(a); z !== null; ) {
      if (z.callback === null) r(a);
      else if (z.startTime <= N) r(a), z.sortIndex = z.expirationTime, t(u, z);
      else break;
      z = n(a);
    }
  }
  function w(N) {
    if (x = !1, h(N), !v) if (n(u) !== null) v = !0, ie(E);
    else {
      var z = n(a);
      z !== null && Oe(w, z.startTime - N);
    }
  }
  function E(N, z) {
    v = !1, x && (x = !1, f(P), P = -1), g = !0;
    var F = m;
    try {
      for (h(z), p = n(u); p !== null && (!(p.expirationTime > z) || N && !q()); ) {
        var te = p.callback;
        if (typeof te == "function") {
          p.callback = null, m = p.priorityLevel;
          var ae = te(p.expirationTime <= z);
          z = e.unstable_now(), typeof ae == "function" ? p.callback = ae : p === n(u) && r(u), h(z);
        } else r(u);
        p = n(u);
      }
      if (p !== null) var bn = !0;
      else {
        var Tt = n(a);
        Tt !== null && Oe(w, Tt.startTime - z), bn = !1;
      }
      return bn;
    } finally {
      p = null, m = F, g = !1;
    }
  }
  var C = !1, _ = null, P = -1, A = 5, I = -1;
  function q() {
    return !(e.unstable_now() - I < A);
  }
  function le() {
    if (_ !== null) {
      var N = e.unstable_now();
      I = N;
      var z = !0;
      try {
        z = _(!0, N);
      } finally {
        z ? L() : (C = !1, _ = null);
      }
    } else C = !1;
  }
  var L;
  if (typeof c == "function") L = function() {
    c(le);
  };
  else if (typeof MessageChannel < "u") {
    var Ne = new MessageChannel(), Pe = Ne.port2;
    Ne.port1.onmessage = le, L = function() {
      Pe.postMessage(null);
    };
  } else L = function() {
    k(le, 0);
  };
  function ie(N) {
    _ = N, C || (C = !0, L());
  }
  function Oe(N, z) {
    P = k(function() {
      N(e.unstable_now());
    }, z);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(N) {
    N.callback = null;
  }, e.unstable_continueExecution = function() {
    v || g || (v = !0, ie(E));
  }, e.unstable_forceFrameRate = function(N) {
    0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : A = 0 < N ? Math.floor(1e3 / N) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return m;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(N) {
    switch (m) {
      case 1:
      case 2:
      case 3:
        var z = 3;
        break;
      default:
        z = m;
    }
    var F = m;
    m = z;
    try {
      return N();
    } finally {
      m = F;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(N, z) {
    switch (N) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        N = 3;
    }
    var F = m;
    m = N;
    try {
      return z();
    } finally {
      m = F;
    }
  }, e.unstable_scheduleCallback = function(N, z, F) {
    var te = e.unstable_now();
    switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? te + F : te) : F = te, N) {
      case 1:
        var ae = -1;
        break;
      case 2:
        ae = 250;
        break;
      case 5:
        ae = 1073741823;
        break;
      case 4:
        ae = 1e4;
        break;
      default:
        ae = 5e3;
    }
    return ae = F + ae, N = { id: d++, callback: z, priorityLevel: N, startTime: F, expirationTime: ae, sortIndex: -1 }, F > te ? (N.sortIndex = F, t(a, N), n(u) === null && N === n(a) && (x ? (f(P), P = -1) : x = !0, Oe(w, F - te))) : (N.sortIndex = ae, t(u, N), v || g || (v = !0, ie(E))), N;
  }, e.unstable_shouldYield = q, e.unstable_wrapCallback = function(N) {
    var z = m;
    return function() {
      var F = m;
      m = z;
      try {
        return N.apply(this, arguments);
      } finally {
        m = F;
      }
    };
  };
})(Yf);
Qf.exports = Yf;
var Rm = Qf.exports;
var jm = $, tt = Rm;
function S(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Kf = /* @__PURE__ */ new Set(), Gr = {};
function On(e, t) {
  sr(e, t), sr(e + "Capture", t);
}
function sr(e, t) {
  for (Gr[e] = t, e = 0; e < t.length; e++) Kf.add(t[e]);
}
var Ot = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), os = Object.prototype.hasOwnProperty, zm = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ea = {}, _a = {};
function Im(e) {
  return os.call(_a, e) ? !0 : os.call(Ea, e) ? !1 : zm.test(e) ? _a[e] = !0 : (Ea[e] = !0, !1);
}
function Lm(e, t, n, r) {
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
function Mm(e, t, n, r) {
  if (t === null || typeof t > "u" || Lm(e, t, n, r)) return !0;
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
function Le(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
}
var xe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  xe[e] = new Le(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  xe[t] = new Le(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  xe[e] = new Le(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  xe[e] = new Le(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  xe[e] = new Le(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  xe[e] = new Le(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  xe[e] = new Le(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  xe[e] = new Le(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  xe[e] = new Le(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var cu = /[\-:]([a-z])/g;
function fu(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    cu,
    fu
  );
  xe[t] = new Le(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(cu, fu);
  xe[t] = new Le(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(cu, fu);
  xe[t] = new Le(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  xe[e] = new Le(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
xe.xlinkHref = new Le("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  xe[e] = new Le(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function du(e, t, n, r) {
  var o = xe.hasOwnProperty(t) ? xe[t] : null;
  (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Mm(t, n, o, r) && (n = null), r || o === null ? Im(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName, r = o.attributeNamespace, n === null ? e.removeAttribute(t) : (o = o.type, n = o === 3 || o === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Vt = jm.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Co = Symbol.for("react.element"), Vn = Symbol.for("react.portal"), Wn = Symbol.for("react.fragment"), pu = Symbol.for("react.strict_mode"), ls = Symbol.for("react.profiler"), Gf = Symbol.for("react.provider"), Xf = Symbol.for("react.context"), hu = Symbol.for("react.forward_ref"), is = Symbol.for("react.suspense"), ss = Symbol.for("react.suspense_list"), mu = Symbol.for("react.memo"), Xt = Symbol.for("react.lazy"), Zf = Symbol.for("react.offscreen"), $a = Symbol.iterator;
function Sr(e) {
  return e === null || typeof e != "object" ? null : (e = $a && e[$a] || e["@@iterator"], typeof e == "function" ? e : null);
}
var oe = Object.assign, xi;
function Rr(e) {
  if (xi === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    xi = t && t[1] || "";
  }
  return `
` + xi + e;
}
var ki = !1;
function Si(e, t) {
  if (!e || ki) return "";
  ki = !0;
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
      } catch (a) {
        var r = a;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (a) {
        r = a;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (a) {
        r = a;
      }
      e();
    }
  } catch (a) {
    if (a && r && typeof a.stack == "string") {
      for (var o = a.stack.split(`
`), l = r.stack.split(`
`), i = o.length - 1, s = l.length - 1; 1 <= i && 0 <= s && o[i] !== l[s]; ) s--;
      for (; 1 <= i && 0 <= s; i--, s--) if (o[i] !== l[s]) {
        if (i !== 1 || s !== 1)
          do
            if (i--, s--, 0 > s || o[i] !== l[s]) {
              var u = `
` + o[i].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    ki = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Rr(e) : "";
}
function Fm(e) {
  switch (e.tag) {
    case 5:
      return Rr(e.type);
    case 16:
      return Rr("Lazy");
    case 13:
      return Rr("Suspense");
    case 19:
      return Rr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Si(e.type, !1), e;
    case 11:
      return e = Si(e.type.render, !1), e;
    case 1:
      return e = Si(e.type, !0), e;
    default:
      return "";
  }
}
function us(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Wn:
      return "Fragment";
    case Vn:
      return "Portal";
    case ls:
      return "Profiler";
    case pu:
      return "StrictMode";
    case is:
      return "Suspense";
    case ss:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Xf:
      return (e.displayName || "Context") + ".Consumer";
    case Gf:
      return (e._context.displayName || "Context") + ".Provider";
    case hu:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case mu:
      return t = e.displayName || null, t !== null ? t : us(e.type) || "Memo";
    case Xt:
      t = e._payload, e = e._init;
      try {
        return us(e(t));
      } catch {
      }
  }
  return null;
}
function Om(e) {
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
      return us(t);
    case 8:
      return t === pu ? "StrictMode" : "Mode";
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
function pn(e) {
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
function Jf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Dm(e) {
  var t = Jf(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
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
function Eo(e) {
  e._valueTracker || (e._valueTracker = Dm(e));
}
function qf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = Jf(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function ml(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function as(e, t) {
  var n = t.checked;
  return oe({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ta(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = pn(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ed(e, t) {
  t = t.checked, t != null && du(e, "checked", t, !1);
}
function cs(e, t) {
  ed(e, t);
  var n = pn(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? fs(e, t.type, n) : t.hasOwnProperty("defaultValue") && fs(e, t.type, pn(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Na(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function fs(e, t, n) {
  (t !== "number" || ml(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var jr = Array.isArray;
function tr(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++) o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + pn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        e[o].selected = !0, r && (e[o].defaultSelected = !0);
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function ds(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(S(91));
  return oe({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Pa(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(S(92));
      if (jr(n)) {
        if (1 < n.length) throw Error(S(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: pn(n) };
}
function td(e, t) {
  var n = pn(t.value), r = pn(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ra(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function nd(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ps(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? nd(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var _o, rd = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, o);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (_o = _o || document.createElement("div"), _o.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = _o.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function Xr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Dr = {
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
}, bm = ["Webkit", "ms", "Moz", "O"];
Object.keys(Dr).forEach(function(e) {
  bm.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Dr[t] = Dr[e];
  });
});
function od(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Dr.hasOwnProperty(e) && Dr[e] ? ("" + t).trim() : t + "px";
}
function ld(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, o = od(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : e[n] = o;
  }
}
var Am = oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function hs(e, t) {
  if (t) {
    if (Am[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(S(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(S(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(S(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(S(62));
  }
}
function ms(e, t) {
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
var ys = null;
function yu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var gs = null, nr = null, rr = null;
function ja(e) {
  if (e = xo(e)) {
    if (typeof gs != "function") throw Error(S(280));
    var t = e.stateNode;
    t && (t = ei(t), gs(e.stateNode, e.type, t));
  }
}
function id(e) {
  nr ? rr ? rr.push(e) : rr = [e] : nr = e;
}
function sd() {
  if (nr) {
    var e = nr, t = rr;
    if (rr = nr = null, ja(e), t) for (e = 0; e < t.length; e++) ja(t[e]);
  }
}
function ud(e, t) {
  return e(t);
}
function ad() {
}
var Ci = !1;
function cd(e, t, n) {
  if (Ci) return e(t, n);
  Ci = !0;
  try {
    return ud(e, t, n);
  } finally {
    Ci = !1, (nr !== null || rr !== null) && (ad(), sd());
  }
}
function Zr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ei(n);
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
  if (n && typeof n != "function") throw Error(S(231, t, typeof n));
  return n;
}
var vs = !1;
if (Ot) try {
  var Cr = {};
  Object.defineProperty(Cr, "passive", { get: function() {
    vs = !0;
  } }), window.addEventListener("test", Cr, Cr), window.removeEventListener("test", Cr, Cr);
} catch {
  vs = !1;
}
function Um(e, t, n, r, o, l, i, s, u) {
  var a = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, a);
  } catch (d) {
    this.onError(d);
  }
}
var br = !1, yl = null, gl = !1, ws = null, Bm = { onError: function(e) {
  br = !0, yl = e;
} };
function Vm(e, t, n, r, o, l, i, s, u) {
  br = !1, yl = null, Um.apply(Bm, arguments);
}
function Wm(e, t, n, r, o, l, i, s, u) {
  if (Vm.apply(this, arguments), br) {
    if (br) {
      var a = yl;
      br = !1, yl = null;
    } else throw Error(S(198));
    gl || (gl = !0, ws = a);
  }
}
function Dn(e) {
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
function fd(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function za(e) {
  if (Dn(e) !== e) throw Error(S(188));
}
function Hm(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Dn(e), t === null) throw Error(S(188));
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
        if (l === n) return za(o), e;
        if (l === r) return za(o), t;
        l = l.sibling;
      }
      throw Error(S(188));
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
        if (!i) throw Error(S(189));
      }
    }
    if (n.alternate !== r) throw Error(S(190));
  }
  if (n.tag !== 3) throw Error(S(188));
  return n.stateNode.current === n ? e : t;
}
function dd(e) {
  return e = Hm(e), e !== null ? pd(e) : null;
}
function pd(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = pd(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var hd = tt.unstable_scheduleCallback, Ia = tt.unstable_cancelCallback, Qm = tt.unstable_shouldYield, Ym = tt.unstable_requestPaint, ue = tt.unstable_now, Km = tt.unstable_getCurrentPriorityLevel, gu = tt.unstable_ImmediatePriority, md = tt.unstable_UserBlockingPriority, vl = tt.unstable_NormalPriority, Gm = tt.unstable_LowPriority, yd = tt.unstable_IdlePriority, Xl = null, _t = null;
function Xm(e) {
  if (_t && typeof _t.onCommitFiberRoot == "function") try {
    _t.onCommitFiberRoot(Xl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var mt = Math.clz32 ? Math.clz32 : qm, Zm = Math.log, Jm = Math.LN2;
function qm(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Zm(e) / Jm | 0) | 0;
}
var $o = 64, To = 4194304;
function zr(e) {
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
function wl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, o = e.suspendedLanes, l = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~o;
    s !== 0 ? r = zr(s) : (l &= i, l !== 0 && (r = zr(l)));
  } else i = n & ~o, i !== 0 ? r = zr(i) : l !== 0 && (r = zr(l));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & o) && (o = r & -r, l = t & -t, o >= l || o === 16 && (l & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - mt(t), o = 1 << n, r |= e[n], t &= ~o;
  return r;
}
function ey(e, t) {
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
function ty(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, l = e.pendingLanes; 0 < l; ) {
    var i = 31 - mt(l), s = 1 << i, u = o[i];
    u === -1 ? (!(s & n) || s & r) && (o[i] = ey(s, t)) : u <= t && (e.expiredLanes |= s), l &= ~s;
  }
}
function xs(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function gd() {
  var e = $o;
  return $o <<= 1, !($o & 4194240) && ($o = 64), e;
}
function Ei(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function vo(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - mt(t), e[t] = n;
}
function ny(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - mt(n), l = 1 << o;
    t[o] = 0, r[o] = -1, e[o] = -1, n &= ~l;
  }
}
function vu(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - mt(n), o = 1 << r;
    o & t | e[r] & t && (e[r] |= t), n &= ~o;
  }
}
var W = 0;
function vd(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var wd, wu, xd, kd, Sd, ks = !1, No = [], on = null, ln = null, sn = null, Jr = /* @__PURE__ */ new Map(), qr = /* @__PURE__ */ new Map(), Jt = [], ry = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function La(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      on = null;
      break;
    case "dragenter":
    case "dragleave":
      ln = null;
      break;
    case "mouseover":
    case "mouseout":
      sn = null;
      break;
    case "pointerover":
    case "pointerout":
      Jr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      qr.delete(t.pointerId);
  }
}
function Er(e, t, n, r, o, l) {
  return e === null || e.nativeEvent !== l ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: l, targetContainers: [o] }, t !== null && (t = xo(t), t !== null && wu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
}
function oy(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return on = Er(on, e, t, n, r, o), !0;
    case "dragenter":
      return ln = Er(ln, e, t, n, r, o), !0;
    case "mouseover":
      return sn = Er(sn, e, t, n, r, o), !0;
    case "pointerover":
      var l = o.pointerId;
      return Jr.set(l, Er(Jr.get(l) || null, e, t, n, r, o)), !0;
    case "gotpointercapture":
      return l = o.pointerId, qr.set(l, Er(qr.get(l) || null, e, t, n, r, o)), !0;
  }
  return !1;
}
function Cd(e) {
  var t = _n(e.target);
  if (t !== null) {
    var n = Dn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = fd(n), t !== null) {
          e.blockedOn = t, Sd(e.priority, function() {
            xd(n);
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
function Go(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ss(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ys = r, n.target.dispatchEvent(r), ys = null;
    } else return t = xo(n), t !== null && wu(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Ma(e, t, n) {
  Go(e) && n.delete(t);
}
function ly() {
  ks = !1, on !== null && Go(on) && (on = null), ln !== null && Go(ln) && (ln = null), sn !== null && Go(sn) && (sn = null), Jr.forEach(Ma), qr.forEach(Ma);
}
function _r(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ks || (ks = !0, tt.unstable_scheduleCallback(tt.unstable_NormalPriority, ly)));
}
function eo(e) {
  function t(o) {
    return _r(o, e);
  }
  if (0 < No.length) {
    _r(No[0], e);
    for (var n = 1; n < No.length; n++) {
      var r = No[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (on !== null && _r(on, e), ln !== null && _r(ln, e), sn !== null && _r(sn, e), Jr.forEach(t), qr.forEach(t), n = 0; n < Jt.length; n++) r = Jt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Jt.length && (n = Jt[0], n.blockedOn === null); ) Cd(n), n.blockedOn === null && Jt.shift();
}
var or = Vt.ReactCurrentBatchConfig, xl = !0;
function iy(e, t, n, r) {
  var o = W, l = or.transition;
  or.transition = null;
  try {
    W = 1, xu(e, t, n, r);
  } finally {
    W = o, or.transition = l;
  }
}
function sy(e, t, n, r) {
  var o = W, l = or.transition;
  or.transition = null;
  try {
    W = 4, xu(e, t, n, r);
  } finally {
    W = o, or.transition = l;
  }
}
function xu(e, t, n, r) {
  if (xl) {
    var o = Ss(e, t, n, r);
    if (o === null) Li(e, t, r, kl, n), La(e, r);
    else if (oy(o, e, t, n, r)) r.stopPropagation();
    else if (La(e, r), t & 4 && -1 < ry.indexOf(e)) {
      for (; o !== null; ) {
        var l = xo(o);
        if (l !== null && wd(l), l = Ss(e, t, n, r), l === null && Li(e, t, r, kl, n), l === o) break;
        o = l;
      }
      o !== null && r.stopPropagation();
    } else Li(e, t, r, null, n);
  }
}
var kl = null;
function Ss(e, t, n, r) {
  if (kl = null, e = yu(r), e = _n(e), e !== null) if (t = Dn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = fd(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return kl = e, null;
}
function Ed(e) {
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
      switch (Km()) {
        case gu:
          return 1;
        case md:
          return 4;
        case vl:
        case Gm:
          return 16;
        case yd:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var en = null, ku = null, Xo = null;
function _d() {
  if (Xo) return Xo;
  var e, t = ku, n = t.length, r, o = "value" in en ? en.value : en.textContent, l = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[l - r]; r++) ;
  return Xo = o.slice(e, 1 < r ? 1 - r : void 0);
}
function Zo(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Po() {
  return !0;
}
function Fa() {
  return !1;
}
function rt(e) {
  function t(n, r, o, l, i) {
    this._reactName = n, this._targetInst = o, this.type = r, this.nativeEvent = l, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(l) : l[s]);
    return this.isDefaultPrevented = (l.defaultPrevented != null ? l.defaultPrevented : l.returnValue === !1) ? Po : Fa, this.isPropagationStopped = Fa, this;
  }
  return oe(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Po);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Po);
  }, persist: function() {
  }, isPersistent: Po }), t;
}
var mr = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Su = rt(mr), wo = oe({}, mr, { view: 0, detail: 0 }), uy = rt(wo), _i, $i, $r, Zl = oe({}, wo, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Cu, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (_i = e.screenX - $r.screenX, $i = e.screenY - $r.screenY) : $i = _i = 0, $r = e), _i);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : $i;
} }), Oa = rt(Zl), ay = oe({}, Zl, { dataTransfer: 0 }), cy = rt(ay), fy = oe({}, wo, { relatedTarget: 0 }), Ti = rt(fy), dy = oe({}, mr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), py = rt(dy), hy = oe({}, mr, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), my = rt(hy), yy = oe({}, mr, { data: 0 }), Da = rt(yy), gy = {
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
}, vy = {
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
}, wy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function xy(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = wy[e]) ? !!t[e] : !1;
}
function Cu() {
  return xy;
}
var ky = oe({}, wo, { key: function(e) {
  if (e.key) {
    var t = gy[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Zo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? vy[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Cu, charCode: function(e) {
  return e.type === "keypress" ? Zo(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Zo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Sy = rt(ky), Cy = oe({}, Zl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ba = rt(Cy), Ey = oe({}, wo, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Cu }), _y = rt(Ey), $y = oe({}, mr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ty = rt($y), Ny = oe({}, Zl, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Py = rt(Ny), Ry = [9, 13, 27, 32], Eu = Ot && "CompositionEvent" in window, Ar = null;
Ot && "documentMode" in document && (Ar = document.documentMode);
var jy = Ot && "TextEvent" in window && !Ar, $d = Ot && (!Eu || Ar && 8 < Ar && 11 >= Ar), Aa = " ", Ua = !1;
function Td(e, t) {
  switch (e) {
    case "keyup":
      return Ry.indexOf(t.keyCode) !== -1;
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
function Nd(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Hn = !1;
function zy(e, t) {
  switch (e) {
    case "compositionend":
      return Nd(t);
    case "keypress":
      return t.which !== 32 ? null : (Ua = !0, Aa);
    case "textInput":
      return e = t.data, e === Aa && Ua ? null : e;
    default:
      return null;
  }
}
function Iy(e, t) {
  if (Hn) return e === "compositionend" || !Eu && Td(e, t) ? (e = _d(), Xo = ku = en = null, Hn = !1, e) : null;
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
      return $d && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Ly = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function Ba(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Ly[e.type] : t === "textarea";
}
function Pd(e, t, n, r) {
  id(r), t = Sl(t, "onChange"), 0 < t.length && (n = new Su("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Ur = null, to = null;
function My(e) {
  Ad(e, 0);
}
function Jl(e) {
  var t = Kn(e);
  if (qf(t)) return e;
}
function Fy(e, t) {
  if (e === "change") return t;
}
var Rd = !1;
if (Ot) {
  var Ni;
  if (Ot) {
    var Pi = "oninput" in document;
    if (!Pi) {
      var Va = document.createElement("div");
      Va.setAttribute("oninput", "return;"), Pi = typeof Va.oninput == "function";
    }
    Ni = Pi;
  } else Ni = !1;
  Rd = Ni && (!document.documentMode || 9 < document.documentMode);
}
function Wa() {
  Ur && (Ur.detachEvent("onpropertychange", jd), to = Ur = null);
}
function jd(e) {
  if (e.propertyName === "value" && Jl(to)) {
    var t = [];
    Pd(t, to, e, yu(e)), cd(My, t);
  }
}
function Oy(e, t, n) {
  e === "focusin" ? (Wa(), Ur = t, to = n, Ur.attachEvent("onpropertychange", jd)) : e === "focusout" && Wa();
}
function Dy(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Jl(to);
}
function by(e, t) {
  if (e === "click") return Jl(t);
}
function Ay(e, t) {
  if (e === "input" || e === "change") return Jl(t);
}
function Uy(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var gt = typeof Object.is == "function" ? Object.is : Uy;
function no(e, t) {
  if (gt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!os.call(t, o) || !gt(e[o], t[o])) return !1;
  }
  return !0;
}
function Ha(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Qa(e, t) {
  var n = Ha(e);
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
    n = Ha(n);
  }
}
function zd(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Id() {
  for (var e = window, t = ml(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ml(e.document);
  }
  return t;
}
function _u(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function By(e) {
  var t = Id(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && zd(n.ownerDocument.documentElement, n)) {
    if (r !== null && _u(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var o = n.textContent.length, l = Math.min(r.start, o);
        r = r.end === void 0 ? l : Math.min(r.end, o), !e.extend && l > r && (o = r, r = l, l = o), o = Qa(n, l);
        var i = Qa(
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
var Vy = Ot && "documentMode" in document && 11 >= document.documentMode, Qn = null, Cs = null, Br = null, Es = !1;
function Ya(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Es || Qn == null || Qn !== ml(r) || (r = Qn, "selectionStart" in r && _u(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Br && no(Br, r) || (Br = r, r = Sl(Cs, "onSelect"), 0 < r.length && (t = new Su("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Qn)));
}
function Ro(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Yn = { animationend: Ro("Animation", "AnimationEnd"), animationiteration: Ro("Animation", "AnimationIteration"), animationstart: Ro("Animation", "AnimationStart"), transitionend: Ro("Transition", "TransitionEnd") }, Ri = {}, Ld = {};
Ot && (Ld = document.createElement("div").style, "AnimationEvent" in window || (delete Yn.animationend.animation, delete Yn.animationiteration.animation, delete Yn.animationstart.animation), "TransitionEvent" in window || delete Yn.transitionend.transition);
function ql(e) {
  if (Ri[e]) return Ri[e];
  if (!Yn[e]) return e;
  var t = Yn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ld) return Ri[e] = t[n];
  return e;
}
var Md = ql("animationend"), Fd = ql("animationiteration"), Od = ql("animationstart"), Dd = ql("transitionend"), bd = /* @__PURE__ */ new Map(), Ka = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function mn(e, t) {
  bd.set(e, t), On(t, [e]);
}
for (var ji = 0; ji < Ka.length; ji++) {
  var zi = Ka[ji], Wy = zi.toLowerCase(), Hy = zi[0].toUpperCase() + zi.slice(1);
  mn(Wy, "on" + Hy);
}
mn(Md, "onAnimationEnd");
mn(Fd, "onAnimationIteration");
mn(Od, "onAnimationStart");
mn("dblclick", "onDoubleClick");
mn("focusin", "onFocus");
mn("focusout", "onBlur");
mn(Dd, "onTransitionEnd");
sr("onMouseEnter", ["mouseout", "mouseover"]);
sr("onMouseLeave", ["mouseout", "mouseover"]);
sr("onPointerEnter", ["pointerout", "pointerover"]);
sr("onPointerLeave", ["pointerout", "pointerover"]);
On("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
On("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
On("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
On("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
On("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
On("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Ir = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Qy = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ir));
function Ga(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Wm(r, t, void 0, e), e.currentTarget = null;
}
function Ad(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], o = r.event;
    r = r.listeners;
    e: {
      var l = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, a = s.currentTarget;
        if (s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Ga(o, s, a), l = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, a = s.currentTarget, s = s.listener, u !== l && o.isPropagationStopped()) break e;
        Ga(o, s, a), l = u;
      }
    }
  }
  if (gl) throw e = ws, gl = !1, ws = null, e;
}
function X(e, t) {
  var n = t[Ps];
  n === void 0 && (n = t[Ps] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (Ud(t, e, 2, !1), n.add(r));
}
function Ii(e, t, n) {
  var r = 0;
  t && (r |= 4), Ud(n, e, r, t);
}
var jo = "_reactListening" + Math.random().toString(36).slice(2);
function ro(e) {
  if (!e[jo]) {
    e[jo] = !0, Kf.forEach(function(n) {
      n !== "selectionchange" && (Qy.has(n) || Ii(n, !1, e), Ii(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[jo] || (t[jo] = !0, Ii("selectionchange", !1, t));
  }
}
function Ud(e, t, n, r) {
  switch (Ed(t)) {
    case 1:
      var o = iy;
      break;
    case 4:
      o = sy;
      break;
    default:
      o = xu;
  }
  n = o.bind(null, t, n, e), o = void 0, !vs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), r ? o !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: o }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, { passive: o }) : e.addEventListener(t, n, !1);
}
function Li(e, t, n, r, o) {
  var l = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === o || s.nodeType === 8 && s.parentNode === o) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var u = i.tag;
        if ((u === 3 || u === 4) && (u = i.stateNode.containerInfo, u === o || u.nodeType === 8 && u.parentNode === o)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = _n(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = l = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  cd(function() {
    var a = l, d = yu(n), p = [];
    e: {
      var m = bd.get(e);
      if (m !== void 0) {
        var g = Su, v = e;
        switch (e) {
          case "keypress":
            if (Zo(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Sy;
            break;
          case "focusin":
            v = "focus", g = Ti;
            break;
          case "focusout":
            v = "blur", g = Ti;
            break;
          case "beforeblur":
          case "afterblur":
            g = Ti;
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
            g = Oa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = cy;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = _y;
            break;
          case Md:
          case Fd:
          case Od:
            g = py;
            break;
          case Dd:
            g = Ty;
            break;
          case "scroll":
            g = uy;
            break;
          case "wheel":
            g = Py;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = my;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = ba;
        }
        var x = (t & 4) !== 0, k = !x && e === "scroll", f = x ? m !== null ? m + "Capture" : null : m;
        x = [];
        for (var c = a, h; c !== null; ) {
          h = c;
          var w = h.stateNode;
          if (h.tag === 5 && w !== null && (h = w, f !== null && (w = Zr(c, f), w != null && x.push(oo(c, w, h)))), k) break;
          c = c.return;
        }
        0 < x.length && (m = new g(m, v, null, n, d), p.push({ event: m, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (m = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", m && n !== ys && (v = n.relatedTarget || n.fromElement) && (_n(v) || v[Dt])) break e;
        if ((g || m) && (m = d.window === d ? d : (m = d.ownerDocument) ? m.defaultView || m.parentWindow : window, g ? (v = n.relatedTarget || n.toElement, g = a, v = v ? _n(v) : null, v !== null && (k = Dn(v), v !== k || v.tag !== 5 && v.tag !== 6) && (v = null)) : (g = null, v = a), g !== v)) {
          if (x = Oa, w = "onMouseLeave", f = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (x = ba, w = "onPointerLeave", f = "onPointerEnter", c = "pointer"), k = g == null ? m : Kn(g), h = v == null ? m : Kn(v), m = new x(w, c + "leave", g, n, d), m.target = k, m.relatedTarget = h, w = null, _n(d) === a && (x = new x(f, c + "enter", v, n, d), x.target = h, x.relatedTarget = k, w = x), k = w, g && v) t: {
            for (x = g, f = v, c = 0, h = x; h; h = Un(h)) c++;
            for (h = 0, w = f; w; w = Un(w)) h++;
            for (; 0 < c - h; ) x = Un(x), c--;
            for (; 0 < h - c; ) f = Un(f), h--;
            for (; c--; ) {
              if (x === f || f !== null && x === f.alternate) break t;
              x = Un(x), f = Un(f);
            }
            x = null;
          }
          else x = null;
          g !== null && Xa(p, m, g, x, !1), v !== null && k !== null && Xa(p, k, v, x, !0);
        }
      }
      e: {
        if (m = a ? Kn(a) : window, g = m.nodeName && m.nodeName.toLowerCase(), g === "select" || g === "input" && m.type === "file") var E = Fy;
        else if (Ba(m)) if (Rd) E = Ay;
        else {
          E = Dy;
          var C = Oy;
        }
        else (g = m.nodeName) && g.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (E = by);
        if (E && (E = E(e, a))) {
          Pd(p, E, n, d);
          break e;
        }
        C && C(e, m, a), e === "focusout" && (C = m._wrapperState) && C.controlled && m.type === "number" && fs(m, "number", m.value);
      }
      switch (C = a ? Kn(a) : window, e) {
        case "focusin":
          (Ba(C) || C.contentEditable === "true") && (Qn = C, Cs = a, Br = null);
          break;
        case "focusout":
          Br = Cs = Qn = null;
          break;
        case "mousedown":
          Es = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Es = !1, Ya(p, n, d);
          break;
        case "selectionchange":
          if (Vy) break;
        case "keydown":
        case "keyup":
          Ya(p, n, d);
      }
      var _;
      if (Eu) e: {
        switch (e) {
          case "compositionstart":
            var P = "onCompositionStart";
            break e;
          case "compositionend":
            P = "onCompositionEnd";
            break e;
          case "compositionupdate":
            P = "onCompositionUpdate";
            break e;
        }
        P = void 0;
      }
      else Hn ? Td(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
      P && ($d && n.locale !== "ko" && (Hn || P !== "onCompositionStart" ? P === "onCompositionEnd" && Hn && (_ = _d()) : (en = d, ku = "value" in en ? en.value : en.textContent, Hn = !0)), C = Sl(a, P), 0 < C.length && (P = new Da(P, e, null, n, d), p.push({ event: P, listeners: C }), _ ? P.data = _ : (_ = Nd(n), _ !== null && (P.data = _)))), (_ = jy ? zy(e, n) : Iy(e, n)) && (a = Sl(a, "onBeforeInput"), 0 < a.length && (d = new Da("onBeforeInput", "beforeinput", null, n, d), p.push({ event: d, listeners: a }), d.data = _));
    }
    Ad(p, t);
  });
}
function oo(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Sl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e, l = o.stateNode;
    o.tag === 5 && l !== null && (o = l, l = Zr(e, n), l != null && r.unshift(oo(e, l, o)), l = Zr(e, t), l != null && r.push(oo(e, l, o))), e = e.return;
  }
  return r;
}
function Un(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Xa(e, t, n, r, o) {
  for (var l = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, a = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && a !== null && (s = a, o ? (u = Zr(n, l), u != null && i.unshift(oo(n, u, s))) : o || (u = Zr(n, l), u != null && i.push(oo(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Yy = /\r\n?/g, Ky = /\u0000|\uFFFD/g;
function Za(e) {
  return (typeof e == "string" ? e : "" + e).replace(Yy, `
`).replace(Ky, "");
}
function zo(e, t, n) {
  if (t = Za(t), Za(e) !== t && n) throw Error(S(425));
}
function Cl() {
}
var _s = null, $s = null;
function Ts(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var Ns = typeof setTimeout == "function" ? setTimeout : void 0, Gy = typeof clearTimeout == "function" ? clearTimeout : void 0, Ja = typeof Promise == "function" ? Promise : void 0, Xy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ja < "u" ? function(e) {
  return Ja.resolve(null).then(e).catch(Zy);
} : Ns;
function Zy(e) {
  setTimeout(function() {
    throw e;
  });
}
function Mi(e, t) {
  var n = t, r = 0;
  do {
    var o = n.nextSibling;
    if (e.removeChild(n), o && o.nodeType === 8) if (n = o.data, n === "/$") {
      if (r === 0) {
        e.removeChild(o), eo(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = o;
  } while (n);
  eo(t);
}
function un(e) {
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
var yr = Math.random().toString(36).slice(2), Et = "__reactFiber$" + yr, lo = "__reactProps$" + yr, Dt = "__reactContainer$" + yr, Ps = "__reactEvents$" + yr, Jy = "__reactListeners$" + yr, qy = "__reactHandles$" + yr;
function _n(e) {
  var t = e[Et];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Dt] || n[Et]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = qa(e); e !== null; ) {
        if (n = e[Et]) return n;
        e = qa(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function xo(e) {
  return e = e[Et] || e[Dt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Kn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(S(33));
}
function ei(e) {
  return e[lo] || null;
}
var Rs = [], Gn = -1;
function yn(e) {
  return { current: e };
}
function J(e) {
  0 > Gn || (e.current = Rs[Gn], Rs[Gn] = null, Gn--);
}
function K(e, t) {
  Gn++, Rs[Gn] = e.current, e.current = t;
}
var hn = {}, Te = yn(hn), Be = yn(!1), zn = hn;
function ur(e, t) {
  var n = e.type.contextTypes;
  if (!n) return hn;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var o = {}, l;
  for (l in n) o[l] = t[l];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = o), o;
}
function Ve(e) {
  return e = e.childContextTypes, e != null;
}
function El() {
  J(Be), J(Te);
}
function ec(e, t, n) {
  if (Te.current !== hn) throw Error(S(168));
  K(Te, t), K(Be, n);
}
function Bd(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(S(108, Om(e) || "Unknown", o));
  return oe({}, n, r);
}
function _l(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || hn, zn = Te.current, K(Te, e), K(Be, Be.current), !0;
}
function tc(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(S(169));
  n ? (e = Bd(e, t, zn), r.__reactInternalMemoizedMergedChildContext = e, J(Be), J(Te), K(Te, e)) : J(Be), K(Be, n);
}
var It = null, ti = !1, Fi = !1;
function Vd(e) {
  It === null ? It = [e] : It.push(e);
}
function eg(e) {
  ti = !0, Vd(e);
}
function gn() {
  if (!Fi && It !== null) {
    Fi = !0;
    var e = 0, t = W;
    try {
      var n = It;
      for (W = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      It = null, ti = !1;
    } catch (o) {
      throw It !== null && (It = It.slice(e + 1)), hd(gu, gn), o;
    } finally {
      W = t, Fi = !1;
    }
  }
  return null;
}
var Xn = [], Zn = 0, $l = null, Tl = 0, ot = [], lt = 0, In = null, Lt = 1, Mt = "";
function xn(e, t) {
  Xn[Zn++] = Tl, Xn[Zn++] = $l, $l = e, Tl = t;
}
function Wd(e, t, n) {
  ot[lt++] = Lt, ot[lt++] = Mt, ot[lt++] = In, In = e;
  var r = Lt;
  e = Mt;
  var o = 32 - mt(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - mt(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, Lt = 1 << 32 - mt(t) + o | n << o | r, Mt = l + e;
  } else Lt = 1 << l | n << o | r, Mt = e;
}
function $u(e) {
  e.return !== null && (xn(e, 1), Wd(e, 1, 0));
}
function Tu(e) {
  for (; e === $l; ) $l = Xn[--Zn], Xn[Zn] = null, Tl = Xn[--Zn], Xn[Zn] = null;
  for (; e === In; ) In = ot[--lt], ot[lt] = null, Mt = ot[--lt], ot[lt] = null, Lt = ot[--lt], ot[lt] = null;
}
var et = null, qe = null, ee = !1, pt = null;
function Hd(e, t) {
  var n = it(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function nc(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, qe = un(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, qe = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = In !== null ? { id: Lt, overflow: Mt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = it(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, qe = null, !0) : !1;
    default:
      return !1;
  }
}
function js(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function zs(e) {
  if (ee) {
    var t = qe;
    if (t) {
      var n = t;
      if (!nc(e, t)) {
        if (js(e)) throw Error(S(418));
        t = un(n.nextSibling);
        var r = et;
        t && nc(e, t) ? Hd(r, n) : (e.flags = e.flags & -4097 | 2, ee = !1, et = e);
      }
    } else {
      if (js(e)) throw Error(S(418));
      e.flags = e.flags & -4097 | 2, ee = !1, et = e;
    }
  }
}
function rc(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  et = e;
}
function Io(e) {
  if (e !== et) return !1;
  if (!ee) return rc(e), ee = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ts(e.type, e.memoizedProps)), t && (t = qe)) {
    if (js(e)) throw Qd(), Error(S(418));
    for (; t; ) Hd(e, t), t = un(t.nextSibling);
  }
  if (rc(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(S(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              qe = un(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      qe = null;
    }
  } else qe = et ? un(e.stateNode.nextSibling) : null;
  return !0;
}
function Qd() {
  for (var e = qe; e; ) e = un(e.nextSibling);
}
function ar() {
  qe = et = null, ee = !1;
}
function Nu(e) {
  pt === null ? pt = [e] : pt.push(e);
}
var tg = Vt.ReactCurrentBatchConfig;
function Tr(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(S(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(S(147, e));
      var o = r, l = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === l ? t.ref : (t = function(i) {
        var s = o.refs;
        i === null ? delete s[l] : s[l] = i;
      }, t._stringRef = l, t);
    }
    if (typeof e != "string") throw Error(S(284));
    if (!n._owner) throw Error(S(290, e));
  }
  return e;
}
function Lo(e, t) {
  throw e = Object.prototype.toString.call(t), Error(S(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function oc(e) {
  var t = e._init;
  return t(e._payload);
}
function Yd(e) {
  function t(f, c) {
    if (e) {
      var h = f.deletions;
      h === null ? (f.deletions = [c], f.flags |= 16) : h.push(c);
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
    return f = dn(f, c), f.index = 0, f.sibling = null, f;
  }
  function l(f, c, h) {
    return f.index = h, e ? (h = f.alternate, h !== null ? (h = h.index, h < c ? (f.flags |= 2, c) : h) : (f.flags |= 2, c)) : (f.flags |= 1048576, c);
  }
  function i(f) {
    return e && f.alternate === null && (f.flags |= 2), f;
  }
  function s(f, c, h, w) {
    return c === null || c.tag !== 6 ? (c = Vi(h, f.mode, w), c.return = f, c) : (c = o(c, h), c.return = f, c);
  }
  function u(f, c, h, w) {
    var E = h.type;
    return E === Wn ? d(f, c, h.props.children, w, h.key) : c !== null && (c.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xt && oc(E) === c.type) ? (w = o(c, h.props), w.ref = Tr(f, c, h), w.return = f, w) : (w = ol(h.type, h.key, h.props, null, f.mode, w), w.ref = Tr(f, c, h), w.return = f, w);
  }
  function a(f, c, h, w) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== h.containerInfo || c.stateNode.implementation !== h.implementation ? (c = Wi(h, f.mode, w), c.return = f, c) : (c = o(c, h.children || []), c.return = f, c);
  }
  function d(f, c, h, w, E) {
    return c === null || c.tag !== 7 ? (c = jn(h, f.mode, w, E), c.return = f, c) : (c = o(c, h), c.return = f, c);
  }
  function p(f, c, h) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = Vi("" + c, f.mode, h), c.return = f, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Co:
          return h = ol(c.type, c.key, c.props, null, f.mode, h), h.ref = Tr(f, null, c), h.return = f, h;
        case Vn:
          return c = Wi(c, f.mode, h), c.return = f, c;
        case Xt:
          var w = c._init;
          return p(f, w(c._payload), h);
      }
      if (jr(c) || Sr(c)) return c = jn(c, f.mode, h, null), c.return = f, c;
      Lo(f, c);
    }
    return null;
  }
  function m(f, c, h, w) {
    var E = c !== null ? c.key : null;
    if (typeof h == "string" && h !== "" || typeof h == "number") return E !== null ? null : s(f, c, "" + h, w);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Co:
          return h.key === E ? u(f, c, h, w) : null;
        case Vn:
          return h.key === E ? a(f, c, h, w) : null;
        case Xt:
          return E = h._init, m(
            f,
            c,
            E(h._payload),
            w
          );
      }
      if (jr(h) || Sr(h)) return E !== null ? null : d(f, c, h, w, null);
      Lo(f, h);
    }
    return null;
  }
  function g(f, c, h, w, E) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return f = f.get(h) || null, s(c, f, "" + w, E);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Co:
          return f = f.get(w.key === null ? h : w.key) || null, u(c, f, w, E);
        case Vn:
          return f = f.get(w.key === null ? h : w.key) || null, a(c, f, w, E);
        case Xt:
          var C = w._init;
          return g(f, c, h, C(w._payload), E);
      }
      if (jr(w) || Sr(w)) return f = f.get(h) || null, d(c, f, w, E, null);
      Lo(c, w);
    }
    return null;
  }
  function v(f, c, h, w) {
    for (var E = null, C = null, _ = c, P = c = 0, A = null; _ !== null && P < h.length; P++) {
      _.index > P ? (A = _, _ = null) : A = _.sibling;
      var I = m(f, _, h[P], w);
      if (I === null) {
        _ === null && (_ = A);
        break;
      }
      e && _ && I.alternate === null && t(f, _), c = l(I, c, P), C === null ? E = I : C.sibling = I, C = I, _ = A;
    }
    if (P === h.length) return n(f, _), ee && xn(f, P), E;
    if (_ === null) {
      for (; P < h.length; P++) _ = p(f, h[P], w), _ !== null && (c = l(_, c, P), C === null ? E = _ : C.sibling = _, C = _);
      return ee && xn(f, P), E;
    }
    for (_ = r(f, _); P < h.length; P++) A = g(_, f, P, h[P], w), A !== null && (e && A.alternate !== null && _.delete(A.key === null ? P : A.key), c = l(A, c, P), C === null ? E = A : C.sibling = A, C = A);
    return e && _.forEach(function(q) {
      return t(f, q);
    }), ee && xn(f, P), E;
  }
  function x(f, c, h, w) {
    var E = Sr(h);
    if (typeof E != "function") throw Error(S(150));
    if (h = E.call(h), h == null) throw Error(S(151));
    for (var C = E = null, _ = c, P = c = 0, A = null, I = h.next(); _ !== null && !I.done; P++, I = h.next()) {
      _.index > P ? (A = _, _ = null) : A = _.sibling;
      var q = m(f, _, I.value, w);
      if (q === null) {
        _ === null && (_ = A);
        break;
      }
      e && _ && q.alternate === null && t(f, _), c = l(q, c, P), C === null ? E = q : C.sibling = q, C = q, _ = A;
    }
    if (I.done) return n(
      f,
      _
    ), ee && xn(f, P), E;
    if (_ === null) {
      for (; !I.done; P++, I = h.next()) I = p(f, I.value, w), I !== null && (c = l(I, c, P), C === null ? E = I : C.sibling = I, C = I);
      return ee && xn(f, P), E;
    }
    for (_ = r(f, _); !I.done; P++, I = h.next()) I = g(_, f, P, I.value, w), I !== null && (e && I.alternate !== null && _.delete(I.key === null ? P : I.key), c = l(I, c, P), C === null ? E = I : C.sibling = I, C = I);
    return e && _.forEach(function(le) {
      return t(f, le);
    }), ee && xn(f, P), E;
  }
  function k(f, c, h, w) {
    if (typeof h == "object" && h !== null && h.type === Wn && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Co:
          e: {
            for (var E = h.key, C = c; C !== null; ) {
              if (C.key === E) {
                if (E = h.type, E === Wn) {
                  if (C.tag === 7) {
                    n(f, C.sibling), c = o(C, h.props.children), c.return = f, f = c;
                    break e;
                  }
                } else if (C.elementType === E || typeof E == "object" && E !== null && E.$$typeof === Xt && oc(E) === C.type) {
                  n(f, C.sibling), c = o(C, h.props), c.ref = Tr(f, C, h), c.return = f, f = c;
                  break e;
                }
                n(f, C);
                break;
              } else t(f, C);
              C = C.sibling;
            }
            h.type === Wn ? (c = jn(h.props.children, f.mode, w, h.key), c.return = f, f = c) : (w = ol(h.type, h.key, h.props, null, f.mode, w), w.ref = Tr(f, c, h), w.return = f, f = w);
          }
          return i(f);
        case Vn:
          e: {
            for (C = h.key; c !== null; ) {
              if (c.key === C) if (c.tag === 4 && c.stateNode.containerInfo === h.containerInfo && c.stateNode.implementation === h.implementation) {
                n(f, c.sibling), c = o(c, h.children || []), c.return = f, f = c;
                break e;
              } else {
                n(f, c);
                break;
              }
              else t(f, c);
              c = c.sibling;
            }
            c = Wi(h, f.mode, w), c.return = f, f = c;
          }
          return i(f);
        case Xt:
          return C = h._init, k(f, c, C(h._payload), w);
      }
      if (jr(h)) return v(f, c, h, w);
      if (Sr(h)) return x(f, c, h, w);
      Lo(f, h);
    }
    return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h, c !== null && c.tag === 6 ? (n(f, c.sibling), c = o(c, h), c.return = f, f = c) : (n(f, c), c = Vi(h, f.mode, w), c.return = f, f = c), i(f)) : n(f, c);
  }
  return k;
}
var cr = Yd(!0), Kd = Yd(!1), Nl = yn(null), Pl = null, Jn = null, Pu = null;
function Ru() {
  Pu = Jn = Pl = null;
}
function ju(e) {
  var t = Nl.current;
  J(Nl), e._currentValue = t;
}
function Is(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function lr(e, t) {
  Pl = e, Pu = Jn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Ue = !0), e.firstContext = null);
}
function ut(e) {
  var t = e._currentValue;
  if (Pu !== e) if (e = { context: e, memoizedValue: t, next: null }, Jn === null) {
    if (Pl === null) throw Error(S(308));
    Jn = e, Pl.dependencies = { lanes: 0, firstContext: e };
  } else Jn = Jn.next = e;
  return t;
}
var $n = null;
function zu(e) {
  $n === null ? $n = [e] : $n.push(e);
}
function Gd(e, t, n, r) {
  var o = t.interleaved;
  return o === null ? (n.next = n, zu(t)) : (n.next = o.next, o.next = n), t.interleaved = n, bt(e, r);
}
function bt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Zt = !1;
function Iu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Xd(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ft(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function an(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, B & 2) {
    var o = r.pending;
    return o === null ? t.next = t : (t.next = o.next, o.next = t), r.pending = t, bt(e, n);
  }
  return o = r.interleaved, o === null ? (t.next = t, zu(r)) : (t.next = o.next, o.next = t), r.interleaved = t, bt(e, n);
}
function Jo(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, vu(e, n);
  }
}
function lc(e, t) {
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
function Rl(e, t, n, r) {
  var o = e.updateQueue;
  Zt = !1;
  var l = o.firstBaseUpdate, i = o.lastBaseUpdate, s = o.shared.pending;
  if (s !== null) {
    o.shared.pending = null;
    var u = s, a = u.next;
    u.next = null, i === null ? l = a : i.next = a, i = u;
    var d = e.alternate;
    d !== null && (d = d.updateQueue, s = d.lastBaseUpdate, s !== i && (s === null ? d.firstBaseUpdate = a : s.next = a, d.lastBaseUpdate = u));
  }
  if (l !== null) {
    var p = o.baseState;
    i = 0, d = a = u = null, s = l;
    do {
      var m = s.lane, g = s.eventTime;
      if ((r & m) === m) {
        d !== null && (d = d.next = {
          eventTime: g,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var v = e, x = s;
          switch (m = t, g = n, x.tag) {
            case 1:
              if (v = x.payload, typeof v == "function") {
                p = v.call(g, p, m);
                break e;
              }
              p = v;
              break e;
            case 3:
              v.flags = v.flags & -65537 | 128;
            case 0:
              if (v = x.payload, m = typeof v == "function" ? v.call(g, p, m) : v, m == null) break e;
              p = oe({}, p, m);
              break e;
            case 2:
              Zt = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, m = o.effects, m === null ? o.effects = [s] : m.push(s));
      } else g = { eventTime: g, lane: m, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, d === null ? (a = d = g, u = p) : d = d.next = g, i |= m;
      if (s = s.next, s === null) {
        if (s = o.shared.pending, s === null) break;
        m = s, s = m.next, m.next = null, o.lastBaseUpdate = m, o.shared.pending = null;
      }
    } while (!0);
    if (d === null && (u = p), o.baseState = u, o.firstBaseUpdate = a, o.lastBaseUpdate = d, t = o.shared.interleaved, t !== null) {
      o = t;
      do
        i |= o.lane, o = o.next;
      while (o !== t);
    } else l === null && (o.shared.lanes = 0);
    Mn |= i, e.lanes = i, e.memoizedState = p;
  }
}
function ic(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], o = r.callback;
    if (o !== null) {
      if (r.callback = null, r = n, typeof o != "function") throw Error(S(191, o));
      o.call(r);
    }
  }
}
var ko = {}, $t = yn(ko), io = yn(ko), so = yn(ko);
function Tn(e) {
  if (e === ko) throw Error(S(174));
  return e;
}
function Lu(e, t) {
  switch (K(so, t), K(io, e), K($t, ko), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ps(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ps(t, e);
  }
  J($t), K($t, t);
}
function fr() {
  J($t), J(io), J(so);
}
function Zd(e) {
  Tn(so.current);
  var t = Tn($t.current), n = ps(t, e.type);
  t !== n && (K(io, e), K($t, n));
}
function Mu(e) {
  io.current === e && (J($t), J(io));
}
var ne = yn(0);
function jl(e) {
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
var Oi = [];
function Fu() {
  for (var e = 0; e < Oi.length; e++) Oi[e]._workInProgressVersionPrimary = null;
  Oi.length = 0;
}
var qo = Vt.ReactCurrentDispatcher, Di = Vt.ReactCurrentBatchConfig, Ln = 0, re = null, fe = null, pe = null, zl = !1, Vr = !1, uo = 0, ng = 0;
function Ee() {
  throw Error(S(321));
}
function Ou(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!gt(e[n], t[n])) return !1;
  return !0;
}
function Du(e, t, n, r, o, l) {
  if (Ln = l, re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, qo.current = e === null || e.memoizedState === null ? ig : sg, e = n(r, o), Vr) {
    l = 0;
    do {
      if (Vr = !1, uo = 0, 25 <= l) throw Error(S(301));
      l += 1, pe = fe = null, t.updateQueue = null, qo.current = ug, e = n(r, o);
    } while (Vr);
  }
  if (qo.current = Il, t = fe !== null && fe.next !== null, Ln = 0, pe = fe = re = null, zl = !1, t) throw Error(S(300));
  return e;
}
function bu() {
  var e = uo !== 0;
  return uo = 0, e;
}
function Ct() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return pe === null ? re.memoizedState = pe = e : pe = pe.next = e, pe;
}
function at() {
  if (fe === null) {
    var e = re.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = fe.next;
  var t = pe === null ? re.memoizedState : pe.next;
  if (t !== null) pe = t, fe = e;
  else {
    if (e === null) throw Error(S(310));
    fe = e, e = { memoizedState: fe.memoizedState, baseState: fe.baseState, baseQueue: fe.baseQueue, queue: fe.queue, next: null }, pe === null ? re.memoizedState = pe = e : pe = pe.next = e;
  }
  return pe;
}
function ao(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function bi(e) {
  var t = at(), n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = fe, o = r.baseQueue, l = n.pending;
  if (l !== null) {
    if (o !== null) {
      var i = o.next;
      o.next = l.next, l.next = i;
    }
    r.baseQueue = o = l, n.pending = null;
  }
  if (o !== null) {
    l = o.next, r = r.baseState;
    var s = i = null, u = null, a = l;
    do {
      var d = a.lane;
      if ((Ln & d) === d) u !== null && (u = u.next = { lane: 0, action: a.action, hasEagerState: a.hasEagerState, eagerState: a.eagerState, next: null }), r = a.hasEagerState ? a.eagerState : e(r, a.action);
      else {
        var p = {
          lane: d,
          action: a.action,
          hasEagerState: a.hasEagerState,
          eagerState: a.eagerState,
          next: null
        };
        u === null ? (s = u = p, i = r) : u = u.next = p, re.lanes |= d, Mn |= d;
      }
      a = a.next;
    } while (a !== null && a !== l);
    u === null ? i = r : u.next = s, gt(r, t.memoizedState) || (Ue = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    o = e;
    do
      l = o.lane, re.lanes |= l, Mn |= l, o = o.next;
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ai(e) {
  var t = at(), n = t.queue;
  if (n === null) throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, o = n.pending, l = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var i = o = o.next;
    do
      l = e(l, i.action), i = i.next;
    while (i !== o);
    gt(l, t.memoizedState) || (Ue = !0), t.memoizedState = l, t.baseQueue === null && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function Jd() {
}
function qd(e, t) {
  var n = re, r = at(), o = t(), l = !gt(r.memoizedState, o);
  if (l && (r.memoizedState = o, Ue = !0), r = r.queue, Au(np.bind(null, n, r, e), [e]), r.getSnapshot !== t || l || pe !== null && pe.memoizedState.tag & 1) {
    if (n.flags |= 2048, co(9, tp.bind(null, n, r, o, t), void 0, null), he === null) throw Error(S(349));
    Ln & 30 || ep(n, t, o);
  }
  return o;
}
function ep(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function tp(e, t, n, r) {
  t.value = n, t.getSnapshot = r, rp(t) && op(e);
}
function np(e, t, n) {
  return n(function() {
    rp(t) && op(e);
  });
}
function rp(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !gt(e, n);
  } catch {
    return !0;
  }
}
function op(e) {
  var t = bt(e, 1);
  t !== null && yt(t, e, 1, -1);
}
function sc(e) {
  var t = Ct();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ao, lastRenderedState: e }, t.queue = e, e = e.dispatch = lg.bind(null, re, e), [t.memoizedState, e];
}
function co(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, re.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function lp() {
  return at().memoizedState;
}
function el(e, t, n, r) {
  var o = Ct();
  re.flags |= e, o.memoizedState = co(1 | t, n, void 0, r === void 0 ? null : r);
}
function ni(e, t, n, r) {
  var o = at();
  r = r === void 0 ? null : r;
  var l = void 0;
  if (fe !== null) {
    var i = fe.memoizedState;
    if (l = i.destroy, r !== null && Ou(r, i.deps)) {
      o.memoizedState = co(t, n, l, r);
      return;
    }
  }
  re.flags |= e, o.memoizedState = co(1 | t, n, l, r);
}
function uc(e, t) {
  return el(8390656, 8, e, t);
}
function Au(e, t) {
  return ni(2048, 8, e, t);
}
function ip(e, t) {
  return ni(4, 2, e, t);
}
function sp(e, t) {
  return ni(4, 4, e, t);
}
function up(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function ap(e, t, n) {
  return n = n != null ? n.concat([e]) : null, ni(4, 4, up.bind(null, t, e), n);
}
function Uu() {
}
function cp(e, t) {
  var n = at();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ou(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function fp(e, t) {
  var n = at();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ou(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function dp(e, t, n) {
  return Ln & 21 ? (gt(n, t) || (n = gd(), re.lanes |= n, Mn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ue = !0), e.memoizedState = n);
}
function rg(e, t) {
  var n = W;
  W = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Di.transition;
  Di.transition = {};
  try {
    e(!1), t();
  } finally {
    W = n, Di.transition = r;
  }
}
function pp() {
  return at().memoizedState;
}
function og(e, t, n) {
  var r = fn(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, hp(e)) mp(t, n);
  else if (n = Gd(e, t, n, r), n !== null) {
    var o = ze();
    yt(n, e, r, o), yp(n, t, r);
  }
}
function lg(e, t, n) {
  var r = fn(e), o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (hp(e)) mp(t, o);
  else {
    var l = e.alternate;
    if (e.lanes === 0 && (l === null || l.lanes === 0) && (l = t.lastRenderedReducer, l !== null)) try {
      var i = t.lastRenderedState, s = l(i, n);
      if (o.hasEagerState = !0, o.eagerState = s, gt(s, i)) {
        var u = t.interleaved;
        u === null ? (o.next = o, zu(t)) : (o.next = u.next, u.next = o), t.interleaved = o;
        return;
      }
    } catch {
    } finally {
    }
    n = Gd(e, t, o, r), n !== null && (o = ze(), yt(n, e, r, o), yp(n, t, r));
  }
}
function hp(e) {
  var t = e.alternate;
  return e === re || t !== null && t === re;
}
function mp(e, t) {
  Vr = zl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function yp(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, vu(e, n);
  }
}
var Il = { readContext: ut, useCallback: Ee, useContext: Ee, useEffect: Ee, useImperativeHandle: Ee, useInsertionEffect: Ee, useLayoutEffect: Ee, useMemo: Ee, useReducer: Ee, useRef: Ee, useState: Ee, useDebugValue: Ee, useDeferredValue: Ee, useTransition: Ee, useMutableSource: Ee, useSyncExternalStore: Ee, useId: Ee, unstable_isNewReconciler: !1 }, ig = { readContext: ut, useCallback: function(e, t) {
  return Ct().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ut, useEffect: uc, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, el(
    4194308,
    4,
    up.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return el(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return el(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Ct();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Ct();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = og.bind(null, re, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Ct();
  return e = { current: e }, t.memoizedState = e;
}, useState: sc, useDebugValue: Uu, useDeferredValue: function(e) {
  return Ct().memoizedState = e;
}, useTransition: function() {
  var e = sc(!1), t = e[0];
  return e = rg.bind(null, e[1]), Ct().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = re, o = Ct();
  if (ee) {
    if (n === void 0) throw Error(S(407));
    n = n();
  } else {
    if (n = t(), he === null) throw Error(S(349));
    Ln & 30 || ep(r, t, n);
  }
  o.memoizedState = n;
  var l = { value: n, getSnapshot: t };
  return o.queue = l, uc(np.bind(
    null,
    r,
    l,
    e
  ), [e]), r.flags |= 2048, co(9, tp.bind(null, r, l, n, t), void 0, null), n;
}, useId: function() {
  var e = Ct(), t = he.identifierPrefix;
  if (ee) {
    var n = Mt, r = Lt;
    n = (r & ~(1 << 32 - mt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = uo++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = ng++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, sg = {
  readContext: ut,
  useCallback: cp,
  useContext: ut,
  useEffect: Au,
  useImperativeHandle: ap,
  useInsertionEffect: ip,
  useLayoutEffect: sp,
  useMemo: fp,
  useReducer: bi,
  useRef: lp,
  useState: function() {
    return bi(ao);
  },
  useDebugValue: Uu,
  useDeferredValue: function(e) {
    var t = at();
    return dp(t, fe.memoizedState, e);
  },
  useTransition: function() {
    var e = bi(ao)[0], t = at().memoizedState;
    return [e, t];
  },
  useMutableSource: Jd,
  useSyncExternalStore: qd,
  useId: pp,
  unstable_isNewReconciler: !1
}, ug = { readContext: ut, useCallback: cp, useContext: ut, useEffect: Au, useImperativeHandle: ap, useInsertionEffect: ip, useLayoutEffect: sp, useMemo: fp, useReducer: Ai, useRef: lp, useState: function() {
  return Ai(ao);
}, useDebugValue: Uu, useDeferredValue: function(e) {
  var t = at();
  return fe === null ? t.memoizedState = e : dp(t, fe.memoizedState, e);
}, useTransition: function() {
  var e = Ai(ao)[0], t = at().memoizedState;
  return [e, t];
}, useMutableSource: Jd, useSyncExternalStore: qd, useId: pp, unstable_isNewReconciler: !1 };
function ft(e, t) {
  if (e && e.defaultProps) {
    t = oe({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ls(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : oe({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ri = { isMounted: function(e) {
  return (e = e._reactInternals) ? Dn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), o = fn(e), l = Ft(r, o);
  l.payload = t, n != null && (l.callback = n), t = an(e, l, o), t !== null && (yt(t, e, o, r), Jo(t, e, o));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ze(), o = fn(e), l = Ft(r, o);
  l.tag = 1, l.payload = t, n != null && (l.callback = n), t = an(e, l, o), t !== null && (yt(t, e, o, r), Jo(t, e, o));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ze(), r = fn(e), o = Ft(n, r);
  o.tag = 2, t != null && (o.callback = t), t = an(e, o, r), t !== null && (yt(t, e, r, n), Jo(t, e, r));
} };
function ac(e, t, n, r, o, l, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, l, i) : t.prototype && t.prototype.isPureReactComponent ? !no(n, r) || !no(o, l) : !0;
}
function gp(e, t, n) {
  var r = !1, o = hn, l = t.contextType;
  return typeof l == "object" && l !== null ? l = ut(l) : (o = Ve(t) ? zn : Te.current, r = t.contextTypes, l = (r = r != null) ? ur(e, o) : hn), t = new t(n, l), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ri, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = o, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function cc(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ri.enqueueReplaceState(t, t.state, null);
}
function Ms(e, t, n, r) {
  var o = e.stateNode;
  o.props = n, o.state = e.memoizedState, o.refs = {}, Iu(e);
  var l = t.contextType;
  typeof l == "object" && l !== null ? o.context = ut(l) : (l = Ve(t) ? zn : Te.current, o.context = ur(e, l)), o.state = e.memoizedState, l = t.getDerivedStateFromProps, typeof l == "function" && (Ls(e, t, l, n), o.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), t !== o.state && ri.enqueueReplaceState(o, o.state, null), Rl(e, n, o, r), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308);
}
function dr(e, t) {
  try {
    var n = "", r = t;
    do
      n += Fm(r), r = r.return;
    while (r);
    var o = n;
  } catch (l) {
    o = `
Error generating stack: ` + l.message + `
` + l.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function Ui(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Fs(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var ag = typeof WeakMap == "function" ? WeakMap : Map;
function vp(e, t, n) {
  n = Ft(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ml || (Ml = !0, Qs = r), Fs(e, t);
  }, n;
}
function wp(e, t, n) {
  n = Ft(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    n.payload = function() {
      return r(o);
    }, n.callback = function() {
      Fs(e, t);
    };
  }
  var l = e.stateNode;
  return l !== null && typeof l.componentDidCatch == "function" && (n.callback = function() {
    Fs(e, t), typeof r != "function" && (cn === null ? cn = /* @__PURE__ */ new Set([this]) : cn.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function fc(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new ag();
    var o = /* @__PURE__ */ new Set();
    r.set(t, o);
  } else o = r.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), r.set(t, o));
  o.has(n) || (o.add(n), e = Cg.bind(null, e, t, n), t.then(e, e));
}
function dc(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function pc(e, t, n, r, o) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = o, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ft(-1, 1), t.tag = 2, an(n, t, 1))), n.lanes |= 1), e);
}
var cg = Vt.ReactCurrentOwner, Ue = !1;
function Re(e, t, n, r) {
  t.child = e === null ? Kd(t, null, n, r) : cr(t, e.child, n, r);
}
function hc(e, t, n, r, o) {
  n = n.render;
  var l = t.ref;
  return lr(t, o), r = Du(e, t, n, r, l, o), n = bu(), e !== null && !Ue ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, At(e, t, o)) : (ee && n && $u(t), t.flags |= 1, Re(e, t, r, o), t.child);
}
function mc(e, t, n, r, o) {
  if (e === null) {
    var l = n.type;
    return typeof l == "function" && !Gu(l) && l.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = l, xp(e, t, l, r, o)) : (e = ol(n.type, null, r, t, t.mode, o), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (l = e.child, !(e.lanes & o)) {
    var i = l.memoizedProps;
    if (n = n.compare, n = n !== null ? n : no, n(i, r) && e.ref === t.ref) return At(e, t, o);
  }
  return t.flags |= 1, e = dn(l, r), e.ref = t.ref, e.return = t, t.child = e;
}
function xp(e, t, n, r, o) {
  if (e !== null) {
    var l = e.memoizedProps;
    if (no(l, r) && e.ref === t.ref) if (Ue = !1, t.pendingProps = r = l, (e.lanes & o) !== 0) e.flags & 131072 && (Ue = !0);
    else return t.lanes = e.lanes, At(e, t, o);
  }
  return Os(e, t, n, r, o);
}
function kp(e, t, n) {
  var r = t.pendingProps, o = r.children, l = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, K(er, Ke), Ke |= n;
  else {
    if (!(n & 1073741824)) return e = l !== null ? l.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, K(er, Ke), Ke |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = l !== null ? l.baseLanes : n, K(er, Ke), Ke |= r;
  }
  else l !== null ? (r = l.baseLanes | n, t.memoizedState = null) : r = n, K(er, Ke), Ke |= r;
  return Re(e, t, o, n), t.child;
}
function Sp(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Os(e, t, n, r, o) {
  var l = Ve(n) ? zn : Te.current;
  return l = ur(t, l), lr(t, o), n = Du(e, t, n, r, l, o), r = bu(), e !== null && !Ue ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o, At(e, t, o)) : (ee && r && $u(t), t.flags |= 1, Re(e, t, n, o), t.child);
}
function yc(e, t, n, r, o) {
  if (Ve(n)) {
    var l = !0;
    _l(t);
  } else l = !1;
  if (lr(t, o), t.stateNode === null) tl(e, t), gp(t, n, r), Ms(t, n, r, o), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, a = n.contextType;
    typeof a == "object" && a !== null ? a = ut(a) : (a = Ve(n) ? zn : Te.current, a = ur(t, a));
    var d = n.getDerivedStateFromProps, p = typeof d == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    p || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== a) && cc(t, i, r, a), Zt = !1;
    var m = t.memoizedState;
    i.state = m, Rl(t, r, i, o), u = t.memoizedState, s !== r || m !== u || Be.current || Zt ? (typeof d == "function" && (Ls(t, n, d, r), u = t.memoizedState), (s = Zt || ac(t, n, s, r, m, u, a)) ? (p || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = a, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Xd(e, t), s = t.memoizedProps, a = t.type === t.elementType ? s : ft(t.type, s), i.props = a, p = t.pendingProps, m = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = ut(u) : (u = Ve(n) ? zn : Te.current, u = ur(t, u));
    var g = n.getDerivedStateFromProps;
    (d = typeof g == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== p || m !== u) && cc(t, i, r, u), Zt = !1, m = t.memoizedState, i.state = m, Rl(t, r, i, o);
    var v = t.memoizedState;
    s !== p || m !== v || Be.current || Zt ? (typeof g == "function" && (Ls(t, n, g, r), v = t.memoizedState), (a = Zt || ac(t, n, a, r, m, v, u) || !1) ? (d || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, v, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, v, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = v), i.props = r, i.state = v, i.context = u, r = a) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return Ds(e, t, n, r, l, o);
}
function Ds(e, t, n, r, o, l) {
  Sp(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return o && tc(t, n, !1), At(e, t, l);
  r = t.stateNode, cg.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = cr(t, e.child, null, l), t.child = cr(t, null, s, l)) : Re(e, t, s, l), t.memoizedState = r.state, o && tc(t, n, !0), t.child;
}
function Cp(e) {
  var t = e.stateNode;
  t.pendingContext ? ec(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ec(e, t.context, !1), Lu(e, t.containerInfo);
}
function gc(e, t, n, r, o) {
  return ar(), Nu(o), t.flags |= 256, Re(e, t, n, r), t.child;
}
var bs = { dehydrated: null, treeContext: null, retryLane: 0 };
function As(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ep(e, t, n) {
  var r = t.pendingProps, o = ne.current, l = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0), s ? (l = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1), K(ne, o & 1), e === null)
    return zs(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, l ? (r = t.mode, l = t.child, i = { mode: "hidden", children: i }, !(r & 1) && l !== null ? (l.childLanes = 0, l.pendingProps = i) : l = ii(i, r, 0, null), e = jn(e, r, n, null), l.return = t, e.return = t, l.sibling = e, t.child = l, t.child.memoizedState = As(n), t.memoizedState = bs, e) : Bu(t, i));
  if (o = e.memoizedState, o !== null && (s = o.dehydrated, s !== null)) return fg(e, t, i, r, s, o, n);
  if (l) {
    l = r.fallback, i = t.mode, o = e.child, s = o.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== o ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = dn(o, u), r.subtreeFlags = o.subtreeFlags & 14680064), s !== null ? l = dn(s, l) : (l = jn(l, i, n, null), l.flags |= 2), l.return = t, r.return = t, r.sibling = l, t.child = r, r = l, l = t.child, i = e.child.memoizedState, i = i === null ? As(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, l.memoizedState = i, l.childLanes = e.childLanes & ~n, t.memoizedState = bs, r;
  }
  return l = e.child, e = l.sibling, r = dn(l, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Bu(e, t) {
  return t = ii({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Mo(e, t, n, r) {
  return r !== null && Nu(r), cr(t, e.child, null, n), e = Bu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function fg(e, t, n, r, o, l, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Ui(Error(S(422))), Mo(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (l = r.fallback, o = t.mode, r = ii({ mode: "visible", children: r.children }, o, 0, null), l = jn(l, o, i, null), l.flags |= 2, r.return = t, l.return = t, r.sibling = l, t.child = r, t.mode & 1 && cr(t, e.child, null, i), t.child.memoizedState = As(i), t.memoizedState = bs, l);
  if (!(t.mode & 1)) return Mo(e, t, i, null);
  if (o.data === "$!") {
    if (r = o.nextSibling && o.nextSibling.dataset, r) var s = r.dgst;
    return r = s, l = Error(S(419)), r = Ui(l, r, void 0), Mo(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Ue || s) {
    if (r = he, r !== null) {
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
      o = o & (r.suspendedLanes | i) ? 0 : o, o !== 0 && o !== l.retryLane && (l.retryLane = o, bt(e, o), yt(r, e, o, -1));
    }
    return Ku(), r = Ui(Error(S(421))), Mo(e, t, i, r);
  }
  return o.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Eg.bind(null, e), o._reactRetry = t, null) : (e = l.treeContext, qe = un(o.nextSibling), et = t, ee = !0, pt = null, e !== null && (ot[lt++] = Lt, ot[lt++] = Mt, ot[lt++] = In, Lt = e.id, Mt = e.overflow, In = t), t = Bu(t, r.children), t.flags |= 4096, t);
}
function vc(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Is(e.return, t, n);
}
function Bi(e, t, n, r, o) {
  var l = e.memoizedState;
  l === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: o } : (l.isBackwards = t, l.rendering = null, l.renderingStartTime = 0, l.last = r, l.tail = n, l.tailMode = o);
}
function _p(e, t, n) {
  var r = t.pendingProps, o = r.revealOrder, l = r.tail;
  if (Re(e, t, r.children, n), r = ne.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && vc(e, n, t);
      else if (e.tag === 19) vc(e, n, t);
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
  if (K(ne, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (o) {
    case "forwards":
      for (n = t.child, o = null; n !== null; ) e = n.alternate, e !== null && jl(e) === null && (o = n), n = n.sibling;
      n = o, n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Bi(t, !1, o, n, l);
      break;
    case "backwards":
      for (n = null, o = t.child, t.child = null; o !== null; ) {
        if (e = o.alternate, e !== null && jl(e) === null) {
          t.child = o;
          break;
        }
        e = o.sibling, o.sibling = n, n = o, o = e;
      }
      Bi(t, !0, n, null, l);
      break;
    case "together":
      Bi(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function tl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function At(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Mn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(S(153));
  if (t.child !== null) {
    for (e = t.child, n = dn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dn(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function dg(e, t, n) {
  switch (t.tag) {
    case 3:
      Cp(t), ar();
      break;
    case 5:
      Zd(t);
      break;
    case 1:
      Ve(t.type) && _l(t);
      break;
    case 4:
      Lu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, o = t.memoizedProps.value;
      K(Nl, r._currentValue), r._currentValue = o;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (K(ne, ne.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ep(e, t, n) : (K(ne, ne.current & 1), e = At(e, t, n), e !== null ? e.sibling : null);
      K(ne, ne.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return _p(e, t, n);
        t.flags |= 128;
      }
      if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), K(ne, ne.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, kp(e, t, n);
  }
  return At(e, t, n);
}
var $p, Us, Tp, Np;
$p = function(e, t) {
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
Us = function() {
};
Tp = function(e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    e = t.stateNode, Tn($t.current);
    var l = null;
    switch (n) {
      case "input":
        o = as(e, o), r = as(e, r), l = [];
        break;
      case "select":
        o = oe({}, o, { value: void 0 }), r = oe({}, r, { value: void 0 }), l = [];
        break;
      case "textarea":
        o = ds(e, o), r = ds(e, r), l = [];
        break;
      default:
        typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Cl);
    }
    hs(n, r);
    var i;
    n = null;
    for (a in o) if (!r.hasOwnProperty(a) && o.hasOwnProperty(a) && o[a] != null) if (a === "style") {
      var s = o[a];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else a !== "dangerouslySetInnerHTML" && a !== "children" && a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && a !== "autoFocus" && (Gr.hasOwnProperty(a) ? l || (l = []) : (l = l || []).push(a, null));
    for (a in r) {
      var u = r[a];
      if (s = o?.[a], r.hasOwnProperty(a) && u !== s && (u != null || s != null)) if (a === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (l || (l = []), l.push(
        a,
        n
      )), n = u;
      else a === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (l = l || []).push(a, u)) : a === "children" ? typeof u != "string" && typeof u != "number" || (l = l || []).push(a, "" + u) : a !== "suppressContentEditableWarning" && a !== "suppressHydrationWarning" && (Gr.hasOwnProperty(a) ? (u != null && a === "onScroll" && X("scroll", e), l || s === u || (l = [])) : (l = l || []).push(a, u));
    }
    n && (l = l || []).push("style", n);
    var a = l;
    (t.updateQueue = a) && (t.flags |= 4);
  }
};
Np = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Nr(e, t) {
  if (!ee) switch (e.tailMode) {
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
function _e(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags & 14680064, r |= o.flags & 14680064, o.return = e, o = o.sibling;
  else for (o = e.child; o !== null; ) n |= o.lanes | o.childLanes, r |= o.subtreeFlags, r |= o.flags, o.return = e, o = o.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function pg(e, t, n) {
  var r = t.pendingProps;
  switch (Tu(t), t.tag) {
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
      return _e(t), null;
    case 1:
      return Ve(t.type) && El(), _e(t), null;
    case 3:
      return r = t.stateNode, fr(), J(Be), J(Te), Fu(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Io(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, pt !== null && (Gs(pt), pt = null))), Us(e, t), _e(t), null;
    case 5:
      Mu(t);
      var o = Tn(so.current);
      if (n = t.type, e !== null && t.stateNode != null) Tp(e, t, n, r, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(S(166));
          return _e(t), null;
        }
        if (e = Tn($t.current), Io(t)) {
          r = t.stateNode, n = t.type;
          var l = t.memoizedProps;
          switch (r[Et] = t, r[lo] = l, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              X("cancel", r), X("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              X("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < Ir.length; o++) X(Ir[o], r);
              break;
            case "source":
              X("error", r);
              break;
            case "img":
            case "image":
            case "link":
              X(
                "error",
                r
              ), X("load", r);
              break;
            case "details":
              X("toggle", r);
              break;
            case "input":
              Ta(r, l), X("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!l.multiple }, X("invalid", r);
              break;
            case "textarea":
              Pa(r, l), X("invalid", r);
          }
          hs(n, l), o = null;
          for (var i in l) if (l.hasOwnProperty(i)) {
            var s = l[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (l.suppressHydrationWarning !== !0 && zo(r.textContent, s, e), o = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (l.suppressHydrationWarning !== !0 && zo(
              r.textContent,
              s,
              e
            ), o = ["children", "" + s]) : Gr.hasOwnProperty(i) && s != null && i === "onScroll" && X("scroll", r);
          }
          switch (n) {
            case "input":
              Eo(r), Na(r, l, !0);
              break;
            case "textarea":
              Eo(r), Ra(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof l.onClick == "function" && (r.onclick = Cl);
          }
          r = o, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = nd(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Et] = t, e[lo] = r, $p(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = ms(n, r), n) {
              case "dialog":
                X("cancel", e), X("close", e), o = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                X("load", e), o = r;
                break;
              case "video":
              case "audio":
                for (o = 0; o < Ir.length; o++) X(Ir[o], e);
                o = r;
                break;
              case "source":
                X("error", e), o = r;
                break;
              case "img":
              case "image":
              case "link":
                X(
                  "error",
                  e
                ), X("load", e), o = r;
                break;
              case "details":
                X("toggle", e), o = r;
                break;
              case "input":
                Ta(e, r), o = as(e, r), X("invalid", e);
                break;
              case "option":
                o = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, o = oe({}, r, { value: void 0 }), X("invalid", e);
                break;
              case "textarea":
                Pa(e, r), o = ds(e, r), X("invalid", e);
                break;
              default:
                o = r;
            }
            hs(n, o), s = o;
            for (l in s) if (s.hasOwnProperty(l)) {
              var u = s[l];
              l === "style" ? ld(e, u) : l === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && rd(e, u)) : l === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && Xr(e, u) : typeof u == "number" && Xr(e, "" + u) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (Gr.hasOwnProperty(l) ? u != null && l === "onScroll" && X("scroll", e) : u != null && du(e, l, u, i));
            }
            switch (n) {
              case "input":
                Eo(e), Na(e, r, !1);
                break;
              case "textarea":
                Eo(e), Ra(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + pn(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, l = r.value, l != null ? tr(e, !!r.multiple, l, !1) : r.defaultValue != null && tr(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = Cl);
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
      return _e(t), null;
    case 6:
      if (e && t.stateNode != null) Np(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(S(166));
        if (n = Tn(so.current), Tn($t.current), Io(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Et] = t, (l = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
            case 3:
              zo(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && zo(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          l && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Et] = t, t.stateNode = r;
      }
      return _e(t), null;
    case 13:
      if (J(ne), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ee && qe !== null && t.mode & 1 && !(t.flags & 128)) Qd(), ar(), t.flags |= 98560, l = !1;
        else if (l = Io(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!l) throw Error(S(318));
            if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(S(317));
            l[Et] = t;
          } else ar(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          _e(t), l = !1;
        } else pt !== null && (Gs(pt), pt = null), l = !0;
        if (!l) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ne.current & 1 ? de === 0 && (de = 3) : Ku())), t.updateQueue !== null && (t.flags |= 4), _e(t), null);
    case 4:
      return fr(), Us(e, t), e === null && ro(t.stateNode.containerInfo), _e(t), null;
    case 10:
      return ju(t.type._context), _e(t), null;
    case 17:
      return Ve(t.type) && El(), _e(t), null;
    case 19:
      if (J(ne), l = t.memoizedState, l === null) return _e(t), null;
      if (r = (t.flags & 128) !== 0, i = l.rendering, i === null) if (r) Nr(l, !1);
      else {
        if (de !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = jl(e), i !== null) {
            for (t.flags |= 128, Nr(l, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) l = n, e = r, l.flags &= 14680066, i = l.alternate, i === null ? (l.childLanes = 0, l.lanes = e, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = i.childLanes, l.lanes = i.lanes, l.child = i.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = i.memoizedProps, l.memoizedState = i.memoizedState, l.updateQueue = i.updateQueue, l.type = i.type, e = i.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return K(ne, ne.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        l.tail !== null && ue() > pr && (t.flags |= 128, r = !0, Nr(l, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = jl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Nr(l, !0), l.tail === null && l.tailMode === "hidden" && !i.alternate && !ee) return _e(t), null;
        } else 2 * ue() - l.renderingStartTime > pr && n !== 1073741824 && (t.flags |= 128, r = !0, Nr(l, !1), t.lanes = 4194304);
        l.isBackwards ? (i.sibling = t.child, t.child = i) : (n = l.last, n !== null ? n.sibling = i : t.child = i, l.last = i);
      }
      return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = ue(), t.sibling = null, n = ne.current, K(ne, r ? n & 1 | 2 : n & 1), t) : (_e(t), null);
    case 22:
    case 23:
      return Yu(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ke & 1073741824 && (_e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _e(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(S(156, t.tag));
}
function hg(e, t) {
  switch (Tu(t), t.tag) {
    case 1:
      return Ve(t.type) && El(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return fr(), J(Be), J(Te), Fu(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Mu(t), null;
    case 13:
      if (J(ne), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(S(340));
        ar();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return J(ne), null;
    case 4:
      return fr(), null;
    case 10:
      return ju(t.type._context), null;
    case 22:
    case 23:
      return Yu(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Fo = !1, $e = !1, mg = typeof WeakSet == "function" ? WeakSet : Set, R = null;
function qn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    se(e, t, r);
  }
  else n.current = null;
}
function Bs(e, t, n) {
  try {
    n();
  } catch (r) {
    se(e, t, r);
  }
}
var wc = !1;
function yg(e, t) {
  if (_s = xl, e = Id(), _u(e)) {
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
        var i = 0, s = -1, u = -1, a = 0, d = 0, p = e, m = null;
        t: for (; ; ) {
          for (var g; p !== n || o !== 0 && p.nodeType !== 3 || (s = i + o), p !== l || r !== 0 && p.nodeType !== 3 || (u = i + r), p.nodeType === 3 && (i += p.nodeValue.length), (g = p.firstChild) !== null; )
            m = p, p = g;
          for (; ; ) {
            if (p === e) break t;
            if (m === n && ++a === o && (s = i), m === l && ++d === r && (u = i), (g = p.nextSibling) !== null) break;
            p = m, m = p.parentNode;
          }
          p = g;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for ($s = { focusedElem: e, selectionRange: n }, xl = !1, R = t; R !== null; ) if (t = R, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, R = e;
  else for (; R !== null; ) {
    t = R;
    try {
      var v = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (v !== null) {
            var x = v.memoizedProps, k = v.memoizedState, f = t.stateNode, c = f.getSnapshotBeforeUpdate(t.elementType === t.type ? x : ft(t.type, x), k);
            f.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var h = t.stateNode.containerInfo;
          h.nodeType === 1 ? h.textContent = "" : h.nodeType === 9 && h.documentElement && h.removeChild(h.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(S(163));
      }
    } catch (w) {
      se(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, R = e;
      break;
    }
    R = t.return;
  }
  return v = wc, wc = !1, v;
}
function Wr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var o = r = r.next;
    do {
      if ((o.tag & e) === e) {
        var l = o.destroy;
        o.destroy = void 0, l !== void 0 && Bs(t, n, l);
      }
      o = o.next;
    } while (o !== r);
  }
}
function oi(e, t) {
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
function Vs(e) {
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
function Pp(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Pp(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Et], delete t[lo], delete t[Ps], delete t[Jy], delete t[qy])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Rp(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function xc(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Rp(e.return)) return null;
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
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Cl));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ws(e, t, n), e = e.sibling; e !== null; ) Ws(e, t, n), e = e.sibling;
}
function Hs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Hs(e, t, n), e = e.sibling; e !== null; ) Hs(e, t, n), e = e.sibling;
}
var ge = null, dt = !1;
function Ht(e, t, n) {
  for (n = n.child; n !== null; ) jp(e, t, n), n = n.sibling;
}
function jp(e, t, n) {
  if (_t && typeof _t.onCommitFiberUnmount == "function") try {
    _t.onCommitFiberUnmount(Xl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      $e || qn(n, t);
    case 6:
      var r = ge, o = dt;
      ge = null, Ht(e, t, n), ge = r, dt = o, ge !== null && (dt ? (e = ge, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ge.removeChild(n.stateNode));
      break;
    case 18:
      ge !== null && (dt ? (e = ge, n = n.stateNode, e.nodeType === 8 ? Mi(e.parentNode, n) : e.nodeType === 1 && Mi(e, n), eo(e)) : Mi(ge, n.stateNode));
      break;
    case 4:
      r = ge, o = dt, ge = n.stateNode.containerInfo, dt = !0, Ht(e, t, n), ge = r, dt = o;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!$e && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        o = r = r.next;
        do {
          var l = o, i = l.destroy;
          l = l.tag, i !== void 0 && (l & 2 || l & 4) && Bs(n, t, i), o = o.next;
        } while (o !== r);
      }
      Ht(e, t, n);
      break;
    case 1:
      if (!$e && (qn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        se(n, t, s);
      }
      Ht(e, t, n);
      break;
    case 21:
      Ht(e, t, n);
      break;
    case 22:
      n.mode & 1 ? ($e = (r = $e) || n.memoizedState !== null, Ht(e, t, n), $e = r) : Ht(e, t, n);
      break;
    default:
      Ht(e, t, n);
  }
}
function kc(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new mg()), t.forEach(function(r) {
      var o = _g.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(o, o));
    });
  }
}
function ct(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var o = n[r];
    try {
      var l = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            ge = s.stateNode, dt = !1;
            break e;
          case 3:
            ge = s.stateNode.containerInfo, dt = !0;
            break e;
          case 4:
            ge = s.stateNode.containerInfo, dt = !0;
            break e;
        }
        s = s.return;
      }
      if (ge === null) throw Error(S(160));
      jp(l, i, o), ge = null, dt = !1;
      var u = o.alternate;
      u !== null && (u.return = null), o.return = null;
    } catch (a) {
      se(o, t, a);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) zp(t, e), t = t.sibling;
}
function zp(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ct(t, e), vt(e), r & 4) {
        try {
          Wr(3, e, e.return), oi(3, e);
        } catch (x) {
          se(e, e.return, x);
        }
        try {
          Wr(5, e, e.return);
        } catch (x) {
          se(e, e.return, x);
        }
      }
      break;
    case 1:
      ct(t, e), vt(e), r & 512 && n !== null && qn(n, n.return);
      break;
    case 5:
      if (ct(t, e), vt(e), r & 512 && n !== null && qn(n, n.return), e.flags & 32) {
        var o = e.stateNode;
        try {
          Xr(o, "");
        } catch (x) {
          se(e, e.return, x);
        }
      }
      if (r & 4 && (o = e.stateNode, o != null)) {
        var l = e.memoizedProps, i = n !== null ? n.memoizedProps : l, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && l.type === "radio" && l.name != null && ed(o, l), ms(s, i);
          var a = ms(s, l);
          for (i = 0; i < u.length; i += 2) {
            var d = u[i], p = u[i + 1];
            d === "style" ? ld(o, p) : d === "dangerouslySetInnerHTML" ? rd(o, p) : d === "children" ? Xr(o, p) : du(o, d, p, a);
          }
          switch (s) {
            case "input":
              cs(o, l);
              break;
            case "textarea":
              td(o, l);
              break;
            case "select":
              var m = o._wrapperState.wasMultiple;
              o._wrapperState.wasMultiple = !!l.multiple;
              var g = l.value;
              g != null ? tr(o, !!l.multiple, g, !1) : m !== !!l.multiple && (l.defaultValue != null ? tr(
                o,
                !!l.multiple,
                l.defaultValue,
                !0
              ) : tr(o, !!l.multiple, l.multiple ? [] : "", !1));
          }
          o[lo] = l;
        } catch (x) {
          se(e, e.return, x);
        }
      }
      break;
    case 6:
      if (ct(t, e), vt(e), r & 4) {
        if (e.stateNode === null) throw Error(S(162));
        o = e.stateNode, l = e.memoizedProps;
        try {
          o.nodeValue = l;
        } catch (x) {
          se(e, e.return, x);
        }
      }
      break;
    case 3:
      if (ct(t, e), vt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        eo(t.containerInfo);
      } catch (x) {
        se(e, e.return, x);
      }
      break;
    case 4:
      ct(t, e), vt(e);
      break;
    case 13:
      ct(t, e), vt(e), o = e.child, o.flags & 8192 && (l = o.memoizedState !== null, o.stateNode.isHidden = l, !l || o.alternate !== null && o.alternate.memoizedState !== null || (Hu = ue())), r & 4 && kc(e);
      break;
    case 22:
      if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? ($e = (a = $e) || d, ct(t, e), $e = a) : ct(t, e), vt(e), r & 8192) {
        if (a = e.memoizedState !== null, (e.stateNode.isHidden = a) && !d && e.mode & 1) for (R = e, d = e.child; d !== null; ) {
          for (p = R = d; R !== null; ) {
            switch (m = R, g = m.child, m.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Wr(4, m, m.return);
                break;
              case 1:
                qn(m, m.return);
                var v = m.stateNode;
                if (typeof v.componentWillUnmount == "function") {
                  r = m, n = m.return;
                  try {
                    t = r, v.props = t.memoizedProps, v.state = t.memoizedState, v.componentWillUnmount();
                  } catch (x) {
                    se(r, n, x);
                  }
                }
                break;
              case 5:
                qn(m, m.return);
                break;
              case 22:
                if (m.memoizedState !== null) {
                  Cc(p);
                  continue;
                }
            }
            g !== null ? (g.return = m, R = g) : Cc(p);
          }
          d = d.sibling;
        }
        e: for (d = null, p = e; ; ) {
          if (p.tag === 5) {
            if (d === null) {
              d = p;
              try {
                o = p.stateNode, a ? (l = o.style, typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none") : (s = p.stateNode, u = p.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = od("display", i));
              } catch (x) {
                se(e, e.return, x);
              }
            }
          } else if (p.tag === 6) {
            if (d === null) try {
              p.stateNode.nodeValue = a ? "" : p.memoizedProps;
            } catch (x) {
              se(e, e.return, x);
            }
          } else if ((p.tag !== 22 && p.tag !== 23 || p.memoizedState === null || p === e) && p.child !== null) {
            p.child.return = p, p = p.child;
            continue;
          }
          if (p === e) break e;
          for (; p.sibling === null; ) {
            if (p.return === null || p.return === e) break e;
            d === p && (d = null), p = p.return;
          }
          d === p && (d = null), p.sibling.return = p.return, p = p.sibling;
        }
      }
      break;
    case 19:
      ct(t, e), vt(e), r & 4 && kc(e);
      break;
    case 21:
      break;
    default:
      ct(
        t,
        e
      ), vt(e);
  }
}
function vt(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Rp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(S(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Xr(o, ""), r.flags &= -33);
          var l = xc(e);
          Hs(e, l, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = xc(e);
          Ws(e, s, i);
          break;
        default:
          throw Error(S(161));
      }
    } catch (u) {
      se(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function gg(e, t, n) {
  R = e, Ip(e);
}
function Ip(e, t, n) {
  for (var r = (e.mode & 1) !== 0; R !== null; ) {
    var o = R, l = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || Fo;
      if (!i) {
        var s = o.alternate, u = s !== null && s.memoizedState !== null || $e;
        s = Fo;
        var a = $e;
        if (Fo = i, ($e = u) && !a) for (R = o; R !== null; ) i = R, u = i.child, i.tag === 22 && i.memoizedState !== null ? Ec(o) : u !== null ? (u.return = i, R = u) : Ec(o);
        for (; l !== null; ) R = l, Ip(l), l = l.sibling;
        R = o, Fo = s, $e = a;
      }
      Sc(e);
    } else o.subtreeFlags & 8772 && l !== null ? (l.return = o, R = l) : Sc(e);
  }
}
function Sc(e) {
  for (; R !== null; ) {
    var t = R;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            $e || oi(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !$e) if (n === null) r.componentDidMount();
            else {
              var o = t.elementType === t.type ? n.memoizedProps : ft(t.type, n.memoizedProps);
              r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var l = t.updateQueue;
            l !== null && ic(t, l, r);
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
              ic(t, i, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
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
              var a = t.alternate;
              if (a !== null) {
                var d = a.memoizedState;
                if (d !== null) {
                  var p = d.dehydrated;
                  p !== null && eo(p);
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
            throw Error(S(163));
        }
        $e || t.flags & 512 && Vs(t);
      } catch (m) {
        se(t, t.return, m);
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
function Cc(e) {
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
function Ec(e) {
  for (; R !== null; ) {
    var t = R;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            oi(4, t);
          } catch (u) {
            se(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              se(t, o, u);
            }
          }
          var l = t.return;
          try {
            Vs(t);
          } catch (u) {
            se(t, l, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Vs(t);
          } catch (u) {
            se(t, i, u);
          }
      }
    } catch (u) {
      se(t, t.return, u);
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
var vg = Math.ceil, Ll = Vt.ReactCurrentDispatcher, Vu = Vt.ReactCurrentOwner, st = Vt.ReactCurrentBatchConfig, B = 0, he = null, ce = null, we = 0, Ke = 0, er = yn(0), de = 0, fo = null, Mn = 0, li = 0, Wu = 0, Hr = null, Ae = null, Hu = 0, pr = 1 / 0, jt = null, Ml = !1, Qs = null, cn = null, Oo = !1, tn = null, Fl = 0, Qr = 0, Ys = null, nl = -1, rl = 0;
function ze() {
  return B & 6 ? ue() : nl !== -1 ? nl : nl = ue();
}
function fn(e) {
  return e.mode & 1 ? B & 2 && we !== 0 ? we & -we : tg.transition !== null ? (rl === 0 && (rl = gd()), rl) : (e = W, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Ed(e.type)), e) : 1;
}
function yt(e, t, n, r) {
  if (50 < Qr) throw Qr = 0, Ys = null, Error(S(185));
  vo(e, n, r), (!(B & 2) || e !== he) && (e === he && (!(B & 2) && (li |= n), de === 4 && qt(e, we)), We(e, r), n === 1 && B === 0 && !(t.mode & 1) && (pr = ue() + 500, ti && gn()));
}
function We(e, t) {
  var n = e.callbackNode;
  ty(e, t);
  var r = wl(e, e === he ? we : 0);
  if (r === 0) n !== null && Ia(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ia(n), t === 1) e.tag === 0 ? eg(_c.bind(null, e)) : Vd(_c.bind(null, e)), Xy(function() {
      !(B & 6) && gn();
    }), n = null;
    else {
      switch (vd(r)) {
        case 1:
          n = gu;
          break;
        case 4:
          n = md;
          break;
        case 16:
          n = vl;
          break;
        case 536870912:
          n = yd;
          break;
        default:
          n = vl;
      }
      n = Up(n, Lp.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Lp(e, t) {
  if (nl = -1, rl = 0, B & 6) throw Error(S(327));
  var n = e.callbackNode;
  if (ir() && e.callbackNode !== n) return null;
  var r = wl(e, e === he ? we : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ol(e, r);
  else {
    t = r;
    var o = B;
    B |= 2;
    var l = Fp();
    (he !== e || we !== t) && (jt = null, pr = ue() + 500, Rn(e, t));
    do
      try {
        kg();
        break;
      } catch (s) {
        Mp(e, s);
      }
    while (!0);
    Ru(), Ll.current = l, B = o, ce !== null ? t = 0 : (he = null, we = 0, t = de);
  }
  if (t !== 0) {
    if (t === 2 && (o = xs(e), o !== 0 && (r = o, t = Ks(e, o))), t === 1) throw n = fo, Rn(e, 0), qt(e, r), We(e, ue()), n;
    if (t === 6) qt(e, r);
    else {
      if (o = e.current.alternate, !(r & 30) && !wg(o) && (t = Ol(e, r), t === 2 && (l = xs(e), l !== 0 && (r = l, t = Ks(e, l))), t === 1)) throw n = fo, Rn(e, 0), qt(e, r), We(e, ue()), n;
      switch (e.finishedWork = o, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(S(345));
        case 2:
          kn(e, Ae, jt);
          break;
        case 3:
          if (qt(e, r), (r & 130023424) === r && (t = Hu + 500 - ue(), 10 < t)) {
            if (wl(e, 0) !== 0) break;
            if (o = e.suspendedLanes, (o & r) !== r) {
              ze(), e.pingedLanes |= e.suspendedLanes & o;
              break;
            }
            e.timeoutHandle = Ns(kn.bind(null, e, Ae, jt), t);
            break;
          }
          kn(e, Ae, jt);
          break;
        case 4:
          if (qt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - mt(r);
            l = 1 << i, i = t[i], i > o && (o = i), r &= ~l;
          }
          if (r = o, r = ue() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * vg(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = Ns(kn.bind(null, e, Ae, jt), r);
            break;
          }
          kn(e, Ae, jt);
          break;
        case 5:
          kn(e, Ae, jt);
          break;
        default:
          throw Error(S(329));
      }
    }
  }
  return We(e, ue()), e.callbackNode === n ? Lp.bind(null, e) : null;
}
function Ks(e, t) {
  var n = Hr;
  return e.current.memoizedState.isDehydrated && (Rn(e, t).flags |= 256), e = Ol(e, t), e !== 2 && (t = Ae, Ae = n, t !== null && Gs(t)), e;
}
function Gs(e) {
  Ae === null ? Ae = e : Ae.push.apply(Ae, e);
}
function wg(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var o = n[r], l = o.getSnapshot;
        o = o.value;
        try {
          if (!gt(l(), o)) return !1;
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
  for (t &= ~Wu, t &= ~li, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - mt(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function _c(e) {
  if (B & 6) throw Error(S(327));
  ir();
  var t = wl(e, 0);
  if (!(t & 1)) return We(e, ue()), null;
  var n = Ol(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = xs(e);
    r !== 0 && (t = r, n = Ks(e, r));
  }
  if (n === 1) throw n = fo, Rn(e, 0), qt(e, t), We(e, ue()), n;
  if (n === 6) throw Error(S(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, kn(e, Ae, jt), We(e, ue()), null;
}
function Qu(e, t) {
  var n = B;
  B |= 1;
  try {
    return e(t);
  } finally {
    B = n, B === 0 && (pr = ue() + 500, ti && gn());
  }
}
function Fn(e) {
  tn !== null && tn.tag === 0 && !(B & 6) && ir();
  var t = B;
  B |= 1;
  var n = st.transition, r = W;
  try {
    if (st.transition = null, W = 1, e) return e();
  } finally {
    W = r, st.transition = n, B = t, !(B & 6) && gn();
  }
}
function Yu() {
  Ke = er.current, J(er);
}
function Rn(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, Gy(n)), ce !== null) for (n = ce.return; n !== null; ) {
    var r = n;
    switch (Tu(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && El();
        break;
      case 3:
        fr(), J(Be), J(Te), Fu();
        break;
      case 5:
        Mu(r);
        break;
      case 4:
        fr();
        break;
      case 13:
        J(ne);
        break;
      case 19:
        J(ne);
        break;
      case 10:
        ju(r.type._context);
        break;
      case 22:
      case 23:
        Yu();
    }
    n = n.return;
  }
  if (he = e, ce = e = dn(e.current, null), we = Ke = t, de = 0, fo = null, Wu = li = Mn = 0, Ae = Hr = null, $n !== null) {
    for (t = 0; t < $n.length; t++) if (n = $n[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var o = r.next, l = n.pending;
      if (l !== null) {
        var i = l.next;
        l.next = o, r.next = i;
      }
      n.pending = r;
    }
    $n = null;
  }
  return e;
}
function Mp(e, t) {
  do {
    var n = ce;
    try {
      if (Ru(), qo.current = Il, zl) {
        for (var r = re.memoizedState; r !== null; ) {
          var o = r.queue;
          o !== null && (o.pending = null), r = r.next;
        }
        zl = !1;
      }
      if (Ln = 0, pe = fe = re = null, Vr = !1, uo = 0, Vu.current = null, n === null || n.return === null) {
        de = 1, fo = t, ce = null;
        break;
      }
      e: {
        var l = e, i = n.return, s = n, u = t;
        if (t = we, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var a = u, d = s, p = d.tag;
          if (!(d.mode & 1) && (p === 0 || p === 11 || p === 15)) {
            var m = d.alternate;
            m ? (d.updateQueue = m.updateQueue, d.memoizedState = m.memoizedState, d.lanes = m.lanes) : (d.updateQueue = null, d.memoizedState = null);
          }
          var g = dc(i);
          if (g !== null) {
            g.flags &= -257, pc(g, i, s, l, t), g.mode & 1 && fc(l, a, t), t = g, u = a;
            var v = t.updateQueue;
            if (v === null) {
              var x = /* @__PURE__ */ new Set();
              x.add(u), t.updateQueue = x;
            } else v.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              fc(l, a, t), Ku();
              break e;
            }
            u = Error(S(426));
          }
        } else if (ee && s.mode & 1) {
          var k = dc(i);
          if (k !== null) {
            !(k.flags & 65536) && (k.flags |= 256), pc(k, i, s, l, t), Nu(dr(u, s));
            break e;
          }
        }
        l = u = dr(u, s), de !== 4 && (de = 2), Hr === null ? Hr = [l] : Hr.push(l), l = i;
        do {
          switch (l.tag) {
            case 3:
              l.flags |= 65536, t &= -t, l.lanes |= t;
              var f = vp(l, u, t);
              lc(l, f);
              break e;
            case 1:
              s = u;
              var c = l.type, h = l.stateNode;
              if (!(l.flags & 128) && (typeof c.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (cn === null || !cn.has(h)))) {
                l.flags |= 65536, t &= -t, l.lanes |= t;
                var w = wp(l, s, t);
                lc(l, w);
                break e;
              }
          }
          l = l.return;
        } while (l !== null);
      }
      Dp(n);
    } catch (E) {
      t = E, ce === n && n !== null && (ce = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Fp() {
  var e = Ll.current;
  return Ll.current = Il, e === null ? Il : e;
}
function Ku() {
  (de === 0 || de === 3 || de === 2) && (de = 4), he === null || !(Mn & 268435455) && !(li & 268435455) || qt(he, we);
}
function Ol(e, t) {
  var n = B;
  B |= 2;
  var r = Fp();
  (he !== e || we !== t) && (jt = null, Rn(e, t));
  do
    try {
      xg();
      break;
    } catch (o) {
      Mp(e, o);
    }
  while (!0);
  if (Ru(), B = n, Ll.current = r, ce !== null) throw Error(S(261));
  return he = null, we = 0, de;
}
function xg() {
  for (; ce !== null; ) Op(ce);
}
function kg() {
  for (; ce !== null && !Qm(); ) Op(ce);
}
function Op(e) {
  var t = Ap(e.alternate, e, Ke);
  e.memoizedProps = e.pendingProps, t === null ? Dp(e) : ce = t, Vu.current = null;
}
function Dp(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = hg(n, t), n !== null) {
        n.flags &= 32767, ce = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        de = 6, ce = null;
        return;
      }
    } else if (n = pg(n, t, Ke), n !== null) {
      ce = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ce = t;
      return;
    }
    ce = t = e;
  } while (t !== null);
  de === 0 && (de = 5);
}
function kn(e, t, n) {
  var r = W, o = st.transition;
  try {
    st.transition = null, W = 1, Sg(e, t, n, r);
  } finally {
    st.transition = o, W = r;
  }
  return null;
}
function Sg(e, t, n, r) {
  do
    ir();
  while (tn !== null);
  if (B & 6) throw Error(S(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(S(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var l = n.lanes | n.childLanes;
  if (ny(e, l), e === he && (ce = he = null, we = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Oo || (Oo = !0, Up(vl, function() {
    return ir(), null;
  })), l = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || l) {
    l = st.transition, st.transition = null;
    var i = W;
    W = 1;
    var s = B;
    B |= 4, Vu.current = null, yg(e, n), zp(n, e), By($s), xl = !!_s, $s = _s = null, e.current = n, gg(n), Ym(), B = s, W = i, st.transition = l;
  } else e.current = n;
  if (Oo && (Oo = !1, tn = e, Fl = o), l = e.pendingLanes, l === 0 && (cn = null), Xm(n.stateNode), We(e, ue()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) o = t[n], r(o.value, { componentStack: o.stack, digest: o.digest });
  if (Ml) throw Ml = !1, e = Qs, Qs = null, e;
  return Fl & 1 && e.tag !== 0 && ir(), l = e.pendingLanes, l & 1 ? e === Ys ? Qr++ : (Qr = 0, Ys = e) : Qr = 0, gn(), null;
}
function ir() {
  if (tn !== null) {
    var e = vd(Fl), t = st.transition, n = W;
    try {
      if (st.transition = null, W = 16 > e ? 16 : e, tn === null) var r = !1;
      else {
        if (e = tn, tn = null, Fl = 0, B & 6) throw Error(S(331));
        var o = B;
        for (B |= 4, R = e.current; R !== null; ) {
          var l = R, i = l.child;
          if (R.flags & 16) {
            var s = l.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var a = s[u];
                for (R = a; R !== null; ) {
                  var d = R;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Wr(8, d, l);
                  }
                  var p = d.child;
                  if (p !== null) p.return = d, R = p;
                  else for (; R !== null; ) {
                    d = R;
                    var m = d.sibling, g = d.return;
                    if (Pp(d), d === a) {
                      R = null;
                      break;
                    }
                    if (m !== null) {
                      m.return = g, R = m;
                      break;
                    }
                    R = g;
                  }
                }
              }
              var v = l.alternate;
              if (v !== null) {
                var x = v.child;
                if (x !== null) {
                  v.child = null;
                  do {
                    var k = x.sibling;
                    x.sibling = null, x = k;
                  } while (x !== null);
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
                Wr(9, l, l.return);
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
          var h = i.child;
          if (i.subtreeFlags & 2064 && h !== null) h.return = i, R = h;
          else e: for (i = c; R !== null; ) {
            if (s = R, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  oi(9, s);
              }
            } catch (E) {
              se(s, s.return, E);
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
        if (B = o, gn(), _t && typeof _t.onPostCommitFiberRoot == "function") try {
          _t.onPostCommitFiberRoot(Xl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      W = n, st.transition = t;
    }
  }
  return !1;
}
function $c(e, t, n) {
  t = dr(n, t), t = vp(e, t, 1), e = an(e, t, 1), t = ze(), e !== null && (vo(e, 1, t), We(e, t));
}
function se(e, t, n) {
  if (e.tag === 3) $c(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      $c(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (cn === null || !cn.has(r))) {
        e = dr(n, e), e = wp(t, e, 1), t = an(t, e, 1), e = ze(), t !== null && (vo(t, 1, e), We(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Cg(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ze(), e.pingedLanes |= e.suspendedLanes & n, he === e && (we & n) === n && (de === 4 || de === 3 && (we & 130023424) === we && 500 > ue() - Hu ? Rn(e, 0) : Wu |= n), We(e, t);
}
function bp(e, t) {
  t === 0 && (e.mode & 1 ? (t = To, To <<= 1, !(To & 130023424) && (To = 4194304)) : t = 1);
  var n = ze();
  e = bt(e, t), e !== null && (vo(e, t, n), We(e, n));
}
function Eg(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), bp(e, n);
}
function _g(e, t) {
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
      throw Error(S(314));
  }
  r !== null && r.delete(t), bp(e, n);
}
var Ap;
Ap = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Be.current) Ue = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Ue = !1, dg(e, t, n);
    Ue = !!(e.flags & 131072);
  }
  else Ue = !1, ee && t.flags & 1048576 && Wd(t, Tl, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      tl(e, t), e = t.pendingProps;
      var o = ur(t, Te.current);
      lr(t, n), o = Du(null, t, r, e, o, n);
      var l = bu();
      return t.flags |= 1, typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ve(r) ? (l = !0, _l(t)) : l = !1, t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, Iu(t), o.updater = ri, t.stateNode = o, o._reactInternals = t, Ms(t, r, e, n), t = Ds(null, t, r, !0, l, n)) : (t.tag = 0, ee && l && $u(t), Re(null, t, o, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (tl(e, t), e = t.pendingProps, o = r._init, r = o(r._payload), t.type = r, o = t.tag = Tg(r), e = ft(r, e), o) {
          case 0:
            t = Os(null, t, r, e, n);
            break e;
          case 1:
            t = yc(null, t, r, e, n);
            break e;
          case 11:
            t = hc(null, t, r, e, n);
            break e;
          case 14:
            t = mc(null, t, r, ft(r.type, e), n);
            break e;
        }
        throw Error(S(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : ft(r, o), Os(e, t, r, o, n);
    case 1:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : ft(r, o), yc(e, t, r, o, n);
    case 3:
      e: {
        if (Cp(t), e === null) throw Error(S(387));
        r = t.pendingProps, l = t.memoizedState, o = l.element, Xd(e, t), Rl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, l.isDehydrated) if (l = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = l, t.memoizedState = l, t.flags & 256) {
          o = dr(Error(S(423)), t), t = gc(e, t, r, n, o);
          break e;
        } else if (r !== o) {
          o = dr(Error(S(424)), t), t = gc(e, t, r, n, o);
          break e;
        } else for (qe = un(t.stateNode.containerInfo.firstChild), et = t, ee = !0, pt = null, n = Kd(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (ar(), r === o) {
            t = At(e, t, n);
            break e;
          }
          Re(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Zd(t), e === null && zs(t), r = t.type, o = t.pendingProps, l = e !== null ? e.memoizedProps : null, i = o.children, Ts(r, o) ? i = null : l !== null && Ts(r, l) && (t.flags |= 32), Sp(e, t), Re(e, t, i, n), t.child;
    case 6:
      return e === null && zs(t), null;
    case 13:
      return Ep(e, t, n);
    case 4:
      return Lu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = cr(t, null, r, n) : Re(e, t, r, n), t.child;
    case 11:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : ft(r, o), hc(e, t, r, o, n);
    case 7:
      return Re(e, t, t.pendingProps, n), t.child;
    case 8:
      return Re(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return Re(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, o = t.pendingProps, l = t.memoizedProps, i = o.value, K(Nl, r._currentValue), r._currentValue = i, l !== null) if (gt(l.value, i)) {
          if (l.children === o.children && !Be.current) {
            t = At(e, t, n);
            break e;
          }
        } else for (l = t.child, l !== null && (l.return = t); l !== null; ) {
          var s = l.dependencies;
          if (s !== null) {
            i = l.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (l.tag === 1) {
                  u = Ft(-1, n & -n), u.tag = 2;
                  var a = l.updateQueue;
                  if (a !== null) {
                    a = a.shared;
                    var d = a.pending;
                    d === null ? u.next = u : (u.next = d.next, d.next = u), a.pending = u;
                  }
                }
                l.lanes |= n, u = l.alternate, u !== null && (u.lanes |= n), Is(
                  l.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (l.tag === 10) i = l.type === t.type ? null : l.child;
          else if (l.tag === 18) {
            if (i = l.return, i === null) throw Error(S(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Is(i, n, t), i = l.sibling;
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
        Re(e, t, o.children, n), t = t.child;
      }
      return t;
    case 9:
      return o = t.type, r = t.pendingProps.children, lr(t, n), o = ut(o), r = r(o), t.flags |= 1, Re(e, t, r, n), t.child;
    case 14:
      return r = t.type, o = ft(r, t.pendingProps), o = ft(r.type, o), mc(e, t, r, o, n);
    case 15:
      return xp(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, o = t.pendingProps, o = t.elementType === r ? o : ft(r, o), tl(e, t), t.tag = 1, Ve(r) ? (e = !0, _l(t)) : e = !1, lr(t, n), gp(t, r, o), Ms(t, r, o, n), Ds(null, t, r, !0, e, n);
    case 19:
      return _p(e, t, n);
    case 22:
      return kp(e, t, n);
  }
  throw Error(S(156, t.tag));
};
function Up(e, t) {
  return hd(e, t);
}
function $g(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function it(e, t, n, r) {
  return new $g(e, t, n, r);
}
function Gu(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Tg(e) {
  if (typeof e == "function") return Gu(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === hu) return 11;
    if (e === mu) return 14;
  }
  return 2;
}
function dn(e, t) {
  var n = e.alternate;
  return n === null ? (n = it(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function ol(e, t, n, r, o, l) {
  var i = 2;
  if (r = e, typeof e == "function") Gu(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case Wn:
      return jn(n.children, o, l, t);
    case pu:
      i = 8, o |= 8;
      break;
    case ls:
      return e = it(12, n, t, o | 2), e.elementType = ls, e.lanes = l, e;
    case is:
      return e = it(13, n, t, o), e.elementType = is, e.lanes = l, e;
    case ss:
      return e = it(19, n, t, o), e.elementType = ss, e.lanes = l, e;
    case Zf:
      return ii(n, o, l, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case Gf:
          i = 10;
          break e;
        case Xf:
          i = 9;
          break e;
        case hu:
          i = 11;
          break e;
        case mu:
          i = 14;
          break e;
        case Xt:
          i = 16, r = null;
          break e;
      }
      throw Error(S(130, e == null ? e : typeof e, ""));
  }
  return t = it(i, n, t, o), t.elementType = e, t.type = r, t.lanes = l, t;
}
function jn(e, t, n, r) {
  return e = it(7, e, r, t), e.lanes = n, e;
}
function ii(e, t, n, r) {
  return e = it(22, e, r, t), e.elementType = Zf, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function Vi(e, t, n) {
  return e = it(6, e, null, t), e.lanes = n, e;
}
function Wi(e, t, n) {
  return t = it(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Ng(e, t, n, r, o) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ei(0), this.expirationTimes = Ei(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ei(0), this.identifierPrefix = r, this.onRecoverableError = o, this.mutableSourceEagerHydrationData = null;
}
function Xu(e, t, n, r, o, l, i, s, u) {
  return e = new Ng(e, t, n, s, u), t === 1 ? (t = 1, l === !0 && (t |= 8)) : t = 0, l = it(3, null, null, t), e.current = l, l.stateNode = e, l.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Iu(l), e;
}
function Pg(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Vn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Bp(e) {
  if (!e) return hn;
  e = e._reactInternals;
  e: {
    if (Dn(e) !== e || e.tag !== 1) throw Error(S(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ve(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(S(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ve(n)) return Bd(e, n, t);
  }
  return t;
}
function Vp(e, t, n, r, o, l, i, s, u) {
  return e = Xu(n, r, !0, e, o, l, i, s, u), e.context = Bp(null), n = e.current, r = ze(), o = fn(n), l = Ft(r, o), l.callback = t ?? null, an(n, l, o), e.current.lanes = o, vo(e, o, r), We(e, r), e;
}
function si(e, t, n, r) {
  var o = t.current, l = ze(), i = fn(o);
  return n = Bp(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ft(l, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = an(o, t, i), e !== null && (yt(e, o, i, l), Jo(e, o, i)), i;
}
function Dl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Tc(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Zu(e, t) {
  Tc(e, t), (e = e.alternate) && Tc(e, t);
}
function Rg() {
  return null;
}
var Wp = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Ju(e) {
  this._internalRoot = e;
}
ui.prototype.render = Ju.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(S(409));
  si(e, t, null, null);
};
ui.prototype.unmount = Ju.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Fn(function() {
      si(null, e, null, null);
    }), t[Dt] = null;
  }
};
function ui(e) {
  this._internalRoot = e;
}
ui.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = kd();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Jt.length && t !== 0 && t < Jt[n].priority; n++) ;
    Jt.splice(n, 0, e), n === 0 && Cd(e);
  }
};
function qu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function ai(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Nc() {
}
function jg(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var l = r;
      r = function() {
        var a = Dl(i);
        l.call(a);
      };
    }
    var i = Vp(t, r, e, 0, null, !1, !1, "", Nc);
    return e._reactRootContainer = i, e[Dt] = i.current, ro(e.nodeType === 8 ? e.parentNode : e), Fn(), i;
  }
  for (; o = e.lastChild; ) e.removeChild(o);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var a = Dl(u);
      s.call(a);
    };
  }
  var u = Xu(e, 0, !1, null, null, !1, !1, "", Nc);
  return e._reactRootContainer = u, e[Dt] = u.current, ro(e.nodeType === 8 ? e.parentNode : e), Fn(function() {
    si(t, u, n, r);
  }), u;
}
function ci(e, t, n, r, o) {
  var l = n._reactRootContainer;
  if (l) {
    var i = l;
    if (typeof o == "function") {
      var s = o;
      o = function() {
        var u = Dl(i);
        s.call(u);
      };
    }
    si(t, i, e, o);
  } else i = jg(n, t, e, o, r);
  return Dl(i);
}
wd = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = zr(t.pendingLanes);
        n !== 0 && (vu(t, n | 1), We(t, ue()), !(B & 6) && (pr = ue() + 500, gn()));
      }
      break;
    case 13:
      Fn(function() {
        var r = bt(e, 1);
        if (r !== null) {
          var o = ze();
          yt(r, e, 1, o);
        }
      }), Zu(e, 1);
  }
};
wu = function(e) {
  if (e.tag === 13) {
    var t = bt(e, 134217728);
    if (t !== null) {
      var n = ze();
      yt(t, e, 134217728, n);
    }
    Zu(e, 134217728);
  }
};
xd = function(e) {
  if (e.tag === 13) {
    var t = fn(e), n = bt(e, t);
    if (n !== null) {
      var r = ze();
      yt(n, e, t, r);
    }
    Zu(e, t);
  }
};
kd = function() {
  return W;
};
Sd = function(e, t) {
  var n = W;
  try {
    return W = e, t();
  } finally {
    W = n;
  }
};
gs = function(e, t, n) {
  switch (t) {
    case "input":
      if (cs(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = ei(r);
            if (!o) throw Error(S(90));
            qf(r), cs(r, o);
          }
        }
      }
      break;
    case "textarea":
      td(e, n);
      break;
    case "select":
      t = n.value, t != null && tr(e, !!n.multiple, t, !1);
  }
};
ud = Qu;
ad = Fn;
var zg = { usingClientEntryPoint: !1, Events: [xo, Kn, ei, id, sd, Qu] }, Pr = { findFiberByHostInstance: _n, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ig = { bundleType: Pr.bundleType, version: Pr.version, rendererPackageName: Pr.rendererPackageName, rendererConfig: Pr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Vt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = dd(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Pr.findFiberByHostInstance || Rg, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Do = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Do.isDisabled && Do.supportsFiber) try {
    Xl = Do.inject(Ig), _t = Do;
  } catch {
  }
}
nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = zg;
nt.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!qu(t)) throw Error(S(200));
  return Pg(e, t, null, n);
};
nt.createRoot = function(e, t) {
  if (!qu(e)) throw Error(S(299));
  var n = !1, r = "", o = Wp;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = Xu(e, 1, !1, null, null, n, !1, r, o), e[Dt] = t.current, ro(e.nodeType === 8 ? e.parentNode : e), new Ju(t);
};
nt.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
  return e = dd(t), e = e === null ? null : e.stateNode, e;
};
nt.flushSync = function(e) {
  return Fn(e);
};
nt.hydrate = function(e, t, n) {
  if (!ai(t)) throw Error(S(200));
  return ci(null, e, t, !0, n);
};
nt.hydrateRoot = function(e, t, n) {
  if (!qu(e)) throw Error(S(405));
  var r = n != null && n.hydratedSources || null, o = !1, l = "", i = Wp;
  if (n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Vp(t, null, e, 1, n ?? null, o, !1, l, i), e[Dt] = t.current, ro(e), r) for (e = 0; e < r.length; e++) n = r[e], o = n._getVersion, o = o(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(
    n,
    o
  );
  return new ui(t);
};
nt.render = function(e, t, n) {
  if (!ai(t)) throw Error(S(200));
  return ci(null, e, t, !1, n);
};
nt.unmountComponentAtNode = function(e) {
  if (!ai(e)) throw Error(S(40));
  return e._reactRootContainer ? (Fn(function() {
    ci(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Dt] = null;
    });
  }), !0) : !1;
};
nt.unstable_batchedUpdates = Qu;
nt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!ai(n)) throw Error(S(200));
  if (e == null || e._reactInternals === void 0) throw Error(S(38));
  return ci(e, t, n, !1, r);
};
nt.version = "18.3.1-next-f1338f8080-20240426";
function Hp() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hp);
    } catch (e) {
      console.error(e);
    }
}
Hp(), Hf.exports = nt;
var Qp = Hf.exports, ea, Pc = Qp;
ea = Pc.createRoot, Pc.hydrateRoot;
const Lg = {
  stringify: (e) => e ? "true" : "false",
  parse: (e) => /^[ty1-9]/i.test(e)
}, Mg = {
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
}, Fg = {
  stringify: (e) => JSON.stringify(e),
  parse: (e) => JSON.parse(e)
};
function Og(e) {
  return e.replace(
    /([a-z0-9])([A-Z])/g,
    (t, n, r) => `${n}-${r.toLowerCase()}`
  );
}
function Dg(e) {
  return e.replace(/[-:]([a-z])/g, (t, n) => `${n.toUpperCase()}`);
}
const Rc = /* @__PURE__ */ Symbol.for("r2wc.bound"), bg = {
  parse: (e, t, n) => {
    const r = Dg(t), o = n;
    if (typeof o < "u" && r in o && typeof o[r] < "u") {
      let l = o[r];
      return Rc in o[r] || (l = l.bind(o), Object.defineProperty(l, Rc, { value: !0 })), l;
    } else
      return;
  }
}, Ag = {
  stringify: (e) => `${e}`,
  parse: (e) => parseFloat(e)
}, Ug = {
  stringify: (e) => e,
  parse: (e) => e
}, Hi = {
  string: Ug,
  number: Ag,
  boolean: Lg,
  function: Mg,
  method: bg,
  json: Fg
}, bo = /* @__PURE__ */ Symbol.for("r2wc.render"), Ao = /* @__PURE__ */ Symbol.for("r2wc.connected"), vn = /* @__PURE__ */ Symbol.for("r2wc.context"), wt = /* @__PURE__ */ Symbol.for("r2wc.props");
function Bg(e, t, n) {
  var d, p, m;
  t.props || (t.props = e.propTypes ? Object.keys(e.propTypes) : []), t.events || (t.events = []);
  const r = Array.isArray(t.props) ? t.props.slice() : Object.keys(t.props), o = Array.isArray(t.events) ? t.events.slice() : Object.keys(t.events), l = {}, i = {}, s = {}, u = {};
  for (const g of r) {
    l[g] = Array.isArray(t.props) ? "string" : t.props[g];
    const v = Og(g);
    s[g] = v, u[v] = g;
  }
  for (const g of o)
    i[g] = Array.isArray(t.events) ? {} : t.events[g];
  class a extends HTMLElement {
    constructor() {
      super();
      O(this, m, !0);
      O(this, p);
      O(this, d, {});
      O(this, "container");
      t.shadow ? this.container = this.attachShadow({
        mode: t.shadow
      }) : this.container = this, this[wt].container = this.container;
      for (const x of r) {
        const k = s[x], f = this.getAttribute(k), c = l[x], h = c ? Hi[c] : null;
        h?.parse && (f || c === "method") && (this[wt][x] = h.parse(f, k, this));
      }
      for (const x of o)
        this[wt][x] = (k) => {
          const f = x.replace(/^on/, "").toLowerCase();
          this.dispatchEvent(
            new CustomEvent(f, { detail: k, ...i[x] })
          );
        };
    }
    static get observedAttributes() {
      return Object.keys(u);
    }
    connectedCallback() {
      this[Ao] = !0, this[bo]();
    }
    disconnectedCallback() {
      this[Ao] = !1, this[vn] && n.unmount(this[vn]), delete this[vn];
    }
    attributeChangedCallback(x, k, f) {
      const c = u[x], h = l[c], w = h ? Hi[h] : null;
      c in l && w?.parse && (f || h === "method") && (this[wt][c] = w.parse(f, x, this), this[bo]());
    }
    [(m = Ao, p = vn, d = wt, bo)]() {
      this[Ao] && (this[vn] ? n.update(this[vn], this[wt]) : this[vn] = n.mount(
        this.container,
        e,
        this[wt]
      ));
    }
  }
  for (const g of r) {
    const v = s[g], x = l[g];
    Object.defineProperty(a.prototype, g, {
      enumerable: !0,
      configurable: !0,
      get() {
        return this[wt][g];
      },
      set(k) {
        this[wt][g] = k;
        const f = x ? Hi[x] : null;
        if (f?.stringify) {
          const c = f.stringify(k, v, this);
          this.getAttribute(v) !== c && (c == null ? this.removeAttribute(v) : this.setAttribute(v, c));
        } else
          g in l && f?.parse && (k || x === "method") && (this[wt][g] = f.parse(k, v, this)), this[bo]();
      }
    });
  }
  return a;
}
function Vg(e, t, n) {
  const r = ea(e), o = zt.createElement(t, n);
  return r.render(o), {
    root: r,
    ReactComponent: t
  };
}
function Wg({ root: e, ReactComponent: t }, n) {
  const r = zt.createElement(t, n);
  e.render(r);
}
function Hg({ root: e }) {
  e.unmount();
}
function Qg(e, t = {}) {
  return Bg(e, t, { mount: Vg, update: Wg, unmount: Hg });
}
var Yp = { exports: {} }, fi = {};
var Yg = $, Kg = Symbol.for("react.element"), Gg = Symbol.for("react.fragment"), Xg = Object.prototype.hasOwnProperty, Zg = Yg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Jg = { key: !0, ref: !0, __self: !0, __source: !0 };
function Kp(e, t, n) {
  var r, o = {}, l = null, i = null;
  n !== void 0 && (l = "" + n), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Xg.call(t, r) && !Jg.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
  return { $$typeof: Kg, type: e, key: l, ref: i, props: o, _owner: Zg.current };
}
fi.Fragment = Gg;
fi.jsx = Kp;
fi.jsxs = Kp;
Yp.exports = fi;
var y = Yp.exports, gr = {};
var Gp = $;
function M(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var De = Object.prototype.hasOwnProperty, qg = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, jc = {}, zc = {};
function Xp(e) {
  return De.call(zc, e) ? !0 : De.call(jc, e) ? !1 : qg.test(e) ? zc[e] = !0 : (jc[e] = !0, !1);
}
function Me(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
}
var ke = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  ke[e] = new Me(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  ke[t] = new Me(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  ke[e] = new Me(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  ke[e] = new Me(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  ke[e] = new Me(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  ke[e] = new Me(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  ke[e] = new Me(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  ke[e] = new Me(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  ke[e] = new Me(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var ta = /[\-:]([a-z])/g;
function na(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ta,
    na
  );
  ke[t] = new Me(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ta, na);
  ke[t] = new Me(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ta, na);
  ke[t] = new Me(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  ke[e] = new Me(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ke.xlinkHref = new Me("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  ke[e] = new Me(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var ll = {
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
}, e0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(ll).forEach(function(e) {
  e0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), ll[t] = ll[e];
  });
});
var t0 = /["'&<>]/;
function je(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = t0.exec(e);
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
var n0 = /([A-Z])/g, r0 = /^ms-/, Xs = Array.isArray;
function Rt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function o0(e, t, n) {
  switch (t) {
    case "select":
      return Rt(1, n.value != null ? n.value : n.defaultValue);
    case "svg":
      return Rt(2, null);
    case "math":
      return Rt(3, null);
    case "foreignObject":
      return Rt(1, null);
    case "table":
      return Rt(4, null);
    case "thead":
    case "tbody":
    case "tfoot":
      return Rt(5, null);
    case "colgroup":
      return Rt(7, null);
    case "tr":
      return Rt(6, null);
  }
  return 4 <= e.insertionMode || e.insertionMode === 0 ? Rt(1, null) : e;
}
var Ic = /* @__PURE__ */ new Map();
function Zp(e, t, n) {
  if (typeof n != "object") throw Error(M(62));
  t = !0;
  for (var r in n) if (De.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var l = je(r);
        o = je(("" + o).trim());
      } else {
        l = r;
        var i = Ic.get(l);
        i !== void 0 || (i = je(l.replace(n0, "-$1").toLowerCase().replace(r0, "-ms-")), Ic.set(l, i)), l = i, o = typeof o == "number" ? o === 0 || De.call(ll, r) ? "" + o : o + "px" : je(("" + o).trim());
      }
      t ? (t = !1, e.push(' style="', l, ":", o)) : e.push(";", l, ":", o);
    }
  }
  t || e.push('"');
}
function Qe(e, t, n, r) {
  switch (n) {
    case "style":
      Zp(e, t, r);
      return;
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
      return;
  }
  if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") {
    if (t = ke.hasOwnProperty(n) ? ke[n] : null, t !== null) {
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
          r === !0 ? e.push(" ", n, '=""') : r !== !1 && e.push(" ", n, '="', je(r), '"');
          break;
        case 5:
          isNaN(r) || e.push(" ", n, '="', je(r), '"');
          break;
        case 6:
          !isNaN(r) && 1 <= r && e.push(" ", n, '="', je(r), '"');
          break;
        default:
          t.sanitizeURL && (r = "" + r), e.push(" ", n, '="', je(r), '"');
      }
    } else if (Xp(n)) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (t = n.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-") return;
      }
      e.push(" ", n, '="', je(r), '"');
    }
  }
}
function il(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(M(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(M(61));
    t = t.__html, t != null && e.push("" + t);
  }
}
function l0(e) {
  var t = "";
  return Gp.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
function Qi(e, t, n, r) {
  e.push(xt(n));
  var o = n = null, l;
  for (l in t) if (De.call(t, l)) {
    var i = t[l];
    if (i != null) switch (l) {
      case "children":
        n = i;
        break;
      case "dangerouslySetInnerHTML":
        o = i;
        break;
      default:
        Qe(e, r, l, i);
    }
  }
  return e.push(">"), il(e, o, n), typeof n == "string" ? (e.push(je(n)), null) : n;
}
var i0 = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, Lc = /* @__PURE__ */ new Map();
function xt(e) {
  var t = Lc.get(e);
  if (t === void 0) {
    if (!i0.test(e)) throw Error(M(65, e));
    t = "<" + e, Lc.set(e, t);
  }
  return t;
}
function s0(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(xt("select"));
      var l = null, i = null;
      for (d in n) if (De.call(n, d)) {
        var s = n[d];
        if (s != null) switch (d) {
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
            Qe(e, r, d, s);
        }
      }
      return e.push(">"), il(e, i, l), l;
    case "option":
      i = o.selectedValue, e.push(xt("option"));
      var u = s = null, a = null, d = null;
      for (l in n) if (De.call(n, l)) {
        var p = n[l];
        if (p != null) switch (l) {
          case "children":
            s = p;
            break;
          case "selected":
            a = p;
            break;
          case "dangerouslySetInnerHTML":
            d = p;
            break;
          case "value":
            u = p;
          default:
            Qe(e, r, l, p);
        }
      }
      if (i != null) if (n = u !== null ? "" + u : l0(s), Xs(i)) {
        for (r = 0; r < i.length; r++)
          if ("" + i[r] === n) {
            e.push(' selected=""');
            break;
          }
      } else "" + i === n && e.push(' selected=""');
      else a && e.push(' selected=""');
      return e.push(">"), il(e, d, s), s;
    case "textarea":
      e.push(xt("textarea")), d = i = l = null;
      for (s in n) if (De.call(n, s) && (u = n[s], u != null)) switch (s) {
        case "children":
          d = u;
          break;
        case "value":
          l = u;
          break;
        case "defaultValue":
          i = u;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(M(91));
        default:
          Qe(
            e,
            r,
            s,
            u
          );
      }
      if (l === null && i !== null && (l = i), e.push(">"), d != null) {
        if (l != null) throw Error(M(92));
        if (Xs(d) && 1 < d.length) throw Error(M(93));
        l = "" + d;
      }
      return typeof l == "string" && l[0] === `
` && e.push(`
`), l !== null && e.push(je("" + l)), null;
    case "input":
      e.push(xt("input")), u = d = s = l = null;
      for (i in n) if (De.call(n, i) && (a = n[i], a != null)) switch (i) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(M(399, "input"));
        case "defaultChecked":
          u = a;
          break;
        case "defaultValue":
          s = a;
          break;
        case "checked":
          d = a;
          break;
        case "value":
          l = a;
          break;
        default:
          Qe(e, r, i, a);
      }
      return d !== null ? Qe(e, r, "checked", d) : u !== null && Qe(e, r, "checked", u), l !== null ? Qe(e, r, "value", l) : s !== null && Qe(e, r, "value", s), e.push("/>"), null;
    case "menuitem":
      e.push(xt("menuitem"));
      for (var m in n) if (De.call(n, m) && (l = n[m], l != null)) switch (m) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(M(400));
        default:
          Qe(e, r, m, l);
      }
      return e.push(">"), null;
    case "title":
      e.push(xt("title")), l = null;
      for (p in n) if (De.call(n, p) && (i = n[p], i != null)) switch (p) {
        case "children":
          l = i;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(M(434));
        default:
          Qe(e, r, p, i);
      }
      return e.push(">"), l;
    case "listing":
    case "pre":
      e.push(xt(t)), i = l = null;
      for (u in n) if (De.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        default:
          Qe(e, r, u, s);
      }
      if (e.push(">"), i != null) {
        if (l != null) throw Error(M(60));
        if (typeof i != "object" || !("__html" in i)) throw Error(M(61));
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
      e.push(xt(t));
      for (var g in n) if (De.call(n, g) && (l = n[g], l != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(M(399, t));
        default:
          Qe(e, r, g, l);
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
      return Qi(
        e,
        n,
        t,
        r
      );
    case "html":
      return o.insertionMode === 0 && e.push("<!DOCTYPE html>"), Qi(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return Qi(e, n, t, r);
      e.push(xt(t)), i = l = null;
      for (a in n) if (De.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        case "style":
          Zp(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          Xp(a) && typeof s != "function" && typeof s != "symbol" && e.push(" ", a, '="', je(s), '"');
      }
      return e.push(">"), il(e, i, l), l;
  }
}
function Mc(e, t, n) {
  if (e.push('<!--$?--><template id="'), n === null) throw Error(M(395));
  return e.push(n), e.push('"></template>');
}
function u0(e, t, n, r) {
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
      throw Error(M(397));
  }
}
function a0(e, t) {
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
      throw Error(M(397));
  }
}
var c0 = /[<\u2028\u2029]/g;
function Yi(e) {
  return JSON.stringify(e).replace(c0, function(t) {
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
function f0(e, t) {
  return t = t === void 0 ? "" : t, { bootstrapChunks: [], startInlineScript: "<script>", placeholderPrefix: t + "P:", segmentPrefix: t + "S:", boundaryPrefix: t + "B:", idPrefix: t, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1, generateStaticMarkup: e };
}
function Fc(e, t, n, r) {
  return n.generateStaticMarkup ? (e.push(je(t)), !1) : (t === "" ? e = r : (r && e.push("<!-- -->"), e.push(je(t)), e = !0), e);
}
var Yr = Object.assign, d0 = Symbol.for("react.element"), Jp = Symbol.for("react.portal"), qp = Symbol.for("react.fragment"), eh = Symbol.for("react.strict_mode"), th = Symbol.for("react.profiler"), nh = Symbol.for("react.provider"), rh = Symbol.for("react.context"), oh = Symbol.for("react.forward_ref"), lh = Symbol.for("react.suspense"), ih = Symbol.for("react.suspense_list"), sh = Symbol.for("react.memo"), ra = Symbol.for("react.lazy"), p0 = Symbol.for("react.scope"), h0 = Symbol.for("react.debug_trace_mode"), m0 = Symbol.for("react.legacy_hidden"), y0 = Symbol.for("react.default_value"), Oc = Symbol.iterator;
function Zs(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case qp:
      return "Fragment";
    case Jp:
      return "Portal";
    case th:
      return "Profiler";
    case eh:
      return "StrictMode";
    case lh:
      return "Suspense";
    case ih:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case rh:
      return (e.displayName || "Context") + ".Consumer";
    case nh:
      return (e._context.displayName || "Context") + ".Provider";
    case oh:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case sh:
      return t = e.displayName || null, t !== null ? t : Zs(e.type) || "Memo";
    case ra:
      t = e._payload, e = e._init;
      try {
        return Zs(e(t));
      } catch {
      }
  }
  return null;
}
var uh = {};
function Dc(e, t) {
  if (e = e.contextTypes, !e) return uh;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var Nn = null;
function di(e, t) {
  if (e !== t) {
    e.context._currentValue2 = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(M(401));
    } else {
      if (n === null) throw Error(M(401));
      di(e, n);
    }
    t.context._currentValue2 = t.value;
  }
}
function ah(e) {
  e.context._currentValue2 = e.parentValue, e = e.parent, e !== null && ah(e);
}
function ch(e) {
  var t = e.parent;
  t !== null && ch(t), e.context._currentValue2 = e.value;
}
function fh(e, t) {
  if (e.context._currentValue2 = e.parentValue, e = e.parent, e === null) throw Error(M(402));
  e.depth === t.depth ? di(e, t) : fh(e, t);
}
function dh(e, t) {
  var n = t.parent;
  if (n === null) throw Error(M(402));
  e.depth === n.depth ? di(e, n) : dh(e, n), t.context._currentValue2 = t.value;
}
function bl(e) {
  var t = Nn;
  t !== e && (t === null ? ch(e) : e === null ? ah(t) : t.depth === e.depth ? di(t, e) : t.depth > e.depth ? fh(t, e) : dh(t, e), Nn = e);
}
var bc = { isMounted: function() {
  return !1;
}, enqueueSetState: function(e, t) {
  e = e._reactInternals, e.queue !== null && e.queue.push(t);
}, enqueueReplaceState: function(e, t) {
  e = e._reactInternals, e.replace = !0, e.queue = [t];
}, enqueueForceUpdate: function() {
} };
function Ac(e, t, n, r) {
  var o = e.state !== void 0 ? e.state : null;
  e.updater = bc, e.props = n, e.state = o;
  var l = { queue: [], replace: !1 };
  e._reactInternals = l;
  var i = t.contextType;
  if (e.context = typeof i == "object" && i !== null ? i._currentValue2 : r, i = t.getDerivedStateFromProps, typeof i == "function" && (i = i(n, o), o = i == null ? o : Yr({}, o, i), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && bc.enqueueReplaceState(e, e.state, null), l.queue !== null && 0 < l.queue.length) if (t = l.queue, i = l.replace, l.queue = null, l.replace = !1, i && t.length === 1) e.state = t[0];
  else {
    for (l = i ? t[0] : e.state, o = !0, i = i ? 1 : 0; i < t.length; i++) {
      var s = t[i];
      s = typeof s == "function" ? s.call(e, l, n, r) : s, s != null && (o ? (o = !1, l = Yr({}, l, s)) : Yr(l, s));
    }
    e.state = l;
  }
  else l.queue = null;
}
var g0 = { id: 1, overflow: "" };
function Js(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - sl(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - sl(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    return l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, { id: 1 << 32 - sl(t) + o | n << o | r, overflow: l + e };
  }
  return { id: 1 << l | n << o | r, overflow: e };
}
var sl = Math.clz32 ? Math.clz32 : x0, v0 = Math.log, w0 = Math.LN2;
function x0(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (v0(e) / w0 | 0) | 0;
}
function k0(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var S0 = typeof Object.is == "function" ? Object.is : k0, Ut = null, oa = null, ul = null, Q = null, Lr = !1, Al = !1, po = 0, nn = null, pi = 0;
function Sn() {
  if (Ut === null) throw Error(M(321));
  return Ut;
}
function Uc() {
  if (0 < pi) throw Error(M(312));
  return { memoizedState: null, queue: null, next: null };
}
function la() {
  return Q === null ? ul === null ? (Lr = !1, ul = Q = Uc()) : (Lr = !0, Q = ul) : Q.next === null ? (Lr = !1, Q = Q.next = Uc()) : (Lr = !0, Q = Q.next), Q;
}
function ia() {
  oa = Ut = null, Al = !1, ul = null, pi = 0, Q = nn = null;
}
function ph(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Bc(e, t, n) {
  if (Ut = Sn(), Q = la(), Lr) {
    var r = Q.queue;
    if (t = r.dispatch, nn !== null && (n = nn.get(r), n !== void 0)) {
      nn.delete(r), r = Q.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return Q.memoizedState = r, [r, t];
    }
    return [Q.memoizedState, t];
  }
  return e = e === ph ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, Q.memoizedState = e, e = Q.queue = { last: null, dispatch: null }, e = e.dispatch = C0.bind(null, Ut, e), [Q.memoizedState, e];
}
function Vc(e, t) {
  if (Ut = Sn(), Q = la(), t = t === void 0 ? null : t, Q !== null) {
    var n = Q.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!S0(t[o], r[o])) {
          r = !1;
          break e;
        }
        r = !0;
      }
      if (r) return n[0];
    }
  }
  return e = e(), Q.memoizedState = [e, t], e;
}
function C0(e, t, n) {
  if (25 <= pi) throw Error(M(301));
  if (e === Ut) if (Al = !0, e = { action: n, next: null }, nn === null && (nn = /* @__PURE__ */ new Map()), n = nn.get(t), n === void 0) nn.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function E0() {
  throw Error(M(394));
}
function Uo() {
}
var Wc = { readContext: function(e) {
  return e._currentValue2;
}, useContext: function(e) {
  return Sn(), e._currentValue2;
}, useMemo: Vc, useReducer: Bc, useRef: function(e) {
  Ut = Sn(), Q = la();
  var t = Q.memoizedState;
  return t === null ? (e = { current: e }, Q.memoizedState = e) : t;
}, useState: function(e) {
  return Bc(ph, e);
}, useInsertionEffect: Uo, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return Vc(function() {
    return e;
  }, t);
}, useImperativeHandle: Uo, useEffect: Uo, useDebugValue: Uo, useDeferredValue: function(e) {
  return Sn(), e;
}, useTransition: function() {
  return Sn(), [
    !1,
    E0
  ];
}, useId: function() {
  var e = oa.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - sl(e) - 1)).toString(32) + t;
  var n = al;
  if (n === null) throw Error(M(404));
  return t = po++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return Sn(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(M(407));
  return n();
} }, al = null, Ki = Gp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function _0(e) {
  return console.error(e), null;
}
function Mr() {
}
function $0(e, t, n, r, o, l, i, s, u) {
  var a = [], d = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: d, pingedTasks: a, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? _0 : o, onAllReady: Mr, onShellReady: i === void 0 ? Mr : i, onShellError: Mr, onFatalError: Mr }, n = Ul(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = sa(t, e, null, n, d, uh, null, g0), a.push(e), t;
}
function sa(e, t, n, r, o, l, i, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var u = { node: t, ping: function() {
    var a = e.pingedTasks;
    a.push(u), a.length === 1 && yh(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: l, context: i, treeContext: s };
  return o.add(u), u;
}
function Ul(e, t, n, r, o, l) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: l };
}
function ho(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function Bl(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, e.destination.destroy(t)) : (e.status = 1, e.fatalError = t);
}
function Hc(e, t, n, r, o) {
  for (Ut = {}, oa = t, po = 0, e = n(r, o); Al; ) Al = !1, po = 0, pi += 1, Q = null, e = n(r, o);
  return ia(), e;
}
function Qc(e, t, n, r) {
  var o = n.render(), l = r.childContextTypes;
  if (l != null) {
    var i = t.legacyContext;
    if (typeof n.getChildContext != "function") r = i;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in l)) throw Error(M(108, Zs(r) || "Unknown", s));
      r = Yr({}, i, n);
    }
    t.legacyContext = r, Ge(e, t, o), t.legacyContext = i;
  } else Ge(e, t, o);
}
function Yc(e, t) {
  if (e && e.defaultProps) {
    t = Yr({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function qs(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = Dc(n, t.legacyContext);
    var l = n.contextType;
    l = new n(r, typeof l == "object" && l !== null ? l._currentValue2 : o), Ac(l, n, r, o), Qc(e, t, l, n);
  } else {
    l = Dc(n, t.legacyContext), o = Hc(e, t, n, r, l);
    var i = po !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) Ac(o, n, r, l), Qc(e, t, o, n);
    else if (i) {
      r = t.treeContext, t.treeContext = Js(r, 1, 0);
      try {
        Ge(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else Ge(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, l = s0(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, i = o.formatContext, o.formatContext = o0(i, n, r), eu(e, t, l), o.formatContext = i, n) {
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
      case m0:
      case h0:
      case eh:
      case th:
      case qp:
        Ge(e, t, r.children);
        return;
      case ih:
        Ge(e, t, r.children);
        return;
      case p0:
        throw Error(M(343));
      case lh:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, l = r.fallback, r = r.children, i = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: i, errorDigest: null }, u = Ul(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(u), o.lastPushedText = !1;
          var a = Ul(e, 0, null, o.formatContext, !1, !1);
          a.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = a;
          try {
            if (eu(
              e,
              t,
              r
            ), e.responseState.generateStaticMarkup || a.lastPushedText && a.textEmbedded && a.chunks.push("<!-- -->"), a.status = 1, Vl(s, a), s.pendingTasks === 0) break e;
          } catch (d) {
            a.status = 4, s.forceClientRender = !0, s.errorDigest = ho(e, d);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = sa(e, l, n, u, i, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case oh:
        if (r = Hc(e, t, n.render, r, o), po !== 0) {
          n = t.treeContext, t.treeContext = Js(n, 1, 0);
          try {
            Ge(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else Ge(e, t, r);
        return;
      case sh:
        n = n.type, r = Yc(n, r), qs(e, t, n, r, o);
        return;
      case nh:
        if (o = r.children, n = n._context, r = r.value, l = n._currentValue2, n._currentValue2 = r, i = Nn, Nn = r = { parent: i, depth: i === null ? 0 : i.depth + 1, context: n, parentValue: l, value: r }, t.context = r, Ge(e, t, o), e = Nn, e === null) throw Error(M(403));
        r = e.parentValue, e.context._currentValue2 = r === y0 ? e.context._defaultValue : r, e = Nn = e.parent, t.context = e;
        return;
      case rh:
        r = r.children, r = r(n._currentValue2), Ge(e, t, r);
        return;
      case ra:
        o = n._init, n = o(n._payload), r = Yc(n, r), qs(
          e,
          t,
          n,
          r,
          void 0
        );
        return;
    }
    throw Error(M(130, n == null ? n : typeof n, ""));
  }
}
function Ge(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case d0:
        qs(e, t, n.type, n.props, n.ref);
        return;
      case Jp:
        throw Error(M(257));
      case ra:
        var r = n._init;
        n = r(n._payload), Ge(e, t, n);
        return;
    }
    if (Xs(n)) {
      Kc(e, t, n);
      return;
    }
    if (n === null || typeof n != "object" ? r = null : (r = Oc && n[Oc] || n["@@iterator"], r = typeof r == "function" ? r : null), r && (r = r.call(n))) {
      if (n = r.next(), !n.done) {
        var o = [];
        do
          o.push(n.value), n = r.next();
        while (!n.done);
        Kc(e, t, o);
      }
      return;
    }
    throw e = Object.prototype.toString.call(n), Error(M(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  typeof n == "string" ? (r = t.blockedSegment, r.lastPushedText = Fc(t.blockedSegment.chunks, n, e.responseState, r.lastPushedText)) : typeof n == "number" && (r = t.blockedSegment, r.lastPushedText = Fc(t.blockedSegment.chunks, "" + n, e.responseState, r.lastPushedText));
}
function Kc(e, t, n) {
  for (var r = n.length, o = 0; o < r; o++) {
    var l = t.treeContext;
    t.treeContext = Js(l, r, o);
    try {
      eu(e, t, n[o]);
    } finally {
      t.treeContext = l;
    }
  }
}
function eu(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, l = t.context;
  try {
    return Ge(e, t, n);
  } catch (u) {
    if (ia(), typeof u == "object" && u !== null && typeof u.then == "function") {
      n = u;
      var i = t.blockedSegment, s = Ul(e, i.chunks.length, null, i.formatContext, i.lastPushedText, !0);
      i.children.push(s), i.lastPushedText = !1, e = sa(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, bl(l);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, bl(l), u;
  }
}
function T0(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, mh(this, t, e);
}
function hh(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.push(null))) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(M(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return hh(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function Vl(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && Vl(e, n);
  } else e.completedSegments.push(t);
}
function mh(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(M(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Mr, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && Vl(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(T0, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (Vl(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function yh(e) {
  if (e.status !== 2) {
    var t = Nn, n = Ki.current;
    Ki.current = Wc;
    var r = al;
    al = e.responseState;
    try {
      var o = e.pingedTasks, l;
      for (l = 0; l < o.length; l++) {
        var i = o[l], s = e, u = i.blockedSegment;
        if (u.status === 0) {
          bl(i.context);
          try {
            Ge(s, i, i.node), s.responseState.generateStaticMarkup || u.lastPushedText && u.textEmbedded && u.chunks.push("<!-- -->"), i.abortSet.delete(i), u.status = 1, mh(s, i.blockedBoundary, u);
          } catch (v) {
            if (ia(), typeof v == "object" && v !== null && typeof v.then == "function") {
              var a = i.ping;
              v.then(a, a);
            } else {
              i.abortSet.delete(i), u.status = 4;
              var d = i.blockedBoundary, p = v, m = ho(s, p);
              if (d === null ? Bl(s, p) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = !0, d.errorDigest = m, d.parentFlushed && s.clientRenderedBoundaries.push(d))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var g = s.onAllReady;
                g();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, l), e.destination !== null && ua(e, e.destination);
    } catch (v) {
      ho(e, v), Bl(e, v);
    } finally {
      al = r, Ki.current = n, n === Wc && bl(t);
    }
  }
}
function Bo(e, t, n) {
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
        o = hi(e, t, o);
      }
      for (; l < r.length - 1; l++) t.push(r[l]);
      return l < r.length && (o = t.push(r[l])), o;
    default:
      throw Error(M(390));
  }
}
function hi(e, t, n) {
  var r = n.boundary;
  if (r === null) return Bo(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) return e.responseState.generateStaticMarkup || (r = r.errorDigest, t.push("<!--$!-->"), t.push("<template"), r && (t.push(' data-dgst="'), r = je(r), t.push(r), t.push('"')), t.push("></template>")), Bo(e, t, n), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
  if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, l = o.nextSuspenseID++;
    return o = o.boundaryPrefix + l.toString(16), r = r.id = o, Mc(t, e.responseState, r), Bo(e, t, n), t.push("<!--/$-->");
  }
  if (r.byteSize > e.progressiveChunkSize) return r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), Mc(t, e.responseState, r.id), Bo(e, t, n), t.push("<!--/$-->");
  if (e.responseState.generateStaticMarkup || t.push("<!--$-->"), n = r.completedSegments, n.length !== 1) throw Error(M(391));
  return hi(e, t, n[0]), e = e.responseState.generateStaticMarkup ? !0 : t.push("<!--/$-->"), e;
}
function Gc(e, t, n) {
  return u0(t, e.responseState, n.formatContext, n.id), hi(e, t, n), a0(t, n.formatContext);
}
function Xc(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) gh(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, t.push(e.startInlineScript), e.sentCompleteBoundaryFunction ? t.push('$RC("') : (e.sentCompleteBoundaryFunction = !0, t.push('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("')), r === null) throw Error(M(395));
  return n = n.toString(16), t.push(r), t.push('","'), t.push(e.segmentPrefix), t.push(n), t.push('")<\/script>');
}
function gh(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(M(392));
    return Gc(e, t, r);
  }
  return Gc(e, t, r), e = e.responseState, t.push(e.startInlineScript), e.sentCompleteSegmentFunction ? t.push('$RS("') : (e.sentCompleteSegmentFunction = !0, t.push('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("')), t.push(e.segmentPrefix), o = o.toString(16), t.push(o), t.push('","'), t.push(e.placeholderPrefix), t.push(o), t.push('")<\/script>');
}
function ua(e, t) {
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      hi(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) t.push(r[n]);
      n < r.length && t.push(r[n]);
    }
    var o = e.clientRenderedBoundaries, l;
    for (l = 0; l < o.length; l++) {
      var i = o[l];
      r = t;
      var s = e.responseState, u = i.id, a = i.errorDigest, d = i.errorMessage, p = i.errorComponentStack;
      if (r.push(s.startInlineScript), s.sentClientRenderFunction ? r.push('$RX("') : (s.sentClientRenderFunction = !0, r.push('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("')), u === null) throw Error(M(395));
      if (r.push(u), r.push('"'), a || d || p) {
        r.push(",");
        var m = Yi(a || "");
        r.push(m);
      }
      if (d || p) {
        r.push(",");
        var g = Yi(d || "");
        r.push(g);
      }
      if (p) {
        r.push(",");
        var v = Yi(p);
        r.push(v);
      }
      if (!r.push(")<\/script>")) {
        e.destination = null, l++, o.splice(0, l);
        return;
      }
    }
    o.splice(0, l);
    var x = e.completedBoundaries;
    for (l = 0; l < x.length; l++) if (!Xc(e, t, x[l])) {
      e.destination = null, l++, x.splice(0, l);
      return;
    }
    x.splice(0, l);
    var k = e.partialBoundaries;
    for (l = 0; l < k.length; l++) {
      var f = k[l];
      e: {
        o = e, i = t;
        var c = f.completedSegments;
        for (s = 0; s < c.length; s++) if (!gh(o, i, f, c[s])) {
          s++, c.splice(0, s);
          var h = !1;
          break e;
        }
        c.splice(0, s), h = !0;
      }
      if (!h) {
        e.destination = null, l++, k.splice(0, l);
        return;
      }
    }
    k.splice(0, l);
    var w = e.completedBoundaries;
    for (l = 0; l < w.length; l++) if (!Xc(e, t, w[l])) {
      e.destination = null, l++, w.splice(0, l);
      return;
    }
    w.splice(0, l);
  } finally {
    e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.push(null);
  }
}
function N0(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return hh(r, e, t);
    }), n.clear(), e.destination !== null && ua(e, e.destination);
  } catch (r) {
    ho(e, r), Bl(e, r);
  }
}
function P0() {
}
function vh(e, t, n, r) {
  var o = !1, l = null, i = "", s = { push: function(a) {
    return a !== null && (i += a), !0;
  }, destroy: function(a) {
    o = !0, l = a;
  } }, u = !1;
  if (e = $0(e, f0(n, t ? t.identifierPrefix : void 0), { insertionMode: 1, selectedValue: null }, 1 / 0, P0, void 0, function() {
    u = !0;
  }), yh(e), N0(e, r), e.status === 1) e.status = 2, s.destroy(e.fatalError);
  else if (e.status !== 2 && e.destination === null) {
    e.destination = s;
    try {
      ua(e, s);
    } catch (a) {
      ho(e, a), Bl(e, a);
    }
  }
  if (o) throw l;
  if (!u) throw Error(M(426));
  return i;
}
gr.renderToNodeStream = function() {
  throw Error(M(207));
};
gr.renderToStaticMarkup = function(e, t) {
  return vh(e, t, !0, 'The server used "renderToStaticMarkup" which does not support Suspense. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
gr.renderToStaticNodeStream = function() {
  throw Error(M(208));
};
gr.renderToString = function(e, t) {
  return vh(e, t, !1, 'The server used "renderToString" which does not support Suspense. If you intended for this Suspense boundary to render the fallback content on the server consider throwing an Error somewhere within the Suspense boundary. If you intended to have the server wait for the suspended component please switch to "renderToReadableStream" which supports Suspense on the server');
};
gr.version = "18.3.1";
var aa = {};
var wh = $;
function D(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var Xe = null, Ze = 0;
function j(e, t) {
  if (t.length !== 0) if (512 < t.length) 0 < Ze && (e.enqueue(new Uint8Array(Xe.buffer, 0, Ze)), Xe = new Uint8Array(512), Ze = 0), e.enqueue(t);
  else {
    var n = Xe.length - Ze;
    n < t.length && (n === 0 ? e.enqueue(Xe) : (Xe.set(t.subarray(0, n), Ze), e.enqueue(Xe), t = t.subarray(n)), Xe = new Uint8Array(512), Ze = 0), Xe.set(t, Ze), Ze += t.length;
  }
}
function Z(e, t) {
  return j(e, t), !0;
}
function Zc(e) {
  Xe && 0 < Ze && (e.enqueue(new Uint8Array(Xe.buffer, 0, Ze)), Xe = null, Ze = 0);
}
var xh = new TextEncoder();
function b(e) {
  return xh.encode(e);
}
function T(e) {
  return xh.encode(e);
}
function kh(e, t) {
  typeof e.error == "function" ? e.error(t) : e.close();
}
var be = Object.prototype.hasOwnProperty, R0 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Jc = {}, qc = {};
function Sh(e) {
  return be.call(qc, e) ? !0 : be.call(Jc, e) ? !1 : R0.test(e) ? qc[e] = !0 : (Jc[e] = !0, !1);
}
function Fe(e, t, n, r, o, l, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = o, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = l, this.removeEmptyString = i;
}
var Se = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  Se[e] = new Fe(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  Se[t] = new Fe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  Se[e] = new Fe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  Se[e] = new Fe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  Se[e] = new Fe(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  Se[e] = new Fe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  Se[e] = new Fe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  Se[e] = new Fe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  Se[e] = new Fe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var ca = /[\-:]([a-z])/g;
function fa(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    ca,
    fa
  );
  Se[t] = new Fe(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ca, fa);
  Se[t] = new Fe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ca, fa);
  Se[t] = new Fe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  Se[e] = new Fe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Se.xlinkHref = new Fe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  Se[e] = new Fe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
var cl = {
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
}, j0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(cl).forEach(function(e) {
  j0.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), cl[t] = cl[e];
  });
});
var z0 = /["'&<>]/;
function ve(e) {
  if (typeof e == "boolean" || typeof e == "number") return "" + e;
  e = "" + e;
  var t = z0.exec(e);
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
var I0 = /([A-Z])/g, L0 = /^ms-/, tu = Array.isArray, M0 = T("<script>"), F0 = T("<\/script>"), O0 = T('<script src="'), D0 = T('<script type="module" src="'), ef = T('" async=""><\/script>'), b0 = /(<\/|<)(s)(cript)/gi;
function A0(e, t, n, r) {
  return "" + t + (n === "s" ? "\\u0073" : "\\u0053") + r;
}
function U0(e, t, n, r, o) {
  e = e === void 0 ? "" : e, t = t === void 0 ? M0 : T('<script nonce="' + ve(t) + '">');
  var l = [];
  if (n !== void 0 && l.push(t, b(("" + n).replace(b0, A0)), F0), r !== void 0) for (n = 0; n < r.length; n++) l.push(O0, b(ve(r[n])), ef);
  if (o !== void 0) for (r = 0; r < o.length; r++) l.push(D0, b(ve(o[r])), ef);
  return { bootstrapChunks: l, startInlineScript: t, placeholderPrefix: T(e + "P:"), segmentPrefix: T(e + "S:"), boundaryPrefix: e + "B:", idPrefix: e, nextSuspenseID: 0, sentCompleteSegmentFunction: !1, sentCompleteBoundaryFunction: !1, sentClientRenderFunction: !1 };
}
function kt(e, t) {
  return { insertionMode: e, selectedValue: t };
}
function B0(e) {
  return kt(e === "http://www.w3.org/2000/svg" ? 2 : e === "http://www.w3.org/1998/Math/MathML" ? 3 : 0, null);
}
function V0(e, t, n) {
  switch (t) {
    case "select":
      return kt(1, n.value != null ? n.value : n.defaultValue);
    case "svg":
      return kt(2, null);
    case "math":
      return kt(3, null);
    case "foreignObject":
      return kt(1, null);
    case "table":
      return kt(4, null);
    case "thead":
    case "tbody":
    case "tfoot":
      return kt(5, null);
    case "colgroup":
      return kt(7, null);
    case "tr":
      return kt(6, null);
  }
  return 4 <= e.insertionMode || e.insertionMode === 0 ? kt(1, null) : e;
}
var da = T("<!-- -->");
function tf(e, t, n, r) {
  return t === "" ? r : (r && e.push(da), e.push(b(ve(t))), !0);
}
var nf = /* @__PURE__ */ new Map(), W0 = T(' style="'), rf = T(":"), H0 = T(";");
function Ch(e, t, n) {
  if (typeof n != "object") throw Error(D(62));
  t = !0;
  for (var r in n) if (be.call(n, r)) {
    var o = n[r];
    if (o != null && typeof o != "boolean" && o !== "") {
      if (r.indexOf("--") === 0) {
        var l = b(ve(r));
        o = b(ve(("" + o).trim()));
      } else {
        l = r;
        var i = nf.get(l);
        i !== void 0 || (i = T(ve(l.replace(I0, "-$1").toLowerCase().replace(L0, "-ms-"))), nf.set(l, i)), l = i, o = typeof o == "number" ? o === 0 || be.call(cl, r) ? b("" + o) : b(o + "px") : b(ve(("" + o).trim()));
      }
      t ? (t = !1, e.push(W0, l, rf, o)) : e.push(H0, l, rf, o);
    }
  }
  t || e.push(Cn);
}
var Qt = T(" "), Bn = T('="'), Cn = T('"'), of = T('=""');
function Ye(e, t, n, r) {
  switch (n) {
    case "style":
      Ch(e, t, r);
      return;
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
      return;
  }
  if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") {
    if (t = Se.hasOwnProperty(n) ? Se[n] : null, t !== null) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (!t.acceptsBooleans) return;
      }
      switch (n = b(t.attributeName), t.type) {
        case 3:
          r && e.push(Qt, n, of);
          break;
        case 4:
          r === !0 ? e.push(Qt, n, of) : r !== !1 && e.push(Qt, n, Bn, b(ve(r)), Cn);
          break;
        case 5:
          isNaN(r) || e.push(Qt, n, Bn, b(ve(r)), Cn);
          break;
        case 6:
          !isNaN(r) && 1 <= r && e.push(Qt, n, Bn, b(ve(r)), Cn);
          break;
        default:
          t.sanitizeURL && (r = "" + r), e.push(Qt, n, Bn, b(ve(r)), Cn);
      }
    } else if (Sh(n)) {
      switch (typeof r) {
        case "function":
        case "symbol":
          return;
        case "boolean":
          if (t = n.toLowerCase().slice(0, 5), t !== "data-" && t !== "aria-") return;
      }
      e.push(Qt, b(n), Bn, b(ve(r)), Cn);
    }
  }
}
var Yt = T(">"), lf = T("/>");
function fl(e, t, n) {
  if (t != null) {
    if (n != null) throw Error(D(60));
    if (typeof t != "object" || !("__html" in t)) throw Error(D(61));
    t = t.__html, t != null && e.push(b("" + t));
  }
}
function Q0(e) {
  var t = "";
  return wh.Children.forEach(e, function(n) {
    n != null && (t += n);
  }), t;
}
var Gi = T(' selected=""');
function Xi(e, t, n, r) {
  e.push(St(n));
  var o = n = null, l;
  for (l in t) if (be.call(t, l)) {
    var i = t[l];
    if (i != null) switch (l) {
      case "children":
        n = i;
        break;
      case "dangerouslySetInnerHTML":
        o = i;
        break;
      default:
        Ye(e, r, l, i);
    }
  }
  return e.push(Yt), fl(e, o, n), typeof n == "string" ? (e.push(b(ve(n))), null) : n;
}
var Zi = T(`
`), Y0 = /^[a-zA-Z][a-zA-Z:_\.\-\d]*$/, sf = /* @__PURE__ */ new Map();
function St(e) {
  var t = sf.get(e);
  if (t === void 0) {
    if (!Y0.test(e)) throw Error(D(65, e));
    t = T("<" + e), sf.set(e, t);
  }
  return t;
}
var K0 = T("<!DOCTYPE html>");
function G0(e, t, n, r, o) {
  switch (t) {
    case "select":
      e.push(St("select"));
      var l = null, i = null;
      for (d in n) if (be.call(n, d)) {
        var s = n[d];
        if (s != null) switch (d) {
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
            Ye(e, r, d, s);
        }
      }
      return e.push(Yt), fl(e, i, l), l;
    case "option":
      i = o.selectedValue, e.push(St("option"));
      var u = s = null, a = null, d = null;
      for (l in n) if (be.call(n, l)) {
        var p = n[l];
        if (p != null) switch (l) {
          case "children":
            s = p;
            break;
          case "selected":
            a = p;
            break;
          case "dangerouslySetInnerHTML":
            d = p;
            break;
          case "value":
            u = p;
          default:
            Ye(e, r, l, p);
        }
      }
      if (i != null) if (n = u !== null ? "" + u : Q0(s), tu(i)) {
        for (r = 0; r < i.length; r++)
          if ("" + i[r] === n) {
            e.push(Gi);
            break;
          }
      } else "" + i === n && e.push(Gi);
      else a && e.push(Gi);
      return e.push(Yt), fl(e, d, s), s;
    case "textarea":
      e.push(St("textarea")), d = i = l = null;
      for (s in n) if (be.call(n, s) && (u = n[s], u != null)) switch (s) {
        case "children":
          d = u;
          break;
        case "value":
          l = u;
          break;
        case "defaultValue":
          i = u;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(91));
        default:
          Ye(e, r, s, u);
      }
      if (l === null && i !== null && (l = i), e.push(Yt), d != null) {
        if (l != null) throw Error(D(92));
        if (tu(d) && 1 < d.length) throw Error(D(93));
        l = "" + d;
      }
      return typeof l == "string" && l[0] === `
` && e.push(Zi), l !== null && e.push(b(ve("" + l))), null;
    case "input":
      e.push(St("input")), u = d = s = l = null;
      for (i in n) if (be.call(n, i) && (a = n[i], a != null)) switch (i) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(399, "input"));
        case "defaultChecked":
          u = a;
          break;
        case "defaultValue":
          s = a;
          break;
        case "checked":
          d = a;
          break;
        case "value":
          l = a;
          break;
        default:
          Ye(e, r, i, a);
      }
      return d !== null ? Ye(
        e,
        r,
        "checked",
        d
      ) : u !== null && Ye(e, r, "checked", u), l !== null ? Ye(e, r, "value", l) : s !== null && Ye(e, r, "value", s), e.push(lf), null;
    case "menuitem":
      e.push(St("menuitem"));
      for (var m in n) if (be.call(n, m) && (l = n[m], l != null)) switch (m) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(400));
        default:
          Ye(e, r, m, l);
      }
      return e.push(Yt), null;
    case "title":
      e.push(St("title")), l = null;
      for (p in n) if (be.call(n, p) && (i = n[p], i != null)) switch (p) {
        case "children":
          l = i;
          break;
        case "dangerouslySetInnerHTML":
          throw Error(D(434));
        default:
          Ye(e, r, p, i);
      }
      return e.push(Yt), l;
    case "listing":
    case "pre":
      e.push(St(t)), i = l = null;
      for (u in n) if (be.call(n, u) && (s = n[u], s != null)) switch (u) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        default:
          Ye(e, r, u, s);
      }
      if (e.push(Yt), i != null) {
        if (l != null) throw Error(D(60));
        if (typeof i != "object" || !("__html" in i)) throw Error(D(61));
        n = i.__html, n != null && (typeof n == "string" && 0 < n.length && n[0] === `
` ? e.push(Zi, b(n)) : e.push(b("" + n)));
      }
      return typeof l == "string" && l[0] === `
` && e.push(Zi), l;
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
      e.push(St(t));
      for (var g in n) if (be.call(n, g) && (l = n[g], l != null)) switch (g) {
        case "children":
        case "dangerouslySetInnerHTML":
          throw Error(D(399, t));
        default:
          Ye(e, r, g, l);
      }
      return e.push(lf), null;
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return Xi(e, n, t, r);
    case "html":
      return o.insertionMode === 0 && e.push(K0), Xi(e, n, t, r);
    default:
      if (t.indexOf("-") === -1 && typeof n.is != "string") return Xi(e, n, t, r);
      e.push(St(t)), i = l = null;
      for (a in n) if (be.call(n, a) && (s = n[a], s != null)) switch (a) {
        case "children":
          l = s;
          break;
        case "dangerouslySetInnerHTML":
          i = s;
          break;
        case "style":
          Ch(e, r, s);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
          break;
        default:
          Sh(a) && typeof s != "function" && typeof s != "symbol" && e.push(Qt, b(a), Bn, b(ve(s)), Cn);
      }
      return e.push(Yt), fl(e, i, l), l;
  }
}
var X0 = T("</"), Z0 = T(">"), J0 = T('<template id="'), q0 = T('"></template>'), ev = T("<!--$-->"), tv = T('<!--$?--><template id="'), nv = T('"></template>'), rv = T("<!--$!-->"), ov = T("<!--/$-->"), lv = T("<template"), iv = T('"'), sv = T(' data-dgst="');
T(' data-msg="');
T(' data-stck="');
var uv = T("></template>");
function uf(e, t, n) {
  if (j(e, tv), n === null) throw Error(D(395));
  return j(e, n), Z(e, nv);
}
var av = T('<div hidden id="'), cv = T('">'), fv = T("</div>"), dv = T('<svg aria-hidden="true" style="display:none" id="'), pv = T('">'), hv = T("</svg>"), mv = T('<math aria-hidden="true" style="display:none" id="'), yv = T('">'), gv = T("</math>"), vv = T('<table hidden id="'), wv = T('">'), xv = T("</table>"), kv = T('<table hidden><tbody id="'), Sv = T('">'), Cv = T("</tbody></table>"), Ev = T('<table hidden><tr id="'), _v = T('">'), $v = T("</tr></table>"), Tv = T('<table hidden><colgroup id="'), Nv = T('">'), Pv = T("</colgroup></table>");
function Rv(e, t, n, r) {
  switch (n.insertionMode) {
    case 0:
    case 1:
      return j(e, av), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, cv);
    case 2:
      return j(e, dv), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, pv);
    case 3:
      return j(e, mv), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, yv);
    case 4:
      return j(e, vv), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, wv);
    case 5:
      return j(e, kv), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, Sv);
    case 6:
      return j(e, Ev), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, _v);
    case 7:
      return j(
        e,
        Tv
      ), j(e, t.segmentPrefix), j(e, b(r.toString(16))), Z(e, Nv);
    default:
      throw Error(D(397));
  }
}
function jv(e, t) {
  switch (t.insertionMode) {
    case 0:
    case 1:
      return Z(e, fv);
    case 2:
      return Z(e, hv);
    case 3:
      return Z(e, gv);
    case 4:
      return Z(e, xv);
    case 5:
      return Z(e, Cv);
    case 6:
      return Z(e, $v);
    case 7:
      return Z(e, Pv);
    default:
      throw Error(D(397));
  }
}
var zv = T('function $RS(a,b){a=document.getElementById(a);b=document.getElementById(b);for(a.parentNode.removeChild(a);a.firstChild;)b.parentNode.insertBefore(a.firstChild,b);b.parentNode.removeChild(b)};$RS("'), Iv = T('$RS("'), Lv = T('","'), Mv = T('")<\/script>'), Fv = T('function $RC(a,b){a=document.getElementById(a);b=document.getElementById(b);b.parentNode.removeChild(b);if(a){a=a.previousSibling;var f=a.parentNode,c=a.nextSibling,e=0;do{if(c&&8===c.nodeType){var d=c.data;if("/$"===d)if(0===e)break;else e--;else"$"!==d&&"$?"!==d&&"$!"!==d||e++}d=c.nextSibling;f.removeChild(c);c=d}while(c);for(;b.firstChild;)f.insertBefore(b.firstChild,c);a.data="$";a._reactRetry&&a._reactRetry()}};$RC("'), Ov = T('$RC("'), Dv = T('","'), bv = T('")<\/script>'), Av = T('function $RX(b,c,d,e){var a=document.getElementById(b);a&&(b=a.previousSibling,b.data="$!",a=a.dataset,c&&(a.dgst=c),d&&(a.msg=d),e&&(a.stck=e),b._reactRetry&&b._reactRetry())};$RX("'), Uv = T('$RX("'), Bv = T('"'), Vv = T(")<\/script>"), Ji = T(","), Wv = /[<\u2028\u2029]/g;
function qi(e) {
  return JSON.stringify(e).replace(Wv, function(t) {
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
var Kr = Object.assign, Hv = Symbol.for("react.element"), Eh = Symbol.for("react.portal"), _h = Symbol.for("react.fragment"), $h = Symbol.for("react.strict_mode"), Th = Symbol.for("react.profiler"), Nh = Symbol.for("react.provider"), Ph = Symbol.for("react.context"), Rh = Symbol.for("react.forward_ref"), jh = Symbol.for("react.suspense"), zh = Symbol.for("react.suspense_list"), Ih = Symbol.for("react.memo"), pa = Symbol.for("react.lazy"), Qv = Symbol.for("react.scope"), Yv = Symbol.for("react.debug_trace_mode"), Kv = Symbol.for("react.legacy_hidden"), Gv = Symbol.for("react.default_value"), af = Symbol.iterator;
function nu(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case _h:
      return "Fragment";
    case Eh:
      return "Portal";
    case Th:
      return "Profiler";
    case $h:
      return "StrictMode";
    case jh:
      return "Suspense";
    case zh:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ph:
      return (e.displayName || "Context") + ".Consumer";
    case Nh:
      return (e._context.displayName || "Context") + ".Provider";
    case Rh:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Ih:
      return t = e.displayName || null, t !== null ? t : nu(e.type) || "Memo";
    case pa:
      t = e._payload, e = e._init;
      try {
        return nu(e(t));
      } catch {
      }
  }
  return null;
}
var Lh = {};
function cf(e, t) {
  if (e = e.contextTypes, !e) return Lh;
  var n = {}, r;
  for (r in e) n[r] = t[r];
  return n;
}
var Pn = null;
function mi(e, t) {
  if (e !== t) {
    e.context._currentValue = e.parentValue, e = e.parent;
    var n = t.parent;
    if (e === null) {
      if (n !== null) throw Error(D(401));
    } else {
      if (n === null) throw Error(D(401));
      mi(e, n);
    }
    t.context._currentValue = t.value;
  }
}
function Mh(e) {
  e.context._currentValue = e.parentValue, e = e.parent, e !== null && Mh(e);
}
function Fh(e) {
  var t = e.parent;
  t !== null && Fh(t), e.context._currentValue = e.value;
}
function Oh(e, t) {
  if (e.context._currentValue = e.parentValue, e = e.parent, e === null) throw Error(D(402));
  e.depth === t.depth ? mi(e, t) : Oh(e, t);
}
function Dh(e, t) {
  var n = t.parent;
  if (n === null) throw Error(D(402));
  e.depth === n.depth ? mi(e, n) : Dh(e, n), t.context._currentValue = t.value;
}
function Wl(e) {
  var t = Pn;
  t !== e && (t === null ? Fh(e) : e === null ? Mh(t) : t.depth === e.depth ? mi(t, e) : t.depth > e.depth ? Oh(t, e) : Dh(t, e), Pn = e);
}
var ff = { isMounted: function() {
  return !1;
}, enqueueSetState: function(e, t) {
  e = e._reactInternals, e.queue !== null && e.queue.push(t);
}, enqueueReplaceState: function(e, t) {
  e = e._reactInternals, e.replace = !0, e.queue = [t];
}, enqueueForceUpdate: function() {
} };
function df(e, t, n, r) {
  var o = e.state !== void 0 ? e.state : null;
  e.updater = ff, e.props = n, e.state = o;
  var l = { queue: [], replace: !1 };
  e._reactInternals = l;
  var i = t.contextType;
  if (e.context = typeof i == "object" && i !== null ? i._currentValue : r, i = t.getDerivedStateFromProps, typeof i == "function" && (i = i(n, o), o = i == null ? o : Kr({}, o, i), e.state = o), typeof t.getDerivedStateFromProps != "function" && typeof e.getSnapshotBeforeUpdate != "function" && (typeof e.UNSAFE_componentWillMount == "function" || typeof e.componentWillMount == "function")) if (t = e.state, typeof e.componentWillMount == "function" && e.componentWillMount(), typeof e.UNSAFE_componentWillMount == "function" && e.UNSAFE_componentWillMount(), t !== e.state && ff.enqueueReplaceState(e, e.state, null), l.queue !== null && 0 < l.queue.length) if (t = l.queue, i = l.replace, l.queue = null, l.replace = !1, i && t.length === 1) e.state = t[0];
  else {
    for (l = i ? t[0] : e.state, o = !0, i = i ? 1 : 0; i < t.length; i++) {
      var s = t[i];
      s = typeof s == "function" ? s.call(e, l, n, r) : s, s != null && (o ? (o = !1, l = Kr({}, l, s)) : Kr(l, s));
    }
    e.state = l;
  }
  else l.queue = null;
}
var Xv = { id: 1, overflow: "" };
function ru(e, t, n) {
  var r = e.id;
  e = e.overflow;
  var o = 32 - dl(r) - 1;
  r &= ~(1 << o), n += 1;
  var l = 32 - dl(t) + o;
  if (30 < l) {
    var i = o - o % 5;
    return l = (r & (1 << i) - 1).toString(32), r >>= i, o -= i, { id: 1 << 32 - dl(t) + o | n << o | r, overflow: l + e };
  }
  return { id: 1 << l | n << o | r, overflow: e };
}
var dl = Math.clz32 ? Math.clz32 : qv, Zv = Math.log, Jv = Math.LN2;
function qv(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (Zv(e) / Jv | 0) | 0;
}
function e1(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var t1 = typeof Object.is == "function" ? Object.is : e1, Bt = null, ha = null, pl = null, Y = null, Fr = !1, Hl = !1, mo = 0, rn = null, yi = 0;
function En() {
  if (Bt === null) throw Error(D(321));
  return Bt;
}
function pf() {
  if (0 < yi) throw Error(D(312));
  return { memoizedState: null, queue: null, next: null };
}
function ma() {
  return Y === null ? pl === null ? (Fr = !1, pl = Y = pf()) : (Fr = !0, Y = pl) : Y.next === null ? (Fr = !1, Y = Y.next = pf()) : (Fr = !0, Y = Y.next), Y;
}
function ya() {
  ha = Bt = null, Hl = !1, pl = null, yi = 0, Y = rn = null;
}
function bh(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function hf(e, t, n) {
  if (Bt = En(), Y = ma(), Fr) {
    var r = Y.queue;
    if (t = r.dispatch, rn !== null && (n = rn.get(r), n !== void 0)) {
      rn.delete(r), r = Y.memoizedState;
      do
        r = e(r, n.action), n = n.next;
      while (n !== null);
      return Y.memoizedState = r, [r, t];
    }
    return [Y.memoizedState, t];
  }
  return e = e === bh ? typeof t == "function" ? t() : t : n !== void 0 ? n(t) : t, Y.memoizedState = e, e = Y.queue = { last: null, dispatch: null }, e = e.dispatch = n1.bind(null, Bt, e), [Y.memoizedState, e];
}
function mf(e, t) {
  if (Bt = En(), Y = ma(), t = t === void 0 ? null : t, Y !== null) {
    var n = Y.memoizedState;
    if (n !== null && t !== null) {
      var r = n[1];
      e: if (r === null) r = !1;
      else {
        for (var o = 0; o < r.length && o < t.length; o++) if (!t1(t[o], r[o])) {
          r = !1;
          break e;
        }
        r = !0;
      }
      if (r) return n[0];
    }
  }
  return e = e(), Y.memoizedState = [e, t], e;
}
function n1(e, t, n) {
  if (25 <= yi) throw Error(D(301));
  if (e === Bt) if (Hl = !0, e = { action: n, next: null }, rn === null && (rn = /* @__PURE__ */ new Map()), n = rn.get(t), n === void 0) rn.set(t, e);
  else {
    for (t = n; t.next !== null; ) t = t.next;
    t.next = e;
  }
}
function r1() {
  throw Error(D(394));
}
function Vo() {
}
var yf = { readContext: function(e) {
  return e._currentValue;
}, useContext: function(e) {
  return En(), e._currentValue;
}, useMemo: mf, useReducer: hf, useRef: function(e) {
  Bt = En(), Y = ma();
  var t = Y.memoizedState;
  return t === null ? (e = { current: e }, Y.memoizedState = e) : t;
}, useState: function(e) {
  return hf(bh, e);
}, useInsertionEffect: Vo, useLayoutEffect: function() {
}, useCallback: function(e, t) {
  return mf(function() {
    return e;
  }, t);
}, useImperativeHandle: Vo, useEffect: Vo, useDebugValue: Vo, useDeferredValue: function(e) {
  return En(), e;
}, useTransition: function() {
  return En(), [!1, r1];
}, useId: function() {
  var e = ha.treeContext, t = e.overflow;
  e = e.id, e = (e & ~(1 << 32 - dl(e) - 1)).toString(32) + t;
  var n = hl;
  if (n === null) throw Error(D(404));
  return t = mo++, e = ":" + n.idPrefix + "R" + e, 0 < t && (e += "H" + t.toString(32)), e + ":";
}, useMutableSource: function(e, t) {
  return En(), t(e._source);
}, useSyncExternalStore: function(e, t, n) {
  if (n === void 0) throw Error(D(407));
  return n();
} }, hl = null, es = wh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentDispatcher;
function o1(e) {
  return console.error(e), null;
}
function Or() {
}
function l1(e, t, n, r, o, l, i, s, u) {
  var a = [], d = /* @__PURE__ */ new Set();
  return t = { destination: null, responseState: t, progressiveChunkSize: r === void 0 ? 12800 : r, status: 0, fatalError: null, nextSegmentId: 0, allPendingTasks: 0, pendingRootTasks: 0, completedRootSegment: null, abortableTasks: d, pingedTasks: a, clientRenderedBoundaries: [], completedBoundaries: [], partialBoundaries: [], onError: o === void 0 ? o1 : o, onAllReady: l === void 0 ? Or : l, onShellReady: i === void 0 ? Or : i, onShellError: s === void 0 ? Or : s, onFatalError: u === void 0 ? Or : u }, n = Ql(t, 0, null, n, !1, !1), n.parentFlushed = !0, e = ga(t, e, null, n, d, Lh, null, Xv), a.push(e), t;
}
function ga(e, t, n, r, o, l, i, s) {
  e.allPendingTasks++, n === null ? e.pendingRootTasks++ : n.pendingTasks++;
  var u = { node: t, ping: function() {
    var a = e.pingedTasks;
    a.push(u), a.length === 1 && Bh(e);
  }, blockedBoundary: n, blockedSegment: r, abortSet: o, legacyContext: l, context: i, treeContext: s };
  return o.add(u), u;
}
function Ql(e, t, n, r, o, l) {
  return { status: 0, id: -1, index: t, parentFlushed: !1, chunks: [], children: [], formatContext: r, boundary: n, lastPushedText: o, textEmbedded: l };
}
function yo(e, t) {
  if (e = e.onError(t), e != null && typeof e != "string") throw Error('onError returned something with a type other than "string". onError should return a string and may return null or undefined but must not return anything else. It received something of type "' + typeof e + '" instead');
  return e;
}
function Yl(e, t) {
  var n = e.onShellError;
  n(t), n = e.onFatalError, n(t), e.destination !== null ? (e.status = 2, kh(e.destination, t)) : (e.status = 1, e.fatalError = t);
}
function gf(e, t, n, r, o) {
  for (Bt = {}, ha = t, mo = 0, e = n(r, o); Hl; ) Hl = !1, mo = 0, yi += 1, Y = null, e = n(r, o);
  return ya(), e;
}
function vf(e, t, n, r) {
  var o = n.render(), l = r.childContextTypes;
  if (l != null) {
    var i = t.legacyContext;
    if (typeof n.getChildContext != "function") r = i;
    else {
      n = n.getChildContext();
      for (var s in n) if (!(s in l)) throw Error(D(108, nu(r) || "Unknown", s));
      r = Kr({}, i, n);
    }
    t.legacyContext = r, Je(e, t, o), t.legacyContext = i;
  } else Je(e, t, o);
}
function wf(e, t) {
  if (e && e.defaultProps) {
    t = Kr({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function ou(e, t, n, r, o) {
  if (typeof n == "function") if (n.prototype && n.prototype.isReactComponent) {
    o = cf(n, t.legacyContext);
    var l = n.contextType;
    l = new n(r, typeof l == "object" && l !== null ? l._currentValue : o), df(l, n, r, o), vf(e, t, l, n);
  } else {
    l = cf(n, t.legacyContext), o = gf(e, t, n, r, l);
    var i = mo !== 0;
    if (typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0) df(o, n, r, l), vf(e, t, o, n);
    else if (i) {
      r = t.treeContext, t.treeContext = ru(r, 1, 0);
      try {
        Je(e, t, o);
      } finally {
        t.treeContext = r;
      }
    } else Je(e, t, o);
  }
  else if (typeof n == "string") {
    switch (o = t.blockedSegment, l = G0(o.chunks, n, r, e.responseState, o.formatContext), o.lastPushedText = !1, i = o.formatContext, o.formatContext = V0(i, n, r), lu(e, t, l), o.formatContext = i, n) {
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
        o.chunks.push(X0, b(n), Z0);
    }
    o.lastPushedText = !1;
  } else {
    switch (n) {
      case Kv:
      case Yv:
      case $h:
      case Th:
      case _h:
        Je(e, t, r.children);
        return;
      case zh:
        Je(e, t, r.children);
        return;
      case Qv:
        throw Error(D(343));
      case jh:
        e: {
          n = t.blockedBoundary, o = t.blockedSegment, l = r.fallback, r = r.children, i = /* @__PURE__ */ new Set();
          var s = { id: null, rootSegmentID: -1, parentFlushed: !1, pendingTasks: 0, forceClientRender: !1, completedSegments: [], byteSize: 0, fallbackAbortableTasks: i, errorDigest: null }, u = Ql(e, o.chunks.length, s, o.formatContext, !1, !1);
          o.children.push(u), o.lastPushedText = !1;
          var a = Ql(e, 0, null, o.formatContext, !1, !1);
          a.parentFlushed = !0, t.blockedBoundary = s, t.blockedSegment = a;
          try {
            if (lu(
              e,
              t,
              r
            ), a.lastPushedText && a.textEmbedded && a.chunks.push(da), a.status = 1, Kl(s, a), s.pendingTasks === 0) break e;
          } catch (d) {
            a.status = 4, s.forceClientRender = !0, s.errorDigest = yo(e, d);
          } finally {
            t.blockedBoundary = n, t.blockedSegment = o;
          }
          t = ga(e, l, n, u, i, t.legacyContext, t.context, t.treeContext), e.pingedTasks.push(t);
        }
        return;
    }
    if (typeof n == "object" && n !== null) switch (n.$$typeof) {
      case Rh:
        if (r = gf(e, t, n.render, r, o), mo !== 0) {
          n = t.treeContext, t.treeContext = ru(n, 1, 0);
          try {
            Je(e, t, r);
          } finally {
            t.treeContext = n;
          }
        } else Je(e, t, r);
        return;
      case Ih:
        n = n.type, r = wf(n, r), ou(e, t, n, r, o);
        return;
      case Nh:
        if (o = r.children, n = n._context, r = r.value, l = n._currentValue, n._currentValue = r, i = Pn, Pn = r = { parent: i, depth: i === null ? 0 : i.depth + 1, context: n, parentValue: l, value: r }, t.context = r, Je(e, t, o), e = Pn, e === null) throw Error(D(403));
        r = e.parentValue, e.context._currentValue = r === Gv ? e.context._defaultValue : r, e = Pn = e.parent, t.context = e;
        return;
      case Ph:
        r = r.children, r = r(n._currentValue), Je(e, t, r);
        return;
      case pa:
        o = n._init, n = o(n._payload), r = wf(n, r), ou(e, t, n, r, void 0);
        return;
    }
    throw Error(D(
      130,
      n == null ? n : typeof n,
      ""
    ));
  }
}
function Je(e, t, n) {
  if (t.node = n, typeof n == "object" && n !== null) {
    switch (n.$$typeof) {
      case Hv:
        ou(e, t, n.type, n.props, n.ref);
        return;
      case Eh:
        throw Error(D(257));
      case pa:
        var r = n._init;
        n = r(n._payload), Je(e, t, n);
        return;
    }
    if (tu(n)) {
      xf(e, t, n);
      return;
    }
    if (n === null || typeof n != "object" ? r = null : (r = af && n[af] || n["@@iterator"], r = typeof r == "function" ? r : null), r && (r = r.call(n))) {
      if (n = r.next(), !n.done) {
        var o = [];
        do
          o.push(n.value), n = r.next();
        while (!n.done);
        xf(e, t, o);
      }
      return;
    }
    throw e = Object.prototype.toString.call(n), Error(D(31, e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e));
  }
  typeof n == "string" ? (r = t.blockedSegment, r.lastPushedText = tf(t.blockedSegment.chunks, n, e.responseState, r.lastPushedText)) : typeof n == "number" && (r = t.blockedSegment, r.lastPushedText = tf(t.blockedSegment.chunks, "" + n, e.responseState, r.lastPushedText));
}
function xf(e, t, n) {
  for (var r = n.length, o = 0; o < r; o++) {
    var l = t.treeContext;
    t.treeContext = ru(l, r, o);
    try {
      lu(e, t, n[o]);
    } finally {
      t.treeContext = l;
    }
  }
}
function lu(e, t, n) {
  var r = t.blockedSegment.formatContext, o = t.legacyContext, l = t.context;
  try {
    return Je(e, t, n);
  } catch (u) {
    if (ya(), typeof u == "object" && u !== null && typeof u.then == "function") {
      n = u;
      var i = t.blockedSegment, s = Ql(e, i.chunks.length, null, i.formatContext, i.lastPushedText, !0);
      i.children.push(s), i.lastPushedText = !1, e = ga(e, t.node, t.blockedBoundary, s, t.abortSet, t.legacyContext, t.context, t.treeContext).ping, n.then(e, e), t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, Wl(l);
    } else throw t.blockedSegment.formatContext = r, t.legacyContext = o, t.context = l, Wl(l), u;
  }
}
function i1(e) {
  var t = e.blockedBoundary;
  e = e.blockedSegment, e.status = 3, Uh(this, t, e);
}
function Ah(e, t, n) {
  var r = e.blockedBoundary;
  e.blockedSegment.status = 3, r === null ? (t.allPendingTasks--, t.status !== 2 && (t.status = 2, t.destination !== null && t.destination.close())) : (r.pendingTasks--, r.forceClientRender || (r.forceClientRender = !0, e = n === void 0 ? Error(D(432)) : n, r.errorDigest = t.onError(e), r.parentFlushed && t.clientRenderedBoundaries.push(r)), r.fallbackAbortableTasks.forEach(function(o) {
    return Ah(o, t, n);
  }), r.fallbackAbortableTasks.clear(), t.allPendingTasks--, t.allPendingTasks === 0 && (r = t.onAllReady, r()));
}
function Kl(e, t) {
  if (t.chunks.length === 0 && t.children.length === 1 && t.children[0].boundary === null) {
    var n = t.children[0];
    n.id = t.id, n.parentFlushed = !0, n.status === 1 && Kl(e, n);
  } else e.completedSegments.push(t);
}
function Uh(e, t, n) {
  if (t === null) {
    if (n.parentFlushed) {
      if (e.completedRootSegment !== null) throw Error(D(389));
      e.completedRootSegment = n;
    }
    e.pendingRootTasks--, e.pendingRootTasks === 0 && (e.onShellError = Or, t = e.onShellReady, t());
  } else t.pendingTasks--, t.forceClientRender || (t.pendingTasks === 0 ? (n.parentFlushed && n.status === 1 && Kl(t, n), t.parentFlushed && e.completedBoundaries.push(t), t.fallbackAbortableTasks.forEach(i1, e), t.fallbackAbortableTasks.clear()) : n.parentFlushed && n.status === 1 && (Kl(t, n), t.completedSegments.length === 1 && t.parentFlushed && e.partialBoundaries.push(t)));
  e.allPendingTasks--, e.allPendingTasks === 0 && (e = e.onAllReady, e());
}
function Bh(e) {
  if (e.status !== 2) {
    var t = Pn, n = es.current;
    es.current = yf;
    var r = hl;
    hl = e.responseState;
    try {
      var o = e.pingedTasks, l;
      for (l = 0; l < o.length; l++) {
        var i = o[l], s = e, u = i.blockedSegment;
        if (u.status === 0) {
          Wl(i.context);
          try {
            Je(s, i, i.node), u.lastPushedText && u.textEmbedded && u.chunks.push(da), i.abortSet.delete(i), u.status = 1, Uh(s, i.blockedBoundary, u);
          } catch (v) {
            if (ya(), typeof v == "object" && v !== null && typeof v.then == "function") {
              var a = i.ping;
              v.then(a, a);
            } else {
              i.abortSet.delete(i), u.status = 4;
              var d = i.blockedBoundary, p = v, m = yo(s, p);
              if (d === null ? Yl(s, p) : (d.pendingTasks--, d.forceClientRender || (d.forceClientRender = !0, d.errorDigest = m, d.parentFlushed && s.clientRenderedBoundaries.push(d))), s.allPendingTasks--, s.allPendingTasks === 0) {
                var g = s.onAllReady;
                g();
              }
            }
          } finally {
          }
        }
      }
      o.splice(0, l), e.destination !== null && va(e, e.destination);
    } catch (v) {
      yo(e, v), Yl(e, v);
    } finally {
      hl = r, es.current = n, n === yf && Wl(t);
    }
  }
}
function Wo(e, t, n) {
  switch (n.parentFlushed = !0, n.status) {
    case 0:
      var r = n.id = e.nextSegmentId++;
      return n.lastPushedText = !1, n.textEmbedded = !1, e = e.responseState, j(t, J0), j(t, e.placeholderPrefix), e = b(r.toString(16)), j(t, e), Z(t, q0);
    case 1:
      n.status = 2;
      var o = !0;
      r = n.chunks;
      var l = 0;
      n = n.children;
      for (var i = 0; i < n.length; i++) {
        for (o = n[i]; l < o.index; l++) j(t, r[l]);
        o = gi(e, t, o);
      }
      for (; l < r.length - 1; l++) j(t, r[l]);
      return l < r.length && (o = Z(t, r[l])), o;
    default:
      throw Error(D(390));
  }
}
function gi(e, t, n) {
  var r = n.boundary;
  if (r === null) return Wo(e, t, n);
  if (r.parentFlushed = !0, r.forceClientRender) r = r.errorDigest, Z(t, rv), j(t, lv), r && (j(t, sv), j(t, b(ve(r))), j(t, iv)), Z(t, uv), Wo(e, t, n);
  else if (0 < r.pendingTasks) {
    r.rootSegmentID = e.nextSegmentId++, 0 < r.completedSegments.length && e.partialBoundaries.push(r);
    var o = e.responseState, l = o.nextSuspenseID++;
    o = T(o.boundaryPrefix + l.toString(16)), r = r.id = o, uf(t, e.responseState, r), Wo(e, t, n);
  } else if (r.byteSize > e.progressiveChunkSize) r.rootSegmentID = e.nextSegmentId++, e.completedBoundaries.push(r), uf(t, e.responseState, r.id), Wo(e, t, n);
  else {
    if (Z(t, ev), n = r.completedSegments, n.length !== 1) throw Error(D(391));
    gi(e, t, n[0]);
  }
  return Z(t, ov);
}
function kf(e, t, n) {
  return Rv(t, e.responseState, n.formatContext, n.id), gi(e, t, n), jv(t, n.formatContext);
}
function Sf(e, t, n) {
  for (var r = n.completedSegments, o = 0; o < r.length; o++) Vh(e, t, n, r[o]);
  if (r.length = 0, e = e.responseState, r = n.id, n = n.rootSegmentID, j(t, e.startInlineScript), e.sentCompleteBoundaryFunction ? j(t, Ov) : (e.sentCompleteBoundaryFunction = !0, j(t, Fv)), r === null) throw Error(D(395));
  return n = b(n.toString(16)), j(t, r), j(t, Dv), j(t, e.segmentPrefix), j(t, n), Z(t, bv);
}
function Vh(e, t, n, r) {
  if (r.status === 2) return !0;
  var o = r.id;
  if (o === -1) {
    if ((r.id = n.rootSegmentID) === -1) throw Error(D(392));
    return kf(e, t, r);
  }
  return kf(e, t, r), e = e.responseState, j(t, e.startInlineScript), e.sentCompleteSegmentFunction ? j(t, Iv) : (e.sentCompleteSegmentFunction = !0, j(t, zv)), j(t, e.segmentPrefix), o = b(o.toString(16)), j(t, o), j(t, Lv), j(t, e.placeholderPrefix), j(t, o), Z(t, Mv);
}
function va(e, t) {
  Xe = new Uint8Array(512), Ze = 0;
  try {
    var n = e.completedRootSegment;
    if (n !== null && e.pendingRootTasks === 0) {
      gi(e, t, n), e.completedRootSegment = null;
      var r = e.responseState.bootstrapChunks;
      for (n = 0; n < r.length - 1; n++) j(t, r[n]);
      n < r.length && Z(t, r[n]);
    }
    var o = e.clientRenderedBoundaries, l;
    for (l = 0; l < o.length; l++) {
      var i = o[l];
      r = t;
      var s = e.responseState, u = i.id, a = i.errorDigest, d = i.errorMessage, p = i.errorComponentStack;
      if (j(r, s.startInlineScript), s.sentClientRenderFunction ? j(r, Uv) : (s.sentClientRenderFunction = !0, j(
        r,
        Av
      )), u === null) throw Error(D(395));
      j(r, u), j(r, Bv), (a || d || p) && (j(r, Ji), j(r, b(qi(a || "")))), (d || p) && (j(r, Ji), j(r, b(qi(d || "")))), p && (j(r, Ji), j(r, b(qi(p)))), Z(r, Vv);
    }
    o.splice(0, l);
    var m = e.completedBoundaries;
    for (l = 0; l < m.length; l++) Sf(e, t, m[l]);
    m.splice(0, l), Zc(t), Xe = new Uint8Array(512), Ze = 0;
    var g = e.partialBoundaries;
    for (l = 0; l < g.length; l++) {
      var v = g[l];
      e: {
        o = e, i = t;
        var x = v.completedSegments;
        for (s = 0; s < x.length; s++) if (!Vh(
          o,
          i,
          v,
          x[s]
        )) {
          s++, x.splice(0, s);
          var k = !1;
          break e;
        }
        x.splice(0, s), k = !0;
      }
      if (!k) {
        e.destination = null, l++, g.splice(0, l);
        return;
      }
    }
    g.splice(0, l);
    var f = e.completedBoundaries;
    for (l = 0; l < f.length; l++) Sf(e, t, f[l]);
    f.splice(0, l);
  } finally {
    Zc(t), e.allPendingTasks === 0 && e.pingedTasks.length === 0 && e.clientRenderedBoundaries.length === 0 && e.completedBoundaries.length === 0 && t.close();
  }
}
function Cf(e, t) {
  try {
    var n = e.abortableTasks;
    n.forEach(function(r) {
      return Ah(r, e, t);
    }), n.clear(), e.destination !== null && va(e, e.destination);
  } catch (r) {
    yo(e, r), Yl(e, r);
  }
}
aa.renderToReadableStream = function(e, t) {
  return new Promise(function(n, r) {
    var o, l, i = new Promise(function(d, p) {
      l = d, o = p;
    }), s = l1(e, U0(t ? t.identifierPrefix : void 0, t ? t.nonce : void 0, t ? t.bootstrapScriptContent : void 0, t ? t.bootstrapScripts : void 0, t ? t.bootstrapModules : void 0), B0(t ? t.namespaceURI : void 0), t ? t.progressiveChunkSize : void 0, t ? t.onError : void 0, l, function() {
      var d = new ReadableStream({ type: "bytes", pull: function(p) {
        if (s.status === 1) s.status = 2, kh(p, s.fatalError);
        else if (s.status !== 2 && s.destination === null) {
          s.destination = p;
          try {
            va(s, p);
          } catch (m) {
            yo(s, m), Yl(s, m);
          }
        }
      }, cancel: function() {
        Cf(s);
      } }, { highWaterMark: 0 });
      d.allReady = i, n(d);
    }, function(d) {
      i.catch(function() {
      }), r(d);
    }, o);
    if (t && t.signal) {
      var u = t.signal, a = function() {
        Cf(s, u.reason), u.removeEventListener("abort", a);
      };
      u.addEventListener("abort", a);
    }
    Bh(s);
  });
};
aa.version = "18.3.1";
var vr, Wh;
vr = gr, Wh = aa;
vr.version;
var s1 = vr.renderToString;
vr.renderToStaticMarkup;
vr.renderToNodeStream;
vr.renderToStaticNodeStream;
Wh.renderToReadableStream;
var Hh = { exports: {} }, u1 = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED", a1 = u1, c1 = a1;
function Qh() {
}
function Yh() {
}
Yh.resetWarningCache = Qh;
var f1 = function() {
  function e(r, o, l, i, s, u) {
    if (u !== c1) {
      var a = new Error(
        "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
      );
      throw a.name = "Invariant Violation", a;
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
    checkPropTypes: Yh,
    resetWarningCache: Qh
  };
  return n.PropTypes = n, n;
};
Hh.exports = f1();
var d1 = Hh.exports;
const ht = /* @__PURE__ */ Mf(d1);
var p1 = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Kh(e, t) {
  return e(t = { exports: {} }, t.exports), t.exports;
}
var h1 = Kh(function(e) {
  (function(t) {
    var n = function(k, f, c) {
      if (!u(f) || d(f) || p(f) || m(f) || s(f)) return f;
      var h, w = 0, E = 0;
      if (a(f)) for (h = [], E = f.length; w < E; w++) h.push(n(k, f[w], c));
      else for (var C in h = {}, f) Object.prototype.hasOwnProperty.call(f, C) && (h[k(C, c)] = n(k, f[C], c));
      return h;
    }, r = function(k) {
      return g(k) ? k : (k = k.replace(/[\-_\s]+(.)?/g, function(f, c) {
        return c ? c.toUpperCase() : "";
      })).substr(0, 1).toLowerCase() + k.substr(1);
    }, o = function(k) {
      var f = r(k);
      return f.substr(0, 1).toUpperCase() + f.substr(1);
    }, l = function(k, f) {
      return function(c, h) {
        var w = (h = h || {}).separator || "_", E = h.split || /(?=[A-Z])/;
        return c.split(E).join(w);
      }(k, f).toLowerCase();
    }, i = Object.prototype.toString, s = function(k) {
      return typeof k == "function";
    }, u = function(k) {
      return k === Object(k);
    }, a = function(k) {
      return i.call(k) == "[object Array]";
    }, d = function(k) {
      return i.call(k) == "[object Date]";
    }, p = function(k) {
      return i.call(k) == "[object RegExp]";
    }, m = function(k) {
      return i.call(k) == "[object Boolean]";
    }, g = function(k) {
      return (k -= 0) == k;
    }, v = function(k, f) {
      var c = f && "process" in f ? f.process : f;
      return typeof c != "function" ? k : function(h, w) {
        return c(h, k, w);
      };
    }, x = { camelize: r, decamelize: l, pascalize: o, depascalize: l, camelizeKeys: function(k, f) {
      return n(v(r, f), k);
    }, decamelizeKeys: function(k, f) {
      return n(v(l, f), k, f);
    }, pascalizeKeys: function(k, f) {
      return n(v(o, f), k);
    }, depascalizeKeys: function() {
      return this.decamelizeKeys.apply(this, arguments);
    } };
    e.exports ? e.exports = x : t.humps = x;
  })(p1);
}).decamelize, m1 = function(e) {
  if (Array.isArray(e)) return e;
}, y1 = function(e, t) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) {
    var n = [], r = !0, o = !1, l = void 0;
    try {
      for (var i, s = e[Symbol.iterator](); !(r = (i = s.next()).done) && (n.push(i.value), !t || n.length !== t); r = !0) ;
    } catch (u) {
      o = !0, l = u;
    } finally {
      try {
        r || s.return == null || s.return();
      } finally {
        if (o) throw l;
      }
    }
    return n;
  }
}, Ef = function(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = new Array(t); n < t; n++) r[n] = e[n];
  return r;
}, g1 = function(e, t) {
  if (e) {
    if (typeof e == "string") return Ef(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ef(e, t) : void 0;
  }
}, v1 = function() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}, w1 = function(e, t) {
  return m1(e) || y1(e, t) || g1(e, t) || v1();
}, Gh = Kh(function(e) {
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
}), x1 = function(e, t) {
  if (e == null) return {};
  var n, r, o = {}, l = Object.keys(e);
  for (r = 0; r < l.length; r++) n = l[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
  return o;
}, Xh = function(e, t) {
  if (e == null) return {};
  var n, r, o = x1(e, t);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    for (r = 0; r < l.length; r++) n = l[r], t.indexOf(n) >= 0 || Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n]);
  }
  return o;
}, k1 = $.createContext(null);
function Zh(e) {
  var t = e.children, n = t === void 0 ? "" : t, r = Xh(e, ["children"]);
  return typeof n != "string" && (n = s1(n)), zt.createElement("template", Gh({}, r, { dangerouslySetInnerHTML: { __html: n } }));
}
function Jh(e) {
  var t = e.root, n = e.children;
  return Qp.createPortal(n === void 0 ? null : n, t);
}
function S1(e) {
  var t = $.forwardRef(function(n, r) {
    var o, l, i = n.mode, s = i === void 0 ? "open" : i, u = n.delegatesFocus, a = u !== void 0 && u, d = n.styleSheets, p = d === void 0 ? [] : d, m = n.ssr, g = m !== void 0 && m, v = n.children, x = Xh(n, ["mode", "delegatesFocus", "styleSheets", "ssr", "children"]), k = (l = $.useRef((o = r) && o.current), $.useEffect(function() {
      o && (o.current = l.current);
    }, [o]), l), f = $.useState(null), c = w1(f, 2), h = c[0], w = c[1], E = "node_".concat(s).concat(a);
    return $.useLayoutEffect(function() {
      if (k.current) try {
        if (typeof r == "function" && r(k.current), g) {
          var C = k.current.shadowRoot;
          return void w(C);
        }
        var _ = k.current.attachShadow({ mode: s, delegatesFocus: a });
        p.length > 0 && (_.adoptedStyleSheets = p), w(_);
      } catch (P) {
        (function(A) {
          var I = A.error, q = A.styleSheets, le = A.root;
          switch (I.name) {
            case "NotSupportedError":
              q.length > 0 && (le.adoptedStyleSheets = q);
              break;
            default:
              throw I;
          }
        })({ error: P, styleSheets: p, root: h });
      }
    }, [r, k, p]), zt.createElement(zt.Fragment, null, zt.createElement(e.tag, Gh({ key: E, ref: k }, x), (h || g) && zt.createElement(k1.Provider, { value: h }, g ? zt.createElement(Zh, { shadowroot: s, shadowrootmode: s }, e.render({ root: h, ssr: g, children: v })) : zt.createElement(Jh, { root: h }, e.render({ root: h, ssr: g, children: v })))));
  });
  return t.propTypes = { mode: ht.oneOf(["open", "closed"]), delegatesFocus: ht.bool, styleSheets: ht.arrayOf(ht.instanceOf(globalThis.CSSStyleSheet)), ssr: ht.bool, children: ht.node }, t;
}
Zh.propTypes = { children: ht.oneOfType([ht.string, ht.node]) }, Jh.propTypes = { root: ht.object.isRequired, children: ht.node };
var ts = /* @__PURE__ */ new Map();
function C1() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "core", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : function(r) {
    return r.children;
  };
  return new Proxy(e, { get: function(r, o) {
    var l = h1(o, { separator: "-" }), i = "".concat(t, "-").concat(l);
    return ts.has(i) || ts.set(i, S1({ tag: l, render: n })), ts.get(i);
  } });
}
var E1 = C1();
var _1 = {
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
const $1 = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(), G = (e, t) => {
  const n = $.forwardRef(
    ({
      color: r = "currentColor",
      size: o = 24,
      strokeWidth: l = 2,
      absoluteStrokeWidth: i,
      className: s = "",
      children: u,
      ...a
    }, d) => $.createElement(
      "svg",
      {
        ref: d,
        ..._1,
        width: o,
        height: o,
        stroke: r,
        strokeWidth: i ? Number(l) * 24 / Number(o) : l,
        className: ["lucide", `lucide-${$1(e)}`, s].join(" "),
        ...a
      },
      [
        ...t.map(([p, m]) => $.createElement(p, m)),
        ...Array.isArray(u) ? u : [u]
      ]
    )
  );
  return n.displayName = `${e}`, n;
};
const qh = G("AlertCircle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
const T1 = G("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
const N1 = G("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
const P1 = G("Bot", [
  ["path", { d: "M12 8V4H8", key: "hb8ula" }],
  ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
  ["path", { d: "M2 14h2", key: "vft8re" }],
  ["path", { d: "M20 14h2", key: "4cs60a" }],
  ["path", { d: "M15 13v2", key: "1xurst" }],
  ["path", { d: "M9 13v2", key: "rq6x2g" }]
]);
const R1 = G("CheckCheck", [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
]);
const j1 = G("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
const ns = G("Circle", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
]);
const z1 = G("Mail", [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
]);
const I1 = G("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const em = G("MessageCircle", [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
]);
const L1 = G("MessageSquare", [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
]);
const M1 = G("MicOff", [
  ["line", { x1: "2", x2: "22", y1: "2", y2: "22", key: "a6p6uj" }],
  ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", key: "80xlxr" }],
  ["path", { d: "M5 10v2a7 7 0 0 0 12 5", key: "p2k8kg" }],
  ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
  ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const F1 = G("Mic", [
  ["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", key: "131961" }],
  ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
  ["line", { x1: "12", x2: "12", y1: "19", y2: "22", key: "x3vr5v" }]
]);
const O1 = G("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
const D1 = G("MoreVertical", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
]);
const b1 = G("Paperclip", [
  [
    "path",
    {
      d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48",
      key: "1u3ebp"
    }
  ]
]);
const _f = G("Pause", [
  ["rect", { width: "4", height: "16", x: "6", y: "4", key: "iffhe4" }],
  ["rect", { width: "4", height: "16", x: "14", y: "4", key: "sjin7j" }]
]);
const $f = G("Play", [
  ["polygon", { points: "5 3 19 12 5 21 5 3", key: "191637" }]
]);
const A1 = G("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
const U1 = G("Power", [
  ["path", { d: "M12 2v10", key: "mnfbl" }],
  ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
]);
const B1 = G("Send", [
  ["path", { d: "m22 2-7 20-4-9-9-4Z", key: "1q3vgg" }],
  ["path", { d: "M22 2 11 13", key: "nzbqef" }]
]);
const V1 = G("Smile", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
]);
const W1 = G("Square", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]
]);
const H1 = G("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const Q1 = G("User", [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
]);
const wa = G("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), tm = "https://api.ticketdesk.ai", Y1 = `${tm}/v1/public/upload`, K1 = "https://ticketdesk.ai/sounds/pop-up-off.mp3", Tf = 10 * 1024 * 1024, nm = 2147483e3;
function G1(e) {
  const t = (e || "").trim().split("_");
  return t.length !== 2 || !t[0] || !t[1] ? null : { roomId: t[0], chatbotId: t[1] };
}
const xa = (e) => ({
  sessionId: `ti_${e}_session_id`,
  clientId: `ti_${e}_client_id`
}), rm = (e) => e === "top-right" || e === "top-left", om = (e) => e === "bottom-left" || e === "top-left", X1 = (e) => `${rm(e) ? "top-6" : "bottom-6"} ${om(e) ? "left-6" : "right-6"}`, Z1 = (e) => `${rm(e) ? "top-24" : "bottom-24"} ${om(e) ? "left-6" : "right-6"}`;
function J1({
  isOpen: e,
  onClick: t,
  config: n,
  unreadCount: r
}) {
  const o = e ? "Close chat" : r > 0 ? `Open chat, ${r} unread` : "Open chat";
  return /* @__PURE__ */ y.jsxs(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-label": o,
      "aria-expanded": e,
      title: o,
      style: { backgroundColor: n.color, zIndex: nm },
      className: `fixed ${X1(n.position)} p-4 text-white shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-black/20 ${n.shape === "square" ? "rounded-lg" : "rounded-full"}`,
      children: [
        e ? /* @__PURE__ */ y.jsx(wa, { className: "h-6 w-6" }) : /* @__PURE__ */ y.jsx(em, { className: "h-6 w-6" }),
        !e && r > 0 && /* @__PURE__ */ y.jsx("span", { className: "absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs font-semibold flex items-center justify-center ring-2 ring-white", children: r > 9 ? "9+" : r })
      ]
    }
  );
}
const Nf = (e, t) => {
  try {
    localStorage.setItem(e, t);
  } catch (n) {
    console.warn("[Ticketdesk AI] Failed to save to localStorage:", n);
  }
}, Gl = (e) => {
  try {
    return localStorage.getItem(e);
  } catch (t) {
    return console.warn("[Ticketdesk AI] Failed to read from localStorage:", t), null;
  }
}, Pf = () => "m_" + crypto.randomUUID(), q1 = (e) => e.charAt(0).toUpperCase() + e.slice(1), ew = (e) => {
  const t = e.map(q1);
  return t.length <= 1 ? t.join("") : `${t.slice(0, -1).join(", ")} and ${t.at(-1)}`;
}, Ho = (() => {
  try {
    return new Intl.RelativeTimeFormat(void 0, { numeric: "auto" });
  } catch {
    return null;
  }
})(), tw = (e) => {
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
      return Ho ? Ho.format(l, r) : `${Math.abs(l)} ${r}${Math.abs(l) === 1 ? "" : "s"} ago`;
    }
  return Ho ? Ho.format(0, "second") : "just now";
}, nw = (e) => new Intl.DateTimeFormat(void 0, {
  hour: "numeric",
  minute: "2-digit"
}).format(new Date(e));
function lm(e, t, n) {
  $.useEffect(() => {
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
function rw({
  onClose: e,
  onToggleMaximize: t,
  isMaximized: n,
  isConnected: r,
  chatState: o,
  currentView: l,
  onBackToChat: i,
  onStartNewChat: s,
  onEndChat: u,
  onViewRecentChats: a,
  config: d
}) {
  const [p, m] = $.useState(!1), g = $.useRef(null), v = $.useCallback(() => m(!1), []);
  lm(g, p, v);
  const x = o.operators?.length > 0, k = r ? x ? { text: "Online", dot: "bg-green-400" } : o.lastActive ? {
    text: `Last seen ${tw(o.lastActive)}`,
    dot: "bg-gray-300"
  } : { text: "Offline", dot: "bg-gray-300" } : { text: "Connecting...", dot: "bg-yellow-300" }, f = (c, h, w) => /* @__PURE__ */ y.jsxs(
    "button",
    {
      type: "button",
      role: "menuitem",
      onClick: () => {
        w(), v();
      },
      className: "w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 flex items-center gap-2",
      children: [
        c,
        h
      ]
    }
  );
  return /* @__PURE__ */ y.jsx(
    "div",
    {
      style: { backgroundColor: d.color },
      className: "p-6 rounded-t-lg text-white",
      children: /* @__PURE__ */ y.jsxs("div", { className: "flex justify-between items-center gap-2", children: [
        /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          l !== "chat" && /* @__PURE__ */ y.jsx(
            "button",
            {
              type: "button",
              onClick: i,
              "aria-label": "Back to chat",
              className: "p-1 hover:bg-white/10 rounded-full transition-colors",
              children: /* @__PURE__ */ y.jsx(T1, { className: "h-5 w-5" })
            }
          ),
          /* @__PURE__ */ y.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ y.jsx("h3", { className: "font-semibold text-lg truncate", children: l === "recent-chats" ? "Recent chats" : d.name }),
            l === "chat" && /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
              /* @__PURE__ */ y.jsx("div", { className: `w-2 h-2 rounded-full ${k.dot}` }),
              /* @__PURE__ */ y.jsx("p", { className: "text-sm opacity-90", "aria-live": "polite", children: k.text })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ y.jsxs("div", { className: "relative", ref: g, children: [
            /* @__PURE__ */ y.jsx(
              "button",
              {
                type: "button",
                onClick: () => m(!p),
                "aria-label": "Chat options",
                "aria-haspopup": "menu",
                "aria-expanded": p,
                className: "p-2 hover:bg-white/10 rounded-full transition-colors",
                children: /* @__PURE__ */ y.jsx(D1, { className: "h-4 w-4" })
              }
            ),
            p && /* @__PURE__ */ y.jsxs(
              "div",
              {
                role: "menu",
                className: "absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg py-2 min-w-48 z-50",
                children: [
                  f(/* @__PURE__ */ y.jsx(A1, { className: "h-4 w-4" }), "Start new chat", s),
                  f(/* @__PURE__ */ y.jsx(U1, { className: "h-4 w-4" }), "End chat", u),
                  f(
                    /* @__PURE__ */ y.jsx(L1, { className: "h-4 w-4" }),
                    "View recent chats",
                    a
                  ),
                  /* @__PURE__ */ y.jsx("hr", { className: "my-1" }),
                  f(
                    n ? /* @__PURE__ */ y.jsx(O1, { className: "h-4 w-4" }) : /* @__PURE__ */ y.jsx(I1, { className: "h-4 w-4" }),
                    n ? "Minimize" : "Maximize",
                    t
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ y.jsx(
            "button",
            {
              type: "button",
              onClick: e,
              "aria-label": "Close chat",
              className: "p-2 hover:bg-white/10 rounded-full transition-colors",
              children: /* @__PURE__ */ y.jsx(wa, { className: "h-4 w-4" })
            }
          )
        ] })
      ] })
    }
  );
}
function ow({
  status: e,
  timestamp: t,
  align: n = "end",
  onRetry: r
}) {
  const o = e === "sent" ? /* @__PURE__ */ y.jsx(j1, { className: "w-3 h-3 text-gray-500" }) : e === "read" ? /* @__PURE__ */ y.jsx(R1, { className: "w-3 h-3 text-blue-500" }) : e === "failed" ? /* @__PURE__ */ y.jsx(qh, { className: "w-3 h-3 text-red-500" }) : null;
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      className: `flex items-center gap-1 text-xs text-gray-500 ${n === "end" ? "justify-end" : "justify-start"}`,
      children: [
        t ? /* @__PURE__ */ y.jsx("span", { children: nw(t) }) : null,
        o,
        e === "failed" && r && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx("span", { className: "text-red-500", children: "Not sent" }),
          /* @__PURE__ */ y.jsx(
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
const lw = {
  name: { type: "text", autoComplete: "name", label: "Your name" },
  email: { type: "email", autoComplete: "email", label: "Your email" },
  phone: { type: "tel", autoComplete: "tel", label: "Your phone" }
};
function im({ onSubmit: e, config: t, fields: n }) {
  const r = n?.length ? n : t.fields || [], [o, l] = $.useState({}), i = (s) => {
    s.preventDefault();
    const u = {};
    for (const a of r) {
      const d = o[a]?.trim();
      d && (u[a] = d);
    }
    e(u);
  };
  return /* @__PURE__ */ y.jsx("div", { className: "py-2", children: /* @__PURE__ */ y.jsxs("form", { onSubmit: i, className: "flex flex-col gap-3 w-full", children: [
    r.map((s) => {
      const u = lw[s] ?? {
        type: "text",
        autoComplete: "off",
        label: `Your ${s}`
      };
      return /* @__PURE__ */ y.jsx(
        "input",
        {
          name: s,
          type: u.type,
          autoComplete: u.autoComplete,
          "aria-label": u.label,
          placeholder: u.label,
          value: o[s] ?? "",
          onChange: (a) => l((d) => ({ ...d, [s]: a.target.value })),
          className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50",
          style: { "--tw-ring-color": t.color },
          required: !0
        },
        s
      );
    }),
    /* @__PURE__ */ y.jsxs(
      "button",
      {
        type: "submit",
        className: "self-start px-3 py-2 text-sm bg-white text-black rounded-lg border border-gray-300 hover:opacity-90 transition-opacity flex items-center justify-center",
        children: [
          "Submit ",
          /* @__PURE__ */ y.jsx(N1, { className: "ml-2 h-4 w-4" })
        ]
      }
    )
  ] }) });
}
const iw = /(https?:\/\/[^\s<>"')]+[^\s<>"').,;:!?])/g;
function sw(e) {
  return e.split(iw).map(
    (t, n) => n % 2 === 1 ? /* @__PURE__ */ y.jsx(
      "a",
      {
        href: t,
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        className: "underline underline-offset-2 break-all",
        children: t
      },
      n
    ) : t
  );
}
function uw({
  messages: e,
  onFormSubmit: t,
  config: n,
  chatState: r,
  onSendMessage: o
}) {
  const l = $.useRef(null);
  $.useEffect(() => {
    l.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [e, r.isTyping]);
  const i = (u) => {
    o({
      from: "user",
      content: u.message || u.label,
      type: "text",
      timestamp: Date.now(),
      status: "sent"
    });
  }, s = (u) => {
    if (u.file?.url) {
      const a = u.file.type?.startsWith("image/"), d = u.file.type?.startsWith("audio/");
      return a ? /* @__PURE__ */ y.jsx("a", { href: u.file.url, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ y.jsx(
        "img",
        {
          src: u.file.url,
          alt: u.file.name || "Image",
          loading: "lazy",
          className: "max-w-full w-64 rounded-lg"
        }
      ) }) : d ? /* @__PURE__ */ y.jsxs("audio", { controls: !0, preload: "metadata", className: "max-w-[240px]", children: [
        /* @__PURE__ */ y.jsx("source", { src: u.file.url, type: u.file.type }),
        /* @__PURE__ */ y.jsx("a", { href: u.file.url, children: "Download audio" })
      ] }) : /* @__PURE__ */ y.jsx(
        "a",
        {
          href: u.file.url,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-blue-600 hover:text-blue-800 underline break-all",
          download: !0,
          children: u.file.name || "Download file"
        }
      );
    }
    return u.type === "form" ? /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
      /* @__PURE__ */ y.jsx("span", { children: u.content }),
      /* @__PURE__ */ y.jsx(
        im,
        {
          onSubmit: t,
          config: n,
          fields: u.fields
        }
      )
    ] }) : sw(u.content || "");
  };
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      className: "flex-1 overflow-y-auto p-6 space-y-4",
      role: "log",
      "aria-live": "polite",
      "aria-relevant": "additions",
      children: [
        !!n.suggestions?.length && /* @__PURE__ */ y.jsx("div", { className: "flex flex-wrap gap-2", children: n.suggestions.map((u, a) => /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            className: "rounded-full border bg-white px-3 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-100",
            onClick: () => i(u),
            children: u.label
          },
          a
        )) }),
        e.map((u, a) => {
          const d = u.from === "user", p = u.type === "text" || u.type === "form";
          return /* @__PURE__ */ y.jsx(
            "div",
            {
              className: `flex ${d ? "justify-end" : "justify-start"}`,
              children: /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1 max-w-[85%] min-w-0", children: [
                /* @__PURE__ */ y.jsx(
                  "div",
                  {
                    className: `rounded-2xl whitespace-pre-wrap break-words ${p ? d ? "p-4 bg-gray-100 text-gray-800 rounded-br-sm" : "p-4 text-white rounded-bl-sm" : ""}`,
                    style: !d && p ? { backgroundColor: n.color } : void 0,
                    children: s(u)
                  }
                ),
                /* @__PURE__ */ y.jsx("div", { className: "px-2", children: /* @__PURE__ */ y.jsx(
                  ow,
                  {
                    status: d ? u.status : void 0,
                    timestamp: u.timestamp,
                    align: d ? "end" : "start",
                    onRetry: u.status === "failed" ? () => o(u) : void 0
                  }
                ) })
              ] })
            },
            u.id || a
          );
        }),
        r.isTyping && /* @__PURE__ */ y.jsxs(
          "div",
          {
            className: "inline-flex items-center gap-1 text-white px-3 py-2 rounded-full",
            style: { backgroundColor: n.color },
            "aria-label": "Typing",
            children: [
              /* @__PURE__ */ y.jsx(ns, { className: "size-2 animate-bounce [animation-delay:-0.2s] stroke-none fill-current" }),
              /* @__PURE__ */ y.jsx(ns, { className: "size-2 animate-bounce [animation-delay:-0.1s] stroke-none fill-current" }),
              /* @__PURE__ */ y.jsx(ns, { className: "size-2 animate-bounce stroke-none fill-current" })
            ]
          }
        ),
        /* @__PURE__ */ y.jsx("div", { ref: l })
      ]
    }
  );
}
const aw = [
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
function cw({ onEmojiSelect: e, onClose: t }) {
  return /* @__PURE__ */ y.jsx("div", { className: "absolute bottom-full left-0 mb-2 bg-white border rounded-lg shadow-lg p-3 w-64 max-h-48 overflow-y-auto z-50", children: /* @__PURE__ */ y.jsx("div", { className: "grid grid-cols-8 gap-1", children: aw.map((n, r) => /* @__PURE__ */ y.jsx(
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
const sm = [
  { mime: "audio/webm;codecs=opus", ext: "webm" },
  { mime: "audio/webm", ext: "webm" },
  { mime: "audio/mp4", ext: "m4a" },
  { mime: "audio/ogg;codecs=opus", ext: "ogg" }
], fw = () => typeof MediaRecorder < "u" && MediaRecorder.isTypeSupported ? sm.find((e) => MediaRecorder.isTypeSupported(e.mime)) : void 0;
function dw({ onAudioRecorded: e, config: t }) {
  const [n, r] = $.useState(!1), [o, l] = $.useState(!1), [i, s] = $.useState(0), [u, a] = $.useState(null), [d, p] = $.useState(!1), [m, g] = $.useState(null), v = $.useRef(null), x = $.useRef([]), k = $.useRef(null), f = $.useRef(null), c = $.useRef(null), h = $.useRef(sm[0]);
  $.useEffect(() => () => {
    k.current && clearInterval(k.current), c.current && c.current.getTracks().forEach((L) => L.stop()), f.current?.pause();
  }, []);
  const w = async () => {
    try {
      const L = await navigator.mediaDevices.getUserMedia({ audio: !0 });
      return c.current = L, g(!0), !0;
    } catch (L) {
      return console.warn("[Ticketdesk AI] Microphone permission denied:", L), g(!1), !1;
    }
  }, E = async () => {
    if (!(!await w() || !c.current))
      try {
        x.current = [];
        const Ne = fw(), Pe = Ne ? new MediaRecorder(c.current, { mimeType: Ne.mime }) : new MediaRecorder(c.current);
        h.current = Ne ?? {
          mime: Pe.mimeType || "audio/webm",
          ext: "webm"
        }, v.current = Pe, Pe.ondataavailable = (ie) => {
          ie.data.size > 0 && x.current.push(ie.data);
        }, Pe.onstop = () => {
          const ie = new Blob(x.current, {
            type: h.current.mime
          });
          a(ie), c.current && (c.current.getTracks().forEach((Oe) => Oe.stop()), c.current = null);
        }, Pe.start(100), r(!0), s(0), k.current = setInterval(() => {
          s((ie) => ie + 1);
        }, 1e3);
      } catch (Ne) {
        console.warn("[Ticketdesk AI] Could not start recording:", Ne);
      }
  }, C = () => {
    v.current && v.current.state === "recording" && (v.current.pause(), l(!0), k.current && clearInterval(k.current));
  }, _ = () => {
    v.current && v.current.state === "paused" && (v.current.resume(), l(!1), k.current = setInterval(() => {
      s((L) => L + 1);
    }, 1e3));
  }, P = () => {
    v.current && v.current.state !== "inactive" && (v.current.stop(), r(!1), l(!1), k.current && clearInterval(k.current));
  }, A = () => {
    if (u && !d) {
      const L = URL.createObjectURL(u);
      f.current = new Audio(L), f.current.onended = () => {
        p(!1), URL.revokeObjectURL(L);
      }, f.current.play(), p(!0);
    } else f.current && d && (f.current.pause(), p(!1));
  }, I = () => {
    if (u) {
      const { mime: L, ext: Ne } = h.current, Pe = new File([u], `recording-${Date.now()}.${Ne}`, {
        type: L.split(";")[0]
      });
      e(Pe), a(null), s(0), p(!1);
    }
  }, q = () => {
    n && P(), a(null), s(0), p(!1), c.current && (c.current.getTracks().forEach((L) => L.stop()), c.current = null);
  }, le = (L) => {
    const Ne = Math.floor(L / 60), Pe = L % 60;
    return `${Ne}:${Pe.toString().padStart(2, "0")}`;
  };
  return typeof MediaRecorder > "u" || !navigator.mediaDevices?.getUserMedia ? null : m === !1 ? /* @__PURE__ */ y.jsx(
    "button",
    {
      type: "button",
      onClick: async () => {
        await w() && (c.current?.getTracks().forEach((L) => L.stop()), c.current = null);
      },
      "aria-label": "Microphone access denied. Click to retry.",
      className: "p-2 text-gray-400 hover:text-gray-600 transition-colors",
      title: "Microphone access denied. Click to retry.",
      children: /* @__PURE__ */ y.jsx(M1, { className: "h-5 w-5" })
    }
  ) : n || u ? /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-2", children: [
    n && /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ y.jsx("div", { className: "w-2 h-2 bg-red-500 rounded-full animate-pulse" }),
      /* @__PURE__ */ y.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: le(i) })
    ] }),
    u && /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ y.jsx(
        "button",
        {
          type: "button",
          onClick: A,
          className: "p-1 text-gray-600 hover:text-gray-800 transition-colors",
          title: d ? "Pause" : "Play",
          children: d ? /* @__PURE__ */ y.jsx(_f, { className: "h-4 w-4" }) : /* @__PURE__ */ y.jsx($f, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ y.jsx("span", { className: "text-xs text-gray-600 min-w-[32px]", children: le(i) })
    ] }),
    /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
      n && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: o ? _ : C,
            className: "p-1 text-gray-600 hover:text-gray-800 transition-colors",
            title: o ? "Resume" : "Pause",
            children: o ? /* @__PURE__ */ y.jsx($f, { className: "h-4 w-4" }) : /* @__PURE__ */ y.jsx(_f, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: P,
            className: "p-1 text-red-600 hover:text-red-800 transition-colors",
            title: "Stop recording",
            children: /* @__PURE__ */ y.jsx(W1, { className: "h-4 w-4" })
          }
        )
      ] }),
      u && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: I,
            style: { backgroundColor: t.color },
            className: "px-2 py-1 text-white text-xs rounded hover:opacity-90 transition-opacity",
            title: "Send audio",
            children: "Send"
          }
        ),
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: q,
            className: "p-1 text-gray-600 hover:text-red-600 transition-colors",
            title: "Delete recording",
            children: /* @__PURE__ */ y.jsx(H1, { className: "h-4 w-4" })
          }
        )
      ] })
    ] })
  ] }) : /* @__PURE__ */ y.jsx(
    "button",
    {
      type: "button",
      onClick: E,
      "aria-label": "Record a voice message",
      className: "p-2 text-gray-500 hover:text-gray-700 transition-colors",
      title: "Record audio message",
      children: /* @__PURE__ */ y.jsx(F1, { className: "h-5 w-5" })
    }
  );
}
const pw = "image/*,audio/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.csv,.tsv,.xlsm", hw = (e) => e.startsWith("audio/") ? "audio" : e.startsWith("image/") ? "image" : "file";
function mw({
  chatbotId: e,
  sessionId: t,
  config: n,
  onSendMessage: r,
  onError: o
}) {
  const [l, i] = $.useState(""), [s, u] = $.useState(!1), [a, d] = $.useState(!1), p = $.useRef(null), m = $.useRef(null), g = $.useRef(null), v = $.useCallback(() => u(!1), []);
  lm(g, s, v);
  const x = typeof window < "u" ? window.location.hostname : "", k = (C) => {
    C.preventDefault();
    const _ = l.trim();
    _ && (r({
      from: "user",
      content: _,
      type: "text",
      timestamp: Date.now(),
      status: "sent"
    }), i(""));
  }, f = (C) => {
    i((_) => _ + C), m.current?.focus();
  }, c = async (C) => {
    const _ = new URLSearchParams({
      session_id: t ?? "",
      chatbot_id: e
    }), P = new FormData();
    P.append("file", C);
    const A = await fetch(`${Y1}?${_}`, {
      method: "POST",
      body: P
    }), I = await A.json().catch(() => ({}));
    if (!A.ok)
      throw new Error(I.message || `Upload failed (${A.status})`);
    return I;
  }, h = async (C) => {
    if (!t) {
      o("Chat is still connecting. Please try again in a moment.");
      return;
    }
    if (C.size > Tf) {
      o(
        `"${C.name}" is too large. Files must be under ${Tf / 1024 / 1024} MB.`
      );
      return;
    }
    d(!0);
    try {
      const _ = await c(C);
      r({
        from: "user",
        content: C.name,
        type: hw(C.type),
        timestamp: Date.now(),
        status: "sent",
        file: _
      });
    } catch (_) {
      o(
        `File upload failed: ${_ instanceof Error ? _.message : String(_)}`
      );
    } finally {
      d(!1), p.current && (p.current.value = "");
    }
  }, w = (C) => {
    const _ = C.target.files?.[0];
    _ && h(_);
  }, E = (C) => {
    const P = Array.from(C.clipboardData?.items ?? []).find(
      (A) => A.kind === "file"
    )?.getAsFile();
    P && (C.preventDefault(), h(P));
  };
  return /* @__PURE__ */ y.jsxs("div", { className: "border-t bg-white rounded-b-lg", children: [
    /* @__PURE__ */ y.jsx("form", { onSubmit: k, className: "p-4 pb-2 relative", children: /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ y.jsx(
        "input",
        {
          ref: m,
          type: "text",
          value: l,
          onChange: (C) => i(C.target.value),
          placeholder: "Send a message...",
          "aria-label": "Message",
          maxLength: 5e3,
          className: "flex-1 min-w-0 p-3 border rounded-full focus:outline-none focus:ring-2 focus:ring-opacity-50",
          style: { "--tw-ring-color": n.color },
          onPaste: E,
          disabled: a
        }
      ),
      /* @__PURE__ */ y.jsx(
        "button",
        {
          type: "submit",
          "aria-label": "Send message",
          style: { backgroundColor: n.color },
          className: "p-3 text-white rounded-full hover:opacity-90 transition-opacity disabled:opacity-50",
          disabled: !l.trim() || a,
          children: /* @__PURE__ */ y.jsx(B1, { className: "h-5 w-5" })
        }
      )
    ] }) }),
    /* @__PURE__ */ y.jsxs("div", { className: "px-4 pb-1 flex items-center justify-between gap-2 relative", children: [
      /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", ref: g, children: [
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: () => p.current?.click(),
            disabled: a,
            className: "p-2 text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50",
            "aria-label": "Attach a file",
            title: "Attach a file",
            children: /* @__PURE__ */ y.jsx(b1, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ y.jsx(dw, { onAudioRecorded: h, config: n }),
        /* @__PURE__ */ y.jsx(
          "button",
          {
            type: "button",
            onClick: () => u(!s),
            className: "p-2 text-gray-500 hover:text-gray-700 transition-colors rounded-full",
            "aria-label": "Insert emoji",
            "aria-expanded": s,
            title: "Insert emoji",
            children: /* @__PURE__ */ y.jsx(V1, { className: "h-4 w-4" })
          }
        ),
        s && /* @__PURE__ */ y.jsx(cw, { onEmojiSelect: f, onClose: v }),
        a && /* @__PURE__ */ y.jsx("span", { className: "text-sm text-gray-700", "aria-live": "polite", children: "Uploading..." })
      ] }),
      /* @__PURE__ */ y.jsx("div", { className: "flex-1 flex justify-end", children: /* @__PURE__ */ y.jsxs(
        "a",
        {
          href: `https://ticketdesk.ai/?utm_source=chat-widget&utm_medium=${encodeURIComponent(x)}&utm_campaign=powered-by`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-xs text-gray-500",
          children: [
            "Powered by",
            " ",
            /* @__PURE__ */ y.jsx("span", { className: "font-semibold text-gray-700 hover:text-gray-800 transition-colors", children: "Ticketdesk AI" })
          ]
        }
      ) }),
      /* @__PURE__ */ y.jsx(
        "input",
        {
          type: "file",
          ref: p,
          onChange: w,
          className: "hidden",
          accept: pw
        }
      )
    ] })
  ] });
}
const yw = (e) => {
  const t = new Date(e), n = (Date.now() - t.getTime()) / (1e3 * 60 * 60);
  return n < 24 ? t.toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  }) : n < 24 * 7 ? t.toLocaleDateString(void 0, { weekday: "short" }) : t.toLocaleDateString(void 0, { month: "short", day: "numeric" });
}, gw = {
  open: { label: "Open", className: "text-green-700 bg-green-100" },
  unresolved: { label: "Open", className: "text-green-700 bg-green-100" },
  pending: { label: "Pending", className: "text-yellow-700 bg-yellow-100" },
  resolved: { label: "Resolved", className: "text-gray-600 bg-gray-100" }
};
function vw({
  sessions: e,
  currentSessionId: t,
  onLoadSession: n,
  config: r
}) {
  return e.length === 0 ? /* @__PURE__ */ y.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center text-gray-500", children: [
    /* @__PURE__ */ y.jsx(em, { className: "h-12 w-12 mb-4 opacity-50" }),
    /* @__PURE__ */ y.jsx("p", { children: "No recent chats found" })
  ] }) : /* @__PURE__ */ y.jsx("div", { className: "flex-1 overflow-y-auto divide-y", children: e.map((o) => {
    const l = o.last_message_from === "user", i = gw[o.state] ?? {
      label: o.state,
      className: "text-gray-600 bg-gray-100"
    }, s = o.session_id === t;
    return /* @__PURE__ */ y.jsxs(
      "button",
      {
        type: "button",
        onClick: () => n(o.session_id),
        "aria-current": s || void 0,
        className: `w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${s ? "bg-gray-50" : ""}`,
        children: [
          /* @__PURE__ */ y.jsx("div", { className: "flex-shrink-0", children: l ? /* @__PURE__ */ y.jsx(Q1, { className: "h-8 w-8 text-gray-400" }) : /* @__PURE__ */ y.jsx(P1, { className: "h-8 w-8", style: { color: r.color } }) }),
          /* @__PURE__ */ y.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ y.jsxs("div", { className: "flex justify-start items-center gap-3 mb-1", children: [
              /* @__PURE__ */ y.jsx("span", { className: "font-medium truncate", children: l ? "You" : r.name }),
              /* @__PURE__ */ y.jsx("span", { className: "text-xs text-gray-500 flex-shrink-0", children: yw(o.last_message_at || o.updated_at) })
            ] }),
            /* @__PURE__ */ y.jsx("p", { className: "text-sm text-gray-600 truncate", children: o.last_message || "No messages yet" })
          ] }),
          /* @__PURE__ */ y.jsx(
            "span",
            {
              className: `px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${i.className}`,
              children: i.label
            }
          )
        ]
      },
      o.session_id
    );
  }) });
}
function ww({ onFormSubmit: e, config: t }) {
  const [n, r] = $.useState(!1);
  return /* @__PURE__ */ y.jsx("div", { className: "px-6 py-3 bg-yellow-50 border-t border-yellow-200", children: n ? /* @__PURE__ */ y.jsx(
    im,
    {
      config: t,
      fields: ["email"],
      onSubmit: (o) => {
        e(o), r(!1);
      }
    }
  ) : /* @__PURE__ */ y.jsxs(
    "button",
    {
      type: "button",
      className: "w-full flex items-center gap-2 text-left text-yellow-800 hover:text-yellow-900 transition-colors",
      onClick: () => r(!0),
      children: [
        /* @__PURE__ */ y.jsx(z1, { className: "h-4 w-4 text-yellow-600" }),
        /* @__PURE__ */ y.jsxs("span", { className: "text-sm flex-1", children: [
          /* @__PURE__ */ y.jsx("span", { className: "text-blue-600", children: "Add your email" }),
          " to get notified when we reply"
        ] })
      ]
    }
  ) });
}
function xw({
  chatbotId: e,
  isOpen: t,
  isMaximized: n,
  isConnected: r,
  config: o,
  messages: l,
  sessions: i,
  chatState: s,
  sessionId: u,
  selectedSession: a,
  onStartNewChat: d,
  onEndChat: p,
  onLoadSession: m,
  onGetRecentChats: g,
  onUpdateProfile: v,
  errorMessage: x,
  setErrorMessage: k,
  onClose: f,
  onToggleMaximize: c,
  onSendMessage: h
}) {
  const [w, E] = $.useState(
    "chat"
  );
  if (!t) return null;
  const C = n ? "fixed inset-4 w-auto h-auto max-w-none max-h-none min-h-0" : `fixed ${Z1(o.position)} w-[400px] max-w-[calc(100vw-3rem)] h-[75vh] max-h-[800px] min-h-[400px]`, _ = () => {
    E("recent-chats"), g();
  }, P = (L) => {
    m(L), E("chat");
  }, A = () => {
    d(), E("chat");
  }, I = (L) => {
    v(L), E("chat");
  }, le = o.fields?.includes("email") && a && !a.email && !l.some((L) => L.type === "form") && l.filter((L) => L.from === "user").length > 1;
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": o.name,
      style: { zIndex: nm },
      className: `${C} bg-white rounded-lg shadow-2xl flex flex-col animate-slide-up`,
      children: [
        /* @__PURE__ */ y.jsx(
          rw,
          {
            onClose: f,
            onToggleMaximize: c,
            isMaximized: n,
            isConnected: r,
            chatState: s,
            currentView: w,
            onBackToChat: () => E("chat"),
            onStartNewChat: A,
            onEndChat: p,
            onViewRecentChats: _,
            config: o
          }
        ),
        w === "chat" && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(
            uw,
            {
              messages: l,
              onFormSubmit: I,
              config: o,
              chatState: s,
              onSendMessage: h
            }
          ),
          le && /* @__PURE__ */ y.jsx(ww, { config: o, onFormSubmit: I }),
          x && /* @__PURE__ */ y.jsxs(
            "div",
            {
              role: "alert",
              className: "px-6 py-3 bg-red-100 text-sm border-t border-red-200 text-red-800 flex items-center gap-2 text-left",
              children: [
                /* @__PURE__ */ y.jsx(qh, { className: "h-4 w-4 flex-shrink-0 text-red-600" }),
                /* @__PURE__ */ y.jsx("span", { className: "flex-1", children: x }),
                /* @__PURE__ */ y.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => k(null),
                    "aria-label": "Dismiss",
                    className: "p-1 rounded hover:bg-red-200 transition-colors",
                    children: /* @__PURE__ */ y.jsx(wa, { className: "h-4 w-4" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ y.jsx(
            mw,
            {
              chatbotId: e,
              sessionId: u,
              config: o,
              onSendMessage: h,
              onError: k
            }
          )
        ] }),
        w === "recent-chats" && /* @__PURE__ */ y.jsx(
          vw,
          {
            sessions: i,
            currentSessionId: u,
            onLoadSession: P,
            config: o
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
var um = class extends Event {
  constructor(t, n) {
    super("error", n);
    O(this, "message");
    O(this, "error");
    this.message = t.message, this.error = t;
  }
}, am = class extends Event {
  constructor(t = 1e3, n = "", r) {
    super("close", r);
    O(this, "code");
    O(this, "reason");
    O(this, "wasClean", !0);
    this.code = t, this.reason = n;
  }
};
const rs = {
  Event,
  ErrorEvent: um,
  CloseEvent: am
};
function kw(e, t) {
  if (!e) throw new Error(t);
}
function Sw(e) {
  return new e.constructor(e.type, e);
}
function Cw(e) {
  return "data" in e ? new MessageEvent(e.type, e) : "code" in e || "reason" in e ? new am(e.code || 1999, e.reason || "unknown reason", e) : "error" in e ? new um(e.error, e) : new Event(e.type, e);
}
const Ew = typeof process < "u" && typeof process.versions?.node < "u", _w = typeof navigator < "u" && navigator.product === "ReactNative", Qo = Ew || _w ? Cw : Sw, wn = {
  maxReconnectionDelay: 1e4,
  minReconnectionDelay: 3e3,
  minUptime: 5e3,
  reconnectionDelayGrowFactor: 1.3,
  connectionTimeout: 4e3,
  maxRetries: Number.POSITIVE_INFINITY,
  maxEnqueuedMessages: Number.POSITIVE_INFINITY
};
let Rf = !1;
function $w() {
}
var Tw = class Kt extends EventTarget {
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
      const { minUptime: r = wn.minUptime } = this._options;
      clearTimeout(this._connectTimeout), this._uptimeTimeout = setTimeout(() => this._acceptOpen(), r), kw(this._ws, "WebSocket is not defined"), this._ws.binaryType = this._binaryType, this._messageQueue.forEach((o) => {
        this._ws?.send(o);
      }), this._messageQueue = [], this.onopen && this.onopen(n), this.dispatchEvent(Qo(n));
    });
    O(this, "_handleMessage", (n) => {
      this._debug("message event"), this.onmessage && this.onmessage(n), this.dispatchEvent(Qo(n));
    });
    O(this, "_handleError", (n) => {
      this._debug("error event", n.message), this._disconnect(void 0, n.message === "TIMEOUT" ? "timeout" : void 0), this.onerror && this.onerror(n), this._debug("exec error listeners"), this.dispatchEvent(Qo(n)), this._connect();
    });
    O(this, "_handleClose", (n) => {
      this._debug("close event"), this._clearTimeouts(), this._options.shouldReconnectOnClose && !this._options.shouldReconnectOnClose(n) && (this._shouldReconnect = !1), this._shouldReconnect && this._connect(), this.onclose && this.onclose(n), this.dispatchEvent(Qo(n));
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
    return Kt.CONNECTING;
  }
  get OPEN() {
    return Kt.OPEN;
  }
  get CLOSING() {
    return Kt.CLOSING;
  }
  get CLOSED() {
    return Kt.CLOSED;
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
    return this._closeCalled ? Kt.CLOSED : this._ws ? this._ws.readyState : this._options.startClosed ? Kt.CLOSED : Kt.CONNECTING;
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
    const { maxEnqueuedMessages: r = wn.maxEnqueuedMessages } = this._options;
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
      reconnectionDelayGrowFactor: n = wn.reconnectionDelayGrowFactor,
      minReconnectionDelay: r = wn.minReconnectionDelay,
      maxReconnectionDelay: o = wn.maxReconnectionDelay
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
      maxRetries: n = wn.maxRetries,
      connectionTimeout: r = wn.connectionTimeout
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
      !this._options.WebSocket && typeof WebSocket > "u" && !Rf && (console.error(`‼️ No WebSocket implementation available. You should define options.WebSocket. 

For example, if you're using node.js, run \`npm install ws\`, and then in your code:

import PartySocket from 'partysocket';
import WS from 'ws';

const partysocket = new PartySocket({
  host: "127.0.0.1:1999",
  room: "test-room",
  WebSocket: WS
});

`), Rf = !0);
      const i = this._options.WebSocket || WebSocket;
      this._debug("connect", {
        url: o,
        protocols: l
      }), this._ws = l ? new i(o, l) : new i(o), this._ws.binaryType = this._binaryType, this._connectLock = !1, this._addListeners(), this._connectTimeout = setTimeout(
        () => this._handleTimeout(),
        r
      );
    }).catch((o) => {
      this._connectLock = !1, this._handleError(new rs.ErrorEvent(Error(o.message), this));
    });
  }
  _handleTimeout() {
    this._debug("timeout event"), this._handleError(new rs.ErrorEvent(Error("TIMEOUT"), this));
  }
  _disconnect(n = 1e3, r) {
    if (this._clearTimeouts(), !!this._ws) {
      this._removeListeners();
      try {
        (this._ws.readyState === this.OPEN || this._ws.readyState === this.CONNECTING) && this._ws.close(n, r), this._handleClose(new rs.CloseEvent(n, r, this));
      } catch {
      }
    }
  }
  _acceptOpen() {
    this._debug("accept open"), this._retryCount = 0;
  }
  _removeListeners() {
    this._ws && (this._debug("removeListeners"), this._ws.removeEventListener("open", this._handleOpen), this._ws.removeEventListener("close", this._handleClose), this._ws.removeEventListener("message", this._handleMessage), this._ws.removeEventListener("error", this._handleError), this._ws.addEventListener("error", $w));
  }
  _addListeners() {
    this._ws && (this._debug("addListeners"), this._ws.addEventListener("open", this._handleOpen), this._ws.addEventListener("close", this._handleClose), this._ws.addEventListener("message", this._handleMessage), this._ws.addEventListener("error", this._handleError));
  }
  _clearTimeouts() {
    clearTimeout(this._connectTimeout), clearTimeout(this._uptimeTimeout);
  }
};
const Nw = (e) => e[1] !== null && e[1] !== void 0;
function Pw() {
  if (crypto?.randomUUID) return crypto.randomUUID();
  let e = Date.now(), t = performance?.now && performance.now() * 1e3 || 0;
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(n) {
    let r = Math.random() * 16;
    return e > 0 ? (r = (e + r) % 16 | 0, e = Math.floor(e / 16)) : (r = (t + r) % 16 | 0, t = Math.floor(t / 16)), (n === "x" ? r : r & 3 | 8).toString(16);
  });
}
function cm(e, t, n = {}) {
  const {
    host: r,
    path: o,
    protocol: l,
    room: i,
    party: s,
    basePath: u,
    prefix: a,
    query: d
  } = e;
  let p = r.replace(/^(http|https|ws|wss):\/\//, "");
  if (p.endsWith("/") && (p = p.slice(0, -1)), o?.startsWith("/"))
    throw new Error("path must not start with a slash");
  const m = s ?? "main", g = o ? `/${o}` : "", v = l || (p.startsWith("localhost:") || p.startsWith("127.0.0.1:") || p.startsWith("192.168.") || p.startsWith("10.") || p.startsWith("172.") && p.split(".")[1] >= "16" && p.split(".")[1] <= "31" || p.startsWith("[::ffff:7f00:1]:") ? t : `${t}s`), x = `${v}://${p}/${u || `${a || "parties"}/${m}/${i}`}${g}`, k = (c = {}) => `${x}?${new URLSearchParams([...Object.entries(n), ...Object.entries(c).filter(Nw)])}`, f = typeof d == "function" ? async () => k(await d()) : k(d);
  return {
    host: p,
    path: g,
    room: i,
    name: m,
    protocol: v,
    partyUrl: x,
    urlProvider: f
  };
}
var Rw = class extends Tw {
  constructor(t) {
    const n = jf(t);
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
    const n = jf({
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
    const { _pk: n, _pkurl: r, name: o, room: l, host: i, path: s, basePath: u } = t;
    this._pk = n, this._pkurl = r, this.name = o, this.room = l, this.host = i, this.path = s, this.basePath = u;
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
    const r = cm(t, "http"), o = typeof r.urlProvider == "string" ? r.urlProvider : await r.urlProvider();
    return (t.fetch ?? fetch)(o, n);
  }
};
function jf(e) {
  const {
    id: t,
    host: n,
    path: r,
    party: o,
    room: l,
    protocol: i,
    query: s,
    protocols: u,
    ...a
  } = e, d = t || Pw(), p = cm(e, "ws", { _pk: d });
  return {
    _pk: d,
    _pkurl: p.partyUrl,
    name: p.name,
    room: p.room,
    host: p.host,
    path: p.path,
    basePath: e.basePath,
    protocols: u,
    socketOptions: a,
    urlProvider: p.urlProvider
  };
}
const zf = /* @__PURE__ */ new Map();
function jw(e, t) {
  const n = `${t}_${e}`;
  let r = zf.get(n);
  return r || (r = new Rw({
    host: tm,
    prefix: "ws",
    party: "chatroom",
    room: e,
    query: {
      chatbot_id: t,
      session_id: Gl(xa(t).sessionId)
    }
  }), zf.set(n, r)), r;
}
const zw = {
  name: "Chat with us",
  color: "#3b82f6",
  shape: "round",
  position: "bottom-right",
  welcome_message: "Hi there!",
  fields: ["email"],
  suggestions: []
}, Iw = 1e4, Lw = 1e3;
function Mw({ roomId: e, chatbotId: t, isOpen: n }) {
  const r = jw(e, t), o = xa(t), [l, i] = $.useState(zw), [s, u] = $.useState(!0), [a, d] = $.useState(
    r.readyState === WebSocket.OPEN
  ), [p, m] = $.useState([]), [g, v] = $.useState(
    () => Gl(o.sessionId)
  ), [x, k] = $.useState(
    () => Gl(o.clientId)
  ), [f, c] = $.useState([]), [h, w] = $.useState(
    null
  ), [E, C] = $.useState(null), [_, P] = $.useState(0), [A, I] = $.useState({
    lastActive: void 0,
    isTyping: !1,
    operators: []
  }), q = $.useRef(l), le = $.useRef(g), L = $.useRef(x), Ne = $.useRef(h), Pe = $.useRef(n);
  q.current = l, le.current = g, L.current = x, Ne.current = h, Pe.current = n;
  const ie = $.useRef(null), Oe = $.useRef(null), N = $.useRef(null), z = $.useCallback(
    (V) => {
      r.send(JSON.stringify({ chatbot_id: t, ...V }));
    },
    [r, t]
  );
  $.useEffect(() => {
    n && P(0);
  }, [n]), $.useEffect(() => {
    const V = () => {
      Oe.current && (clearTimeout(Oe.current), Oe.current = null), I(
        (Ce) => Ce.isTyping ? { ...Ce, isTyping: !1 } : Ce
      );
    }, me = () => {
      N.current || (N.current = new Audio(K1), N.current.volume = 0.25), N.current.currentTime = 0, N.current.play().catch(() => {
      });
    }, Nt = (Ce) => {
      const { suggestions: kr, welcome_message: H } = q.current;
      return kr?.length || !H ? Ce : [
        {
          id: "welcome",
          from: "agent",
          content: H,
          type: "text",
          timestamp: Ce[0]?.timestamp ?? Date.now()
        },
        ...Ce
      ];
    }, xr = (Ce) => {
      const { type: kr, data: H, error: vi } = Ce ?? {};
      if (vi) {
        console.warn(`[Ticketdesk AI] ${vi}`), ie.current === "pending" && (ie.current = null), C(vi);
        return;
      }
      switch (kr) {
        case "session:connected":
          q.current = { ...q.current, ...H?.config }, i(q.current), u(!1), ie.current && ie.current !== "pending" && z({
            type: "session:join",
            session_id: ie.current,
            client_id: L.current
          });
          break;
        case "session:joined": {
          H.session_id && (ie.current = H.session_id, v(H.session_id), Nf(o.sessionId, H.session_id)), H.client_id && (k(H.client_id), Nf(o.clientId, H.client_id)), m(Nt(H.messages || [])), w(H.session ?? null), C(null), I((ye) => ({
            ...ye,
            ...H.last_active && { lastActive: H.last_active },
            ...H.operators && { operators: H.operators }
          }));
          break;
        }
        case "session:updated":
          H?.session_id && H.session_id === le.current && w(
            (ye) => ye && { ...ye, ...H.session }
          );
          break;
        case "session:list":
          c(H.sessions || []);
          break;
        case "message:typing":
          I((ye) => ({ ...ye, isTyping: !0 })), Oe.current && clearTimeout(Oe.current), Oe.current = setTimeout(V, Iw);
          break;
        case "message:recieved": {
          const ye = H?.message;
          if (!ye || H.session_id && le.current && H.session_id !== le.current)
            break;
          m(
            (Pt) => ye.id && Pt.some((dm) => dm.id === ye.id) ? Pt : [...Pt, ye]
          ), V(), ye.from !== "user" && (Pe.current || P((Pt) => Pt + 1), (!Pe.current || document.hidden || !document.hasFocus()) && me());
          break;
        }
        case "operator:list":
          H?.operators && I((ye) => ({ ...ye, operators: H.operators }));
          break;
        case "message:read":
          m(
            (ye) => ye.map(
              (Pt) => Pt.id === H.message_id ? { ...Pt, status: H.status } : Pt
            )
          );
          break;
      }
    }, An = (Ce) => {
      try {
        xr(JSON.parse(Ce.data));
      } catch (kr) {
        console.warn("[Ticketdesk AI] Invalid message from server", kr);
      }
    }, He = () => d(!0), Wt = () => d(!1);
    return r.addEventListener("message", An), r.addEventListener("open", He), r.addEventListener("close", Wt), () => {
      r.removeEventListener("message", An), r.removeEventListener("open", He), r.removeEventListener("close", Wt), Oe.current && clearTimeout(Oe.current);
    };
  }, [r, z, o.sessionId, o.clientId]);
  const F = $.useCallback(
    (V) => {
      const me = { ...V, id: V.id ?? Pf() }, Nt = (He) => m(
        (Wt) => Wt.some((Ce) => Ce.id === He.id) ? Wt.map((Ce) => Ce.id === He.id ? He : Ce) : [...Wt, He]
      ), xr = le.current;
      if (!xr || ie.current !== xr) {
        Nt({ ...me, status: "failed" }), C("Still connecting to chat. Please try again in a moment.");
        return;
      }
      if (r.readyState !== WebSocket.OPEN) {
        Nt({ ...me, status: "failed" }), C("Connection lost. Reconnecting...");
        return;
      }
      Nt({ ...me, status: "sent" }), z({
        type: "message:new",
        session_id: xr,
        client_id: L.current,
        message: { ...me, status: "sent" }
      });
      const An = (q.current.fields || []).filter(
        (He) => !Ne.current?.[He]
      );
      An.length && setTimeout(() => {
        m((He) => He.some((Wt) => Wt.type === "form") ? He : [
          ...He,
          {
            id: Pf(),
            from: "agent",
            content: `Please provide your ${ew(An)}.`,
            type: "form",
            fields: An,
            timestamp: Date.now()
          }
        ]);
      }, Lw);
    },
    [z, r]
  ), te = $.useCallback(
    (V) => {
      V && ie.current === V || !V && ie.current === "pending" || (ie.current = "pending", z({
        type: V ? "session:join" : "session:new",
        session_id: V,
        client_id: L.current
      }), V && v(V));
    },
    [z]
  ), ae = $.useCallback(() => {
    ie.current = "pending", m([]), z({ type: "session:new", client_id: L.current });
  }, [z]), bn = $.useCallback(() => {
    le.current && (z({
      type: "session:state",
      session_id: le.current,
      client_id: L.current,
      state: "resolved"
    }), w((V) => V && { ...V, state: "resolved" }));
  }, [z]), Tt = $.useCallback(() => {
    L.current && z({ type: "session:list", client_id: L.current });
  }, [z]), wr = $.useCallback(
    (V) => {
      L.current && le.current && z({
        type: "session:update",
        client_id: L.current,
        session_id: le.current,
        data: V
      }), w((me) => me && { ...me, ...V }), m(
        (me) => me.map((Nt) => Nt.type === "form" ? { ...Nt, type: "text" } : Nt)
      );
    },
    [z]
  );
  return {
    messages: p,
    sendMessage: F,
    startNewChat: ae,
    endCurrentChat: bn,
    getRecentChats: Tt,
    updateProfile: wr,
    loadSession: te,
    sessions: f,
    selectedSession: h,
    isConnected: a,
    errorMessage: E,
    setErrorMessage: C,
    chatState: A,
    isLoading: s,
    config: l,
    sessionId: g,
    clientId: x,
    unreadCount: _
  };
}
const Fw = '@keyframes slide-up{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}input{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}input::-moz-placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input::placeholder{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}input:disabled{cursor:not-allowed;--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.container{width:100%}@media (min-width: 640px){.container{max-width:640px}}@media (min-width: 768px){.container{max-width:768px}}@media (min-width: 1024px){.container{max-width:1024px}}@media (min-width: 1280px){.container{max-width:1280px}}@media (min-width: 1536px){.container{max-width:1536px}}.invisible{visibility:hidden}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-4{inset:1rem}.-right-1{right:-.25rem}.-top-1{top:-.25rem}.bottom-24{bottom:6rem}.bottom-6{bottom:1.5rem}.bottom-full{bottom:100%}.left-0{left:0}.left-6{left:1.5rem}.right-0{right:0}.right-6{right:1.5rem}.top-24{top:6rem}.top-6{top:1.5rem}.top-full{top:100%}.z-50{z-index:50}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-4{margin-bottom:1rem}.ml-1{margin-left:.25rem}.ml-2{margin-left:.5rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-2{width:.5rem;height:.5rem}.h-12{height:3rem}.h-2{height:.5rem}.h-3{height:.75rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-\\[75vh\\]{height:75vh}.h-auto{height:auto}.max-h-48{max-height:12rem}.max-h-\\[800px\\]{max-height:800px}.max-h-none{max-height:none}.min-h-0{min-height:0px}.min-h-\\[400px\\]{min-height:400px}.min-h-screen{min-height:100vh}.w-12{width:3rem}.w-2{width:.5rem}.w-3{width:.75rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-64{width:16rem}.w-8{width:2rem}.w-\\[400px\\]{width:400px}.w-auto{width:auto}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:12rem}.min-w-5{min-width:1.25rem}.min-w-\\[32px\\]{min-width:32px}.max-w-3xl{max-width:48rem}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[calc\\(100vw-3rem\\)\\]{max-width:calc(100vw - 3rem)}.max-w-full{max-width:100%}.max-w-none{max-width:none}.flex-1{flex:1 1 0%}.flex-shrink-0{flex-shrink:0}@keyframes bounce{0%,to{transform:translateY(-25%);animation-timing-function:cubic-bezier(.8,0,1,1)}50%{transform:none;animation-timing-function:cubic-bezier(0,0,.2,1)}}.animate-bounce{animation:bounce 1s infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}.animate-slide-up{animation:slide-up .3s ease-out}.list-inside{list-style-position:inside}.list-decimal{list-style-type:decimal}.grid-cols-8{grid-template-columns:repeat(8,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-2{gap:.5rem}.gap-3{gap:.75rem}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.self-start{align-self:flex-start}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-xl{border-radius:.75rem}.rounded-b-lg{border-bottom-right-radius:.5rem;border-bottom-left-radius:.5rem}.rounded-t-lg{border-top-left-radius:.5rem;border-top-right-radius:.5rem}.rounded-bl-sm{border-bottom-left-radius:.125rem}.rounded-br-sm{border-bottom-right-radius:.125rem}.border{border-width:1px}.border-t{border-top-width:1px}.border-gray-200{--tw-border-opacity: 1;border-color:rgb(229 231 235 / var(--tw-border-opacity, 1))}.border-gray-300{--tw-border-opacity: 1;border-color:rgb(209 213 219 / var(--tw-border-opacity, 1))}.border-red-200{--tw-border-opacity: 1;border-color:rgb(254 202 202 / var(--tw-border-opacity, 1))}.border-yellow-200{--tw-border-opacity: 1;border-color:rgb(254 240 138 / var(--tw-border-opacity, 1))}.bg-gray-100{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.bg-gray-200{--tw-bg-opacity: 1;background-color:rgb(229 231 235 / var(--tw-bg-opacity, 1))}.bg-gray-300{--tw-bg-opacity: 1;background-color:rgb(209 213 219 / var(--tw-bg-opacity, 1))}.bg-gray-50{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.bg-gray-900{--tw-bg-opacity: 1;background-color:rgb(17 24 39 / var(--tw-bg-opacity, 1))}.bg-green-100{--tw-bg-opacity: 1;background-color:rgb(220 252 231 / var(--tw-bg-opacity, 1))}.bg-green-400{--tw-bg-opacity: 1;background-color:rgb(74 222 128 / var(--tw-bg-opacity, 1))}.bg-red-100{--tw-bg-opacity: 1;background-color:rgb(254 226 226 / var(--tw-bg-opacity, 1))}.bg-red-500{--tw-bg-opacity: 1;background-color:rgb(239 68 68 / var(--tw-bg-opacity, 1))}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-yellow-100{--tw-bg-opacity: 1;background-color:rgb(254 249 195 / var(--tw-bg-opacity, 1))}.bg-yellow-300{--tw-bg-opacity: 1;background-color:rgb(253 224 71 / var(--tw-bg-opacity, 1))}.bg-yellow-50{--tw-bg-opacity: 1;background-color:rgb(254 252 232 / var(--tw-bg-opacity, 1))}.fill-current{fill:currentColor}.stroke-none{stroke:none}.p-1{padding:.25rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-4{padding:1rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.text-left{text-align:left}.text-center{text-align:center}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.capitalize{text-transform:capitalize}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-blue-500{--tw-text-opacity: 1;color:rgb(59 130 246 / var(--tw-text-opacity, 1))}.text-blue-600{--tw-text-opacity: 1;color:rgb(37 99 235 / var(--tw-text-opacity, 1))}.text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.text-gray-500{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.text-gray-600{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.text-gray-700{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.text-gray-800{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.text-green-300{--tw-text-opacity: 1;color:rgb(134 239 172 / var(--tw-text-opacity, 1))}.text-green-700{--tw-text-opacity: 1;color:rgb(21 128 61 / var(--tw-text-opacity, 1))}.text-red-500{--tw-text-opacity: 1;color:rgb(239 68 68 / var(--tw-text-opacity, 1))}.text-red-600{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.text-red-800{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.text-yellow-600{--tw-text-opacity: 1;color:rgb(202 138 4 / var(--tw-text-opacity, 1))}.text-yellow-700{--tw-text-opacity: 1;color:rgb(161 98 7 / var(--tw-text-opacity, 1))}.text-yellow-800{--tw-text-opacity: 1;color:rgb(133 77 14 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.underline-offset-2{text-underline-offset:2px}.opacity-50{opacity:.5}.opacity-90{opacity:.9}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-white{--tw-ring-opacity: 1;--tw-ring-color: rgb(255 255 255 / var(--tw-ring-opacity, 1))}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}.\\[animation-delay\\:-0\\.1s\\]{animation-delay:-.1s}.\\[animation-delay\\:-0\\.2s\\]{animation-delay:-.2s}.hover\\:scale-105:hover{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.hover\\:bg-gray-100:hover{--tw-bg-opacity: 1;background-color:rgb(243 244 246 / var(--tw-bg-opacity, 1))}.hover\\:bg-gray-50:hover{--tw-bg-opacity: 1;background-color:rgb(249 250 251 / var(--tw-bg-opacity, 1))}.hover\\:bg-red-200:hover{--tw-bg-opacity: 1;background-color:rgb(254 202 202 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}.hover\\:text-blue-700:hover{--tw-text-opacity: 1;color:rgb(29 78 216 / var(--tw-text-opacity, 1))}.hover\\:text-blue-800:hover{--tw-text-opacity: 1;color:rgb(30 64 175 / var(--tw-text-opacity, 1))}.hover\\:text-gray-600:hover{--tw-text-opacity: 1;color:rgb(75 85 99 / var(--tw-text-opacity, 1))}.hover\\:text-gray-700:hover{--tw-text-opacity: 1;color:rgb(55 65 81 / var(--tw-text-opacity, 1))}.hover\\:text-gray-800:hover{--tw-text-opacity: 1;color:rgb(31 41 55 / var(--tw-text-opacity, 1))}.hover\\:text-red-600:hover{--tw-text-opacity: 1;color:rgb(220 38 38 / var(--tw-text-opacity, 1))}.hover\\:text-red-800:hover{--tw-text-opacity: 1;color:rgb(153 27 27 / var(--tw-text-opacity, 1))}.hover\\:text-yellow-900:hover{--tw-text-opacity: 1;color:rgb(113 63 18 / var(--tw-text-opacity, 1))}.hover\\:opacity-90:hover{opacity:.9}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-opacity-50:focus{--tw-ring-opacity: .5}.focus-visible\\:ring-4:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-black\\/20:focus-visible{--tw-ring-color: rgb(0 0 0 / .2)}.disabled\\:opacity-50:disabled{opacity:.5}';
function Ow(e) {
  return e.replace(/:root\b/g, ":host").replaceAll("((-webkit-hyphens:none)) and ", "").replaceAll("(-webkit-hyphens: none) and ", "");
}
const Dw = `
  :host {
    all: initial;
    font-family: system-ui, -apple-system, BlinkMacSystemFont,
      "Segoe UI", Roboto, sans-serif;
    font-size: 14px;
    line-height: 1.5;
    color: #111;
    display: block;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }
`, bw = Dw + Ow(Fw);
function fm({ ticketdeskId: e }) {
  const t = G1(e);
  return t ? /* @__PURE__ */ y.jsx(Aw, { roomId: t.roomId, chatbotId: t.chatbotId }) : (console.warn(
    `[Ticketdesk AI] Invalid Ticketdesk ID "${e}". Copy it from Settings > Chatbots; it looks like "d-xxxxxx_s-xxxxxxxx".`
  ), null);
}
function Aw({
  roomId: e,
  chatbotId: t
}) {
  const [n, r] = $.useState(!1), [o, l] = $.useState(!1), i = Mw({ roomId: e, chatbotId: t, isOpen: n }), s = (u) => {
    u && i.loadSession(Gl(xa(t).sessionId)), r(u);
  };
  return i.isLoading ? null : /* @__PURE__ */ y.jsxs(E1.div, { style: { display: "block" }, children: [
    /* @__PURE__ */ y.jsx("style", { children: bw }),
    /* @__PURE__ */ y.jsx(
      J1,
      {
        isOpen: n,
        onClick: () => s(!n),
        config: i.config,
        unreadCount: i.unreadCount
      }
    ),
    /* @__PURE__ */ y.jsx(
      xw,
      {
        chatbotId: t,
        isOpen: n,
        isMaximized: o,
        isConnected: i.isConnected,
        config: i.config,
        chatState: i.chatState,
        messages: i.messages,
        sessions: i.sessions,
        sessionId: i.sessionId,
        selectedSession: i.selectedSession,
        onStartNewChat: i.startNewChat,
        onEndChat: i.endCurrentChat,
        onLoadSession: i.loadSession,
        onGetRecentChats: i.getRecentChats,
        onUpdateProfile: i.updateProfile,
        errorMessage: i.errorMessage,
        setErrorMessage: i.setErrorMessage,
        onClose: () => r(!1),
        onToggleMaximize: () => l(!o),
        onSendMessage: i.sendMessage
      }
    )
  ] });
}
const Uw = "ticketdesk-ai";
let Gt = null;
function If(e) {
  if (Gt !== e) return;
  const t = document.createElement("div");
  t.id = Uw, t.setAttribute("style", "color-scheme: light;"), document.body.appendChild(t), e.container = t, e.root = ea(t), e.root.render(/* @__PURE__ */ y.jsx(fm, { ticketdeskId: e.ticketdeskId }));
}
function Lf(e) {
  if (typeof document > "u") return { close: () => {
  } };
  if (Gt) {
    if (Gt.ticketdeskId === e) return Gt.handle;
    Gt.handle.close();
  }
  const t = {
    ticketdeskId: e,
    root: null,
    container: null,
    handle: {
      close: () => {
        t.root?.unmount(), t.container?.remove(), t.root = null, t.container = null, Gt === t && (Gt = null);
      }
    }
  };
  return Gt = t, document.body ? If(t) : document.addEventListener("DOMContentLoaded", () => If(t), {
    once: !0
  }), t.handle;
}
const Bw = "0.2.0";
function Vw() {
  window.ticketdesk?.initChatbot || (window.customElements && !customElements.get("ticketdesk-chatbot") && customElements.define(
    "ticketdesk-chatbot",
    Qg(fm, { props: { ticketdeskId: "string" } })
  ), window.ticketdesk = { initChatbot: Lf, version: Bw }, window.TICKETDESK_ID && Lf(window.TICKETDESK_ID));
}
typeof window < "u" && Vw();
export {
  Lf as initChatbot,
  Bw as version
};
