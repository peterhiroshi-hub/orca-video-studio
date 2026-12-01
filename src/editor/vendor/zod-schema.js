/* Bundled offline from IcestoneTech/video-studio-core@af9a1674c984e3dd8b6fb84794d6d5798359f022 (@ovs/workbench-ui) */
var E;
(function(t) {
  t.assertEqual = (s) => {
  };
  function e(s) {
  }
  t.assertIs = e;
  function a(s) {
    throw new Error();
  }
  t.assertNever = a, t.arrayToEnum = (s) => {
    const i = {};
    for (const r of s)
      i[r] = r;
    return i;
  }, t.getValidEnumValues = (s) => {
    const i = t.objectKeys(s).filter((o) => typeof s[s[o]] != "number"), r = {};
    for (const o of i)
      r[o] = s[o];
    return t.objectValues(r);
  }, t.objectValues = (s) => t.objectKeys(s).map(function(i) {
    return s[i];
  }), t.objectKeys = typeof Object.keys == "function" ? (s) => Object.keys(s) : (s) => {
    const i = [];
    for (const r in s)
      Object.prototype.hasOwnProperty.call(s, r) && i.push(r);
    return i;
  }, t.find = (s, i) => {
    for (const r of s)
      if (i(r))
        return r;
  }, t.isInteger = typeof Number.isInteger == "function" ? (s) => Number.isInteger(s) : (s) => typeof s == "number" && Number.isFinite(s) && Math.floor(s) === s;
  function n(s, i = " | ") {
    return s.map((r) => typeof r == "string" ? `'${r}'` : r).join(i);
  }
  t.joinValues = n, t.jsonStringifyReplacer = (s, i) => typeof i == "bigint" ? i.toString() : i;
})(E || (E = {}));
var ht;
(function(t) {
  t.mergeShapes = (e, a) => ({
    ...e,
    ...a
    // second overwrites first
  });
})(ht || (ht = {}));
const g = E.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), de = (t) => {
  switch (typeof t) {
    case "undefined":
      return g.undefined;
    case "string":
      return g.string;
    case "number":
      return Number.isNaN(t) ? g.nan : g.number;
    case "boolean":
      return g.boolean;
    case "function":
      return g.function;
    case "bigint":
      return g.bigint;
    case "symbol":
      return g.symbol;
    case "object":
      return Array.isArray(t) ? g.array : t === null ? g.null : t.then && typeof t.then == "function" && t.catch && typeof t.catch == "function" ? g.promise : typeof Map < "u" && t instanceof Map ? g.map : typeof Set < "u" && t instanceof Set ? g.set : typeof Date < "u" && t instanceof Date ? g.date : g.object;
    default:
      return g.unknown;
  }
}, l = E.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class re extends Error {
  get errors() {
    return this.issues;
  }
  constructor(e) {
    super(), this.issues = [], this.addIssue = (n) => {
      this.issues = [...this.issues, n];
    }, this.addIssues = (n = []) => {
      this.issues = [...this.issues, ...n];
    };
    const a = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, a) : this.__proto__ = a, this.name = "ZodError", this.issues = e;
  }
  format(e) {
    const a = e || function(i) {
      return i.message;
    }, n = { _errors: [] }, s = (i) => {
      for (const r of i.issues)
        if (r.code === "invalid_union")
          r.unionErrors.map(s);
        else if (r.code === "invalid_return_type")
          s(r.returnTypeError);
        else if (r.code === "invalid_arguments")
          s(r.argumentsError);
        else if (r.path.length === 0)
          n._errors.push(a(r));
        else {
          let o = n, c = 0;
          for (; c < r.path.length; ) {
            const u = r.path[c];
            c === r.path.length - 1 ? (o[u] = o[u] || { _errors: [] }, o[u]._errors.push(a(r))) : o[u] = o[u] || { _errors: [] }, o = o[u], c++;
          }
        }
    };
    return s(this), n;
  }
  static assert(e) {
    if (!(e instanceof re))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, E.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (a) => a.message) {
    const a = {}, n = [];
    for (const s of this.issues)
      if (s.path.length > 0) {
        const i = s.path[0];
        a[i] = a[i] || [], a[i].push(e(s));
      } else
        n.push(e(s));
    return { formErrors: n, fieldErrors: a };
  }
  get formErrors() {
    return this.flatten();
  }
}
re.create = (t) => new re(t);
const et = (t, e) => {
  let a;
  switch (t.code) {
    case l.invalid_type:
      t.received === g.undefined ? a = "Required" : a = `Expected ${t.expected}, received ${t.received}`;
      break;
    case l.invalid_literal:
      a = `Invalid literal value, expected ${JSON.stringify(t.expected, E.jsonStringifyReplacer)}`;
      break;
    case l.unrecognized_keys:
      a = `Unrecognized key(s) in object: ${E.joinValues(t.keys, ", ")}`;
      break;
    case l.invalid_union:
      a = "Invalid input";
      break;
    case l.invalid_union_discriminator:
      a = `Invalid discriminator value. Expected ${E.joinValues(t.options)}`;
      break;
    case l.invalid_enum_value:
      a = `Invalid enum value. Expected ${E.joinValues(t.options)}, received '${t.received}'`;
      break;
    case l.invalid_arguments:
      a = "Invalid function arguments";
      break;
    case l.invalid_return_type:
      a = "Invalid function return type";
      break;
    case l.invalid_date:
      a = "Invalid date";
      break;
    case l.invalid_string:
      typeof t.validation == "object" ? "includes" in t.validation ? (a = `Invalid input: must include "${t.validation.includes}"`, typeof t.validation.position == "number" && (a = `${a} at one or more positions greater than or equal to ${t.validation.position}`)) : "startsWith" in t.validation ? a = `Invalid input: must start with "${t.validation.startsWith}"` : "endsWith" in t.validation ? a = `Invalid input: must end with "${t.validation.endsWith}"` : E.assertNever(t.validation) : t.validation !== "regex" ? a = `Invalid ${t.validation}` : a = "Invalid";
      break;
    case l.too_small:
      t.type === "array" ? a = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "more than"} ${t.minimum} element(s)` : t.type === "string" ? a = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "over"} ${t.minimum} character(s)` : t.type === "number" ? a = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "bigint" ? a = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "date" ? a = `Date must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(t.minimum))}` : a = "Invalid input";
      break;
    case l.too_big:
      t.type === "array" ? a = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "less than"} ${t.maximum} element(s)` : t.type === "string" ? a = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "under"} ${t.maximum} character(s)` : t.type === "number" ? a = `Number must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "bigint" ? a = `BigInt must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "date" ? a = `Date must be ${t.exact ? "exactly" : t.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(t.maximum))}` : a = "Invalid input";
      break;
    case l.custom:
      a = "Invalid input";
      break;
    case l.invalid_intersection_types:
      a = "Intersection results could not be merged";
      break;
    case l.not_multiple_of:
      a = `Number must be a multiple of ${t.multipleOf}`;
      break;
    case l.not_finite:
      a = "Number must be finite";
      break;
    default:
      a = e.defaultError, E.assertNever(t);
  }
  return { message: a };
};
let oa = et;
function da() {
  return oa;
}
const ca = (t) => {
  const { data: e, path: a, errorMaps: n, issueData: s } = t, i = [...a, ...s.path || []], r = {
    ...s,
    path: i
  };
  if (s.message !== void 0)
    return {
      ...s,
      path: i,
      message: s.message
    };
  let o = "";
  const c = n.filter((u) => !!u).slice().reverse();
  for (const u of c)
    o = u(r, { data: e, defaultError: o }).message;
  return {
    ...s,
    path: i,
    message: o
  };
};
function h(t, e) {
  const a = da(), n = ca({
    issueData: e,
    data: t.data,
    path: t.path,
    errorMaps: [
      t.common.contextualErrorMap,
      // contextual error map is first priority
      t.schemaErrorMap,
      // then schema-bound map if available
      a,
      // then global override map
      a === et ? void 0 : et
      // then global default map
    ].filter((s) => !!s)
  });
  t.common.issues.push(n);
}
class K {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(e, a) {
    const n = [];
    for (const s of a) {
      if (s.status === "aborted")
        return S;
      s.status === "dirty" && e.dirty(), n.push(s.value);
    }
    return { status: e.value, value: n };
  }
  static async mergeObjectAsync(e, a) {
    const n = [];
    for (const s of a) {
      const i = await s.key, r = await s.value;
      n.push({
        key: i,
        value: r
      });
    }
    return K.mergeObjectSync(e, n);
  }
  static mergeObjectSync(e, a) {
    const n = {};
    for (const s of a) {
      const { key: i, value: r } = s;
      if (i.status === "aborted" || r.status === "aborted")
        return S;
      i.status === "dirty" && e.dirty(), r.status === "dirty" && e.dirty(), i.value !== "__proto__" && (typeof r.value < "u" || s.alwaysSet) && (n[i.value] = r.value);
    }
    return { status: e.value, value: n };
  }
}
const S = Object.freeze({
  status: "aborted"
}), we = (t) => ({ status: "dirty", value: t }), W = (t) => ({ status: "valid", value: t }), gt = (t) => t.status === "aborted", _t = (t) => t.status === "dirty", Se = (t) => t.status === "valid", je = (t) => typeof Promise < "u" && t instanceof Promise;
var k;
(function(t) {
  t.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, t.toString = (e) => typeof e == "string" ? e : e?.message;
})(k || (k = {}));
class te {
  constructor(e, a, n, s) {
    this._cachedPath = [], this.parent = e, this.data = a, this._path = n, this._key = s;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const vt = (t, e) => {
  if (Se(e))
    return { success: !0, data: e.value };
  if (!t.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const a = new re(t.common.issues);
      return this._error = a, this._error;
    }
  };
};
function A(t) {
  if (!t)
    return {};
  const { errorMap: e, invalid_type_error: a, required_error: n, description: s } = t;
  if (e && (a || n))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: s } : { errorMap: (r, o) => {
    const { message: c } = t;
    return r.code === "invalid_enum_value" ? { message: c ?? o.defaultError } : typeof o.data > "u" ? { message: c ?? n ?? o.defaultError } : r.code !== "invalid_type" ? { message: o.defaultError } : { message: c ?? a ?? o.defaultError };
  }, description: s };
}
class N {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return de(e.data);
  }
  _getOrReturnCtx(e, a) {
    return a || {
      common: e.parent.common,
      data: e.data,
      parsedType: de(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new K(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: de(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const a = this._parse(e);
    if (je(a))
      throw new Error("Synchronous parse encountered promise.");
    return a;
  }
  _parseAsync(e) {
    const a = this._parse(e);
    return Promise.resolve(a);
  }
  parse(e, a) {
    const n = this.safeParse(e, a);
    if (n.success)
      return n.data;
    throw n.error;
  }
  safeParse(e, a) {
    const n = {
      common: {
        issues: [],
        async: a?.async ?? !1,
        contextualErrorMap: a?.errorMap
      },
      path: a?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: de(e)
    }, s = this._parseSync({ data: e, path: n.path, parent: n });
    return vt(n, s);
  }
  "~validate"(e) {
    const a = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: de(e)
    };
    if (!this["~standard"].async)
      try {
        const n = this._parseSync({ data: e, path: [], parent: a });
        return Se(n) ? {
          value: n.value
        } : {
          issues: a.common.issues
        };
      } catch (n) {
        n?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = !0), a.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: e, path: [], parent: a }).then((n) => Se(n) ? {
      value: n.value
    } : {
      issues: a.common.issues
    });
  }
  async parseAsync(e, a) {
    const n = await this.safeParseAsync(e, a);
    if (n.success)
      return n.data;
    throw n.error;
  }
  async safeParseAsync(e, a) {
    const n = {
      common: {
        issues: [],
        contextualErrorMap: a?.errorMap,
        async: !0
      },
      path: a?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: de(e)
    }, s = this._parse({ data: e, path: n.path, parent: n }), i = await (je(s) ? s : Promise.resolve(s));
    return vt(n, i);
  }
  refine(e, a) {
    const n = (s) => typeof a == "string" || typeof a > "u" ? { message: a } : typeof a == "function" ? a(s) : a;
    return this._refinement((s, i) => {
      const r = e(s), o = () => i.addIssue({
        code: l.custom,
        ...n(s)
      });
      return typeof Promise < "u" && r instanceof Promise ? r.then((c) => c ? !0 : (o(), !1)) : r ? !0 : (o(), !1);
    });
  }
  refinement(e, a) {
    return this._refinement((n, s) => e(n) ? !0 : (s.addIssue(typeof a == "function" ? a(n, s) : a), !1));
  }
  _refinement(e) {
    return new pe({
      schema: this,
      typeName: T.ZodEffects,
      effect: { type: "refinement", refinement: e }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync, this._def = e, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (a) => this["~validate"](a)
    };
  }
  optional() {
    return se.create(this, this._def);
  }
  nullable() {
    return he.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ee.create(this);
  }
  promise() {
    return ze.create(this, this._def);
  }
  or(e) {
    return Ze.create([this, e], this._def);
  }
  and(e) {
    return Ue.create(this, e, this._def);
  }
  transform(e) {
    return new pe({
      ...A(this._def),
      schema: this,
      typeName: T.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const a = typeof e == "function" ? e : () => e;
    return new Ke({
      ...A(this._def),
      innerType: this,
      defaultValue: a,
      typeName: T.ZodDefault
    });
  }
  brand() {
    return new Vt({
      typeName: T.ZodBranded,
      type: this,
      ...A(this._def)
    });
  }
  catch(e) {
    const a = typeof e == "function" ? e : () => e;
    return new He({
      ...A(this._def),
      innerType: this,
      catchValue: a,
      typeName: T.ZodCatch
    });
  }
  describe(e) {
    const a = this.constructor;
    return new a({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return lt.create(this, e);
  }
  readonly() {
    return qe.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const ua = /^c[^\s-]{8,}$/i, la = /^[0-9a-z]+$/, ma = /^[0-9A-HJKMNP-TV-Z]{26}$/i, fa = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, pa = /^[a-z0-9_-]{21}$/i, ha = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, ga = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, _a = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, va = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Ye;
const ka = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, ya = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Ia = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, ba = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, xa = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Sa = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Ot = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Ta = new RegExp(`^${Ot}$`);
function $t(t) {
  let e = "[0-5]\\d";
  t.precision ? e = `${e}\\.\\d{${t.precision}}` : t.precision == null && (e = `${e}(\\.\\d+)?`);
  const a = t.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${a}`;
}
function Aa(t) {
  return new RegExp(`^${$t(t)}$`);
}
function Ra(t) {
  let e = `${Ot}T${$t(t)}`;
  const a = [];
  return a.push(t.local ? "Z?" : "Z"), t.offset && a.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${a.join("|")})`, new RegExp(`^${e}$`);
}
function Ca(t, e) {
  return !!((e === "v4" || !e) && ka.test(t) || (e === "v6" || !e) && Ia.test(t));
}
function Na(t, e) {
  if (!ha.test(t))
    return !1;
  try {
    const [a] = t.split(".");
    if (!a)
      return !1;
    const n = a.replace(/-/g, "+").replace(/_/g, "/").padEnd(a.length + (4 - a.length % 4) % 4, "="), s = JSON.parse(atob(n));
    return !(typeof s != "object" || s === null || "typ" in s && s?.typ !== "JWT" || !s.alg || e && s.alg !== e);
  } catch {
    return !1;
  }
}
function wa(t, e) {
  return !!((e === "v4" || !e) && ya.test(t) || (e === "v6" || !e) && ba.test(t));
}
class ne extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== g.string) {
      const i = this._getOrReturnCtx(e);
      return h(i, {
        code: l.invalid_type,
        expected: g.string,
        received: i.parsedType
      }), S;
    }
    const n = new K();
    let s;
    for (const i of this._def.checks)
      if (i.kind === "min")
        e.data.length < i.value && (s = this._getOrReturnCtx(e, s), h(s, {
          code: l.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), n.dirty());
      else if (i.kind === "max")
        e.data.length > i.value && (s = this._getOrReturnCtx(e, s), h(s, {
          code: l.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: i.message
        }), n.dirty());
      else if (i.kind === "length") {
        const r = e.data.length > i.value, o = e.data.length < i.value;
        (r || o) && (s = this._getOrReturnCtx(e, s), r ? h(s, {
          code: l.too_big,
          maximum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }) : o && h(s, {
          code: l.too_small,
          minimum: i.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: i.message
        }), n.dirty());
      } else if (i.kind === "email")
        _a.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "email",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "emoji")
        Ye || (Ye = new RegExp(va, "u")), Ye.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "emoji",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "uuid")
        fa.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "uuid",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "nanoid")
        pa.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "nanoid",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "cuid")
        ua.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "cuid",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "cuid2")
        la.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "cuid2",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "ulid")
        ma.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
          validation: "ulid",
          code: l.invalid_string,
          message: i.message
        }), n.dirty());
      else if (i.kind === "url")
        try {
          new URL(e.data);
        } catch {
          s = this._getOrReturnCtx(e, s), h(s, {
            validation: "url",
            code: l.invalid_string,
            message: i.message
          }), n.dirty();
        }
      else i.kind === "regex" ? (i.regex.lastIndex = 0, i.regex.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "regex",
        code: l.invalid_string,
        message: i.message
      }), n.dirty())) : i.kind === "trim" ? e.data = e.data.trim() : i.kind === "includes" ? e.data.includes(i.value, i.position) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: { includes: i.value, position: i.position },
        message: i.message
      }), n.dirty()) : i.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : i.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : i.kind === "startsWith" ? e.data.startsWith(i.value) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: { startsWith: i.value },
        message: i.message
      }), n.dirty()) : i.kind === "endsWith" ? e.data.endsWith(i.value) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: { endsWith: i.value },
        message: i.message
      }), n.dirty()) : i.kind === "datetime" ? Ra(i).test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: "datetime",
        message: i.message
      }), n.dirty()) : i.kind === "date" ? Ta.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: "date",
        message: i.message
      }), n.dirty()) : i.kind === "time" ? Aa(i).test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.invalid_string,
        validation: "time",
        message: i.message
      }), n.dirty()) : i.kind === "duration" ? ga.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "duration",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : i.kind === "ip" ? Ca(e.data, i.version) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "ip",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : i.kind === "jwt" ? Na(e.data, i.alg) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "jwt",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : i.kind === "cidr" ? wa(e.data, i.version) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "cidr",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : i.kind === "base64" ? xa.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "base64",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : i.kind === "base64url" ? Sa.test(e.data) || (s = this._getOrReturnCtx(e, s), h(s, {
        validation: "base64url",
        code: l.invalid_string,
        message: i.message
      }), n.dirty()) : E.assertNever(i);
    return { status: n.value, value: e.data };
  }
  _regex(e, a, n) {
    return this.refinement((s) => e.test(s), {
      validation: a,
      code: l.invalid_string,
      ...k.errToObj(n)
    });
  }
  _addCheck(e) {
    return new ne({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...k.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...k.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...k.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...k.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...k.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...k.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...k.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...k.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...k.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...k.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...k.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...k.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...k.errToObj(e) });
  }
  datetime(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: e
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof e?.precision > "u" ? null : e?.precision,
      offset: e?.offset ?? !1,
      local: e?.local ?? !1,
      ...k.errToObj(e?.message)
    });
  }
  date(e) {
    return this._addCheck({ kind: "date", message: e });
  }
  time(e) {
    return typeof e == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: e
    }) : this._addCheck({
      kind: "time",
      precision: typeof e?.precision > "u" ? null : e?.precision,
      ...k.errToObj(e?.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...k.errToObj(e) });
  }
  regex(e, a) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...k.errToObj(a)
    });
  }
  includes(e, a) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: a?.position,
      ...k.errToObj(a?.message)
    });
  }
  startsWith(e, a) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...k.errToObj(a)
    });
  }
  endsWith(e, a) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...k.errToObj(a)
    });
  }
  min(e, a) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...k.errToObj(a)
    });
  }
  max(e, a) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...k.errToObj(a)
    });
  }
  length(e, a) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...k.errToObj(a)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, k.errToObj(e));
  }
  trim() {
    return new ne({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new ne({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new ne({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((e) => e.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((e) => e.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((e) => e.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((e) => e.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((e) => e.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((e) => e.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((e) => e.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((e) => e.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((e) => e.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((e) => e.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((e) => e.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((e) => e.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((e) => e.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((e) => e.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((e) => e.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((e) => e.kind === "base64url");
  }
  get minLength() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "min" && (e === null || a.value > e) && (e = a.value);
    return e;
  }
  get maxLength() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "max" && (e === null || a.value < e) && (e = a.value);
    return e;
  }
}
ne.create = (t) => new ne({
  checks: [],
  typeName: T.ZodString,
  coerce: t?.coerce ?? !1,
  ...A(t)
});
function Ea(t, e) {
  const a = (t.toString().split(".")[1] || "").length, n = (e.toString().split(".")[1] || "").length, s = a > n ? a : n, i = Number.parseInt(t.toFixed(s).replace(".", "")), r = Number.parseInt(e.toFixed(s).replace(".", ""));
  return i % r / 10 ** s;
}
class Te extends N {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== g.number) {
      const i = this._getOrReturnCtx(e);
      return h(i, {
        code: l.invalid_type,
        expected: g.number,
        received: i.parsedType
      }), S;
    }
    let n;
    const s = new K();
    for (const i of this._def.checks)
      i.kind === "int" ? E.isInteger(e.data) || (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.invalid_type,
        expected: "integer",
        received: "float",
        message: i.message
      }), s.dirty()) : i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.too_small,
        minimum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), s.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.too_big,
        maximum: i.value,
        type: "number",
        inclusive: i.inclusive,
        exact: !1,
        message: i.message
      }), s.dirty()) : i.kind === "multipleOf" ? Ea(e.data, i.value) !== 0 && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), s.dirty()) : i.kind === "finite" ? Number.isFinite(e.data) || (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.not_finite,
        message: i.message
      }), s.dirty()) : E.assertNever(i);
    return { status: s.value, value: e.data };
  }
  gte(e, a) {
    return this.setLimit("min", e, !0, k.toString(a));
  }
  gt(e, a) {
    return this.setLimit("min", e, !1, k.toString(a));
  }
  lte(e, a) {
    return this.setLimit("max", e, !0, k.toString(a));
  }
  lt(e, a) {
    return this.setLimit("max", e, !1, k.toString(a));
  }
  setLimit(e, a, n, s) {
    return new Te({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: a,
          inclusive: n,
          message: k.toString(s)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Te({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: k.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: k.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: k.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: k.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: k.toString(e)
    });
  }
  multipleOf(e, a) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: k.toString(a)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: k.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: k.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: k.toString(e)
    });
  }
  get minValue() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "min" && (e === null || a.value > e) && (e = a.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "max" && (e === null || a.value < e) && (e = a.value);
    return e;
  }
  get isInt() {
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && E.isInteger(e.value));
  }
  get isFinite() {
    let e = null, a = null;
    for (const n of this._def.checks) {
      if (n.kind === "finite" || n.kind === "int" || n.kind === "multipleOf")
        return !0;
      n.kind === "min" ? (a === null || n.value > a) && (a = n.value) : n.kind === "max" && (e === null || n.value < e) && (e = n.value);
    }
    return Number.isFinite(a) && Number.isFinite(e);
  }
}
Te.create = (t) => new Te({
  checks: [],
  typeName: T.ZodNumber,
  coerce: t?.coerce || !1,
  ...A(t)
});
class Oe extends N {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(e) {
    if (this._def.coerce)
      try {
        e.data = BigInt(e.data);
      } catch {
        return this._getInvalidInput(e);
      }
    if (this._getType(e) !== g.bigint)
      return this._getInvalidInput(e);
    let n;
    const s = new K();
    for (const i of this._def.checks)
      i.kind === "min" ? (i.inclusive ? e.data < i.value : e.data <= i.value) && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.too_small,
        type: "bigint",
        minimum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), s.dirty()) : i.kind === "max" ? (i.inclusive ? e.data > i.value : e.data >= i.value) && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.too_big,
        type: "bigint",
        maximum: i.value,
        inclusive: i.inclusive,
        message: i.message
      }), s.dirty()) : i.kind === "multipleOf" ? e.data % i.value !== BigInt(0) && (n = this._getOrReturnCtx(e, n), h(n, {
        code: l.not_multiple_of,
        multipleOf: i.value,
        message: i.message
      }), s.dirty()) : E.assertNever(i);
    return { status: s.value, value: e.data };
  }
  _getInvalidInput(e) {
    const a = this._getOrReturnCtx(e);
    return h(a, {
      code: l.invalid_type,
      expected: g.bigint,
      received: a.parsedType
    }), S;
  }
  gte(e, a) {
    return this.setLimit("min", e, !0, k.toString(a));
  }
  gt(e, a) {
    return this.setLimit("min", e, !1, k.toString(a));
  }
  lte(e, a) {
    return this.setLimit("max", e, !0, k.toString(a));
  }
  lt(e, a) {
    return this.setLimit("max", e, !1, k.toString(a));
  }
  setLimit(e, a, n, s) {
    return new Oe({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: a,
          inclusive: n,
          message: k.toString(s)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Oe({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: k.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: k.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: k.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: k.toString(e)
    });
  }
  multipleOf(e, a) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: k.toString(a)
    });
  }
  get minValue() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "min" && (e === null || a.value > e) && (e = a.value);
    return e;
  }
  get maxValue() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "max" && (e === null || a.value < e) && (e = a.value);
    return e;
  }
}
Oe.create = (t) => new Oe({
  checks: [],
  typeName: T.ZodBigInt,
  coerce: t?.coerce ?? !1,
  ...A(t)
});
class tt extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== g.boolean) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.boolean,
        received: n.parsedType
      }), S;
    }
    return W(e.data);
  }
}
tt.create = (t) => new tt({
  typeName: T.ZodBoolean,
  coerce: t?.coerce || !1,
  ...A(t)
});
class De extends N {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== g.date) {
      const i = this._getOrReturnCtx(e);
      return h(i, {
        code: l.invalid_type,
        expected: g.date,
        received: i.parsedType
      }), S;
    }
    if (Number.isNaN(e.data.getTime())) {
      const i = this._getOrReturnCtx(e);
      return h(i, {
        code: l.invalid_date
      }), S;
    }
    const n = new K();
    let s;
    for (const i of this._def.checks)
      i.kind === "min" ? e.data.getTime() < i.value && (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.too_small,
        message: i.message,
        inclusive: !0,
        exact: !1,
        minimum: i.value,
        type: "date"
      }), n.dirty()) : i.kind === "max" ? e.data.getTime() > i.value && (s = this._getOrReturnCtx(e, s), h(s, {
        code: l.too_big,
        message: i.message,
        inclusive: !0,
        exact: !1,
        maximum: i.value,
        type: "date"
      }), n.dirty()) : E.assertNever(i);
    return {
      status: n.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new De({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, a) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: k.toString(a)
    });
  }
  max(e, a) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: k.toString(a)
    });
  }
  get minDate() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "min" && (e === null || a.value > e) && (e = a.value);
    return e != null ? new Date(e) : null;
  }
  get maxDate() {
    let e = null;
    for (const a of this._def.checks)
      a.kind === "max" && (e === null || a.value < e) && (e = a.value);
    return e != null ? new Date(e) : null;
  }
}
De.create = (t) => new De({
  checks: [],
  coerce: t?.coerce || !1,
  typeName: T.ZodDate,
  ...A(t)
});
class kt extends N {
  _parse(e) {
    if (this._getType(e) !== g.symbol) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.symbol,
        received: n.parsedType
      }), S;
    }
    return W(e.data);
  }
}
kt.create = (t) => new kt({
  typeName: T.ZodSymbol,
  ...A(t)
});
class at extends N {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.undefined,
        received: n.parsedType
      }), S;
    }
    return W(e.data);
  }
}
at.create = (t) => new at({
  typeName: T.ZodUndefined,
  ...A(t)
});
class Be extends N {
  _parse(e) {
    if (this._getType(e) !== g.null) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.null,
        received: n.parsedType
      }), S;
    }
    return W(e.data);
  }
}
Be.create = (t) => new Be({
  typeName: T.ZodNull,
  ...A(t)
});
class yt extends N {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return W(e.data);
  }
}
yt.create = (t) => new yt({
  typeName: T.ZodAny,
  ...A(t)
});
class nt extends N {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return W(e.data);
  }
}
nt.create = (t) => new nt({
  typeName: T.ZodUnknown,
  ...A(t)
});
class ce extends N {
  _parse(e) {
    const a = this._getOrReturnCtx(e);
    return h(a, {
      code: l.invalid_type,
      expected: g.never,
      received: a.parsedType
    }), S;
  }
}
ce.create = (t) => new ce({
  typeName: T.ZodNever,
  ...A(t)
});
class It extends N {
  _parse(e) {
    if (this._getType(e) !== g.undefined) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.void,
        received: n.parsedType
      }), S;
    }
    return W(e.data);
  }
}
It.create = (t) => new It({
  typeName: T.ZodVoid,
  ...A(t)
});
class ee extends N {
  _parse(e) {
    const { ctx: a, status: n } = this._processInputParams(e), s = this._def;
    if (a.parsedType !== g.array)
      return h(a, {
        code: l.invalid_type,
        expected: g.array,
        received: a.parsedType
      }), S;
    if (s.exactLength !== null) {
      const r = a.data.length > s.exactLength.value, o = a.data.length < s.exactLength.value;
      (r || o) && (h(a, {
        code: r ? l.too_big : l.too_small,
        minimum: o ? s.exactLength.value : void 0,
        maximum: r ? s.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: s.exactLength.message
      }), n.dirty());
    }
    if (s.minLength !== null && a.data.length < s.minLength.value && (h(a, {
      code: l.too_small,
      minimum: s.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: s.minLength.message
    }), n.dirty()), s.maxLength !== null && a.data.length > s.maxLength.value && (h(a, {
      code: l.too_big,
      maximum: s.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: s.maxLength.message
    }), n.dirty()), a.common.async)
      return Promise.all([...a.data].map((r, o) => s.type._parseAsync(new te(a, r, a.path, o)))).then((r) => K.mergeArray(n, r));
    const i = [...a.data].map((r, o) => s.type._parseSync(new te(a, r, a.path, o)));
    return K.mergeArray(n, i);
  }
  get element() {
    return this._def.type;
  }
  min(e, a) {
    return new ee({
      ...this._def,
      minLength: { value: e, message: k.toString(a) }
    });
  }
  max(e, a) {
    return new ee({
      ...this._def,
      maxLength: { value: e, message: k.toString(a) }
    });
  }
  length(e, a) {
    return new ee({
      ...this._def,
      exactLength: { value: e, message: k.toString(a) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ee.create = (t, e) => new ee({
  type: t,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: T.ZodArray,
  ...A(e)
});
function Ie(t) {
  if (t instanceof Z) {
    const e = {};
    for (const a in t.shape) {
      const n = t.shape[a];
      e[a] = se.create(Ie(n));
    }
    return new Z({
      ...t._def,
      shape: () => e
    });
  } else return t instanceof ee ? new ee({
    ...t._def,
    type: Ie(t.element)
  }) : t instanceof se ? se.create(Ie(t.unwrap())) : t instanceof he ? he.create(Ie(t.unwrap())) : t instanceof me ? me.create(t.items.map((e) => Ie(e))) : t;
}
class Z extends N {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), a = E.objectKeys(e);
    return this._cached = { shape: e, keys: a }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== g.object) {
      const u = this._getOrReturnCtx(e);
      return h(u, {
        code: l.invalid_type,
        expected: g.object,
        received: u.parsedType
      }), S;
    }
    const { status: n, ctx: s } = this._processInputParams(e), { shape: i, keys: r } = this._getCached(), o = [];
    if (!(this._def.catchall instanceof ce && this._def.unknownKeys === "strip"))
      for (const u in s.data)
        r.includes(u) || o.push(u);
    const c = [];
    for (const u of r) {
      const p = i[u], R = s.data[u];
      c.push({
        key: { status: "valid", value: u },
        value: p._parse(new te(s, R, s.path, u)),
        alwaysSet: u in s.data
      });
    }
    if (this._def.catchall instanceof ce) {
      const u = this._def.unknownKeys;
      if (u === "passthrough")
        for (const p of o)
          c.push({
            key: { status: "valid", value: p },
            value: { status: "valid", value: s.data[p] }
          });
      else if (u === "strict")
        o.length > 0 && (h(s, {
          code: l.unrecognized_keys,
          keys: o
        }), n.dirty());
      else if (u !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const u = this._def.catchall;
      for (const p of o) {
        const R = s.data[p];
        c.push({
          key: { status: "valid", value: p },
          value: u._parse(
            new te(s, R, s.path, p)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: p in s.data
        });
      }
    }
    return s.common.async ? Promise.resolve().then(async () => {
      const u = [];
      for (const p of c) {
        const R = await p.key, b = await p.value;
        u.push({
          key: R,
          value: b,
          alwaysSet: p.alwaysSet
        });
      }
      return u;
    }).then((u) => K.mergeObjectSync(n, u)) : K.mergeObjectSync(n, c);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return k.errToObj, new Z({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (a, n) => {
          const s = this._def.errorMap?.(a, n).message ?? n.defaultError;
          return a.code === "unrecognized_keys" ? {
            message: k.errToObj(e).message ?? s
          } : {
            message: s
          };
        }
      } : {}
    });
  }
  strip() {
    return new Z({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new Z({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(e) {
    return new Z({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...e
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(e) {
    return new Z({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: T.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(e, a) {
    return this.augment({ [e]: a });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(e) {
    return new Z({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const a = {};
    for (const n of E.objectKeys(e))
      e[n] && this.shape[n] && (a[n] = this.shape[n]);
    return new Z({
      ...this._def,
      shape: () => a
    });
  }
  omit(e) {
    const a = {};
    for (const n of E.objectKeys(this.shape))
      e[n] || (a[n] = this.shape[n]);
    return new Z({
      ...this._def,
      shape: () => a
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Ie(this);
  }
  partial(e) {
    const a = {};
    for (const n of E.objectKeys(this.shape)) {
      const s = this.shape[n];
      e && !e[n] ? a[n] = s : a[n] = s.optional();
    }
    return new Z({
      ...this._def,
      shape: () => a
    });
  }
  required(e) {
    const a = {};
    for (const n of E.objectKeys(this.shape))
      if (e && !e[n])
        a[n] = this.shape[n];
      else {
        let i = this.shape[n];
        for (; i instanceof se; )
          i = i._def.innerType;
        a[n] = i;
      }
    return new Z({
      ...this._def,
      shape: () => a
    });
  }
  keyof() {
    return Mt(E.objectKeys(this.shape));
  }
}
Z.create = (t, e) => new Z({
  shape: () => t,
  unknownKeys: "strip",
  catchall: ce.create(),
  typeName: T.ZodObject,
  ...A(e)
});
Z.strictCreate = (t, e) => new Z({
  shape: () => t,
  unknownKeys: "strict",
  catchall: ce.create(),
  typeName: T.ZodObject,
  ...A(e)
});
Z.lazycreate = (t, e) => new Z({
  shape: t,
  unknownKeys: "strip",
  catchall: ce.create(),
  typeName: T.ZodObject,
  ...A(e)
});
class Ze extends N {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e), n = this._def.options;
    function s(i) {
      for (const o of i)
        if (o.result.status === "valid")
          return o.result;
      for (const o of i)
        if (o.result.status === "dirty")
          return a.common.issues.push(...o.ctx.common.issues), o.result;
      const r = i.map((o) => new re(o.ctx.common.issues));
      return h(a, {
        code: l.invalid_union,
        unionErrors: r
      }), S;
    }
    if (a.common.async)
      return Promise.all(n.map(async (i) => {
        const r = {
          ...a,
          common: {
            ...a.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await i._parseAsync({
            data: a.data,
            path: a.path,
            parent: r
          }),
          ctx: r
        };
      })).then(s);
    {
      let i;
      const r = [];
      for (const c of n) {
        const u = {
          ...a,
          common: {
            ...a.common,
            issues: []
          },
          parent: null
        }, p = c._parseSync({
          data: a.data,
          path: a.path,
          parent: u
        });
        if (p.status === "valid")
          return p;
        p.status === "dirty" && !i && (i = { result: p, ctx: u }), u.common.issues.length && r.push(u.common.issues);
      }
      if (i)
        return a.common.issues.push(...i.ctx.common.issues), i.result;
      const o = r.map((c) => new re(c));
      return h(a, {
        code: l.invalid_union,
        unionErrors: o
      }), S;
    }
  }
  get options() {
    return this._def.options;
  }
}
Ze.create = (t, e) => new Ze({
  options: t,
  typeName: T.ZodUnion,
  ...A(e)
});
const ae = (t) => t instanceof it ? ae(t.schema) : t instanceof pe ? ae(t.innerType()) : t instanceof Fe ? [t.value] : t instanceof fe ? t.options : t instanceof rt ? E.objectValues(t.enum) : t instanceof Ke ? ae(t._def.innerType) : t instanceof at ? [void 0] : t instanceof Be ? [null] : t instanceof se ? [void 0, ...ae(t.unwrap())] : t instanceof he ? [null, ...ae(t.unwrap())] : t instanceof Vt || t instanceof qe ? ae(t.unwrap()) : t instanceof He ? ae(t._def.innerType) : [];
class ut extends N {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    if (a.parsedType !== g.object)
      return h(a, {
        code: l.invalid_type,
        expected: g.object,
        received: a.parsedType
      }), S;
    const n = this.discriminator, s = a.data[n], i = this.optionsMap.get(s);
    return i ? a.common.async ? i._parseAsync({
      data: a.data,
      path: a.path,
      parent: a
    }) : i._parseSync({
      data: a.data,
      path: a.path,
      parent: a
    }) : (h(a, {
      code: l.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [n]
    }), S);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(e, a, n) {
    const s = /* @__PURE__ */ new Map();
    for (const i of a) {
      const r = ae(i.shape[e]);
      if (!r.length)
        throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
      for (const o of r) {
        if (s.has(o))
          throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);
        s.set(o, i);
      }
    }
    return new ut({
      typeName: T.ZodDiscriminatedUnion,
      discriminator: e,
      options: a,
      optionsMap: s,
      ...A(n)
    });
  }
}
function st(t, e) {
  const a = de(t), n = de(e);
  if (t === e)
    return { valid: !0, data: t };
  if (a === g.object && n === g.object) {
    const s = E.objectKeys(e), i = E.objectKeys(t).filter((o) => s.indexOf(o) !== -1), r = { ...t, ...e };
    for (const o of i) {
      const c = st(t[o], e[o]);
      if (!c.valid)
        return { valid: !1 };
      r[o] = c.data;
    }
    return { valid: !0, data: r };
  } else if (a === g.array && n === g.array) {
    if (t.length !== e.length)
      return { valid: !1 };
    const s = [];
    for (let i = 0; i < t.length; i++) {
      const r = t[i], o = e[i], c = st(r, o);
      if (!c.valid)
        return { valid: !1 };
      s.push(c.data);
    }
    return { valid: !0, data: s };
  } else return a === g.date && n === g.date && +t == +e ? { valid: !0, data: t } : { valid: !1 };
}
class Ue extends N {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e), s = (i, r) => {
      if (gt(i) || gt(r))
        return S;
      const o = st(i.value, r.value);
      return o.valid ? ((_t(i) || _t(r)) && a.dirty(), { status: a.value, value: o.data }) : (h(n, {
        code: l.invalid_intersection_types
      }), S);
    };
    return n.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: n.data,
        path: n.path,
        parent: n
      }),
      this._def.right._parseAsync({
        data: n.data,
        path: n.path,
        parent: n
      })
    ]).then(([i, r]) => s(i, r)) : s(this._def.left._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }), this._def.right._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }));
  }
}
Ue.create = (t, e, a) => new Ue({
  left: t,
  right: e,
  typeName: T.ZodIntersection,
  ...A(a)
});
class me extends N {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== g.array)
      return h(n, {
        code: l.invalid_type,
        expected: g.array,
        received: n.parsedType
      }), S;
    if (n.data.length < this._def.items.length)
      return h(n, {
        code: l.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), S;
    !this._def.rest && n.data.length > this._def.items.length && (h(n, {
      code: l.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), a.dirty());
    const i = [...n.data].map((r, o) => {
      const c = this._def.items[o] || this._def.rest;
      return c ? c._parse(new te(n, r, n.path, o)) : null;
    }).filter((r) => !!r);
    return n.common.async ? Promise.all(i).then((r) => K.mergeArray(a, r)) : K.mergeArray(a, i);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new me({
      ...this._def,
      rest: e
    });
  }
}
me.create = (t, e) => {
  if (!Array.isArray(t))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new me({
    items: t,
    typeName: T.ZodTuple,
    rest: null,
    ...A(e)
  });
};
class Ge extends N {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== g.object)
      return h(n, {
        code: l.invalid_type,
        expected: g.object,
        received: n.parsedType
      }), S;
    const s = [], i = this._def.keyType, r = this._def.valueType;
    for (const o in n.data)
      s.push({
        key: i._parse(new te(n, o, n.path, o)),
        value: r._parse(new te(n, n.data[o], n.path, o)),
        alwaysSet: o in n.data
      });
    return n.common.async ? K.mergeObjectAsync(a, s) : K.mergeObjectSync(a, s);
  }
  get element() {
    return this._def.valueType;
  }
  static create(e, a, n) {
    return a instanceof N ? new Ge({
      keyType: e,
      valueType: a,
      typeName: T.ZodRecord,
      ...A(n)
    }) : new Ge({
      keyType: ne.create(),
      valueType: e,
      typeName: T.ZodRecord,
      ...A(a)
    });
  }
}
class bt extends N {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== g.map)
      return h(n, {
        code: l.invalid_type,
        expected: g.map,
        received: n.parsedType
      }), S;
    const s = this._def.keyType, i = this._def.valueType, r = [...n.data.entries()].map(([o, c], u) => ({
      key: s._parse(new te(n, o, n.path, [u, "key"])),
      value: i._parse(new te(n, c, n.path, [u, "value"]))
    }));
    if (n.common.async) {
      const o = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const c of r) {
          const u = await c.key, p = await c.value;
          if (u.status === "aborted" || p.status === "aborted")
            return S;
          (u.status === "dirty" || p.status === "dirty") && a.dirty(), o.set(u.value, p.value);
        }
        return { status: a.value, value: o };
      });
    } else {
      const o = /* @__PURE__ */ new Map();
      for (const c of r) {
        const u = c.key, p = c.value;
        if (u.status === "aborted" || p.status === "aborted")
          return S;
        (u.status === "dirty" || p.status === "dirty") && a.dirty(), o.set(u.value, p.value);
      }
      return { status: a.value, value: o };
    }
  }
}
bt.create = (t, e, a) => new bt({
  valueType: e,
  keyType: t,
  typeName: T.ZodMap,
  ...A(a)
});
class $e extends N {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== g.set)
      return h(n, {
        code: l.invalid_type,
        expected: g.set,
        received: n.parsedType
      }), S;
    const s = this._def;
    s.minSize !== null && n.data.size < s.minSize.value && (h(n, {
      code: l.too_small,
      minimum: s.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: s.minSize.message
    }), a.dirty()), s.maxSize !== null && n.data.size > s.maxSize.value && (h(n, {
      code: l.too_big,
      maximum: s.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: s.maxSize.message
    }), a.dirty());
    const i = this._def.valueType;
    function r(c) {
      const u = /* @__PURE__ */ new Set();
      for (const p of c) {
        if (p.status === "aborted")
          return S;
        p.status === "dirty" && a.dirty(), u.add(p.value);
      }
      return { status: a.value, value: u };
    }
    const o = [...n.data.values()].map((c, u) => i._parse(new te(n, c, n.path, u)));
    return n.common.async ? Promise.all(o).then((c) => r(c)) : r(o);
  }
  min(e, a) {
    return new $e({
      ...this._def,
      minSize: { value: e, message: k.toString(a) }
    });
  }
  max(e, a) {
    return new $e({
      ...this._def,
      maxSize: { value: e, message: k.toString(a) }
    });
  }
  size(e, a) {
    return this.min(e, a).max(e, a);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
$e.create = (t, e) => new $e({
  valueType: t,
  minSize: null,
  maxSize: null,
  typeName: T.ZodSet,
  ...A(e)
});
class it extends N {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    return this._def.getter()._parse({ data: a.data, path: a.path, parent: a });
  }
}
it.create = (t, e) => new it({
  getter: t,
  typeName: T.ZodLazy,
  ...A(e)
});
class Fe extends N {
  _parse(e) {
    if (e.data !== this._def.value) {
      const a = this._getOrReturnCtx(e);
      return h(a, {
        received: a.data,
        code: l.invalid_literal,
        expected: this._def.value
      }), S;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
Fe.create = (t, e) => new Fe({
  value: t,
  typeName: T.ZodLiteral,
  ...A(e)
});
function Mt(t, e) {
  return new fe({
    values: t,
    typeName: T.ZodEnum,
    ...A(e)
  });
}
class fe extends N {
  _parse(e) {
    if (typeof e.data != "string") {
      const a = this._getOrReturnCtx(e), n = this._def.values;
      return h(a, {
        expected: E.joinValues(n),
        received: a.parsedType,
        code: l.invalid_type
      }), S;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const a = this._getOrReturnCtx(e), n = this._def.values;
      return h(a, {
        received: a.data,
        code: l.invalid_enum_value,
        options: n
      }), S;
    }
    return W(e.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const e = {};
    for (const a of this._def.values)
      e[a] = a;
    return e;
  }
  get Values() {
    const e = {};
    for (const a of this._def.values)
      e[a] = a;
    return e;
  }
  get Enum() {
    const e = {};
    for (const a of this._def.values)
      e[a] = a;
    return e;
  }
  extract(e, a = this._def) {
    return fe.create(e, {
      ...this._def,
      ...a
    });
  }
  exclude(e, a = this._def) {
    return fe.create(this.options.filter((n) => !e.includes(n)), {
      ...this._def,
      ...a
    });
  }
}
fe.create = Mt;
class rt extends N {
  _parse(e) {
    const a = E.getValidEnumValues(this._def.values), n = this._getOrReturnCtx(e);
    if (n.parsedType !== g.string && n.parsedType !== g.number) {
      const s = E.objectValues(a);
      return h(n, {
        expected: E.joinValues(s),
        received: n.parsedType,
        code: l.invalid_type
      }), S;
    }
    if (this._cache || (this._cache = new Set(E.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const s = E.objectValues(a);
      return h(n, {
        received: n.data,
        code: l.invalid_enum_value,
        options: s
      }), S;
    }
    return W(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
rt.create = (t, e) => new rt({
  values: t,
  typeName: T.ZodNativeEnum,
  ...A(e)
});
class ze extends N {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    if (a.parsedType !== g.promise && a.common.async === !1)
      return h(a, {
        code: l.invalid_type,
        expected: g.promise,
        received: a.parsedType
      }), S;
    const n = a.parsedType === g.promise ? a.data : Promise.resolve(a.data);
    return W(n.then((s) => this._def.type.parseAsync(s, {
      path: a.path,
      errorMap: a.common.contextualErrorMap
    })));
  }
}
ze.create = (t, e) => new ze({
  type: t,
  typeName: T.ZodPromise,
  ...A(e)
});
class pe extends N {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === T.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e), s = this._def.effect || null, i = {
      addIssue: (r) => {
        h(n, r), r.fatal ? a.abort() : a.dirty();
      },
      get path() {
        return n.path;
      }
    };
    if (i.addIssue = i.addIssue.bind(i), s.type === "preprocess") {
      const r = s.transform(n.data, i);
      if (n.common.async)
        return Promise.resolve(r).then(async (o) => {
          if (a.value === "aborted")
            return S;
          const c = await this._def.schema._parseAsync({
            data: o,
            path: n.path,
            parent: n
          });
          return c.status === "aborted" ? S : c.status === "dirty" || a.value === "dirty" ? we(c.value) : c;
        });
      {
        if (a.value === "aborted")
          return S;
        const o = this._def.schema._parseSync({
          data: r,
          path: n.path,
          parent: n
        });
        return o.status === "aborted" ? S : o.status === "dirty" || a.value === "dirty" ? we(o.value) : o;
      }
    }
    if (s.type === "refinement") {
      const r = (o) => {
        const c = s.refinement(o, i);
        if (n.common.async)
          return Promise.resolve(c);
        if (c instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return o;
      };
      if (n.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return o.status === "aborted" ? S : (o.status === "dirty" && a.dirty(), r(o.value), { status: a.value, value: o.value });
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((o) => o.status === "aborted" ? S : (o.status === "dirty" && a.dirty(), r(o.value).then(() => ({ status: a.value, value: o.value }))));
    }
    if (s.type === "transform")
      if (n.common.async === !1) {
        const r = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        if (!Se(r))
          return S;
        const o = s.transform(r.value, i);
        if (o instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: a.value, value: o };
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((r) => Se(r) ? Promise.resolve(s.transform(r.value, i)).then((o) => ({
          status: a.value,
          value: o
        })) : S);
    E.assertNever(s);
  }
}
pe.create = (t, e, a) => new pe({
  schema: t,
  typeName: T.ZodEffects,
  effect: e,
  ...A(a)
});
pe.createWithPreprocess = (t, e, a) => new pe({
  schema: e,
  effect: { type: "preprocess", transform: t },
  typeName: T.ZodEffects,
  ...A(a)
});
class se extends N {
  _parse(e) {
    return this._getType(e) === g.undefined ? W(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
se.create = (t, e) => new se({
  innerType: t,
  typeName: T.ZodOptional,
  ...A(e)
});
class he extends N {
  _parse(e) {
    return this._getType(e) === g.null ? W(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
he.create = (t, e) => new he({
  innerType: t,
  typeName: T.ZodNullable,
  ...A(e)
});
class Ke extends N {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    let n = a.data;
    return a.parsedType === g.undefined && (n = this._def.defaultValue()), this._def.innerType._parse({
      data: n,
      path: a.path,
      parent: a
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Ke.create = (t, e) => new Ke({
  innerType: t,
  typeName: T.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...A(e)
});
class He extends N {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e), n = {
      ...a,
      common: {
        ...a.common,
        issues: []
      }
    }, s = this._def.innerType._parse({
      data: n.data,
      path: n.path,
      parent: {
        ...n
      }
    });
    return je(s) ? s.then((i) => ({
      status: "valid",
      value: i.status === "valid" ? i.value : this._def.catchValue({
        get error() {
          return new re(n.common.issues);
        },
        input: n.data
      })
    })) : {
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new re(n.common.issues);
        },
        input: n.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
He.create = (t, e) => new He({
  innerType: t,
  typeName: T.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...A(e)
});
class xt extends N {
  _parse(e) {
    if (this._getType(e) !== g.nan) {
      const n = this._getOrReturnCtx(e);
      return h(n, {
        code: l.invalid_type,
        expected: g.nan,
        received: n.parsedType
      }), S;
    }
    return { status: "valid", value: e.data };
  }
}
xt.create = (t) => new xt({
  typeName: T.ZodNaN,
  ...A(t)
});
class Vt extends N {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e), n = a.data;
    return this._def.type._parse({
      data: n,
      path: a.path,
      parent: a
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class lt extends N {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.common.async)
      return (async () => {
        const i = await this._def.in._parseAsync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return i.status === "aborted" ? S : i.status === "dirty" ? (a.dirty(), we(i.value)) : this._def.out._parseAsync({
          data: i.value,
          path: n.path,
          parent: n
        });
      })();
    {
      const s = this._def.in._parseSync({
        data: n.data,
        path: n.path,
        parent: n
      });
      return s.status === "aborted" ? S : s.status === "dirty" ? (a.dirty(), {
        status: "dirty",
        value: s.value
      }) : this._def.out._parseSync({
        data: s.value,
        path: n.path,
        parent: n
      });
    }
  }
  static create(e, a) {
    return new lt({
      in: e,
      out: a,
      typeName: T.ZodPipeline
    });
  }
}
class qe extends N {
  _parse(e) {
    const a = this._def.innerType._parse(e), n = (s) => (Se(s) && (s.value = Object.freeze(s.value)), s);
    return je(a) ? a.then((s) => n(s)) : n(a);
  }
  unwrap() {
    return this._def.innerType;
  }
}
qe.create = (t, e) => new qe({
  innerType: t,
  typeName: T.ZodReadonly,
  ...A(e)
});
var T;
(function(t) {
  t.ZodString = "ZodString", t.ZodNumber = "ZodNumber", t.ZodNaN = "ZodNaN", t.ZodBigInt = "ZodBigInt", t.ZodBoolean = "ZodBoolean", t.ZodDate = "ZodDate", t.ZodSymbol = "ZodSymbol", t.ZodUndefined = "ZodUndefined", t.ZodNull = "ZodNull", t.ZodAny = "ZodAny", t.ZodUnknown = "ZodUnknown", t.ZodNever = "ZodNever", t.ZodVoid = "ZodVoid", t.ZodArray = "ZodArray", t.ZodObject = "ZodObject", t.ZodUnion = "ZodUnion", t.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", t.ZodIntersection = "ZodIntersection", t.ZodTuple = "ZodTuple", t.ZodRecord = "ZodRecord", t.ZodMap = "ZodMap", t.ZodSet = "ZodSet", t.ZodFunction = "ZodFunction", t.ZodLazy = "ZodLazy", t.ZodLiteral = "ZodLiteral", t.ZodEnum = "ZodEnum", t.ZodEffects = "ZodEffects", t.ZodNativeEnum = "ZodNativeEnum", t.ZodOptional = "ZodOptional", t.ZodNullable = "ZodNullable", t.ZodDefault = "ZodDefault", t.ZodCatch = "ZodCatch", t.ZodPromise = "ZodPromise", t.ZodBranded = "ZodBranded", t.ZodPipeline = "ZodPipeline", t.ZodReadonly = "ZodReadonly";
})(T || (T = {}));
const d = ne.create, m = Te.create, U = tt.create, ns = Be.create, Ce = nt.create;
ce.create;
const w = ee.create, _ = Z.create, We = Ze.create, Pe = ut.create;
Ue.create;
const Oa = me.create, ve = Ge.create, M = Fe.create, y = fe.create;
ze.create;
se.create;
he.create;
const Ae = 1e-6, Me = Number.MAX_SAFE_INTEGER, F = _({
  value: m().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: m().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Ae, {
    message: `RationalTime.rate must be >= ${Ae}`
  }).max(Me, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), q = _({
  startTime: F,
  duration: F.refine((t) => t.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), $a = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function ge(t) {
  return t < 0n ? -t : t;
}
function Pt(t, e) {
  let a = ge(t), n = ge(e);
  for (; n !== 0n; ) {
    const s = a % n;
    a = n, n = s;
  }
  return a === 0n ? 1n : a;
}
function Ma(t, e) {
  return t === 0n || e === 0n ? 0n : ge(t / Pt(t, e) * e);
}
function Re(t, e) {
  if (e === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = e < 0n ? -1n : 1n, n = t * a, s = ge(e), i = Pt(n, s);
  return { num: n / i, den: s / i };
}
function ie(t) {
  if (!Number.isFinite(t) || t < Ae || t > Me)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Ae}, ${Me}]): ${String(t)}`
    );
  if (Number.isSafeInteger(t))
    return { num: BigInt(t), den: 1n };
  for (const u of $a)
    if (Math.abs(t - u.approx) < 1e-6)
      return Re(u.num, u.den);
  const e = t.toString().toLowerCase(), [a = "0", n = "0"] = e.split("e"), s = Number.parseInt(n, 10);
  if (!Number.isFinite(s) || Math.abs(s) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(t)}`);
  const [i = "0", r = ""] = a.split("."), o = BigInt(i + r);
  if (o <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(t)}`);
  const c = s - r.length;
  return c >= 0 ? { num: o * 10n ** BigInt(c), den: 1n } : Re(o, 10n ** BigInt(-c));
}
function xe(t, e) {
  const a = Number(t);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${e} exceeded JS safe integer bounds: ${t.toString()}`);
  return a;
}
function Q(t) {
  F.parse(t);
  const e = ie(t.rate);
  return Re(BigInt(t.value) * e.den, e.num);
}
function V(t, e) {
  return F.parse({ value: t, rate: e });
}
function H(t, e) {
  return q.parse({ startTime: t, duration: e });
}
function Xe(t, e, a) {
  if (e <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = t / e, s = t % e;
  if (s === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${t.toString()} / ${e.toString()}`
    );
  return a === "floor" ? t < 0n ? n - 1n : n : a === "ceil" ? t > 0n ? n + 1n : n : ge(s) * 2n >= e ? t >= 0n ? n + 1n : n - 1n : n;
}
function Va(t, e, a = "nearest") {
  F.parse(t);
  const n = ie(e), s = ie(t.rate);
  if (s.num === n.num && s.den === n.den)
    return { value: t.value, rate: e };
  const i = BigInt(t.value) * n.num * s.den, r = n.den * s.num, o = Xe(i, r, a);
  return {
    value: xe(o, "rescaleRationalTime"),
    rate: e
  };
}
function ss(t, e) {
  const a = Q(t), n = Q(e), s = a.num * n.den, i = n.num * a.den;
  return s < i ? -1 : s > i ? 1 : 0;
}
function Lt(t, e, a, n) {
  F.parse(t), F.parse(e);
  const s = ie(t.rate), i = ie(e.rate);
  if (s.num === i.num && s.den === i.den) {
    const b = BigInt(t.value) + a * BigInt(e.value), x = {
      value: xe(b, "combineRationalTimes"),
      rate: t.rate
    };
    return n === void 0 ? x : Va(x, n, "nearest");
  }
  const r = Q(t), o = Q(e), c = Re(
    r.num * o.den + a * o.num * r.den,
    r.den * o.den
  );
  if (n !== void 0) {
    const b = ie(n), x = c.num * b.num, j = c.den * b.den, O = Xe(x, j, "nearest");
    return {
      value: xe(O, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const u = Ma(s.num, i.num), p = Number(u);
  if (s.den === 1n && i.den === 1n && Number.isSafeInteger(p) && c.num * u % c.den === 0n) {
    const b = c.num * u / c.den;
    return {
      value: xe(b, "combineRationalTimes(commonRate)"),
      rate: p
    };
  }
  const R = Number(c.den);
  if (Number.isSafeInteger(R) && R > 0)
    return {
      value: xe(c.num, "combineRationalTimes(exactDen)"),
      rate: R
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function Pa(t, e, a) {
  return Lt(t, e, 1n, a);
}
function is(t, e, a) {
  return Lt(t, e, -1n, a);
}
function Ve(t) {
  const e = Q(t);
  return Number(e.num) / Number(e.den);
}
function La(t, e) {
  if (!Number.isFinite(t))
    throw new RangeError(`seconds must be finite, received: ${String(t)}`);
  const a = ie(e), n = t === 0 ? { num: 0n, den: 1n } : (() => {
    const i = t < 0 ? -1n : 1n, o = Math.abs(t).toFixed(9).replace(/0+$/, ""), u = o.split(".")[1]?.length ?? 0, p = 10n ** BigInt(u), R = BigInt(o.replace(".", "")) * i;
    return Re(R, p);
  })(), s = Xe(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: xe(s, "secondsToRationalTime"),
    rate: e
  };
}
function Je(t) {
  return q.parse(t), Pa(t.startTime, t.duration);
}
function St(t, e) {
  return Re(t.num * e.den + e.num * t.den, t.den * e.den);
}
function Tt(t, e) {
  const a = t.num * e.den, n = e.num * t.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function ja(t, e) {
  if (q.parse(t), q.parse(e), t.duration.value === 0 || e.duration.value === 0)
    return !1;
  const a = Q(t.startTime), n = St(a, Q(t.duration)), s = Q(e.startTime), i = St(s, Q(e.duration));
  return Tt(a, i) < 0 && Tt(s, n) < 0;
}
function le(t) {
  return t.toString().padStart(2, "0");
}
function Da(t) {
  return t.toString().padStart(3, "0");
}
function rs(t) {
  F.parse(t);
  const e = BigInt(Math.max(1, Math.round(t.rate))), a = t.value < 0, n = ge(BigInt(t.value)), s = n % e, i = n / e, r = i % 60n, o = i / 60n, c = o % 60n, u = o / 60n;
  return `${a ? "-" : ""}${le(u)}:${le(c)}:${le(r)}:${le(s)}`;
}
function os(t) {
  const e = Q(t), a = e.num < 0n, n = ge(e.num), s = Xe(n * 1000n, e.den, "nearest"), i = s % 1000n, r = s / 1000n, o = r % 60n, c = r / 60n, u = c % 60n, p = c / 60n;
  return `${a ? "-" : ""}${le(p)}:${le(u)}:${le(o)}.${Da(i)}`;
}
const Le = y([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Ba = y([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Za = y([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Ua = y([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), jt = _({
  uri: d().min(1),
  kind: y(["video", "audio", "image", "generated", "missing"]),
  availableRange: q.optional(),
  mimeType: d().min(1).optional(),
  metadata: ve(d(), Ce()).optional()
}), Ga = _({
  id: d().min(1),
  clipId: d().min(1),
  batchId: d().min(1).optional(),
  variantId: d().min(1).optional(),
  providerId: Le,
  label: d().min(1),
  status: Za,
  mediaRef: jt,
  prompt: d().optional(),
  seed: m().int().optional(),
  score: m().min(0).max(1).optional(),
  createdAt: d().min(1)
}), Dt = _({
  id: d().min(1).default("beat_0"),
  time: F,
  strength: m().finite().min(0).max(1),
  barIndex: m().int().nonnegative().default(0),
  beatIndex: m().int().nonnegative().default(0),
  isDownbeat: U(),
  bpmEstimate: m().finite().positive().optional()
}), Fa = _({
  id: d().min(1),
  range: q,
  text: d().min(1),
  speaker: d().min(1).optional(),
  style: _({
    position: y(["bottom", "top", "center"]).default("bottom"),
    color: d().default("#FFFFFF"),
    fontSize: m().positive().default(24)
  }).optional()
}), Bt = _({
  id: d().min(1),
  name: d().min(1),
  kind: Ua,
  time: F,
  duration: F.optional(),
  color: d().optional(),
  note: d().optional(),
  beat: Dt.optional()
}), za = _({
  id: d().min(1),
  name: d().min(1),
  sourceRange: q,
  timelineStart: F,
  mediaRef: jt,
  activeTakeId: d().min(1).nullable().optional(),
  takes: w(Ga).default([]),
  nodeGraphId: d().min(1).nullable().optional(),
  markers: w(Bt).default([]),
  subtitleCues: w(Fa).default([]),
  beatMarkers: w(Dt).default([]),
  enabled: U().default(!0),
  metadata: ve(d(), Ce()).optional()
}), Ka = _({
  id: d().min(1),
  name: d().min(1),
  kind: Ba,
  clips: w(za).default([]),
  markers: w(Bt).default([]),
  muted: U().default(!1),
  solo: U().default(!1),
  locked: U().default(!1),
  metadata: ve(d(), Ce()).optional()
}), Ha = y([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), qa = y([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), Wa = _({
  id: d().min(1),
  batchId: d().min(1),
  providerId: Le,
  modelName: d().min(1),
  status: Ha,
  seed: m().int().optional(),
  costEstimateUsd: m().nonnegative().optional(),
  latencyMs: m().nonnegative().optional(),
  assetUri: d().min(1).optional(),
  thumbnailUri: d().min(1).optional(),
  error: d().optional(),
  createdAt: d().min(1),
  completedAt: d().min(1).optional()
}), ds = _({
  prompt: d().min(1),
  negativePrompt: d().optional(),
  aspectRatio: y(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: m().positive(),
  fps: m().positive().default(24),
  seed: m().int().optional(),
  referenceImageUri: d().min(1).optional(),
  providerOptions: ve(d(), Ce()).optional()
}), Xa = _({
  id: d().min(1),
  projectId: d().min(1),
  targetTrackId: d().min(1).optional(),
  targetClipId: d().min(1).optional(),
  prompt: d().min(1),
  negativePrompt: d().optional(),
  aspectRatio: y(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: m().positive(),
  providers: w(Le).min(1),
  variants: w(Wa).default([]),
  status: qa,
  createdAt: d().min(1)
});
_({
  maxDurationSeconds: m().positive(),
  supportsImageToVideo: U(),
  supportsNegativePrompt: U(),
  supportsSeed: U(),
  maxConcurrentJobs: m().int().positive()
});
const Ee = Oa([m(), m(), m()]), mt = _({
  lift: Ee.default([0, 0, 0]),
  gamma: Ee.default([1, 1, 1]),
  gain: Ee.default([1, 1, 1]),
  exposure: m().min(-6).max(6).default(0),
  contrast: m().min(0).max(3).default(1),
  saturation: m().min(0).max(3).default(1),
  temperature: m().min(-100).max(100).default(0),
  tint: m().min(-100).max(100).default(0),
  highlights: m().min(-1).max(1).default(0),
  shadows: m().min(-1).max(1).default(0),
  lutIntensity: m().min(0).max(1).default(1)
}), Ya = mt.parse({}), Zt = _({
  id: d().min(1),
  title: d().min(1),
  size: m().int().min(2).max(65),
  domainMin: Ee.default([0, 0, 0]),
  domainMax: Ee.default([1, 1, 1]),
  data: w(m().finite())
}).superRefine((t, e) => {
  const a = t.size * t.size * t.size * 3;
  t.data.length !== a && e.addIssue({
    code: l.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${t.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const s = t.domainMin[n], i = t.domainMax[n];
    s !== void 0 && i !== void 0 && s >= i && e.addIssue({
      code: l.custom,
      path: ["domainMax", n],
      message: `CubeLut3D.domainMax[${n}] must be greater than domainMin[${n}]`
    });
  }
});
y([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const Ja = y([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), Qa = _({
  x: m().finite(),
  y: m().finite()
}), ke = _({
  id: d().min(1),
  label: d().min(1),
  position: Qa,
  enabled: U().default(!0)
}), en = ke.extend({
  kind: M("input"),
  params: _({
    sourceSlot: d().min(1).default("primary")
  })
}), tn = ke.extend({
  kind: M("color_grade"),
  params: mt
}), an = ke.extend({
  kind: M("lut_3d"),
  params: _({
    lutId: d().min(1).nullable(),
    intensity: m().min(0).max(1).default(1)
  })
}), nn = ke.extend({
  kind: M("transform"),
  params: _({
    translateX: m().finite().default(0),
    translateY: m().finite().default(0),
    scaleX: m().finite().default(1),
    scaleY: m().finite().default(1),
    rotationDeg: m().finite().default(0),
    opacity: m().min(0).max(1).default(1)
  })
}), sn = ke.extend({
  kind: M("blend"),
  params: _({
    mode: Ja.default("normal"),
    opacity: m().min(0).max(1).default(1)
  })
}), rn = ke.extend({
  kind: M("blur"),
  params: _({
    radius: m().min(0).max(256).default(0),
    direction: y(["both", "horizontal", "vertical"]).default("both")
  })
}), on = ke.extend({
  kind: M("output"),
  params: _({
    colorspace: y(["rec709", "srgb", "p3"]).default("rec709")
  })
}), dn = Pe("kind", [
  en,
  tn,
  an,
  nn,
  sn,
  rn,
  on
]), cn = _({
  id: d().min(1),
  fromNodeId: d().min(1),
  fromPort: d().min(1).default("out"),
  toNodeId: d().min(1),
  toPort: d().min(1).default("in")
}), un = _({
  id: d().min(1),
  name: d().min(1),
  nodes: w(dn),
  edges: w(cn)
});
function ln(t, e, a = 2) {
  const n = [], s = Math.max(1, a - 1);
  for (let i = 0; i < a; i++)
    for (let r = 0; r < a; r++)
      for (let o = 0; o < a; o++)
        n.push(o / s, r / s, i / s);
  return Zt.parse({
    id: t,
    title: e,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const cs = y([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Ut = y([
  "builtin_baseline",
  "external_enhanced"
]);
y([
  "ai:character-consistency",
  "ai:product-sku-consistency",
  "ai:style-palette-lock",
  "audio:voice-clone",
  "audio:tts",
  "audio:auto-ducking",
  "audio:loudness-norm",
  "audio:beat-detection",
  "subtitle:alignment",
  "video:lip-sync",
  "av:frame-locked-mux",
  "mcp:tool-proxy"
]);
const mn = y([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), fn = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Gt = _({
  id: d().min(1),
  displayName: d().min(1),
  tier: Ut,
  connectorId: d().min(1),
  externalVoiceId: d().min(1),
  referenceSampleUri: d().min(1).optional(),
  language: d().regex(
    fn,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: m().finite().min(0.5).max(2),
  emotion: mn,
  pitchSemitones: m().finite().min(-6).max(6),
  locked: U()
}), pn = _({
  enabled: U(),
  dialogueTrackIds: w(d().min(1)),
  bgmTrackIds: w(d().min(1)),
  attenuationDb: m().finite().max(0),
  attackMs: m().finite().nonnegative(),
  releaseMs: m().finite().nonnegative(),
  thresholdDb: m().finite().max(0)
}), Ft = We([
  M(48e3),
  M(44100)
]), zt = _({
  sampleRateHz: Ft,
  targetLufs: m().finite(),
  truePeakDbtp: m().finite().max(0),
  loudnessRangeLu: m().finite().positive(),
  ducking: pn
});
_({
  integratedLufs: m().finite(),
  truePeakDbtp: m().finite(),
  loudnessRangeLu: m().finite().nonnegative(),
  withinTolerance: U()
});
const hn = y([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), us = _({
  word: d().min(1),
  startTime: F,
  endTime: F,
  confidence: m().finite().min(0).max(1)
}).superRefine((t, e) => {
  Ve(t.endTime) < Ve(t.startTime) && e.addIssue({
    code: l.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), gn = _({
  tier: Ut,
  connectorId: d().min(1),
  measuredDriftMs: m().finite().nonnegative().optional()
}), Kt = _({
  id: d().min(1),
  kind: hn,
  videoTrackId: d().min(1),
  videoClipId: d().min(1),
  audioTrackId: d().min(1),
  audioClipId: d().min(1),
  videoTime: F,
  audioTime: F,
  toleranceMs: m().finite().positive().default(42),
  provenance: gn.optional()
}), ls = _({
  videoDurationMs: m().finite().nonnegative(),
  audioDurationMs: m().finite().nonnegative(),
  driftMs: m().finite().nonnegative(),
  fps: m().finite().positive(),
  sampleRateHz: Ft,
  maxAllowedDriftMs: m().finite().positive(),
  withinOneFrame: U(),
  measuredAt: d().min(1).optional()
}), _n = y([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), Ht = y([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), vn = /^[0-9a-fA-F]{64}$/, kn = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, qt = _({
  id: d().min(1),
  kind: _n,
  name: d().min(1),
  description: d(),
  canonicalTraitTokens: w(d().min(1)).default([]),
  referenceUris: w(d().min(1)).default([]),
  contentSha256: d().regex(
    vn,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: w(
    d().regex(
      kn,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: d().min(1).optional(),
  seedAnchor: m().int().optional(),
  framingAnchor: Ht.optional(),
  metadata: ve(d(), Ce()).optional()
}), yn = y(["project", "track", "clip"]), In = y(["strict", "guided"]), Wt = _({
  id: d().min(1),
  assetId: d().min(1),
  scope: yn,
  targetId: d().min(1).optional(),
  strength: In,
  weight: m().finite().min(0).max(1),
  enabled: U()
}).superRefine((t, e) => {
  (t.scope === "track" || t.scope === "clip") && (t.targetId === void 0 || t.targetId.trim().length === 0) && e.addIssue({
    code: l.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${t.id}' with scope '${t.scope}' must declare a non-empty targetId`
  });
});
y([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
y(["error", "warning"]);
const At = {
  project: 1,
  track: 2,
  clip: 3
}, bn = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function be(t, e) {
  if (t === null || typeof t != "object")
    return t;
  if (e.has(t))
    return e.get(t);
  if (t instanceof Date) {
    const r = new Date(t.getTime());
    return e.set(t, r), Object.freeze(r);
  }
  if (t instanceof RegExp) {
    const r = new RegExp(t.source, t.flags);
    return r.lastIndex = t.lastIndex, e.set(t, r), Object.freeze(r);
  }
  if (ArrayBuffer.isView(t)) {
    const r = new Uint8Array(
      t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength)
    );
    return e.set(t, r), r;
  }
  if (Array.isArray(t)) {
    const r = new Array(t.length);
    e.set(t, r);
    for (let o = 0; o < t.length; o += 1)
      r[o] = be(t[o], e);
    return Object.freeze(r);
  }
  if (t instanceof Map) {
    const r = /* @__PURE__ */ new Map();
    e.set(t, r);
    for (const [o, c] of t.entries())
      r.set(
        be(o, e),
        be(c, e)
      );
    return Object.freeze(r);
  }
  if (t instanceof Set) {
    const r = /* @__PURE__ */ new Set();
    e.set(t, r);
    for (const o of t.values())
      r.add(be(o, e));
    return Object.freeze(r);
  }
  const n = Object.getPrototypeOf(t) === null ? /* @__PURE__ */ Object.create(null) : {};
  e.set(t, n);
  const s = t, i = Object.keys(s);
  for (let r = 0; r < i.length; r += 1) {
    const o = i[r], c = be(s[o], e);
    o === "__proto__" ? Object.defineProperty(n, o, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[o] = c;
  }
  return Object.freeze(n);
}
function Qe(t) {
  return be(
    t,
    /* @__PURE__ */ new WeakMap()
  );
}
function xn(t, e) {
  return t.enabled ? t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId : !1;
}
function ms(t, e, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const p of t)
    n.set(p.id, p);
  const s = /* @__PURE__ */ new Map();
  for (const p of e) {
    if (!xn(p, a))
      continue;
    const R = s.get(p.assetId);
    R ? R.push(p) : s.set(p.assetId, [p]);
  }
  const i = [...s.keys()].sort(
    (p, R) => p.localeCompare(R)
  ), r = [], o = [], c = [];
  for (const p of i) {
    const R = s.get(p) ?? [];
    if (R.length === 0)
      continue;
    let b = R[0], x = At[b.scope];
    const j = [];
    for (let I = 1; I < R.length; I += 1) {
      const P = R[I], f = At[P.scope];
      f > x ? (b = P, x = f, j.length = 0) : f === x && (j.push(b), b = P);
    }
    j.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: b.id,
        assetId: p,
        scope: b.scope,
        message: `Multiple enabled '${b.scope}' locks target asset '${p}'; '${b.id}' overrides [${j.map((I) => I.id).join(", ")}].`
      })
    );
    const O = R.filter((I) => I.id !== b.id).map((I) => I.id), v = n.get(p) ?? null;
    if (!v)
      o.push(
        Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: "error",
          lockId: b.id,
          assetId: p,
          scope: b.scope,
          message: `ConsistencyLock '${b.id}' references missing assetId '${p}'.`
        })
      );
    else if (bn.has(v.kind)) {
      if (v.referenceUris.filter(
        (P) => typeof P == "string" && P.trim().length > 0
      ).length === 0) {
        const P = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: b.strength === "strict" ? "error" : "warning",
          lockId: b.id,
          assetId: p,
          scope: b.scope,
          message: `Asset '${v.id}' (${v.kind}) has no valid referenceUris required by ${b.strength} ConsistencyLock '${b.id}'.`
        });
        P.severity === "error" ? o.push(P) : c.push(P);
      }
    } else if (v.kind === "brand_palette" && (!v.brandHexColors || v.brandHexColors.length === 0)) {
      const I = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: b.strength === "strict" ? "error" : "warning",
        lockId: b.id,
        assetId: p,
        scope: b.scope,
        message: `Brand palette asset '${v.id}' has no brandHexColors defined for ${b.strength} ConsistencyLock '${b.id}'.`
      });
      I.severity === "error" ? o.push(I) : c.push(I);
    } else if (v.kind === "lut_preset" && !v.lutId) {
      const I = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: b.strength === "strict" ? "error" : "warning",
        lockId: b.id,
        assetId: p,
        scope: b.scope,
        message: `LUT preset asset '${v.id}' is missing lutId for ${b.strength} ConsistencyLock '${b.id}'.`
      });
      I.severity === "error" ? o.push(I) : c.push(I);
    }
    r.push(
      Object.freeze({
        assetId: p,
        lock: Qe(b),
        asset: v ? Qe(v) : null,
        effectiveScope: b.scope,
        overriddenLockIds: Object.freeze([...O])
      })
    );
  }
  const u = Object.freeze([...o, ...c]);
  return Object.freeze({
    target: Qe(a),
    effectiveLocks: Object.freeze(r),
    valid: o.length === 0,
    errors: Object.freeze(o),
    warnings: Object.freeze(c),
    issues: u
  });
}
const _e = "1.0.0", ot = "1.0.0", Y = "ovs.bridge.v1", J = m().int().nonnegative().refine((t) => Number.isSafeInteger(t) && t < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
});
y([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const oe = y(["human-workbench", "orca-plugin"]), ue = y(["propose_only", "commit"]), Xt = _({
  anchorKind: M("committed_clip"),
  trackId: d().min(1),
  clipId: d().min(1),
  timelineRange: q
}), Yt = _({
  anchorKind: M("committed_range"),
  trackId: d().min(1),
  timelineRange: q
}), Jt = _({
  anchorKind: M("candidate_take"),
  batchId: d().min(1),
  variantId: d().min(1),
  takeId: d().min(1)
});
Pe("anchorKind", [
  Xt,
  Yt,
  Jt
]);
y([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
y([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const Sn = Pe("anchorKind", [
  Xt,
  Yt
]), Rt = _({
  bridgeProtocolVersion: M(ot),
  coreSchemaVersion: M(_e),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedProjectRevision: J,
  targetAnchor: Sn,
  candidateRef: Jt,
  reason: d().optional()
}), ft = y([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function dt(t) {
  return t === "mock" ? "comfyui" : t;
}
const Qt = y([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), Tn = y(["Video", "Audio", "Subtitle"]), An = y([
  "ready",
  "promoted",
  "discarded"
]);
y([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
y([
  "studio.upsert_asset_lock",
  "studio.upsert_voice_profile",
  "studio.propose_av_sync",
  "studio.list_external_connectors",
  "studio.invoke_external_connector",
  "ovs_upsert_asset_lock",
  "ovs_upsert_voice_profile",
  "ovs_propose_av_sync",
  "ovs_list_external_connectors",
  "ovs_invoke_external_connector"
]);
y([
  "studio.get_state",
  "studio.get_selection",
  "studio.propose_generation",
  "studio.promote_take",
  "studio.update_grade",
  "studio.export_plan",
  "ovs_get_state",
  "ovs_get_selection",
  "ovs_propose_generation",
  "ovs_promote_take",
  "ovs_update_grade",
  "ovs_export_plan",
  // Phase 2 v1.1 additive operations
  "studio.upsert_asset_lock",
  "studio.upsert_voice_profile",
  "studio.propose_av_sync",
  "studio.list_external_connectors",
  "studio.invoke_external_connector",
  "ovs_upsert_asset_lock",
  "ovs_upsert_voice_profile",
  "ovs_propose_av_sync",
  "ovs_list_external_connectors",
  "ovs_invoke_external_connector"
]);
const pt = _({
  anchorKind: M("saved_clip"),
  trackId: d().min(1),
  clipId: d().min(1),
  timelineRange: q
}), ea = _({
  anchorKind: M("saved_range"),
  trackId: d().min(1),
  timelineRange: q
}), ta = _({
  anchorKind: M("candidate_take"),
  batchId: d().min(1),
  variantId: d().min(1),
  takeId: d().min(1),
  trackId: d().min(1).optional(),
  clipId: d().min(1).optional()
}), Rn = Pe("anchorKind", [
  pt,
  ea,
  ta
]), Cn = _({
  entityKind: M("saved_clip"),
  clipId: d().min(1),
  trackId: d().min(1),
  name: d().min(1),
  startSec: m().finite().nonnegative(),
  durationSec: m().finite().positive(),
  sourceBatchId: d().min(1).nullable(),
  sourceTakeId: d().min(1).nullable(),
  model: ft.nullable(),
  modelName: d().min(1).nullable().optional(),
  gradePreset: Qt,
  lutIntensity: m().min(0).max(1)
}), Nn = _({
  id: d().min(1),
  trackId: d().min(1),
  coreTrackId: d().min(1),
  name: d().min(1),
  kind: Tn,
  clipIds: w(d().min(1)),
  clips: w(Cn)
}), aa = _({
  entityKind: M("candidate_take"),
  batchId: d().min(1),
  takeId: d().min(1),
  variantId: d().min(1),
  providerId: Le,
  model: ft,
  modelName: d().min(1).optional(),
  prompt: d().min(1),
  status: An,
  durationSec: m().finite().positive(),
  score: m().min(0).max(1),
  latencyMs: m().nonnegative(),
  seed: m().int(),
  previewSummary: d().min(1),
  promotedClipId: d().min(1).nullable(),
  assetUri: d().min(1).optional()
}), wn = _({
  batchId: d().min(1),
  prompt: d().min(1),
  status: d().min(1),
  mode: y(["core-linked", "standalone"]),
  createdAt: m().int().nonnegative(),
  models: w(ft),
  targetTrackId: d().min(1).optional(),
  targetClipId: d().min(1).optional(),
  providers: w(Le),
  takes: w(aa)
}), En = _({
  mode: y(["core-linked", "standalone"]),
  workbenchUrl: d().min(1),
  reachable: U(),
  lastCheckedAt: m().int().nonnegative(),
  note: d()
}), On = _({
  schemaVersion: M(Y),
  coreSchemaVersion: M(_e),
  projectId: d().min(1),
  projectEpoch: d().min(1),
  projectName: d().min(1),
  fps: m().finite().positive(),
  revision: J,
  activeGradePreset: Qt,
  bridge: En,
  playhead: F,
  selectionAnchor: Rn.nullable(),
  tracks: w(Nn),
  batches: w(wn),
  activeTakes: ve(d(), d().nullable()),
  updatedAt: m().int().nonnegative()
}), $n = Pe("anchorKind", [
  pt,
  ea
]), na = _({
  schemaVersion: M(Y),
  operation: y(["studio.promote_take", "ovs_promote_take"]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  targetAnchor: $n,
  candidateRef: ta,
  reason: d().optional()
}), sa = _({
  schemaVersion: M(Y).optional(),
  batchId: d().min(1),
  takeId: d().min(1),
  variantId: d().min(1).optional(),
  targetTrackId: d().min(1).optional(),
  expectedRevision: J,
  expectedProjectId: d().min(1).optional(),
  clipName: d().min(1).optional(),
  actor: oe.optional(),
  applyMode: ue.optional(),
  reason: d().optional()
});
We([
  na,
  sa
]);
_({
  schemaVersion: M(Y),
  operation: y(["studio.update_grade", "ovs_update_grade"]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  targetAnchor: pt,
  graphId: d().min(1),
  nodeId: d().min(1),
  gradeParams: mt.partial(),
  reason: d().optional()
});
const Mn = _({
  schemaVersion: M(Y),
  operation: y(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  assetReference: qt.optional(),
  lock: Wt,
  reason: d().optional()
}), Vn = _({
  schemaVersion: M(Y),
  operation: y(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  voiceProfile: Gt,
  audioMixSpec: zt.optional(),
  reason: d().optional()
}), Pn = _({
  schemaVersion: M(Y),
  operation: y(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  syncAnchor: Kt,
  reason: d().optional()
});
_({
  schemaVersion: M(Y),
  operation: y([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: oe.optional(),
  projectId: d().min(1).optional(),
  capability: d().min(1).optional()
});
const Ln = _({
  schemaVersion: M(Y),
  operation: y([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: oe,
  applyMode: ue,
  projectId: d().min(1),
  expectedRevision: J,
  connectorId: d().min(1).optional(),
  capability: d().min(1),
  toolName: d().min(1).optional(),
  args: ve(d(), Ce()),
  reason: d().optional()
});
We([
  Mn,
  Vn,
  Pn,
  Ln
]);
function Ct(t, e) {
  const a = (e ? t.nodeGraphs.find((r) => r.id === e) : void 0) ?? t.nodeGraphs[0];
  let n = 0, s = a?.name ?? "";
  if (a) {
    const r = a.nodes.find((o) => o.kind === "lut_3d");
    if (r && r.kind === "lut_3d") {
      n = r.params.intensity;
      const o = r.params.lutId ? t.luts.find((c) => c.id === r.params.lutId) : void 0;
      o && (s = `${s} ${o.title}`);
    } else {
      const o = a.nodes.find((c) => c.kind === "color_grade");
      o && o.kind === "color_grade" && (n = o.params.lutIntensity);
    }
  }
  const i = s.toLowerCase();
  return i.includes("teal") || i.includes("orange") ? { preset: "teal_orange", lutIntensity: n } : i.includes("kodak") || i.includes("2383") ? { preset: "kodak_2383", lutIntensity: n } : i.includes("bw") || i.includes("mono") || i.includes("noir") ? { preset: "bw_contrast", lutIntensity: n } : { preset: "rec709", lutIntensity: n };
}
function jn(t) {
  const e = /* @__PURE__ */ new Map(), a = [];
  let n = 0, s = 0, i = 0;
  for (const r of t.tracks)
    if (r.kind !== "take-candidates") {
      if (r.kind === "video") {
        n += 1;
        const o = `V${n}`;
        e.set(r.id, o), a.push({
          coreTrack: r,
          companionTrackId: o,
          companionKind: "Video"
        });
      } else if (r.kind === "audio") {
        s += 1;
        const o = `A${s}`;
        e.set(r.id, o), a.push({
          coreTrack: r,
          companionTrackId: o,
          companionKind: "Audio"
        });
      } else if (r.kind === "subtitle") {
        i += 1;
        const o = `S${i}`;
        e.set(r.id, o), a.push({
          coreTrack: r,
          companionTrackId: o,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: e, companionTracks: a };
}
function Nt(t) {
  return t === "active" ? "promoted" : t === "candidate" ? "ready" : "discarded";
}
function ia(t) {
  const e = [];
  for (const i of t.tracks)
    for (const r of i.clips)
      for (const o of r.takes)
        e.push({ take: o, clip: r, track: i });
  const a = /* @__PURE__ */ new Map(), n = [], s = /* @__PURE__ */ new Set();
  for (const i of t.generationBatches) {
    const r = [];
    for (const o of i.variants) {
      const c = e.find(
        (x) => !s.has(x.take.id) && x.take.batchId === i.id && (x.take.variantId === o.id || x.take.variantId === void 0 && x.take.id === o.id)
      ), u = c?.take.id ?? o.id;
      c && s.add(c.take.id);
      const p = c ? Nt(c.take.status) : o.status === "succeeded" ? "ready" : "discarded", R = c && c.take.status === "active" ? c.clip.id : null, b = aa.parse({
        entityKind: "candidate_take",
        batchId: i.id,
        takeId: u,
        variantId: o.id,
        providerId: o.providerId,
        model: dt(o.providerId),
        modelName: o.modelName,
        prompt: c?.take.prompt ?? i.prompt,
        status: p,
        durationSec: i.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: o.latencyMs ?? 0,
        seed: c?.take.seed ?? o.seed ?? 0,
        previewSummary: c?.take.label ?? `${o.providerId} (${o.modelName})`,
        promotedClipId: R,
        assetUri: c?.take.mediaRef.uri ?? o.assetUri
      });
      r.push(b), n.push({
        takeId: u,
        batchId: i.id,
        variantId: o.id,
        status: p,
        durationSec: i.durationSeconds,
        ownerClipId: c?.clip.id,
        ownerTrackKind: c?.track.kind,
        batchTargetClipId: i.targetClipId,
        candidateTake: b
      });
    }
    a.set(i.id, r);
  }
  for (const i of e)
    s.has(i.take.id) || n.push({
      takeId: i.take.id,
      batchId: i.take.batchId,
      variantId: i.take.variantId,
      status: Nt(i.take.status),
      durationSec: Ve(i.clip.sourceRange.duration),
      ownerClipId: i.clip.id,
      ownerTrackKind: i.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function Dn(t) {
  if (!t.selectedClipId) return null;
  for (const e of t.tracks) {
    const a = e.clips.find((n) => n.id === t.selectedClipId);
    if (a) {
      if (e.kind === "take-candidates") {
        const n = a.takes.find((i) => i.status === "candidate") ?? a.takes[0];
        if (n?.batchId && n.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: n.batchId,
            variantId: n.variantId,
            takeId: n.id
          };
        const s = a.metadata;
        return s && typeof s.batchId == "string" && s.batchId.length > 0 && typeof s.variantId == "string" && s.variantId.length > 0 && typeof s.takeId == "string" && s.takeId.length > 0 ? {
          anchorKind: "candidate_take",
          batchId: s.batchId,
          variantId: s.variantId,
          takeId: s.takeId
        } : null;
      }
      return {
        anchorKind: "committed_clip",
        trackId: e.id,
        clipId: a.id,
        timelineRange: H(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function Bn(t, e) {
  return t ? t.anchorKind === "committed_clip" ? {
    anchorKind: "saved_clip",
    trackId: e?.get(t.trackId) ?? t.trackId,
    clipId: t.clipId,
    timelineRange: t.timelineRange
  } : t.anchorKind === "committed_range" ? {
    anchorKind: "saved_range",
    trackId: e?.get(t.trackId) ?? t.trackId,
    timelineRange: t.timelineRange
  } : {
    anchorKind: "candidate_take",
    batchId: t.batchId,
    variantId: t.variantId,
    takeId: t.takeId
  } : null;
}
function fs(t) {
  const e = {};
  for (const x of t.tracks)
    if (x.kind !== "take-candidates")
      for (const j of x.clips)
        e[j.id] = j.activeTakeId ?? null;
  const a = Date.parse(t.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: s, companionTracks: i } = jn(t), { byBatch: r } = ia(t), o = t.selectedClipId ? t.tracks.flatMap((x) => x.clips).find((x) => x.id === t.selectedClipId) : void 0, { preset: c } = Ct(
    t,
    o?.nodeGraphId
  ), u = /* @__PURE__ */ new Map();
  for (const x of t.generationBatches)
    for (const j of x.variants)
      u.set(j.id, j.modelName);
  const p = i.map(
    ({ coreTrack: x, companionTrackId: j, companionKind: O }) => ({
      id: j,
      trackId: j,
      coreTrackId: x.id,
      name: x.name,
      kind: O,
      clipIds: x.clips.map((v) => v.id),
      clips: x.clips.map((v) => {
        const I = v.activeTakeId ? v.takes.find((C) => C.id === v.activeTakeId) : void 0, { preset: P, lutIntensity: f } = Ct(
          t,
          v.nodeGraphId
        ), B = I ? dt(I.providerId) : null, L = I ? (I.variantId ? u.get(I.variantId) : void 0) ?? I.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: v.id,
          trackId: j,
          name: v.name,
          startSec: Ve(v.timelineStart),
          durationSec: Ve(v.sourceRange.duration),
          sourceBatchId: I?.batchId ?? null,
          sourceTakeId: v.activeTakeId ?? null,
          model: B,
          modelName: L,
          gradePreset: P,
          lutIntensity: f
        };
      })
    })
  ), R = t.generationBatches.map((x) => {
    const j = Date.parse(x.createdAt), O = Number.isFinite(j) && j >= 0 ? Math.trunc(j) : 0, v = Array.from(
      new Set(x.providers.map(dt))
    );
    return {
      batchId: x.id,
      prompt: x.prompt,
      status: x.status,
      mode: "core-linked",
      createdAt: O,
      models: v,
      targetTrackId: x.targetTrackId ? s.get(x.targetTrackId) ?? x.targetTrackId : void 0,
      targetClipId: x.targetClipId,
      providers: x.providers,
      takes: r.get(x.id) ?? []
    };
  }), b = Dn(t);
  return On.parse({
    schemaVersion: Y,
    coreSchemaVersion: _e,
    projectId: t.id,
    projectEpoch: `${t.id}:ep1`,
    projectName: t.name,
    fps: t.settings.fps,
    revision: t.revision,
    activeGradePreset: c,
    bridge: {
      mode: "core-linked",
      workbenchUrl: "http://127.0.0.1:5178",
      reachable: !0,
      lastCheckedAt: n,
      note: "video-studio-core authoritative; plugin proposals use propose_only"
    },
    playhead: t.playhead,
    selectionAnchor: Bn(b, s),
    tracks: p,
    batches: R,
    activeTakes: e,
    updatedAt: n
  });
}
function wt(t, e) {
  if (!e)
    return t.tracks.find((i) => i.kind === "video");
  const a = t.tracks.find((i) => i.id === e);
  if (a) return a;
  const n = e.toUpperCase(), s = /^([VAST])(\d+)$/.exec(n);
  if (s) {
    const i = s[1], r = Number.parseInt(s[2] ?? "1", 10);
    if (r >= 1) {
      if (i === "V") {
        const o = t.tracks.filter((c) => c.kind === "video");
        return o[r - 1] ? o[r - 1] : r === 2 ? t.tracks.find((c) => c.kind === "take-candidates") : void 0;
      }
      if (i === "T")
        return t.tracks.filter((o) => o.kind === "take-candidates")[r - 1];
      if (i === "A")
        return t.tracks.filter((o) => o.kind === "audio")[r - 1];
      if (i === "S")
        return t.tracks.filter((o) => o.kind === "subtitle")[r - 1];
    }
  }
}
function Et(t, e, a, n) {
  if (!t)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Candidate take "${n}" was not found in project`
    };
  if (t.status === "promoted")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Take "${n}" is already promoted/active, not an unadopted candidate`
    };
  if (t.status !== "ready")
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" has status "${t.status}" and cannot be promoted`
    };
  if (t.batchId !== e)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" belongs to batch "${String(t.batchId ?? "none")}", not "${e}"`
    };
  if (a !== void 0 && t.variantId !== a)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Take "${n}" has variantId "${String(t.variantId ?? "none")}", not "${a}"`
    };
  const s = a ?? t.variantId;
  return s ? { ok: !0, entry: t, variantId: s } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${n}" is missing variantId provenance`
  };
}
function ps(t, e) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = t;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== Y)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: n } = ia(e);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const O = a.targetAnchor, v = typeof O == "object" && O !== null ? O.anchorKind : void 0;
    if (v !== "saved_clip" && v !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(v)}"`
      };
    const I = a.candidateRef;
    if (typeof I == "object" && I !== null && I.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(I.anchorKind)}"`
      };
    const P = na.safeParse(t);
    if (!P.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: P.error.issues.map((D) => D.message).join("; ")
      };
    const f = P.data;
    if (f.projectId !== e.id)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Project ID mismatch: expected "${e.id}", received "${f.projectId}"`
      };
    if (f.expectedRevision !== e.revision)
      return {
        ok: !1,
        code: "REVISION_CONFLICT",
        message: `Expected revision ${f.expectedRevision} does not match current project revision ${e.revision}`,
        currentRevision: e.revision
      };
    if (f.actor === "orca-plugin" && f.applyMode === "commit")
      return {
        ok: !1,
        code: "UNAUTHORIZED_APPLY",
        message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
      };
    const B = wt(e, f.targetAnchor.trackId);
    if (!B)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${f.targetAnchor.trackId}" not found`
      };
    if (B.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${B.id}" is a take-candidates track, not saved timeline content`
      };
    let L;
    if (f.targetAnchor.anchorKind === "saved_clip") {
      const D = f.targetAnchor.clipId, z = B.clips.find((Ne) => Ne.id === D);
      if (!z)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${D}" not found on track "${B.id}"`
        };
      L = {
        anchorKind: "committed_clip",
        trackId: B.id,
        clipId: z.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    } else
      L = {
        anchorKind: "committed_range",
        trackId: B.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    const C = n.find(
      (D) => D.takeId === f.candidateRef.takeId && D.batchId === f.candidateRef.batchId && D.variantId === f.candidateRef.variantId
    ) ?? n.find(
      (D) => D.takeId === f.candidateRef.takeId && D.batchId === f.candidateRef.batchId
    ) ?? n.find((D) => D.takeId === f.candidateRef.takeId), G = Et(
      C,
      f.candidateRef.batchId,
      f.candidateRef.variantId,
      f.candidateRef.takeId
    );
    return G.ok ? { ok: !0, proposal: Rt.parse({
      bridgeProtocolVersion: ot,
      coreSchemaVersion: _e,
      actor: f.actor,
      applyMode: f.applyMode,
      projectId: f.projectId,
      expectedProjectRevision: f.expectedRevision,
      targetAnchor: L,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: f.candidateRef.batchId,
        variantId: G.variantId,
        takeId: f.candidateRef.takeId
      },
      reason: f.reason
    }), committed: !1 } : G;
  }
  const i = sa.safeParse(t);
  if (!i.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: i.error.issues.map((O) => O.message).join("; ")
    };
  const r = i.data, o = r.actor ?? "orca-plugin", c = r.applyMode ?? "propose_only";
  if (r.expectedProjectId && r.expectedProjectId !== e.id)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${e.id}", received "${r.expectedProjectId}"`
    };
  if (r.expectedRevision !== e.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      message: `Expected revision ${r.expectedRevision} does not match current project revision ${e.revision}`,
      currentRevision: e.revision
    };
  if (o === "orca-plugin" && c === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
    };
  const u = wt(e, r.targetTrackId);
  if (!u)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Target track "${String(r.targetTrackId ?? "V1")}" not found`
    };
  if (u.kind === "take-candidates")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Target track "${u.id}" is a take-candidates track, not saved timeline content`
    };
  const p = (r.variantId ? n.find(
    (O) => O.takeId === r.takeId && O.batchId === r.batchId && O.variantId === r.variantId
  ) : void 0) ?? n.find((O) => O.takeId === r.takeId && O.batchId === r.batchId) ?? n.find((O) => O.takeId === r.takeId), R = Et(
    p,
    r.batchId,
    r.variantId,
    r.takeId
  );
  if (!R.ok)
    return R;
  const b = (r.clipName ? u.clips.find((O) => O.name === r.clipName) : void 0) ?? (R.entry.ownerClipId ? u.clips.find((O) => O.id === R.entry.ownerClipId) : void 0) ?? (R.entry.batchTargetClipId ? u.clips.find((O) => O.id === R.entry.batchTargetClipId) : void 0) ?? (e.selectedClipId ? u.clips.find((O) => O.id === e.selectedClipId) : void 0) ?? u.clips[0], x = b ? {
    anchorKind: "committed_clip",
    trackId: u.id,
    clipId: b.id,
    timelineRange: H(
      b.timelineStart,
      b.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: u.id,
    timelineRange: H(
      e.playhead,
      V(
        Math.max(
          1,
          La(
            R.entry.durationSec ?? 5,
            e.settings.fps
          ).value
        ),
        e.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Rt.parse({
    bridgeProtocolVersion: ot,
    coreSchemaVersion: _e,
    actor: o,
    applyMode: c,
    projectId: e.id,
    expectedProjectRevision: r.expectedRevision,
    targetAnchor: x,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: r.batchId,
      variantId: R.variantId,
      takeId: r.takeId
    },
    reason: r.reason
  }), committed: !1 };
}
const Zn = _({
  schemaVersion: y(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: U().default(!0),
  includeMarkers: U().default(!0),
  prettyPrint: U().default(!0)
}), Un = _({
  version: y(["1.10", "1.11"]).default("1.10"),
  targetApp: y(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: y(["relative", "absolute"]).default("relative"),
  includeSubtitles: U().default(!0)
}), Gn = _({
  container: y(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: y(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: y(["aac", "pcm_s16le"]).default("aac"),
  width: m().int().positive(),
  height: m().int().positive(),
  fps: m().finite().positive(),
  bitrateKbps: m().int().positive().default(18e3),
  pixelFormat: y(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: d().min(1)
}), Fn = y(["otio", "fcpxml", "local-render"]), zn = _({
  id: d().min(1),
  projectId: d().min(1),
  projectRevision: J,
  format: Fn,
  range: q.optional(),
  otio: Zn.optional(),
  fcpxml: Un.optional(),
  localRender: Gn.optional(),
  createdAt: d().min(1)
}).superRefine((t, e) => {
  t.format === "otio" && !t.otio && e.addIssue({
    code: l.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), t.format === "fcpxml" && !t.fcpxml && e.addIssue({
    code: l.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), t.format === "local-render" && !t.localRender && e.addIssue({
    code: l.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), Kn = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Hn = y([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), qn = y(["16:9", "9:16", "1:1"]), Wn = We([
  M(-14),
  M(-16)
]), Xn = y([
  "auto_progressive",
  "builtin_baseline_only"
]), Yn = _({
  shotIndex: m().int().nonnegative(),
  startSec: m().finite().nonnegative(),
  durationSec: m().finite().positive(),
  framing: Ht,
  cameraMotion: Hn,
  visualSummary: d().min(1),
  voiceoverLine: d().optional(),
  onScreenText: d().optional(),
  cutOnBeat: U()
}), Jn = _({
  id: d().min(1),
  sourceVideoUri: d().min(1),
  durationSec: m().finite().positive(),
  fps: m().finite().positive().min(Ae).max(Me),
  aspectRatio: qn,
  estimatedBpm: m().finite().positive(),
  dominantPaletteHex: w(
    d().regex(
      Kn,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: d().min(1),
  shots: w(Yn)
}), Qn = _({
  breakdownId: d().min(1),
  targetBrandName: d().min(1),
  targetAssetIds: w(d().min(1)),
  targetVoiceProfileId: d().min(1),
  targetLufs: Wn,
  executionMode: Xn
});
function ct(t) {
  if (t === null || typeof t != "object")
    return t;
  if (t instanceof Date)
    return new Date(t.getTime());
  if (Array.isArray(t))
    return t.map((a) => ct(a));
  const e = {};
  for (const [a, n] of Object.entries(t))
    e[a] = ct(n);
  return e;
}
function es(t) {
  const e = globalThis.structuredClone;
  return typeof e == "function" ? e(t) : ct(t);
}
function X(t) {
  return es(t);
}
class hs {
  _current;
  _undoStack = [];
  _redoStack = [];
  _maxDepth;
  _now;
  constructor(e, a = {}) {
    const n = a.maxDepth ?? 100;
    if (!Number.isInteger(n) || n < 1)
      throw new RangeError(
        `CommandHistory maxDepth must be an integer >= 1, received ${n}`
      );
    this._current = X(e), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return X(this._current);
  }
  get canUndo() {
    return this._undoStack.length > 0;
  }
  get canRedo() {
    return this._redoStack.length > 0;
  }
  get undoStackSize() {
    return this._undoStack.length;
  }
  get redoStackSize() {
    return this._redoStack.length;
  }
  get maxDepth() {
    return this._maxDepth;
  }
  getUndoLabels() {
    return this._undoStack.map((e) => e.label);
  }
  getRedoLabels() {
    return this._redoStack.map((e) => e.label);
  }
  execute(e) {
    const a = X(this._current), n = X(this._current), s = X(e.apply(n));
    return this._undoStack.push({
      label: e.label,
      before: a,
      after: s,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = s, X(this._current);
  }
  push(e, a) {
    return this.execute({
      label: e,
      apply: () => a
    });
  }
  undo() {
    const e = this._undoStack.pop();
    return e ? (this._redoStack.push(e), this._current = X(e.before), X(this._current)) : null;
  }
  redo() {
    const e = this._redoStack.pop();
    return e ? (this._undoStack.push(e), this._current = X(e.after), X(this._current)) : null;
  }
  reset(e) {
    this._current = X(e), this._undoStack = [], this._redoStack = [];
  }
}
const ts = _({
  width: m().int().positive(),
  height: m().int().positive(),
  fps: m().finite().positive().min(Ae).max(Me),
  sampleRate: m().int().positive().default(48e3),
  colorSpace: y(["rec709", "srgb", "p3"]).default("rec709")
}), ra = _({
  schemaVersion: M(_e),
  id: d().min(1),
  name: d().min(1),
  revision: J,
  settings: ts,
  tracks: w(Ka),
  nodeGraphs: w(un),
  luts: w(Zt),
  generationBatches: w(Xa),
  exportManifests: w(zn),
  playhead: F,
  selectedClipId: d().min(1).nullable().optional(),
  createdAt: d().min(1),
  updatedAt: d().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: w(qt).optional(),
  consistencyLocks: w(Wt).optional(),
  voiceProfiles: w(Gt).optional(),
  audioMixSpec: zt.optional(),
  avSyncAnchors: w(Kt).optional(),
  referenceBreakdown: Jn.optional(),
  brandReplicationBrief: Qn.optional()
});
function gs(t = {}) {
  const e = t.id ?? "proj_ovs_promo_01", a = t.name ?? "Orca Product Launch — 15s Promo", n = t.fps ?? 24, s = t.width ?? 1920, i = t.height ?? 1080, r = t.timestamp ?? "2026-11-30T00:00:00.000Z", o = Math.max(1, Math.round(n)), c = o * 4, u = o * 6, p = o * 5, R = c + u + p, b = ln(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), x = "graph_hero_grade", j = {
    schemaVersion: _e,
    id: e,
    name: a,
    revision: 1,
    settings: {
      width: s,
      height: i,
      fps: n,
      sampleRate: 48e3,
      colorSpace: "rec709"
    },
    luts: [b],
    nodeGraphs: [
      {
        id: x,
        name: "Hero Shot Primary Grade + 3D LUT",
        nodes: [
          {
            id: "node_in",
            kind: "input",
            label: "Clip Input",
            position: { x: 40, y: 120 },
            enabled: !0,
            params: { sourceSlot: "primary" }
          },
          {
            id: "node_grade",
            kind: "color_grade",
            label: "Primary Wheels",
            position: { x: 240, y: 120 },
            enabled: !0,
            params: {
              ...Ya,
              contrast: 1.08,
              saturation: 1.05,
              temperature: 4
            }
          },
          {
            id: "node_lut",
            kind: "lut_3d",
            label: "3D LUT Look",
            position: { x: 440, y: 120 },
            enabled: !0,
            params: {
              lutId: b.id,
              intensity: 0.85
            }
          },
          {
            id: "node_out",
            kind: "output",
            label: "Display Output",
            position: { x: 640, y: 120 },
            enabled: !0,
            params: { colorspace: "rec709" }
          }
        ],
        edges: [
          {
            id: "edge_in_grade",
            fromNodeId: "node_in",
            fromPort: "out",
            toNodeId: "node_grade",
            toPort: "in"
          },
          {
            id: "edge_grade_lut",
            fromNodeId: "node_grade",
            fromPort: "out",
            toNodeId: "node_lut",
            toPort: "in"
          },
          {
            id: "edge_lut_out",
            fromNodeId: "node_lut",
            fromPort: "out",
            toNodeId: "node_out",
            toPort: "in"
          }
        ]
      }
    ],
    tracks: [
      {
        id: "trk_v1",
        name: "V1 Main Edit",
        kind: "video",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_hook",
            name: "01 Hook — Macro Reveal",
            sourceRange: H(
              V(0, n),
              V(c, n)
            ),
            timelineStart: V(0, n),
            mediaRef: {
              uri: "ovs://media/hook-macro-reveal.mov",
              kind: "generated",
              mimeType: "video/quicktime"
            },
            activeTakeId: "take_hook_veo_01",
            takes: [
              {
                id: "take_hook_veo_01",
                clipId: "clip_hook",
                batchId: "batch_promo_01",
                variantId: "var_veo_01",
                providerId: "veo",
                label: "Veo 3 — Macro Studio Sweep",
                status: "active",
                mediaRef: {
                  uri: "ovs://media/hook-macro-reveal.mov",
                  kind: "generated"
                },
                prompt: "Macro studio dolly reveal of anodized aluminum chassis, rim light",
                seed: 4201,
                score: 0.94,
                createdAt: r
              }
            ],
            nodeGraphId: x,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_hero",
            name: "02 Hero — Product Orbit",
            sourceRange: H(
              V(0, n),
              V(u, n)
            ),
            timelineStart: V(c, n),
            mediaRef: {
              uri: "ovs://media/hero-orbit-kling.mov",
              kind: "generated",
              mimeType: "video/quicktime"
            },
            activeTakeId: "take_hero_kling_01",
            takes: [
              {
                id: "take_hero_kling_01",
                clipId: "clip_hero",
                batchId: "batch_promo_01",
                variantId: "var_kling_01",
                providerId: "kling",
                label: "Kling 2.0 — Specular Orbit (Active)",
                status: "active",
                mediaRef: {
                  uri: "ovs://media/hero-orbit-kling.mov",
                  kind: "generated"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8821,
                score: 0.96,
                createdAt: r
              },
              {
                id: "take_hero_runway_02",
                clipId: "clip_hero",
                batchId: "batch_promo_01",
                variantId: "var_runway_01",
                providerId: "runway",
                label: "Runway Gen-4 — Slow Push-In",
                status: "candidate",
                mediaRef: {
                  uri: "ovs://media/hero-push-runway.mov",
                  kind: "generated"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8822,
                score: 0.89,
                createdAt: r
              }
            ],
            nodeGraphId: x,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: V(c + o * 2, n),
                color: "#38BDF8"
              }
            ],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          },
          {
            id: "clip_cta",
            name: "03 Endcard — Logo Lockup",
            sourceRange: H(
              V(0, n),
              V(p, n)
            ),
            timelineStart: V(c + u, n),
            mediaRef: {
              uri: "ovs://media/cta-endcard.mov",
              kind: "video",
              mimeType: "video/quicktime"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: x,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_takes",
        name: "T1 Take Candidates",
        kind: "take-candidates",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_hero_alt_flux",
            name: "Alt Candidate — Flux Keyframe",
            sourceRange: H(
              V(0, n),
              V(u, n)
            ),
            timelineStart: V(c, n),
            mediaRef: {
              uri: "ovs://media/hero-alt-flux.png",
              kind: "image",
              mimeType: "image/png"
            },
            activeTakeId: null,
            takes: [
              {
                id: "take_hero_flux_03",
                clipId: "clip_hero_alt_flux",
                batchId: "batch_promo_01",
                variantId: "var_flux_01",
                providerId: "flux",
                label: "Flux Pro — Keyframe Candidate",
                status: "candidate",
                mediaRef: {
                  uri: "ovs://media/hero-alt-flux.png",
                  kind: "image",
                  mimeType: "image/png"
                },
                prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
                seed: 8823,
                score: 0.87,
                createdAt: r
              }
            ],
            nodeGraphId: null,
            markers: [],
            subtitleCues: [],
            beatMarkers: [],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_a1",
        name: "A1 Synth Pulse (120 BPM)",
        kind: "audio",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_bgm_01",
            name: "Upbeat Commercial Bed 120BPM",
            sourceRange: H(
              V(0, n),
              V(R, n)
            ),
            timelineStart: V(0, n),
            mediaRef: {
              uri: "ovs://media/bgm-120bpm.wav",
              kind: "audio",
              mimeType: "audio/wav"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: null,
            markers: [],
            subtitleCues: [],
            beatMarkers: [
              {
                id: "beat_01",
                time: V(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: V(o * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: V(c, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: V(c + u, n),
                strength: 0.95,
                barIndex: 5,
                beatIndex: 0,
                isDownbeat: !0
              }
            ],
            enabled: !0
          }
        ]
      },
      {
        id: "trk_s1",
        name: "S1 Captions (EN)",
        kind: "subtitle",
        muted: !1,
        solo: !1,
        locked: !1,
        markers: [],
        clips: [
          {
            id: "clip_sub_01",
            name: "Promo Captions",
            sourceRange: H(
              V(0, n),
              V(R, n)
            ),
            timelineStart: V(0, n),
            mediaRef: {
              uri: "ovs://subtitles/promo-en.srt",
              kind: "missing"
            },
            activeTakeId: null,
            takes: [],
            nodeGraphId: null,
            markers: [],
            beatMarkers: [],
            subtitleCues: [
              {
                id: "cue_01",
                range: H(
                  V(0, n),
                  V(c, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: H(
                  V(c, n),
                  V(u, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: H(
                  V(c + u, n),
                  V(p, n)
                ),
                text: "Orca Video Studio — Cut faster, finish in Resolve."
              }
            ],
            enabled: !0
          }
        ]
      }
    ],
    generationBatches: [
      {
        id: "batch_promo_01",
        projectId: e,
        targetTrackId: "trk_v1",
        targetClipId: "clip_hero",
        prompt: "Smooth 180-degree studio orbit, crisp specular highlights, dark cyclorama",
        negativePrompt: "motion blur, jitter, watermark, text artifacts",
        aspectRatio: "16:9",
        durationSeconds: 6,
        providers: ["veo", "kling", "runway", "flux"],
        status: "completed",
        createdAt: r,
        variants: [
          {
            id: "var_veo_01",
            batchId: "batch_promo_01",
            providerId: "veo",
            modelName: "veo-3-pro",
            status: "succeeded",
            seed: 4201,
            costEstimateUsd: 0.45,
            latencyMs: 18400,
            assetUri: "ovs://media/hook-macro-reveal.mov",
            createdAt: r,
            completedAt: r
          },
          {
            id: "var_kling_01",
            batchId: "batch_promo_01",
            providerId: "kling",
            modelName: "kling-2.0-master",
            status: "succeeded",
            seed: 8821,
            costEstimateUsd: 0.32,
            latencyMs: 14200,
            assetUri: "ovs://media/hero-orbit-kling.mov",
            createdAt: r,
            completedAt: r
          },
          {
            id: "var_runway_01",
            batchId: "batch_promo_01",
            providerId: "runway",
            modelName: "gen-4-turbo",
            status: "succeeded",
            seed: 8822,
            costEstimateUsd: 0.28,
            latencyMs: 11900,
            assetUri: "ovs://media/hero-push-runway.mov",
            createdAt: r,
            completedAt: r
          },
          {
            id: "var_flux_01",
            batchId: "batch_promo_01",
            providerId: "flux",
            modelName: "flux-1.1-pro",
            status: "succeeded",
            seed: 8823,
            costEstimateUsd: 0.06,
            latencyMs: 3200,
            assetUri: "ovs://media/hero-alt-flux.png",
            createdAt: r,
            completedAt: r
          }
        ]
      }
    ],
    exportManifests: [
      {
        id: "exp_otio_01",
        projectId: e,
        projectRevision: 1,
        format: "otio",
        otio: {
          schemaVersion: "0.16",
          includeTakeCandidates: !0,
          includeMarkers: !0,
          prettyPrint: !0
        },
        createdAt: r
      }
    ],
    playhead: V(c, n),
    selectedClipId: "clip_hero",
    createdAt: r,
    updatedAt: r
  };
  return ra.parse(j);
}
function ye(t, e, a, n) {
  try {
    const s = ie(t), i = ie(e);
    return s.num === i.num && s.den === i.den;
  } catch (s) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: s instanceof Error ? s.message : String(s)
    }), !0;
  }
}
function as(t) {
  const e = new Set(t.nodes.map((r) => r.id)), a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const r of t.nodes)
    a.set(r.id, 0), n.set(r.id, []);
  for (const r of t.edges) {
    if (!e.has(r.fromNodeId) || !e.has(r.toNodeId))
      continue;
    const o = n.get(r.fromNodeId);
    o && o.push(r.toNodeId), a.set(r.toNodeId, (a.get(r.toNodeId) ?? 0) + 1);
  }
  const s = [];
  for (const [r, o] of a.entries())
    o === 0 && s.push(r);
  const i = [];
  for (; s.length > 0; ) {
    const r = s.shift();
    if (r === void 0) break;
    i.push(r);
    const o = n.get(r) ?? [];
    for (const c of o) {
      const u = (a.get(c) ?? 0) - 1;
      a.set(c, u), u === 0 && s.push(c);
    }
  }
  if (i.length !== e.size) {
    const r = new Set(i);
    return {
      hasCycle: !0,
      cycleNodeIds: [...e].filter((c) => !r.has(c)),
      topologicalOrder: i
    };
  }
  return {
    hasCycle: !1,
    cycleNodeIds: [],
    topologicalOrder: i
  };
}
function _s(t) {
  const e = [], a = ra.safeParse(t);
  if (!a.success) {
    for (const v of a.error.issues)
      e.push({
        code: "SCHEMA_INVALID",
        path: v.path.join(".") || "project",
        message: v.message
      });
    return { valid: !1, issues: e };
  }
  const n = (v, I, P, f) => {
    v.has(I) ? e.push({
      code: "DUPLICATE_ID",
      path: P,
      message: `Duplicate ${f} id "${I}"`
    }) : v.add(I);
  }, s = t.settings.fps;
  t.playhead.value < 0 && e.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${t.playhead.value})`
  }), ye(t.playhead.rate, s, "playhead.rate", e) || e.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${t.playhead.rate}) does not match project.settings.fps (${s})`
  });
  const i = /* @__PURE__ */ new Set();
  t.luts.forEach((v, I) => {
    n(i, v.id, `luts[${I}].id`, "CubeLut3D");
  });
  const r = /* @__PURE__ */ new Set();
  t.nodeGraphs.forEach((v, I) => {
    n(r, v.id, `nodeGraphs[${I}].id`, "NodeGraph");
    const P = /* @__PURE__ */ new Set();
    let f = !1;
    v.nodes.forEach((C, G) => {
      n(
        P,
        C.id,
        `nodeGraphs[${I}].nodes[${G}].id`,
        "CompositorNode"
      ), C.kind === "output" && (f = !0), C.kind === "lut_3d" && C.params.lutId !== null && (i.has(C.params.lutId) || e.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${I}].nodes[${G}].params.lutId`,
        message: `LUT node "${C.id}" references missing CubeLut3D "${C.params.lutId}"`
      }));
    }), f || e.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${I}].nodes`,
      message: `NodeGraph "${v.id}" must contain at least one output node`
    });
    const B = /* @__PURE__ */ new Set();
    v.edges.forEach((C, G) => {
      n(
        B,
        C.id,
        `nodeGraphs[${I}].edges[${G}].id`,
        "CompositorEdge"
      ), P.has(C.fromNodeId) || e.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${I}].edges[${G}].fromNodeId`,
        message: `Edge "${C.id}" references missing fromNodeId "${C.fromNodeId}"`
      }), P.has(C.toNodeId) || e.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${I}].edges[${G}].toNodeId`,
        message: `Edge "${C.id}" references missing toNodeId "${C.toNodeId}"`
      }), C.fromNodeId === C.toNodeId && e.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${I}].edges[${G}]`,
        message: `Edge "${C.id}" forms a self-loop on node "${C.fromNodeId}"`
      });
    });
    const L = as(v);
    L.hasCycle && e.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${I}].edges`,
      message: `NodeGraph "${v.id}" contains a cycle involving nodes: ${L.cycleNodeIds.join(", ")}`
    });
  });
  const o = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
  t.tracks.forEach((v, I) => {
    n(o, v.id, `tracks[${I}].id`, "Track"), v.markers.forEach((f, B) => {
      n(
        p,
        f.id,
        `tracks[${I}].markers[${B}].id`,
        "Marker"
      );
    });
    const P = [];
    if (v.clips.forEach((f, B) => {
      const L = `tracks[${I}].clips[${B}]`;
      if (n(c, f.id, `${L}.id`, "Clip"), f.timelineStart.value < 0 && e.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${L}.timelineStart.value`,
        message: `Clip "${f.id}" has negative timelineStart (${f.timelineStart.value})`
      }), ye(
        f.timelineStart.rate,
        s,
        `${L}.timelineStart.rate`,
        e
      ) || e.push({
        code: "RATE_MISMATCH",
        path: `${L}.timelineStart.rate`,
        message: `Clip "${f.id}" timelineStart.rate (${f.timelineStart.rate}) does not match project.settings.fps (${s})`
      }), ye(
        f.sourceRange.startTime.rate,
        f.sourceRange.duration.rate,
        `${L}.sourceRange.duration.rate`,
        e
      ) || e.push({
        code: "RATE_MISMATCH",
        path: `${L}.sourceRange.duration.rate`,
        message: `Clip "${f.id}" sourceRange startTime.rate (${f.sourceRange.startTime.rate}) differs from duration.rate (${f.sourceRange.duration.rate})`
      }), f.sourceRange.duration.value <= 0)
        e.push({
          code: "NON_POSITIVE_DURATION",
          path: `${L}.sourceRange.duration.value`,
          message: `Clip "${f.id}" must have positive duration (received ${f.sourceRange.duration.value})`
        });
      else
        try {
          const $ = H(
            f.timelineStart,
            f.sourceRange.duration
          );
          Je($), Je(f.sourceRange), P.push({
            clipId: f.id,
            index: B,
            range: $
          });
        } catch ($) {
          e.push({
            code: "INVALID_TIME_RANGE",
            path: `${L}.timelineStart`,
            message: $ instanceof Error ? $.message : String($)
          });
        }
      f.nodeGraphId && !r.has(f.nodeGraphId) && e.push({
        code: "MISSING_NODE_GRAPH",
        path: `${L}.nodeGraphId`,
        message: `Clip "${f.id}" references unknown nodeGraphId "${f.nodeGraphId}"`
      });
      const C = [], G = /* @__PURE__ */ new Set();
      f.takes.forEach(($, D) => {
        const z = `${L}.takes[${D}]`;
        n(u, $.id, `${z}.id`, "TakeCandidate"), G.add($.id), $.clipId !== f.id && e.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${z}.clipId`,
          message: `Take "${$.id}" has clipId "${$.clipId}" but belongs to clip "${f.id}"`
        }), $.status === "active" && C.push($.id);
      }), C.length > 1 && e.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${L}.takes`,
        message: `Clip "${f.id}" has multiple active takes: ${C.join(", ")}`
      }), f.activeTakeId ? G.has(f.activeTakeId) ? C.includes(f.activeTakeId) || e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${L}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not have status="active"`
      }) : e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${L}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not exist in clip.takes`
      }) : C.length > 0 && e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${L}.activeTakeId`,
        message: `Clip "${f.id}" has active take "${C[0]}" but activeTakeId is unset`
      }), f.markers.forEach(($, D) => {
        n(
          p,
          $.id,
          `${L}.markers[${D}].id`,
          "Marker"
        );
      }), f.beatMarkers.forEach(($, D) => {
        const z = `${L}.beatMarkers[${D}]`;
        n(b, $.id, `${z}.id`, "AudioBeatMarker"), ye($.time.rate, s, `${z}.time.rate`, e) || e.push({
          code: "RATE_MISMATCH",
          path: `${z}.time.rate`,
          message: `AudioBeatMarker "${$.id}" time.rate (${$.time.rate}) does not match project.settings.fps (${s})`
        });
      }), f.subtitleCues.forEach(($, D) => {
        const z = `${L}.subtitleCues[${D}]`;
        if (n(R, $.id, `${z}.id`, "SubtitleCue"), $.range.startTime.value < 0 && e.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${z}.range.startTime.value`,
          message: `SubtitleCue "${$.id}" has negative start time`
        }), $.range.duration.value <= 0)
          e.push({
            code: "NON_POSITIVE_DURATION",
            path: `${z}.range.duration.value`,
            message: `SubtitleCue "${$.id}" must have positive duration`
          });
        else
          try {
            Je($.range);
          } catch (Ne) {
            e.push({
              code: "INVALID_TIME_RANGE",
              path: `${z}.range`,
              message: Ne instanceof Error ? Ne.message : String(Ne)
            });
          }
        (!ye(
          $.range.startTime.rate,
          s,
          `${z}.range.startTime.rate`,
          e
        ) || !ye(
          $.range.duration.rate,
          s,
          `${z}.range.duration.rate`,
          e
        )) && e.push({
          code: "RATE_MISMATCH",
          path: `${z}.range`,
          message: `SubtitleCue "${$.id}" range rate must match project.settings.fps (${s})`
        });
      });
    }), v.kind === "video" || v.kind === "subtitle")
      for (let f = 0; f < P.length; f++)
        for (let B = f + 1; B < P.length; B++) {
          const L = P[f], C = P[B];
          if (L && C)
            try {
              ja(L.range, C.range) && e.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${I}].clips[${C.index}]`,
                message: `Clip "${C.clipId}" overlaps clip "${L.clipId}" on ${v.kind} track "${v.id}"`
              });
            } catch (G) {
              e.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${I}].clips[${C.index}]`,
                message: G instanceof Error ? G.message : String(G)
              });
            }
        }
  });
  const x = /* @__PURE__ */ new Set(), j = /* @__PURE__ */ new Set();
  t.generationBatches.forEach((v, I) => {
    n(
      x,
      v.id,
      `generationBatches[${I}].id`,
      "GenerationBatch"
    ), v.variants.forEach((P, f) => {
      n(
        j,
        P.id,
        `generationBatches[${I}].variants[${f}].id`,
        "TakeVariant"
      );
    });
  });
  const O = /* @__PURE__ */ new Set();
  return t.exportManifests.forEach((v, I) => {
    n(
      O,
      v.id,
      `exportManifests[${I}].id`,
      "ExportManifest"
    );
  }), {
    valid: e.length === 0,
    issues: e
  };
}
export {
  zn as $,
  Ft as A,
  ss as B,
  cs as C,
  is as D,
  Je as E,
  Ht as F,
  ds as G,
  Un as H,
  Pa as I,
  ie as J,
  Ve as K,
  Gn as L,
  Va as M,
  Dt as N,
  _e as O,
  Le as P,
  Kt as Q,
  F as R,
  Fa as S,
  Ga as T,
  ls as U,
  Gt as V,
  us as W,
  ja as X,
  Zt as Y,
  l as Z,
  as as _,
  ns as a,
  rs as a0,
  fs as a1,
  ps as a2,
  hs as a3,
  gs as a4,
  Jn as a5,
  Qn as a6,
  mt as a7,
  os as a8,
  Ya as a9,
  U as b,
  w as c,
  Pe as d,
  y as e,
  Y as f,
  es as g,
  Xa as h,
  H as i,
  La as j,
  V as k,
  M as l,
  Ut as m,
  m as n,
  _ as o,
  zt as p,
  qt as q,
  ve as r,
  d as s,
  Wt as t,
  We as u,
  _s as v,
  ms as w,
  Qe as x,
  ra as y,
  Zn as z
};
