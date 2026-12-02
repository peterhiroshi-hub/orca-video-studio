/* Bundled offline from IcestoneTech/video-studio-core@8cac2bf7f4fa843f5fce3602a9cc872c8f15167b (@ovs/workbench-ui) */
var V;
(function(t) {
  t.assertEqual = (i) => {
  };
  function e(i) {
  }
  t.assertIs = e;
  function a(i) {
    throw new Error();
  }
  t.assertNever = a, t.arrayToEnum = (i) => {
    const s = {};
    for (const o of i)
      s[o] = o;
    return s;
  }, t.getValidEnumValues = (i) => {
    const s = t.objectKeys(i).filter((r) => typeof i[i[r]] != "number"), o = {};
    for (const r of s)
      o[r] = i[r];
    return t.objectValues(o);
  }, t.objectValues = (i) => t.objectKeys(i).map(function(s) {
    return i[s];
  }), t.objectKeys = typeof Object.keys == "function" ? (i) => Object.keys(i) : (i) => {
    const s = [];
    for (const o in i)
      Object.prototype.hasOwnProperty.call(i, o) && s.push(o);
    return s;
  }, t.find = (i, s) => {
    for (const o of i)
      if (s(o))
        return o;
  }, t.isInteger = typeof Number.isInteger == "function" ? (i) => Number.isInteger(i) : (i) => typeof i == "number" && Number.isFinite(i) && Math.floor(i) === i;
  function n(i, s = " | ") {
    return i.map((o) => typeof o == "string" ? `'${o}'` : o).join(s);
  }
  t.joinValues = n, t.jsonStringifyReplacer = (i, s) => typeof s == "bigint" ? s.toString() : s;
})(V || (V = {}));
var bt;
(function(t) {
  t.mergeShapes = (e, a) => ({
    ...e,
    ...a
    // second overwrites first
  });
})(bt || (bt = {}));
const y = V.arrayToEnum([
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
]), me = (t) => {
  switch (typeof t) {
    case "undefined":
      return y.undefined;
    case "string":
      return y.string;
    case "number":
      return Number.isNaN(t) ? y.nan : y.number;
    case "boolean":
      return y.boolean;
    case "function":
      return y.function;
    case "bigint":
      return y.bigint;
    case "symbol":
      return y.symbol;
    case "object":
      return Array.isArray(t) ? y.array : t === null ? y.null : t.then && typeof t.then == "function" && t.catch && typeof t.catch == "function" ? y.promise : typeof Map < "u" && t instanceof Map ? y.map : typeof Set < "u" && t instanceof Set ? y.set : typeof Date < "u" && t instanceof Date ? y.date : y.object;
    default:
      return y.unknown;
  }
}, p = V.arrayToEnum([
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
class ue extends Error {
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
    const a = e || function(s) {
      return s.message;
    }, n = { _errors: [] }, i = (s) => {
      for (const o of s.issues)
        if (o.code === "invalid_union")
          o.unionErrors.map(i);
        else if (o.code === "invalid_return_type")
          i(o.returnTypeError);
        else if (o.code === "invalid_arguments")
          i(o.argumentsError);
        else if (o.path.length === 0)
          n._errors.push(a(o));
        else {
          let r = n, c = 0;
          for (; c < o.path.length; ) {
            const l = o.path[c];
            c === o.path.length - 1 ? (r[l] = r[l] || { _errors: [] }, r[l]._errors.push(a(o))) : r[l] = r[l] || { _errors: [] }, r = r[l], c++;
          }
        }
    };
    return i(this), n;
  }
  static assert(e) {
    if (!(e instanceof ue))
      throw new Error(`Not a ZodError: ${e}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, V.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(e = (a) => a.message) {
    const a = {}, n = [];
    for (const i of this.issues)
      if (i.path.length > 0) {
        const s = i.path[0];
        a[s] = a[s] || [], a[s].push(e(i));
      } else
        n.push(e(i));
    return { formErrors: n, fieldErrors: a };
  }
  get formErrors() {
    return this.flatten();
  }
}
ue.create = (t) => new ue(t);
const at = (t, e) => {
  let a;
  switch (t.code) {
    case p.invalid_type:
      t.received === y.undefined ? a = "Required" : a = `Expected ${t.expected}, received ${t.received}`;
      break;
    case p.invalid_literal:
      a = `Invalid literal value, expected ${JSON.stringify(t.expected, V.jsonStringifyReplacer)}`;
      break;
    case p.unrecognized_keys:
      a = `Unrecognized key(s) in object: ${V.joinValues(t.keys, ", ")}`;
      break;
    case p.invalid_union:
      a = "Invalid input";
      break;
    case p.invalid_union_discriminator:
      a = `Invalid discriminator value. Expected ${V.joinValues(t.options)}`;
      break;
    case p.invalid_enum_value:
      a = `Invalid enum value. Expected ${V.joinValues(t.options)}, received '${t.received}'`;
      break;
    case p.invalid_arguments:
      a = "Invalid function arguments";
      break;
    case p.invalid_return_type:
      a = "Invalid function return type";
      break;
    case p.invalid_date:
      a = "Invalid date";
      break;
    case p.invalid_string:
      typeof t.validation == "object" ? "includes" in t.validation ? (a = `Invalid input: must include "${t.validation.includes}"`, typeof t.validation.position == "number" && (a = `${a} at one or more positions greater than or equal to ${t.validation.position}`)) : "startsWith" in t.validation ? a = `Invalid input: must start with "${t.validation.startsWith}"` : "endsWith" in t.validation ? a = `Invalid input: must end with "${t.validation.endsWith}"` : V.assertNever(t.validation) : t.validation !== "regex" ? a = `Invalid ${t.validation}` : a = "Invalid";
      break;
    case p.too_small:
      t.type === "array" ? a = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "more than"} ${t.minimum} element(s)` : t.type === "string" ? a = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at least" : "over"} ${t.minimum} character(s)` : t.type === "number" ? a = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "bigint" ? a = `Number must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${t.minimum}` : t.type === "date" ? a = `Date must be ${t.exact ? "exactly equal to " : t.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(t.minimum))}` : a = "Invalid input";
      break;
    case p.too_big:
      t.type === "array" ? a = `Array must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "less than"} ${t.maximum} element(s)` : t.type === "string" ? a = `String must contain ${t.exact ? "exactly" : t.inclusive ? "at most" : "under"} ${t.maximum} character(s)` : t.type === "number" ? a = `Number must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "bigint" ? a = `BigInt must be ${t.exact ? "exactly" : t.inclusive ? "less than or equal to" : "less than"} ${t.maximum}` : t.type === "date" ? a = `Date must be ${t.exact ? "exactly" : t.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(t.maximum))}` : a = "Invalid input";
      break;
    case p.custom:
      a = "Invalid input";
      break;
    case p.invalid_intersection_types:
      a = "Intersection results could not be merged";
      break;
    case p.not_multiple_of:
      a = `Number must be a multiple of ${t.multipleOf}`;
      break;
    case p.not_finite:
      a = "Number must be finite";
      break;
    default:
      a = e.defaultError, V.assertNever(t);
  }
  return { message: a };
};
let va = at;
function ka() {
  return va;
}
const ya = (t) => {
  const { data: e, path: a, errorMaps: n, issueData: i } = t, s = [...a, ...i.path || []], o = {
    ...i,
    path: s
  };
  if (i.message !== void 0)
    return {
      ...i,
      path: s,
      message: i.message
    };
  let r = "";
  const c = n.filter((l) => !!l).slice().reverse();
  for (const l of c)
    r = l(o, { data: e, defaultError: r }).message;
  return {
    ...i,
    path: s,
    message: r
  };
};
function _(t, e) {
  const a = ka(), n = ya({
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
      a === at ? void 0 : at
      // then global default map
    ].filter((i) => !!i)
  });
  t.common.issues.push(n);
}
class W {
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
    for (const i of a) {
      if (i.status === "aborted")
        return T;
      i.status === "dirty" && e.dirty(), n.push(i.value);
    }
    return { status: e.value, value: n };
  }
  static async mergeObjectAsync(e, a) {
    const n = [];
    for (const i of a) {
      const s = await i.key, o = await i.value;
      n.push({
        key: s,
        value: o
      });
    }
    return W.mergeObjectSync(e, n);
  }
  static mergeObjectSync(e, a) {
    const n = {};
    for (const i of a) {
      const { key: s, value: o } = i;
      if (s.status === "aborted" || o.status === "aborted")
        return T;
      s.status === "dirty" && e.dirty(), o.status === "dirty" && e.dirty(), s.value !== "__proto__" && (typeof o.value < "u" || i.alwaysSet) && (n[s.value] = o.value);
    }
    return { status: e.value, value: n };
  }
}
const T = Object.freeze({
  status: "aborted"
}), Me = (t) => ({ status: "dirty", value: t }), Q = (t) => ({ status: "valid", value: t }), St = (t) => t.status === "aborted", xt = (t) => t.status === "dirty", Re = (t) => t.status === "valid", Fe = (t) => typeof Promise < "u" && t instanceof Promise;
var S;
(function(t) {
  t.errToObj = (e) => typeof e == "string" ? { message: e } : e || {}, t.toString = (e) => typeof e == "string" ? e : e?.message;
})(S || (S = {}));
class ne {
  constructor(e, a, n, i) {
    this._cachedPath = [], this.parent = e, this.data = a, this._path = n, this._key = i;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Tt = (t, e) => {
  if (Re(e))
    return { success: !0, data: e.value };
  if (!t.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const a = new ue(t.common.issues);
      return this._error = a, this._error;
    }
  };
};
function C(t) {
  if (!t)
    return {};
  const { errorMap: e, invalid_type_error: a, required_error: n, description: i } = t;
  if (e && (a || n))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return e ? { errorMap: e, description: i } : { errorMap: (o, r) => {
    const { message: c } = t;
    return o.code === "invalid_enum_value" ? { message: c ?? r.defaultError } : typeof r.data > "u" ? { message: c ?? n ?? r.defaultError } : o.code !== "invalid_type" ? { message: r.defaultError } : { message: c ?? a ?? r.defaultError };
  }, description: i };
}
class M {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return me(e.data);
  }
  _getOrReturnCtx(e, a) {
    return a || {
      common: e.parent.common,
      data: e.data,
      parsedType: me(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new W(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: me(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    const a = this._parse(e);
    if (Fe(a))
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
      parsedType: me(e)
    }, i = this._parseSync({ data: e, path: n.path, parent: n });
    return Tt(n, i);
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
      parsedType: me(e)
    };
    if (!this["~standard"].async)
      try {
        const n = this._parseSync({ data: e, path: [], parent: a });
        return Re(n) ? {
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
    return this._parseAsync({ data: e, path: [], parent: a }).then((n) => Re(n) ? {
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
      parsedType: me(e)
    }, i = this._parse({ data: e, path: n.path, parent: n }), s = await (Fe(i) ? i : Promise.resolve(i));
    return Tt(n, s);
  }
  refine(e, a) {
    const n = (i) => typeof a == "string" || typeof a > "u" ? { message: a } : typeof a == "function" ? a(i) : a;
    return this._refinement((i, s) => {
      const o = e(i), r = () => s.addIssue({
        code: p.custom,
        ...n(i)
      });
      return typeof Promise < "u" && o instanceof Promise ? o.then((c) => c ? !0 : (r(), !1)) : o ? !0 : (r(), !1);
    });
  }
  refinement(e, a) {
    return this._refinement((n, i) => e(n) ? !0 : (i.addIssue(typeof a == "function" ? a(n, i) : a), !1));
  }
  _refinement(e) {
    return new _e({
      schema: this,
      typeName: R.ZodEffects,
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
    return de.create(this, this._def);
  }
  nullable() {
    return ve.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ae.create(this);
  }
  promise() {
    return We.create(this, this._def);
  }
  or(e) {
    return ze.create([this, e], this._def);
  }
  and(e) {
    return He.create(this, e, this._def);
  }
  transform(e) {
    return new _e({
      ...C(this._def),
      schema: this,
      typeName: R.ZodEffects,
      effect: { type: "transform", transform: e }
    });
  }
  default(e) {
    const a = typeof e == "function" ? e : () => e;
    return new Xe({
      ...C(this._def),
      innerType: this,
      defaultValue: a,
      typeName: R.ZodDefault
    });
  }
  brand() {
    return new Ft({
      typeName: R.ZodBranded,
      type: this,
      ...C(this._def)
    });
  }
  catch(e) {
    const a = typeof e == "function" ? e : () => e;
    return new Je({
      ...C(this._def),
      innerType: this,
      catchValue: a,
      typeName: R.ZodCatch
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
    return pt.create(this, e);
  }
  readonly() {
    return Ye.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Ia = /^c[^\s-]{8,}$/i, ba = /^[0-9a-z]+$/, Sa = /^[0-9A-HJKMNP-TV-Z]{26}$/i, xa = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, Ta = /^[a-z0-9_-]{21}$/i, Ra = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Aa = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Na = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Ca = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Qe;
const wa = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Ea = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Oa = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, $a = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Ma = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Pa = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, Dt = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Va = new RegExp(`^${Dt}$`);
function jt(t) {
  let e = "[0-5]\\d";
  t.precision ? e = `${e}\\.\\d{${t.precision}}` : t.precision == null && (e = `${e}(\\.\\d+)?`);
  const a = t.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${e})${a}`;
}
function Ba(t) {
  return new RegExp(`^${jt(t)}$`);
}
function La(t) {
  let e = `${Dt}T${jt(t)}`;
  const a = [];
  return a.push(t.local ? "Z?" : "Z"), t.offset && a.push("([+-]\\d{2}:?\\d{2})"), e = `${e}(${a.join("|")})`, new RegExp(`^${e}$`);
}
function Da(t, e) {
  return !!((e === "v4" || !e) && wa.test(t) || (e === "v6" || !e) && Oa.test(t));
}
function ja(t, e) {
  if (!Ra.test(t))
    return !1;
  try {
    const [a] = t.split(".");
    if (!a)
      return !1;
    const n = a.replace(/-/g, "+").replace(/_/g, "/").padEnd(a.length + (4 - a.length % 4) % 4, "="), i = JSON.parse(atob(n));
    return !(typeof i != "object" || i === null || "typ" in i && i?.typ !== "JWT" || !i.alg || e && i.alg !== e);
  } catch {
    return !1;
  }
}
function Za(t, e) {
  return !!((e === "v4" || !e) && Ea.test(t) || (e === "v6" || !e) && $a.test(t));
}
class re extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = String(e.data)), this._getType(e) !== y.string) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: p.invalid_type,
        expected: y.string,
        received: s.parsedType
      }), T;
    }
    const n = new W();
    let i;
    for (const s of this._def.checks)
      if (s.kind === "min")
        e.data.length < s.value && (i = this._getOrReturnCtx(e, i), _(i, {
          code: p.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), n.dirty());
      else if (s.kind === "max")
        e.data.length > s.value && (i = this._getOrReturnCtx(e, i), _(i, {
          code: p.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), n.dirty());
      else if (s.kind === "length") {
        const o = e.data.length > s.value, r = e.data.length < s.value;
        (o || r) && (i = this._getOrReturnCtx(e, i), o ? _(i, {
          code: p.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }) : r && _(i, {
          code: p.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }), n.dirty());
      } else if (s.kind === "email")
        Na.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "email",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "emoji")
        Qe || (Qe = new RegExp(Ca, "u")), Qe.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "emoji",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "uuid")
        xa.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "uuid",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "nanoid")
        Ta.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "nanoid",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "cuid")
        Ia.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "cuid",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "cuid2")
        ba.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "cuid2",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "ulid")
        Sa.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
          validation: "ulid",
          code: p.invalid_string,
          message: s.message
        }), n.dirty());
      else if (s.kind === "url")
        try {
          new URL(e.data);
        } catch {
          i = this._getOrReturnCtx(e, i), _(i, {
            validation: "url",
            code: p.invalid_string,
            message: s.message
          }), n.dirty();
        }
      else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "regex",
        code: p.invalid_string,
        message: s.message
      }), n.dirty())) : s.kind === "trim" ? e.data = e.data.trim() : s.kind === "includes" ? e.data.includes(s.value, s.position) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: { includes: s.value, position: s.position },
        message: s.message
      }), n.dirty()) : s.kind === "toLowerCase" ? e.data = e.data.toLowerCase() : s.kind === "toUpperCase" ? e.data = e.data.toUpperCase() : s.kind === "startsWith" ? e.data.startsWith(s.value) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: { startsWith: s.value },
        message: s.message
      }), n.dirty()) : s.kind === "endsWith" ? e.data.endsWith(s.value) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: { endsWith: s.value },
        message: s.message
      }), n.dirty()) : s.kind === "datetime" ? La(s).test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: "datetime",
        message: s.message
      }), n.dirty()) : s.kind === "date" ? Va.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: "date",
        message: s.message
      }), n.dirty()) : s.kind === "time" ? Ba(s).test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.invalid_string,
        validation: "time",
        message: s.message
      }), n.dirty()) : s.kind === "duration" ? Aa.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "duration",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : s.kind === "ip" ? Da(e.data, s.version) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "ip",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : s.kind === "jwt" ? ja(e.data, s.alg) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "jwt",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : s.kind === "cidr" ? Za(e.data, s.version) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "cidr",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : s.kind === "base64" ? Ma.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "base64",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : s.kind === "base64url" ? Pa.test(e.data) || (i = this._getOrReturnCtx(e, i), _(i, {
        validation: "base64url",
        code: p.invalid_string,
        message: s.message
      }), n.dirty()) : V.assertNever(s);
    return { status: n.value, value: e.data };
  }
  _regex(e, a, n) {
    return this.refinement((i) => e.test(i), {
      validation: a,
      code: p.invalid_string,
      ...S.errToObj(n)
    });
  }
  _addCheck(e) {
    return new re({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  email(e) {
    return this._addCheck({ kind: "email", ...S.errToObj(e) });
  }
  url(e) {
    return this._addCheck({ kind: "url", ...S.errToObj(e) });
  }
  emoji(e) {
    return this._addCheck({ kind: "emoji", ...S.errToObj(e) });
  }
  uuid(e) {
    return this._addCheck({ kind: "uuid", ...S.errToObj(e) });
  }
  nanoid(e) {
    return this._addCheck({ kind: "nanoid", ...S.errToObj(e) });
  }
  cuid(e) {
    return this._addCheck({ kind: "cuid", ...S.errToObj(e) });
  }
  cuid2(e) {
    return this._addCheck({ kind: "cuid2", ...S.errToObj(e) });
  }
  ulid(e) {
    return this._addCheck({ kind: "ulid", ...S.errToObj(e) });
  }
  base64(e) {
    return this._addCheck({ kind: "base64", ...S.errToObj(e) });
  }
  base64url(e) {
    return this._addCheck({
      kind: "base64url",
      ...S.errToObj(e)
    });
  }
  jwt(e) {
    return this._addCheck({ kind: "jwt", ...S.errToObj(e) });
  }
  ip(e) {
    return this._addCheck({ kind: "ip", ...S.errToObj(e) });
  }
  cidr(e) {
    return this._addCheck({ kind: "cidr", ...S.errToObj(e) });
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
      ...S.errToObj(e?.message)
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
      ...S.errToObj(e?.message)
    });
  }
  duration(e) {
    return this._addCheck({ kind: "duration", ...S.errToObj(e) });
  }
  regex(e, a) {
    return this._addCheck({
      kind: "regex",
      regex: e,
      ...S.errToObj(a)
    });
  }
  includes(e, a) {
    return this._addCheck({
      kind: "includes",
      value: e,
      position: a?.position,
      ...S.errToObj(a?.message)
    });
  }
  startsWith(e, a) {
    return this._addCheck({
      kind: "startsWith",
      value: e,
      ...S.errToObj(a)
    });
  }
  endsWith(e, a) {
    return this._addCheck({
      kind: "endsWith",
      value: e,
      ...S.errToObj(a)
    });
  }
  min(e, a) {
    return this._addCheck({
      kind: "min",
      value: e,
      ...S.errToObj(a)
    });
  }
  max(e, a) {
    return this._addCheck({
      kind: "max",
      value: e,
      ...S.errToObj(a)
    });
  }
  length(e, a) {
    return this._addCheck({
      kind: "length",
      value: e,
      ...S.errToObj(a)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(e) {
    return this.min(1, S.errToObj(e));
  }
  trim() {
    return new re({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new re({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new re({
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
re.create = (t) => new re({
  checks: [],
  typeName: R.ZodString,
  coerce: t?.coerce ?? !1,
  ...C(t)
});
function Fa(t, e) {
  const a = (t.toString().split(".")[1] || "").length, n = (e.toString().split(".")[1] || "").length, i = a > n ? a : n, s = Number.parseInt(t.toFixed(i).replace(".", "")), o = Number.parseInt(e.toFixed(i).replace(".", ""));
  return s % o / 10 ** i;
}
class Ae extends M {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(e) {
    if (this._def.coerce && (e.data = Number(e.data)), this._getType(e) !== y.number) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: p.invalid_type,
        expected: y.number,
        received: s.parsedType
      }), T;
    }
    let n;
    const i = new W();
    for (const s of this._def.checks)
      s.kind === "int" ? V.isInteger(e.data) || (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.invalid_type,
        expected: "integer",
        received: "float",
        message: s.message
      }), i.dirty()) : s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.too_small,
        minimum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), i.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.too_big,
        maximum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), i.dirty()) : s.kind === "multipleOf" ? Fa(e.data, s.value) !== 0 && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), i.dirty()) : s.kind === "finite" ? Number.isFinite(e.data) || (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.not_finite,
        message: s.message
      }), i.dirty()) : V.assertNever(s);
    return { status: i.value, value: e.data };
  }
  gte(e, a) {
    return this.setLimit("min", e, !0, S.toString(a));
  }
  gt(e, a) {
    return this.setLimit("min", e, !1, S.toString(a));
  }
  lte(e, a) {
    return this.setLimit("max", e, !0, S.toString(a));
  }
  lt(e, a) {
    return this.setLimit("max", e, !1, S.toString(a));
  }
  setLimit(e, a, n, i) {
    return new Ae({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: a,
          inclusive: n,
          message: S.toString(i)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Ae({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  int(e) {
    return this._addCheck({
      kind: "int",
      message: S.toString(e)
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: S.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: S.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: S.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: S.toString(e)
    });
  }
  multipleOf(e, a) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: S.toString(a)
    });
  }
  finite(e) {
    return this._addCheck({
      kind: "finite",
      message: S.toString(e)
    });
  }
  safe(e) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: S.toString(e)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: S.toString(e)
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
    return !!this._def.checks.find((e) => e.kind === "int" || e.kind === "multipleOf" && V.isInteger(e.value));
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
Ae.create = (t) => new Ae({
  checks: [],
  typeName: R.ZodNumber,
  coerce: t?.coerce || !1,
  ...C(t)
});
class Ve extends M {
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
    if (this._getType(e) !== y.bigint)
      return this._getInvalidInput(e);
    let n;
    const i = new W();
    for (const s of this._def.checks)
      s.kind === "min" ? (s.inclusive ? e.data < s.value : e.data <= s.value) && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.too_small,
        type: "bigint",
        minimum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), i.dirty()) : s.kind === "max" ? (s.inclusive ? e.data > s.value : e.data >= s.value) && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.too_big,
        type: "bigint",
        maximum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), i.dirty()) : s.kind === "multipleOf" ? e.data % s.value !== BigInt(0) && (n = this._getOrReturnCtx(e, n), _(n, {
        code: p.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), i.dirty()) : V.assertNever(s);
    return { status: i.value, value: e.data };
  }
  _getInvalidInput(e) {
    const a = this._getOrReturnCtx(e);
    return _(a, {
      code: p.invalid_type,
      expected: y.bigint,
      received: a.parsedType
    }), T;
  }
  gte(e, a) {
    return this.setLimit("min", e, !0, S.toString(a));
  }
  gt(e, a) {
    return this.setLimit("min", e, !1, S.toString(a));
  }
  lte(e, a) {
    return this.setLimit("max", e, !0, S.toString(a));
  }
  lt(e, a) {
    return this.setLimit("max", e, !1, S.toString(a));
  }
  setLimit(e, a, n, i) {
    return new Ve({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: e,
          value: a,
          inclusive: n,
          message: S.toString(i)
        }
      ]
    });
  }
  _addCheck(e) {
    return new Ve({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  positive(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: S.toString(e)
    });
  }
  negative(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: S.toString(e)
    });
  }
  nonpositive(e) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: S.toString(e)
    });
  }
  nonnegative(e) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: S.toString(e)
    });
  }
  multipleOf(e, a) {
    return this._addCheck({
      kind: "multipleOf",
      value: e,
      message: S.toString(a)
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
Ve.create = (t) => new Ve({
  checks: [],
  typeName: R.ZodBigInt,
  coerce: t?.coerce ?? !1,
  ...C(t)
});
class nt extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = !!e.data), this._getType(e) !== y.boolean) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.boolean,
        received: n.parsedType
      }), T;
    }
    return Q(e.data);
  }
}
nt.create = (t) => new nt({
  typeName: R.ZodBoolean,
  coerce: t?.coerce || !1,
  ...C(t)
});
class Ue extends M {
  _parse(e) {
    if (this._def.coerce && (e.data = new Date(e.data)), this._getType(e) !== y.date) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: p.invalid_type,
        expected: y.date,
        received: s.parsedType
      }), T;
    }
    if (Number.isNaN(e.data.getTime())) {
      const s = this._getOrReturnCtx(e);
      return _(s, {
        code: p.invalid_date
      }), T;
    }
    const n = new W();
    let i;
    for (const s of this._def.checks)
      s.kind === "min" ? e.data.getTime() < s.value && (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.too_small,
        message: s.message,
        inclusive: !0,
        exact: !1,
        minimum: s.value,
        type: "date"
      }), n.dirty()) : s.kind === "max" ? e.data.getTime() > s.value && (i = this._getOrReturnCtx(e, i), _(i, {
        code: p.too_big,
        message: s.message,
        inclusive: !0,
        exact: !1,
        maximum: s.value,
        type: "date"
      }), n.dirty()) : V.assertNever(s);
    return {
      status: n.value,
      value: new Date(e.data.getTime())
    };
  }
  _addCheck(e) {
    return new Ue({
      ...this._def,
      checks: [...this._def.checks, e]
    });
  }
  min(e, a) {
    return this._addCheck({
      kind: "min",
      value: e.getTime(),
      message: S.toString(a)
    });
  }
  max(e, a) {
    return this._addCheck({
      kind: "max",
      value: e.getTime(),
      message: S.toString(a)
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
Ue.create = (t) => new Ue({
  checks: [],
  coerce: t?.coerce || !1,
  typeName: R.ZodDate,
  ...C(t)
});
class Rt extends M {
  _parse(e) {
    if (this._getType(e) !== y.symbol) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.symbol,
        received: n.parsedType
      }), T;
    }
    return Q(e.data);
  }
}
Rt.create = (t) => new Rt({
  typeName: R.ZodSymbol,
  ...C(t)
});
class it extends M {
  _parse(e) {
    if (this._getType(e) !== y.undefined) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.undefined,
        received: n.parsedType
      }), T;
    }
    return Q(e.data);
  }
}
it.create = (t) => new it({
  typeName: R.ZodUndefined,
  ...C(t)
});
class Ge extends M {
  _parse(e) {
    if (this._getType(e) !== y.null) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.null,
        received: n.parsedType
      }), T;
    }
    return Q(e.data);
  }
}
Ge.create = (t) => new Ge({
  typeName: R.ZodNull,
  ...C(t)
});
class At extends M {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(e) {
    return Q(e.data);
  }
}
At.create = (t) => new At({
  typeName: R.ZodAny,
  ...C(t)
});
class st extends M {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(e) {
    return Q(e.data);
  }
}
st.create = (t) => new st({
  typeName: R.ZodUnknown,
  ...C(t)
});
class pe extends M {
  _parse(e) {
    const a = this._getOrReturnCtx(e);
    return _(a, {
      code: p.invalid_type,
      expected: y.never,
      received: a.parsedType
    }), T;
  }
}
pe.create = (t) => new pe({
  typeName: R.ZodNever,
  ...C(t)
});
class Nt extends M {
  _parse(e) {
    if (this._getType(e) !== y.undefined) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.void,
        received: n.parsedType
      }), T;
    }
    return Q(e.data);
  }
}
Nt.create = (t) => new Nt({
  typeName: R.ZodVoid,
  ...C(t)
});
class ae extends M {
  _parse(e) {
    const { ctx: a, status: n } = this._processInputParams(e), i = this._def;
    if (a.parsedType !== y.array)
      return _(a, {
        code: p.invalid_type,
        expected: y.array,
        received: a.parsedType
      }), T;
    if (i.exactLength !== null) {
      const o = a.data.length > i.exactLength.value, r = a.data.length < i.exactLength.value;
      (o || r) && (_(a, {
        code: o ? p.too_big : p.too_small,
        minimum: r ? i.exactLength.value : void 0,
        maximum: o ? i.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: i.exactLength.message
      }), n.dirty());
    }
    if (i.minLength !== null && a.data.length < i.minLength.value && (_(a, {
      code: p.too_small,
      minimum: i.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: i.minLength.message
    }), n.dirty()), i.maxLength !== null && a.data.length > i.maxLength.value && (_(a, {
      code: p.too_big,
      maximum: i.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: i.maxLength.message
    }), n.dirty()), a.common.async)
      return Promise.all([...a.data].map((o, r) => i.type._parseAsync(new ne(a, o, a.path, r)))).then((o) => W.mergeArray(n, o));
    const s = [...a.data].map((o, r) => i.type._parseSync(new ne(a, o, a.path, r)));
    return W.mergeArray(n, s);
  }
  get element() {
    return this._def.type;
  }
  min(e, a) {
    return new ae({
      ...this._def,
      minLength: { value: e, message: S.toString(a) }
    });
  }
  max(e, a) {
    return new ae({
      ...this._def,
      maxLength: { value: e, message: S.toString(a) }
    });
  }
  length(e, a) {
    return new ae({
      ...this._def,
      exactLength: { value: e, message: S.toString(a) }
    });
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
ae.create = (t, e) => new ae({
  type: t,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: R.ZodArray,
  ...C(e)
});
function Se(t) {
  if (t instanceof F) {
    const e = {};
    for (const a in t.shape) {
      const n = t.shape[a];
      e[a] = de.create(Se(n));
    }
    return new F({
      ...t._def,
      shape: () => e
    });
  } else return t instanceof ae ? new ae({
    ...t._def,
    type: Se(t.element)
  }) : t instanceof de ? de.create(Se(t.unwrap())) : t instanceof ve ? ve.create(Se(t.unwrap())) : t instanceof he ? he.create(t.items.map((e) => Se(e))) : t;
}
class F extends M {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const e = this._def.shape(), a = V.objectKeys(e);
    return this._cached = { shape: e, keys: a }, this._cached;
  }
  _parse(e) {
    if (this._getType(e) !== y.object) {
      const l = this._getOrReturnCtx(e);
      return _(l, {
        code: p.invalid_type,
        expected: y.object,
        received: l.parsedType
      }), T;
    }
    const { status: n, ctx: i } = this._processInputParams(e), { shape: s, keys: o } = this._getCached(), r = [];
    if (!(this._def.catchall instanceof pe && this._def.unknownKeys === "strip"))
      for (const l in i.data)
        o.includes(l) || r.push(l);
    const c = [];
    for (const l of o) {
      const u = s[l], I = i.data[l];
      c.push({
        key: { status: "valid", value: l },
        value: u._parse(new ne(i, I, i.path, l)),
        alwaysSet: l in i.data
      });
    }
    if (this._def.catchall instanceof pe) {
      const l = this._def.unknownKeys;
      if (l === "passthrough")
        for (const u of r)
          c.push({
            key: { status: "valid", value: u },
            value: { status: "valid", value: i.data[u] }
          });
      else if (l === "strict")
        r.length > 0 && (_(i, {
          code: p.unrecognized_keys,
          keys: r
        }), n.dirty());
      else if (l !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const l = this._def.catchall;
      for (const u of r) {
        const I = i.data[u];
        c.push({
          key: { status: "valid", value: u },
          value: l._parse(
            new ne(i, I, i.path, u)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: u in i.data
        });
      }
    }
    return i.common.async ? Promise.resolve().then(async () => {
      const l = [];
      for (const u of c) {
        const I = await u.key, h = await u.value;
        l.push({
          key: I,
          value: h,
          alwaysSet: u.alwaysSet
        });
      }
      return l;
    }).then((l) => W.mergeObjectSync(n, l)) : W.mergeObjectSync(n, c);
  }
  get shape() {
    return this._def.shape();
  }
  strict(e) {
    return S.errToObj, new F({
      ...this._def,
      unknownKeys: "strict",
      ...e !== void 0 ? {
        errorMap: (a, n) => {
          const i = this._def.errorMap?.(a, n).message ?? n.defaultError;
          return a.code === "unrecognized_keys" ? {
            message: S.errToObj(e).message ?? i
          } : {
            message: i
          };
        }
      } : {}
    });
  }
  strip() {
    return new F({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new F({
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
    return new F({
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
    return new F({
      unknownKeys: e._def.unknownKeys,
      catchall: e._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...e._def.shape()
      }),
      typeName: R.ZodObject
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
    return new F({
      ...this._def,
      catchall: e
    });
  }
  pick(e) {
    const a = {};
    for (const n of V.objectKeys(e))
      e[n] && this.shape[n] && (a[n] = this.shape[n]);
    return new F({
      ...this._def,
      shape: () => a
    });
  }
  omit(e) {
    const a = {};
    for (const n of V.objectKeys(this.shape))
      e[n] || (a[n] = this.shape[n]);
    return new F({
      ...this._def,
      shape: () => a
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return Se(this);
  }
  partial(e) {
    const a = {};
    for (const n of V.objectKeys(this.shape)) {
      const i = this.shape[n];
      e && !e[n] ? a[n] = i : a[n] = i.optional();
    }
    return new F({
      ...this._def,
      shape: () => a
    });
  }
  required(e) {
    const a = {};
    for (const n of V.objectKeys(this.shape))
      if (e && !e[n])
        a[n] = this.shape[n];
      else {
        let s = this.shape[n];
        for (; s instanceof de; )
          s = s._def.innerType;
        a[n] = s;
      }
    return new F({
      ...this._def,
      shape: () => a
    });
  }
  keyof() {
    return Zt(V.objectKeys(this.shape));
  }
}
F.create = (t, e) => new F({
  shape: () => t,
  unknownKeys: "strip",
  catchall: pe.create(),
  typeName: R.ZodObject,
  ...C(e)
});
F.strictCreate = (t, e) => new F({
  shape: () => t,
  unknownKeys: "strict",
  catchall: pe.create(),
  typeName: R.ZodObject,
  ...C(e)
});
F.lazycreate = (t, e) => new F({
  shape: t,
  unknownKeys: "strip",
  catchall: pe.create(),
  typeName: R.ZodObject,
  ...C(e)
});
class ze extends M {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e), n = this._def.options;
    function i(s) {
      for (const r of s)
        if (r.result.status === "valid")
          return r.result;
      for (const r of s)
        if (r.result.status === "dirty")
          return a.common.issues.push(...r.ctx.common.issues), r.result;
      const o = s.map((r) => new ue(r.ctx.common.issues));
      return _(a, {
        code: p.invalid_union,
        unionErrors: o
      }), T;
    }
    if (a.common.async)
      return Promise.all(n.map(async (s) => {
        const o = {
          ...a,
          common: {
            ...a.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await s._parseAsync({
            data: a.data,
            path: a.path,
            parent: o
          }),
          ctx: o
        };
      })).then(i);
    {
      let s;
      const o = [];
      for (const c of n) {
        const l = {
          ...a,
          common: {
            ...a.common,
            issues: []
          },
          parent: null
        }, u = c._parseSync({
          data: a.data,
          path: a.path,
          parent: l
        });
        if (u.status === "valid")
          return u;
        u.status === "dirty" && !s && (s = { result: u, ctx: l }), l.common.issues.length && o.push(l.common.issues);
      }
      if (s)
        return a.common.issues.push(...s.ctx.common.issues), s.result;
      const r = o.map((c) => new ue(c));
      return _(a, {
        code: p.invalid_union,
        unionErrors: r
      }), T;
    }
  }
  get options() {
    return this._def.options;
  }
}
ze.create = (t, e) => new ze({
  options: t,
  typeName: R.ZodUnion,
  ...C(e)
});
const se = (t) => t instanceof ot ? se(t.schema) : t instanceof _e ? se(t.innerType()) : t instanceof qe ? [t.value] : t instanceof ge ? t.options : t instanceof dt ? V.objectValues(t.enum) : t instanceof Xe ? se(t._def.innerType) : t instanceof it ? [void 0] : t instanceof Ge ? [null] : t instanceof de ? [void 0, ...se(t.unwrap())] : t instanceof ve ? [null, ...se(t.unwrap())] : t instanceof Ft || t instanceof Ye ? se(t.unwrap()) : t instanceof Je ? se(t._def.innerType) : [];
class mt extends M {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    if (a.parsedType !== y.object)
      return _(a, {
        code: p.invalid_type,
        expected: y.object,
        received: a.parsedType
      }), T;
    const n = this.discriminator, i = a.data[n], s = this.optionsMap.get(i);
    return s ? a.common.async ? s._parseAsync({
      data: a.data,
      path: a.path,
      parent: a
    }) : s._parseSync({
      data: a.data,
      path: a.path,
      parent: a
    }) : (_(a, {
      code: p.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [n]
    }), T);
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
    const i = /* @__PURE__ */ new Map();
    for (const s of a) {
      const o = se(s.shape[e]);
      if (!o.length)
        throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
      for (const r of o) {
        if (i.has(r))
          throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(r)}`);
        i.set(r, s);
      }
    }
    return new mt({
      typeName: R.ZodDiscriminatedUnion,
      discriminator: e,
      options: a,
      optionsMap: i,
      ...C(n)
    });
  }
}
function rt(t, e) {
  const a = me(t), n = me(e);
  if (t === e)
    return { valid: !0, data: t };
  if (a === y.object && n === y.object) {
    const i = V.objectKeys(e), s = V.objectKeys(t).filter((r) => i.indexOf(r) !== -1), o = { ...t, ...e };
    for (const r of s) {
      const c = rt(t[r], e[r]);
      if (!c.valid)
        return { valid: !1 };
      o[r] = c.data;
    }
    return { valid: !0, data: o };
  } else if (a === y.array && n === y.array) {
    if (t.length !== e.length)
      return { valid: !1 };
    const i = [];
    for (let s = 0; s < t.length; s++) {
      const o = t[s], r = e[s], c = rt(o, r);
      if (!c.valid)
        return { valid: !1 };
      i.push(c.data);
    }
    return { valid: !0, data: i };
  } else return a === y.date && n === y.date && +t == +e ? { valid: !0, data: t } : { valid: !1 };
}
class He extends M {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e), i = (s, o) => {
      if (St(s) || St(o))
        return T;
      const r = rt(s.value, o.value);
      return r.valid ? ((xt(s) || xt(o)) && a.dirty(), { status: a.value, value: r.data }) : (_(n, {
        code: p.invalid_intersection_types
      }), T);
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
    ]).then(([s, o]) => i(s, o)) : i(this._def.left._parseSync({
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
He.create = (t, e, a) => new He({
  left: t,
  right: e,
  typeName: R.ZodIntersection,
  ...C(a)
});
class he extends M {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.array)
      return _(n, {
        code: p.invalid_type,
        expected: y.array,
        received: n.parsedType
      }), T;
    if (n.data.length < this._def.items.length)
      return _(n, {
        code: p.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), T;
    !this._def.rest && n.data.length > this._def.items.length && (_(n, {
      code: p.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), a.dirty());
    const s = [...n.data].map((o, r) => {
      const c = this._def.items[r] || this._def.rest;
      return c ? c._parse(new ne(n, o, n.path, r)) : null;
    }).filter((o) => !!o);
    return n.common.async ? Promise.all(s).then((o) => W.mergeArray(a, o)) : W.mergeArray(a, s);
  }
  get items() {
    return this._def.items;
  }
  rest(e) {
    return new he({
      ...this._def,
      rest: e
    });
  }
}
he.create = (t, e) => {
  if (!Array.isArray(t))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new he({
    items: t,
    typeName: R.ZodTuple,
    rest: null,
    ...C(e)
  });
};
class Ke extends M {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.object)
      return _(n, {
        code: p.invalid_type,
        expected: y.object,
        received: n.parsedType
      }), T;
    const i = [], s = this._def.keyType, o = this._def.valueType;
    for (const r in n.data)
      i.push({
        key: s._parse(new ne(n, r, n.path, r)),
        value: o._parse(new ne(n, n.data[r], n.path, r)),
        alwaysSet: r in n.data
      });
    return n.common.async ? W.mergeObjectAsync(a, i) : W.mergeObjectSync(a, i);
  }
  get element() {
    return this._def.valueType;
  }
  static create(e, a, n) {
    return a instanceof M ? new Ke({
      keyType: e,
      valueType: a,
      typeName: R.ZodRecord,
      ...C(n)
    }) : new Ke({
      keyType: re.create(),
      valueType: e,
      typeName: R.ZodRecord,
      ...C(a)
    });
  }
}
class Ct extends M {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.map)
      return _(n, {
        code: p.invalid_type,
        expected: y.map,
        received: n.parsedType
      }), T;
    const i = this._def.keyType, s = this._def.valueType, o = [...n.data.entries()].map(([r, c], l) => ({
      key: i._parse(new ne(n, r, n.path, [l, "key"])),
      value: s._parse(new ne(n, c, n.path, [l, "value"]))
    }));
    if (n.common.async) {
      const r = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const c of o) {
          const l = await c.key, u = await c.value;
          if (l.status === "aborted" || u.status === "aborted")
            return T;
          (l.status === "dirty" || u.status === "dirty") && a.dirty(), r.set(l.value, u.value);
        }
        return { status: a.value, value: r };
      });
    } else {
      const r = /* @__PURE__ */ new Map();
      for (const c of o) {
        const l = c.key, u = c.value;
        if (l.status === "aborted" || u.status === "aborted")
          return T;
        (l.status === "dirty" || u.status === "dirty") && a.dirty(), r.set(l.value, u.value);
      }
      return { status: a.value, value: r };
    }
  }
}
Ct.create = (t, e, a) => new Ct({
  valueType: e,
  keyType: t,
  typeName: R.ZodMap,
  ...C(a)
});
class Be extends M {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.parsedType !== y.set)
      return _(n, {
        code: p.invalid_type,
        expected: y.set,
        received: n.parsedType
      }), T;
    const i = this._def;
    i.minSize !== null && n.data.size < i.minSize.value && (_(n, {
      code: p.too_small,
      minimum: i.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: i.minSize.message
    }), a.dirty()), i.maxSize !== null && n.data.size > i.maxSize.value && (_(n, {
      code: p.too_big,
      maximum: i.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: i.maxSize.message
    }), a.dirty());
    const s = this._def.valueType;
    function o(c) {
      const l = /* @__PURE__ */ new Set();
      for (const u of c) {
        if (u.status === "aborted")
          return T;
        u.status === "dirty" && a.dirty(), l.add(u.value);
      }
      return { status: a.value, value: l };
    }
    const r = [...n.data.values()].map((c, l) => s._parse(new ne(n, c, n.path, l)));
    return n.common.async ? Promise.all(r).then((c) => o(c)) : o(r);
  }
  min(e, a) {
    return new Be({
      ...this._def,
      minSize: { value: e, message: S.toString(a) }
    });
  }
  max(e, a) {
    return new Be({
      ...this._def,
      maxSize: { value: e, message: S.toString(a) }
    });
  }
  size(e, a) {
    return this.min(e, a).max(e, a);
  }
  nonempty(e) {
    return this.min(1, e);
  }
}
Be.create = (t, e) => new Be({
  valueType: t,
  minSize: null,
  maxSize: null,
  typeName: R.ZodSet,
  ...C(e)
});
class ot extends M {
  get schema() {
    return this._def.getter();
  }
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    return this._def.getter()._parse({ data: a.data, path: a.path, parent: a });
  }
}
ot.create = (t, e) => new ot({
  getter: t,
  typeName: R.ZodLazy,
  ...C(e)
});
class qe extends M {
  _parse(e) {
    if (e.data !== this._def.value) {
      const a = this._getOrReturnCtx(e);
      return _(a, {
        received: a.data,
        code: p.invalid_literal,
        expected: this._def.value
      }), T;
    }
    return { status: "valid", value: e.data };
  }
  get value() {
    return this._def.value;
  }
}
qe.create = (t, e) => new qe({
  value: t,
  typeName: R.ZodLiteral,
  ...C(e)
});
function Zt(t, e) {
  return new ge({
    values: t,
    typeName: R.ZodEnum,
    ...C(e)
  });
}
class ge extends M {
  _parse(e) {
    if (typeof e.data != "string") {
      const a = this._getOrReturnCtx(e), n = this._def.values;
      return _(a, {
        expected: V.joinValues(n),
        received: a.parsedType,
        code: p.invalid_type
      }), T;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(e.data)) {
      const a = this._getOrReturnCtx(e), n = this._def.values;
      return _(a, {
        received: a.data,
        code: p.invalid_enum_value,
        options: n
      }), T;
    }
    return Q(e.data);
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
    return ge.create(e, {
      ...this._def,
      ...a
    });
  }
  exclude(e, a = this._def) {
    return ge.create(this.options.filter((n) => !e.includes(n)), {
      ...this._def,
      ...a
    });
  }
}
ge.create = Zt;
class dt extends M {
  _parse(e) {
    const a = V.getValidEnumValues(this._def.values), n = this._getOrReturnCtx(e);
    if (n.parsedType !== y.string && n.parsedType !== y.number) {
      const i = V.objectValues(a);
      return _(n, {
        expected: V.joinValues(i),
        received: n.parsedType,
        code: p.invalid_type
      }), T;
    }
    if (this._cache || (this._cache = new Set(V.getValidEnumValues(this._def.values))), !this._cache.has(e.data)) {
      const i = V.objectValues(a);
      return _(n, {
        received: n.data,
        code: p.invalid_enum_value,
        options: i
      }), T;
    }
    return Q(e.data);
  }
  get enum() {
    return this._def.values;
  }
}
dt.create = (t, e) => new dt({
  values: t,
  typeName: R.ZodNativeEnum,
  ...C(e)
});
class We extends M {
  unwrap() {
    return this._def.type;
  }
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    if (a.parsedType !== y.promise && a.common.async === !1)
      return _(a, {
        code: p.invalid_type,
        expected: y.promise,
        received: a.parsedType
      }), T;
    const n = a.parsedType === y.promise ? a.data : Promise.resolve(a.data);
    return Q(n.then((i) => this._def.type.parseAsync(i, {
      path: a.path,
      errorMap: a.common.contextualErrorMap
    })));
  }
}
We.create = (t, e) => new We({
  type: t,
  typeName: R.ZodPromise,
  ...C(e)
});
class _e extends M {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === R.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e), i = this._def.effect || null, s = {
      addIssue: (o) => {
        _(n, o), o.fatal ? a.abort() : a.dirty();
      },
      get path() {
        return n.path;
      }
    };
    if (s.addIssue = s.addIssue.bind(s), i.type === "preprocess") {
      const o = i.transform(n.data, s);
      if (n.common.async)
        return Promise.resolve(o).then(async (r) => {
          if (a.value === "aborted")
            return T;
          const c = await this._def.schema._parseAsync({
            data: r,
            path: n.path,
            parent: n
          });
          return c.status === "aborted" ? T : c.status === "dirty" || a.value === "dirty" ? Me(c.value) : c;
        });
      {
        if (a.value === "aborted")
          return T;
        const r = this._def.schema._parseSync({
          data: o,
          path: n.path,
          parent: n
        });
        return r.status === "aborted" ? T : r.status === "dirty" || a.value === "dirty" ? Me(r.value) : r;
      }
    }
    if (i.type === "refinement") {
      const o = (r) => {
        const c = i.refinement(r, s);
        if (n.common.async)
          return Promise.resolve(c);
        if (c instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return r;
      };
      if (n.common.async === !1) {
        const r = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return r.status === "aborted" ? T : (r.status === "dirty" && a.dirty(), o(r.value), { status: a.value, value: r.value });
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((r) => r.status === "aborted" ? T : (r.status === "dirty" && a.dirty(), o(r.value).then(() => ({ status: a.value, value: r.value }))));
    }
    if (i.type === "transform")
      if (n.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
        if (!Re(o))
          return T;
        const r = i.transform(o.value, s);
        if (r instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: a.value, value: r };
      } else
        return this._def.schema._parseAsync({ data: n.data, path: n.path, parent: n }).then((o) => Re(o) ? Promise.resolve(i.transform(o.value, s)).then((r) => ({
          status: a.value,
          value: r
        })) : T);
    V.assertNever(i);
  }
}
_e.create = (t, e, a) => new _e({
  schema: t,
  typeName: R.ZodEffects,
  effect: e,
  ...C(a)
});
_e.createWithPreprocess = (t, e, a) => new _e({
  schema: e,
  effect: { type: "preprocess", transform: t },
  typeName: R.ZodEffects,
  ...C(a)
});
class de extends M {
  _parse(e) {
    return this._getType(e) === y.undefined ? Q(void 0) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
de.create = (t, e) => new de({
  innerType: t,
  typeName: R.ZodOptional,
  ...C(e)
});
class ve extends M {
  _parse(e) {
    return this._getType(e) === y.null ? Q(null) : this._def.innerType._parse(e);
  }
  unwrap() {
    return this._def.innerType;
  }
}
ve.create = (t, e) => new ve({
  innerType: t,
  typeName: R.ZodNullable,
  ...C(e)
});
class Xe extends M {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e);
    let n = a.data;
    return a.parsedType === y.undefined && (n = this._def.defaultValue()), this._def.innerType._parse({
      data: n,
      path: a.path,
      parent: a
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Xe.create = (t, e) => new Xe({
  innerType: t,
  typeName: R.ZodDefault,
  defaultValue: typeof e.default == "function" ? e.default : () => e.default,
  ...C(e)
});
class Je extends M {
  _parse(e) {
    const { ctx: a } = this._processInputParams(e), n = {
      ...a,
      common: {
        ...a.common,
        issues: []
      }
    }, i = this._def.innerType._parse({
      data: n.data,
      path: n.path,
      parent: {
        ...n
      }
    });
    return Fe(i) ? i.then((s) => ({
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new ue(n.common.issues);
        },
        input: n.data
      })
    })) : {
      status: "valid",
      value: i.status === "valid" ? i.value : this._def.catchValue({
        get error() {
          return new ue(n.common.issues);
        },
        input: n.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Je.create = (t, e) => new Je({
  innerType: t,
  typeName: R.ZodCatch,
  catchValue: typeof e.catch == "function" ? e.catch : () => e.catch,
  ...C(e)
});
class wt extends M {
  _parse(e) {
    if (this._getType(e) !== y.nan) {
      const n = this._getOrReturnCtx(e);
      return _(n, {
        code: p.invalid_type,
        expected: y.nan,
        received: n.parsedType
      }), T;
    }
    return { status: "valid", value: e.data };
  }
}
wt.create = (t) => new wt({
  typeName: R.ZodNaN,
  ...C(t)
});
class Ft extends M {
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
class pt extends M {
  _parse(e) {
    const { status: a, ctx: n } = this._processInputParams(e);
    if (n.common.async)
      return (async () => {
        const s = await this._def.in._parseAsync({
          data: n.data,
          path: n.path,
          parent: n
        });
        return s.status === "aborted" ? T : s.status === "dirty" ? (a.dirty(), Me(s.value)) : this._def.out._parseAsync({
          data: s.value,
          path: n.path,
          parent: n
        });
      })();
    {
      const i = this._def.in._parseSync({
        data: n.data,
        path: n.path,
        parent: n
      });
      return i.status === "aborted" ? T : i.status === "dirty" ? (a.dirty(), {
        status: "dirty",
        value: i.value
      }) : this._def.out._parseSync({
        data: i.value,
        path: n.path,
        parent: n
      });
    }
  }
  static create(e, a) {
    return new pt({
      in: e,
      out: a,
      typeName: R.ZodPipeline
    });
  }
}
class Ye extends M {
  _parse(e) {
    const a = this._def.innerType._parse(e), n = (i) => (Re(i) && (i.value = Object.freeze(i.value)), i);
    return Fe(a) ? a.then((i) => n(i)) : n(a);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Ye.create = (t, e) => new Ye({
  innerType: t,
  typeName: R.ZodReadonly,
  ...C(e)
});
var R;
(function(t) {
  t.ZodString = "ZodString", t.ZodNumber = "ZodNumber", t.ZodNaN = "ZodNaN", t.ZodBigInt = "ZodBigInt", t.ZodBoolean = "ZodBoolean", t.ZodDate = "ZodDate", t.ZodSymbol = "ZodSymbol", t.ZodUndefined = "ZodUndefined", t.ZodNull = "ZodNull", t.ZodAny = "ZodAny", t.ZodUnknown = "ZodUnknown", t.ZodNever = "ZodNever", t.ZodVoid = "ZodVoid", t.ZodArray = "ZodArray", t.ZodObject = "ZodObject", t.ZodUnion = "ZodUnion", t.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", t.ZodIntersection = "ZodIntersection", t.ZodTuple = "ZodTuple", t.ZodRecord = "ZodRecord", t.ZodMap = "ZodMap", t.ZodSet = "ZodSet", t.ZodFunction = "ZodFunction", t.ZodLazy = "ZodLazy", t.ZodLiteral = "ZodLiteral", t.ZodEnum = "ZodEnum", t.ZodEffects = "ZodEffects", t.ZodNativeEnum = "ZodNativeEnum", t.ZodOptional = "ZodOptional", t.ZodNullable = "ZodNullable", t.ZodDefault = "ZodDefault", t.ZodCatch = "ZodCatch", t.ZodPromise = "ZodPromise", t.ZodBranded = "ZodBranded", t.ZodPipeline = "ZodPipeline", t.ZodReadonly = "ZodReadonly";
})(R || (R = {}));
const d = re.create, m = Ae.create, D = nt.create, ji = Ge.create, ye = st.create;
pe.create;
const N = ae.create, g = F.create, Oe = ze.create, De = mt.create;
He.create;
const Ua = he.create, fe = Ke.create, P = qe.create, v = ge.create;
We.create;
de.create;
ve.create;
const Ne = 1e-6, Le = Number.MAX_SAFE_INTEGER, K = g({
  value: m().int().refine(Number.isSafeInteger, {
    message: "RationalTime.value must be a safe integer"
  }),
  rate: m().finite().positive({ message: "RationalTime.rate must be a positive finite number" }).min(Ne, {
    message: `RationalTime.rate must be >= ${Ne}`
  }).max(Le, {
    message: "RationalTime.rate must be <= Number.MAX_SAFE_INTEGER"
  })
}), Y = g({
  startTime: K,
  duration: K.refine((t) => t.value >= 0, {
    message: "TimeRange.duration.value must be non-negative"
  })
}), Ga = [
  { approx: 24e3 / 1001, num: 24000n, den: 1001n },
  { approx: 23.976, num: 24000n, den: 1001n },
  { approx: 3e4 / 1001, num: 30000n, den: 1001n },
  { approx: 29.97, num: 30000n, den: 1001n },
  { approx: 6e4 / 1001, num: 60000n, den: 1001n },
  { approx: 59.94, num: 60000n, den: 1001n }
];
function Ce(t) {
  return t < 0n ? -t : t;
}
function Ut(t, e) {
  let a = Ce(t), n = Ce(e);
  for (; n !== 0n; ) {
    const i = a % n;
    a = n, n = i;
  }
  return a === 0n ? 1n : a;
}
function za(t, e) {
  return t === 0n || e === 0n ? 0n : Ce(t / Ut(t, e) * e);
}
function we(t, e) {
  if (e === 0n)
    throw new RangeError("Denominator cannot be zero");
  const a = e < 0n ? -1n : 1n, n = t * a, i = Ce(e), s = Ut(n, i);
  return { num: n / s, den: i / s };
}
function ce(t) {
  if (!Number.isFinite(t) || t < Ne || t > Le)
    throw new RangeError(
      `Invalid RationalTime rate (must be within [${Ne}, ${Le}]): ${String(t)}`
    );
  if (Number.isSafeInteger(t))
    return { num: BigInt(t), den: 1n };
  for (const l of Ga)
    if (Math.abs(t - l.approx) < 1e-6)
      return we(l.num, l.den);
  const e = t.toString().toLowerCase(), [a = "0", n = "0"] = e.split("e"), i = Number.parseInt(n, 10);
  if (!Number.isFinite(i) || Math.abs(i) > 30)
    throw new RangeError(`RationalTime rate exponent out of bounds: ${String(t)}`);
  const [s = "0", o = ""] = a.split("."), r = BigInt(s + o);
  if (r <= 0n)
    throw new RangeError(`Invalid RationalTime rate: ${String(t)}`);
  const c = i - o.length;
  return c >= 0 ? { num: r * 10n ** BigInt(c), den: 1n } : we(r, 10n ** BigInt(-c));
}
function Te(t, e) {
  const a = Number(t);
  if (!Number.isSafeInteger(a))
    throw new RangeError(`${e} exceeded JS safe integer bounds: ${t.toString()}`);
  return a;
}
function oe(t) {
  K.parse(t);
  const e = ce(t.rate);
  return we(BigInt(t.value) * e.den, e.num);
}
function A(t, e) {
  return K.parse({ value: t, rate: e });
}
function U(t, e) {
  return Y.parse({ startTime: t, duration: e });
}
function ft(t, e, a) {
  if (e <= 0n)
    throw new RangeError("Denominator must be positive");
  const n = t / e, i = t % e;
  if (i === 0n)
    return n;
  if (a === "exact")
    throw new RangeError(
      `Non-exact rational conversion: ${t.toString()} / ${e.toString()}`
    );
  return a === "floor" ? t < 0n ? n - 1n : n : a === "ceil" ? t > 0n ? n + 1n : n : Ce(i) * 2n >= e ? t >= 0n ? n + 1n : n - 1n : n;
}
function Ha(t, e, a = "nearest") {
  K.parse(t);
  const n = ce(e), i = ce(t.rate);
  if (i.num === n.num && i.den === n.den)
    return { value: t.value, rate: e };
  const s = BigInt(t.value) * n.num * i.den, o = n.den * i.num, r = ft(s, o, a);
  return {
    value: Te(r, "rescaleRationalTime"),
    rate: e
  };
}
function Zi(t, e) {
  const a = oe(t), n = oe(e), i = a.num * n.den, s = n.num * a.den;
  return i < s ? -1 : i > s ? 1 : 0;
}
function Gt(t, e, a, n) {
  K.parse(t), K.parse(e);
  const i = ce(t.rate), s = ce(e.rate);
  if (i.num === s.num && i.den === s.den) {
    const h = BigInt(t.value) + a * BigInt(e.value), x = {
      value: Te(h, "combineRationalTimes"),
      rate: t.rate
    };
    return n === void 0 ? x : Ha(x, n, "nearest");
  }
  const o = oe(t), r = oe(e), c = we(
    o.num * r.den + a * r.num * o.den,
    o.den * r.den
  );
  if (n !== void 0) {
    const h = ce(n), x = c.num * h.num, L = c.den * h.den, E = ft(x, L, "nearest");
    return {
      value: Te(E, "combineRationalTimes(targetRate)"),
      rate: n
    };
  }
  const l = za(i.num, s.num), u = Number(l);
  if (i.den === 1n && s.den === 1n && Number.isSafeInteger(u) && c.num * l % c.den === 0n) {
    const h = c.num * l / c.den;
    return {
      value: Te(h, "combineRationalTimes(commonRate)"),
      rate: u
    };
  }
  const I = Number(c.den);
  if (Number.isSafeInteger(I) && I > 0)
    return {
      value: Te(c.num, "combineRationalTimes(exactDen)"),
      rate: I
    };
  throw new RangeError(
    `Exact rational denominator exceeds JS safe integer bounds: ${c.den.toString()}`
  );
}
function Ka(t, e, a) {
  return Gt(t, e, 1n, a);
}
function Fi(t, e, a) {
  return Gt(t, e, -1n, a);
}
function Ee(t) {
  const e = oe(t);
  return Number(e.num) / Number(e.den);
}
function le(t, e) {
  if (!Number.isFinite(t))
    throw new RangeError(`seconds must be finite, received: ${String(t)}`);
  const a = ce(e), n = t === 0 ? { num: 0n, den: 1n } : (() => {
    const s = t < 0 ? -1n : 1n, r = Math.abs(t).toFixed(9).replace(/0+$/, ""), l = r.split(".")[1]?.length ?? 0, u = 10n ** BigInt(l), I = BigInt(r.replace(".", "")) * s;
    return we(I, u);
  })(), i = ft(n.num * a.num, n.den * a.den, "nearest");
  return {
    value: Te(i, "secondsToRationalTime"),
    rate: e
  };
}
function et(t) {
  return Y.parse(t), Ka(t.startTime, t.duration);
}
function Et(t, e) {
  return we(t.num * e.den + e.num * t.den, t.den * e.den);
}
function Ot(t, e) {
  const a = t.num * e.den, n = e.num * t.den;
  return a < n ? -1 : a > n ? 1 : 0;
}
function qa(t, e) {
  if (Y.parse(t), Y.parse(e), t.duration.value === 0 || e.duration.value === 0)
    return !1;
  const a = oe(t.startTime), n = Et(a, oe(t.duration)), i = oe(e.startTime), s = Et(i, oe(e.duration));
  return Ot(a, s) < 0 && Ot(i, n) < 0;
}
function Ze(t) {
  return t.toString().padStart(2, "0");
}
function Ui(t) {
  K.parse(t);
  const e = BigInt(Math.max(1, Math.round(t.rate))), a = t.value < 0, n = Ce(BigInt(t.value)), i = n % e, s = n / e, o = s % 60n, r = s / 60n, c = r % 60n, l = r / 60n;
  return `${a ? "-" : ""}${Ze(l)}:${Ze(c)}:${Ze(o)}:${Ze(i)}`;
}
const je = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui",
  "mock"
]), Wa = v([
  "video",
  "take-candidates",
  "audio",
  "subtitle"
]), Xa = v([
  "candidate",
  "active",
  "rejected",
  "archived"
]), Ja = v([
  "comment",
  "chapter",
  "beat",
  "qc-flag"
]), zt = g({
  uri: d().min(1),
  kind: v(["video", "audio", "image", "generated", "missing"]),
  availableRange: Y.optional(),
  mimeType: d().min(1).optional(),
  metadata: fe(d(), ye()).optional()
}), Ya = g({
  id: d().min(1),
  clipId: d().min(1),
  batchId: d().min(1).optional(),
  variantId: d().min(1).optional(),
  providerId: je,
  label: d().min(1),
  status: Xa,
  mediaRef: zt,
  prompt: d().optional(),
  seed: m().int().optional(),
  score: m().min(0).max(1).optional(),
  createdAt: d().min(1)
}), Ht = g({
  id: d().min(1).default("beat_0"),
  time: K,
  strength: m().finite().min(0).max(1),
  barIndex: m().int().nonnegative().default(0),
  beatIndex: m().int().nonnegative().default(0),
  isDownbeat: D(),
  bpmEstimate: m().finite().positive().optional()
}), Qa = g({
  id: d().min(1),
  range: Y,
  text: d().min(1),
  speaker: d().min(1).optional(),
  style: g({
    position: v(["bottom", "top", "center"]).default("bottom"),
    color: d().default("#FFFFFF"),
    fontSize: m().positive().default(24)
  }).optional()
}), Kt = g({
  id: d().min(1),
  name: d().min(1),
  kind: Ja,
  time: K,
  duration: K.optional(),
  color: d().optional(),
  note: d().optional(),
  beat: Ht.optional()
}), en = g({
  id: d().min(1),
  name: d().min(1),
  sourceRange: Y,
  timelineStart: K,
  mediaRef: zt,
  activeTakeId: d().min(1).nullable().optional(),
  takes: N(Ya).default([]),
  nodeGraphId: d().min(1).nullable().optional(),
  markers: N(Kt).default([]),
  subtitleCues: N(Qa).default([]),
  beatMarkers: N(Ht).default([]),
  enabled: D().default(!0),
  metadata: fe(d(), ye()).optional()
}), tn = g({
  id: d().min(1),
  name: d().min(1),
  kind: Wa,
  clips: N(en).default([]),
  markers: N(Kt).default([]),
  muted: D().default(!1),
  solo: D().default(!1),
  locked: D().default(!1),
  metadata: fe(d(), ye()).optional()
}), an = v([
  "queued",
  "running",
  "succeeded",
  "failed",
  "cancelled"
]), nn = v([
  "pending",
  "running",
  "completed",
  "partial",
  "failed",
  "cancelled"
]), sn = g({
  id: d().min(1),
  batchId: d().min(1),
  providerId: je,
  modelName: d().min(1),
  status: an,
  seed: m().int().optional(),
  costEstimateUsd: m().nonnegative().optional(),
  latencyMs: m().nonnegative().optional(),
  assetUri: d().min(1).optional(),
  thumbnailUri: d().min(1).optional(),
  error: d().optional(),
  createdAt: d().min(1),
  completedAt: d().min(1).optional()
}), Gi = g({
  prompt: d().min(1),
  negativePrompt: d().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: m().positive(),
  fps: m().positive().default(24),
  seed: m().int().optional(),
  referenceImageUri: d().min(1).optional(),
  providerOptions: fe(d(), ye()).optional()
}), rn = g({
  id: d().min(1),
  projectId: d().min(1),
  targetTrackId: d().min(1).optional(),
  targetClipId: d().min(1).optional(),
  prompt: d().min(1),
  negativePrompt: d().optional(),
  aspectRatio: v(["16:9", "9:16", "1:1", "4:5", "2.39:1"]).default("16:9"),
  durationSeconds: m().positive(),
  providers: N(je).min(1),
  variants: N(sn).default([]),
  status: nn,
  createdAt: d().min(1)
});
g({
  maxDurationSeconds: m().positive(),
  supportsImageToVideo: D(),
  supportsNegativePrompt: D(),
  supportsSeed: D(),
  maxConcurrentJobs: m().int().positive()
});
const Pe = Ua([m(), m(), m()]), ht = g({
  lift: Pe.default([0, 0, 0]),
  gamma: Pe.default([1, 1, 1]),
  gain: Pe.default([1, 1, 1]),
  exposure: m().min(-6).max(6).default(0),
  contrast: m().min(0).max(3).default(1),
  saturation: m().min(0).max(3).default(1),
  temperature: m().min(-100).max(100).default(0),
  tint: m().min(-100).max(100).default(0),
  highlights: m().min(-1).max(1).default(0),
  shadows: m().min(-1).max(1).default(0),
  lutIntensity: m().min(0).max(1).default(1)
}), on = ht.parse({}), qt = g({
  id: d().min(1),
  title: d().min(1),
  size: m().int().min(2).max(65),
  domainMin: Pe.default([0, 0, 0]),
  domainMax: Pe.default([1, 1, 1]),
  data: N(m().finite())
}).superRefine((t, e) => {
  const a = t.size * t.size * t.size * 3;
  t.data.length !== a && e.addIssue({
    code: p.custom,
    path: ["data"],
    message: `CubeLut3D.data length must equal size^3 * 3 (${a}), received ${t.data.length}`
  });
  for (let n = 0; n < 3; n++) {
    const i = t.domainMin[n], s = t.domainMax[n];
    i !== void 0 && s !== void 0 && i >= s && e.addIssue({
      code: p.custom,
      path: ["domainMax", n],
      message: `CubeLut3D.domainMax[${n}] must be greater than domainMin[${n}]`
    });
  }
});
v([
  "input",
  "color_grade",
  "lut_3d",
  "transform",
  "blend",
  "blur",
  "output"
]);
const dn = v([
  "normal",
  "multiply",
  "screen",
  "overlay",
  "add"
]), cn = g({
  x: m().finite(),
  y: m().finite()
}), Ie = g({
  id: d().min(1),
  label: d().min(1),
  position: cn,
  enabled: D().default(!0)
}), ln = Ie.extend({
  kind: P("input"),
  params: g({
    sourceSlot: d().min(1).default("primary")
  })
}), un = Ie.extend({
  kind: P("color_grade"),
  params: ht
}), mn = Ie.extend({
  kind: P("lut_3d"),
  params: g({
    lutId: d().min(1).nullable(),
    intensity: m().min(0).max(1).default(1)
  })
}), pn = Ie.extend({
  kind: P("transform"),
  params: g({
    translateX: m().finite().default(0),
    translateY: m().finite().default(0),
    scaleX: m().finite().default(1),
    scaleY: m().finite().default(1),
    rotationDeg: m().finite().default(0),
    opacity: m().min(0).max(1).default(1)
  })
}), fn = Ie.extend({
  kind: P("blend"),
  params: g({
    mode: dn.default("normal"),
    opacity: m().min(0).max(1).default(1)
  })
}), hn = Ie.extend({
  kind: P("blur"),
  params: g({
    radius: m().min(0).max(256).default(0),
    direction: v(["both", "horizontal", "vertical"]).default("both")
  })
}), gn = Ie.extend({
  kind: P("output"),
  params: g({
    colorspace: v(["rec709", "srgb", "p3"]).default("rec709")
  })
}), _n = De("kind", [
  ln,
  un,
  mn,
  pn,
  fn,
  hn,
  gn
]), vn = g({
  id: d().min(1),
  fromNodeId: d().min(1),
  fromPort: d().min(1).default("out"),
  toNodeId: d().min(1),
  toPort: d().min(1).default("in")
}), kn = g({
  id: d().min(1),
  name: d().min(1),
  nodes: N(_n),
  edges: N(vn)
});
function Wt(t, e, a = 2) {
  const n = [], i = Math.max(1, a - 1);
  for (let s = 0; s < a; s++)
    for (let o = 0; o < a; o++)
      for (let r = 0; r < a; r++)
        n.push(r / i, o / i, s / i);
  return qt.parse({
    id: t,
    title: e,
    size: a,
    domainMin: [0, 0, 0],
    domainMax: [1, 1, 1],
    data: n
  });
}
const X = m().int().nonnegative().refine((t) => Number.isSafeInteger(t) && t < Number.MAX_SAFE_INTEGER, {
  message: "Revision must be a non-negative safe integer strictly less than Number.MAX_SAFE_INTEGER"
}), zi = v([
  "external_enhanced",
  "builtin_baseline",
  "dev_mock_only"
]), Xt = v([
  "builtin_baseline",
  "external_enhanced"
]);
v([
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
  "mcp:tool-proxy",
  "vcs:github"
]);
const yn = v([
  "neutral",
  "warm",
  "energetic",
  "confident",
  "calm"
]), In = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/, Jt = g({
  id: d().min(1),
  displayName: d().min(1),
  tier: Xt,
  connectorId: d().min(1),
  externalVoiceId: d().min(1),
  referenceSampleUri: d().min(1).optional(),
  language: d().regex(
    In,
    "language must be a valid BCP-47 language tag (e.g. 'en-US', 'zh-CN')"
  ),
  speakingRate: m().finite().min(0.5).max(2),
  emotion: yn,
  pitchSemitones: m().finite().min(-6).max(6),
  locked: D()
}), bn = g({
  enabled: D(),
  dialogueTrackIds: N(d().min(1)),
  bgmTrackIds: N(d().min(1)),
  attenuationDb: m().finite().max(0),
  attackMs: m().finite().nonnegative(),
  releaseMs: m().finite().nonnegative(),
  thresholdDb: m().finite().max(0)
}), Yt = Oe([
  P(48e3),
  P(44100)
]), Qt = g({
  sampleRateHz: Yt,
  targetLufs: m().finite(),
  truePeakDbtp: m().finite().max(0),
  loudnessRangeLu: m().finite().positive(),
  ducking: bn
});
g({
  integratedLufs: m().finite(),
  truePeakDbtp: m().finite(),
  loudnessRangeLu: m().finite().nonnegative(),
  withinTolerance: D()
});
const Sn = v([
  "beat_cut",
  "lip_sync",
  "word_subtitle",
  "av_frame_lock"
]), Hi = g({
  word: d().min(1),
  startTime: K,
  endTime: K,
  confidence: m().finite().min(0).max(1)
}).superRefine((t, e) => {
  Ee(t.endTime) < Ee(t.startTime) && e.addIssue({
    code: p.custom,
    path: ["endTime"],
    message: "WordTiming.endTime must be greater than or equal to startTime"
  });
}), xn = g({
  tier: Xt,
  connectorId: d().min(1),
  measuredDriftMs: m().finite().nonnegative().optional()
}), ea = g({
  id: d().min(1),
  kind: Sn,
  videoTrackId: d().min(1),
  videoClipId: d().min(1),
  audioTrackId: d().min(1),
  audioClipId: d().min(1),
  videoTime: K,
  audioTime: K,
  toleranceMs: m().finite().positive().default(42),
  provenance: xn.optional()
}), Ki = g({
  videoDurationMs: m().finite().nonnegative(),
  audioDurationMs: m().finite().nonnegative(),
  driftMs: m().finite().nonnegative(),
  fps: m().finite().positive(),
  sampleRateHz: Yt,
  maxAllowedDriftMs: m().finite().positive(),
  withinOneFrame: D(),
  measuredAt: d().min(1).optional()
}), ta = v([
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
]), Tn = [
  "zone:preview",
  "zone:split_compare",
  "zone:pro_inspector",
  "track:V1",
  "track:T1",
  "track:A1",
  "track:S1"
], Rn = /^clip:[A-Za-z0-9._:-]+$/, gt = Oe([
  v(Tn),
  d().regex(
    Rn,
    "Clip target anchor must match /^clip:[A-Za-z0-9._:-]+$/"
  )
]), An = v([
  "working",
  "waiting_approval",
  "idle"
]), Nn = g({
  x: m().finite().min(0).max(1),
  y: m().finite().min(0).max(1)
}), Cn = g({
  botId: d().min(1),
  role: ta,
  displayNameZh: d().min(1),
  colorHex: d().regex(/^#[0-9A-Fa-f]{6}$/, "colorHex must be a 6-digit hex color (#RRGGBB)"),
  status: An,
  targetAnchor: gt,
  relativeOffset: Nn.optional(),
  actionBubbleZh: d().min(1),
  progressPct: m().finite().min(0).max(100).optional(),
  updatedAtIso: d().min(1),
  ttlMs: m().int().positive().default(8e3)
}), wn = g({
  id: d().min(1),
  botId: d().min(1),
  role: ta,
  targetAnchor: gt,
  summaryZh: d().min(1),
  timestampIso: d().min(1),
  proposalId: d().min(1).optional()
}), En = Object.freeze({
  "director-bot": Object.freeze({
    role: "director-bot",
    displayNameZh: "🎬 分镜导演 Bot",
    colorHex: "#4F46E5",
    defaultAnchor: "track:V1",
    responsibilityZh: "规划镜头分镜、替换主轨画面并整理候选镜头版本"
  }),
  "visual-grade-bot": Object.freeze({
    role: "visual-grade-bot",
    displayNameZh: "🎨 视觉调色 Bot",
    colorHex: "#E11D48",
    defaultAnchor: "zone:pro_inspector",
    responsibilityZh: "调整画面明暗、对比、饱和、冷暖、色轮和风格滤镜强度"
  }),
  "audio-beat-bot": Object.freeze({
    role: "audio-beat-bot",
    displayNameZh: "🎵 音频节拍 Bot",
    colorHex: "#059669",
    defaultAnchor: "track:A1",
    responsibilityZh: "优化配音语速、响度均衡、人声自动压低背景乐以及画面卡点对齐"
  }),
  "edit-export-bot": Object.freeze({
    role: "edit-export-bot",
    displayNameZh: "✂️ 字幕导出 Bot",
    colorHex: "#D97706",
    defaultAnchor: "track:S1",
    responsibilityZh: "更新字幕内容、套用片头片尾动态模板并准备成片导出与版本备份"
  })
}), On = v([
  "propose_only",
  "human_confirmed_apply"
]), $n = g({
  lutId: d().min(1).nullable().optional(),
  lutStrength: m().finite().min(0).max(1).optional(),
  exposure: m().finite().min(-2).max(2).optional(),
  contrast: m().finite().min(0.5).max(1.5).optional(),
  saturation: m().finite().min(0).max(2).optional(),
  temperature: m().finite().min(-1).max(1).optional(),
  tint: m().finite().min(-1).max(1).optional(),
  lift: m().finite().min(-0.5).max(0.5).optional(),
  gamma: m().finite().min(0.5).max(2).optional(),
  gain: m().finite().min(0.5).max(2).optional()
}), Mn = g({
  targetLufs: Oe([P(-14), P(-16)]).optional(),
  duckingEnabled: D().optional(),
  duckingAttenuationDb: m().finite().min(-24).max(0).optional(),
  voiceSpeakingRate: m().finite().min(0.5).max(2).optional()
}), Pn = v([
  "replace_clip",
  "trim_clip",
  "snap_to_beats",
  "upsert_subtitle",
  "apply_ae_template"
]), Vn = g({
  action: Pn,
  trackId: d().min(1),
  clipId: d().min(1).optional(),
  payload: fe(d(), ye())
}), _t = g({
  patchId: d().min(1),
  authorBotId: d().min(1),
  mode: On,
  expectedRevision: X,
  gradeParams: $n.optional(),
  audioMixParams: Mn.optional(),
  timelineEdits: N(Vn).optional(),
  summaryZh: d().min(1).optional(),
  targetAnchor: gt.optional()
}), Bn = v([
  "unbound",
  "watching",
  "bots_active",
  "proposals_pending",
  "sync_retrying",
  "sync_error"
]), Ln = v([
  "orca-custom-editor",
  "desktop-electron",
  "web-standalone"
]), Dn = g({
  hostMode: Ln,
  orcaRuntimeDetected: D(),
  connectedBotNames: N(d()),
  boundProjectPath: d().nullable(),
  liveSyncPhase: Bn,
  lastSyncAtIso: d().min(1).optional(),
  errorMessage: d().optional()
}), qi = "orca plugin install peterhiroshi-hub/orca-video-studio", jn = v([
  "not_installed",
  "installed_not_running",
  "plugin_missing",
  "ready"
]), Wi = g({
  status: jn,
  orcaAppInstalled: D(),
  orcaCliPath: d().min(1).nullable(),
  runtimeReachable: D(),
  pluginInstalled: D(),
  recommendedActionZh: d().min(1),
  installPluginCommand: d().min(1),
  checkedAtIso: d().min(1)
}), Zn = v([
  "not_connected",
  "auth_required",
  "bound_clean",
  "dirty_changes",
  "syncing",
  "error"
]), Fn = g({
  status: Zn,
  repoFullName: d().min(1).optional(),
  branch: d().min(1).optional(),
  lastCommitSha: d().min(1).optional(),
  lastCommitSummary: d().optional(),
  pendingChangeSummary: N(d()).optional(),
  openPrUrl: d().min(1).optional(),
  authGuidanceText: d().optional(),
  managedByBot: D(),
  lastSyncedAtIso: d().min(1).optional()
}), Un = v([
  "connect_repo",
  "init_backup",
  "commit_version",
  "create_variant_branch",
  "open_review_pr"
]), Gn = g({
  action: Un,
  projectFilePath: d().min(1),
  repoFullName: d().min(1).optional(),
  branchName: d().min(1).optional(),
  commitMessage: d().min(1).optional(),
  prTitle: d().min(1).optional(),
  prBody: d().optional(),
  includeExports: D().default(!0)
}).strict(), Xi = [
  "arm64",
  "REC709",
  "Schema OK",
  "Connectors",
  "AE Tier",
  "FFmpeg Ready",
  "macOS say",
  "External MCP",
  "Paste Reference JSON",
  "Asset Consistency Pack",
  "Auto-Duck",
  "LUFS",
  "WebGPU 3D LUT",
  "48 kHz",
  "Exposure",
  "Contrast",
  "Lift",
  "Gamma"
], zn = [
  "director-bot",
  "visual-grade-bot",
  "audio-beat-bot",
  "edit-export-bot"
];
function Ji(t) {
  const e = t.projectFilePath.trim(), a = t.userIntentZh.trim();
  if (!e || e.includes("\0"))
    throw new Error(
      "projectFilePath must be a non-empty path without NUL characters"
    );
  if (!a)
    throw new Error("userIntentZh must be a non-empty creative intent");
  const i = (t.roles && t.roles.length > 0 ? t.roles : zn).map((r, c) => {
    const l = En[r];
    return `${c + 1}. ${l.displayNameZh}（\`${l.role}\`，锚点 \`${l.defaultAnchor}\`）：${l.responsibilityZh}`;
  }), s = [
    "【Orca Video Studio 多 Bot 协同剪辑任务】",
    ...t.projectName?.trim() ? [`项目名称：${t.projectName.trim()}`] : [],
    `工程文件绝对路径：${e}`,
    `创作意图：${a}`
  ], o = [
    "【强制协作与安全约束】",
    "1. 全程仅使用 `propose_only` 模式提交 `ovs_apply_bot_patch` 提案；严禁 `orca-plugin` 直接执行 `commit` 或 `human_confirmed_apply`，所有修改必须等待创作者在工作台人工确认后应用。",
    "2. 执行过程中必须实时更新 `botPresence`（包含 `botId`、`role`、`displayNameZh`、`colorHex`、`status`、`targetAnchor`、`actionBubbleZh`、`progressPct`、`updatedAtIso`、`ttlMs`），让创作者实时看到各位 Bot 的工作位置与进展。",
    "3. 每次提交补丁前必须先读取当前工程版本号，并在请求与补丁内携带精确的 `expectedRevision`，避免多人/多 Bot 并发覆盖。",
    "4. 涉及 GitHub 版本备份或分支评审时，仅通过受控 `ovs_github_sync_action` 发起请求，严禁在任何参数或日志中传入明文 Token。"
  ];
  return [
    ...s,
    "",
    "【四角色分工协作】",
    ...i,
    "",
    ...o
  ].join(`
`);
}
const Hn = v([
  "character",
  "product_sku",
  "scene",
  "brand_palette",
  "lut_preset"
]), aa = v([
  "close_up",
  "medium",
  "wide",
  "product_hero"
]), Kn = /^[0-9a-fA-F]{64}$/, qn = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, na = g({
  id: d().min(1),
  kind: Hn,
  name: d().min(1),
  description: d(),
  canonicalTraitTokens: N(d().min(1)).default([]),
  referenceUris: N(d().min(1)).default([]),
  contentSha256: d().regex(
    Kn,
    "contentSha256 must be a 64-character hexadecimal SHA-256 digest"
  ).optional(),
  brandHexColors: N(
    d().regex(
      qn,
      "brandHexColors entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ).optional(),
  lutId: d().min(1).optional(),
  seedAnchor: m().int().optional(),
  framingAnchor: aa.optional(),
  metadata: fe(d(), ye()).optional()
}), Wn = v(["project", "track", "clip"]), Xn = v(["strict", "guided"]), ia = g({
  id: d().min(1),
  assetId: d().min(1),
  scope: Wn,
  targetId: d().min(1).optional(),
  strength: Xn,
  weight: m().finite().min(0).max(1),
  enabled: D()
}).superRefine((t, e) => {
  (t.scope === "track" || t.scope === "clip") && (t.targetId === void 0 || t.targetId.trim().length === 0) && e.addIssue({
    code: p.custom,
    path: ["targetId"],
    message: `ConsistencyLock '${t.id}' with scope '${t.scope}' must declare a non-empty targetId`
  });
});
v([
  "ASSET_REFERENCE_MISSING",
  "DUPLICATE_LOCK_SAME_SCOPE"
]);
v(["error", "warning"]);
const $t = {
  project: 1,
  track: 2,
  clip: 3
}, Jn = /* @__PURE__ */ new Set(["character", "product_sku", "scene"]);
function xe(t, e) {
  if (t === null || typeof t != "object")
    return t;
  if (e.has(t))
    return e.get(t);
  if (t instanceof Date) {
    const o = new Date(t.getTime());
    return e.set(t, o), Object.freeze(o);
  }
  if (t instanceof RegExp) {
    const o = new RegExp(t.source, t.flags);
    return o.lastIndex = t.lastIndex, e.set(t, o), Object.freeze(o);
  }
  if (ArrayBuffer.isView(t)) {
    const o = new Uint8Array(
      t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength)
    );
    return e.set(t, o), o;
  }
  if (Array.isArray(t)) {
    const o = new Array(t.length);
    e.set(t, o);
    for (let r = 0; r < t.length; r += 1)
      o[r] = xe(t[r], e);
    return Object.freeze(o);
  }
  if (t instanceof Map) {
    const o = /* @__PURE__ */ new Map();
    e.set(t, o);
    for (const [r, c] of t.entries())
      o.set(
        xe(r, e),
        xe(c, e)
      );
    return Object.freeze(o);
  }
  if (t instanceof Set) {
    const o = /* @__PURE__ */ new Set();
    e.set(t, o);
    for (const r of t.values())
      o.add(xe(r, e));
    return Object.freeze(o);
  }
  const n = Object.getPrototypeOf(t) === null ? /* @__PURE__ */ Object.create(null) : {};
  e.set(t, n);
  const i = t, s = Object.keys(i);
  for (let o = 0; o < s.length; o += 1) {
    const r = s[o], c = xe(i[r], e);
    r === "__proto__" ? Object.defineProperty(n, r, {
      value: c,
      enumerable: !0,
      writable: !1,
      configurable: !1
    }) : n[r] = c;
  }
  return Object.freeze(n);
}
function tt(t) {
  return xe(
    t,
    /* @__PURE__ */ new WeakMap()
  );
}
function Yn(t, e) {
  return t.enabled ? t.scope === "project" ? !0 : t.scope === "track" ? e.trackId !== void 0 && t.targetId !== void 0 && t.targetId === e.trackId : e.clipId !== void 0 && t.targetId !== void 0 && t.targetId === e.clipId : !1;
}
function Yi(t, e, a = {}) {
  const n = /* @__PURE__ */ new Map();
  for (const u of t)
    n.set(u.id, u);
  const i = /* @__PURE__ */ new Map();
  for (const u of e) {
    if (!Yn(u, a))
      continue;
    const I = i.get(u.assetId);
    I ? I.push(u) : i.set(u.assetId, [u]);
  }
  const s = [...i.keys()].sort(
    (u, I) => u.localeCompare(I)
  ), o = [], r = [], c = [];
  for (const u of s) {
    const I = i.get(u) ?? [];
    if (I.length === 0)
      continue;
    let h = I[0], x = $t[h.scope];
    const L = [];
    for (let k = 1; k < I.length; k += 1) {
      const O = I[k], f = $t[O.scope];
      f > x ? (h = O, x = f, L.length = 0) : f === x && (L.push(h), h = O);
    }
    L.length > 0 && c.push(
      Object.freeze({
        code: "DUPLICATE_LOCK_SAME_SCOPE",
        severity: "warning",
        lockId: h.id,
        assetId: u,
        scope: h.scope,
        message: `Multiple enabled '${h.scope}' locks target asset '${u}'; '${h.id}' overrides [${L.map((k) => k.id).join(", ")}].`
      })
    );
    const E = I.filter((k) => k.id !== h.id).map((k) => k.id), b = n.get(u) ?? null;
    if (!b)
      r.push(
        Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: "error",
          lockId: h.id,
          assetId: u,
          scope: h.scope,
          message: `ConsistencyLock '${h.id}' references missing assetId '${u}'.`
        })
      );
    else if (Jn.has(b.kind)) {
      if (b.referenceUris.filter(
        (O) => typeof O == "string" && O.trim().length > 0
      ).length === 0) {
        const O = Object.freeze({
          code: "ASSET_REFERENCE_MISSING",
          severity: h.strength === "strict" ? "error" : "warning",
          lockId: h.id,
          assetId: u,
          scope: h.scope,
          message: `Asset '${b.id}' (${b.kind}) has no valid referenceUris required by ${h.strength} ConsistencyLock '${h.id}'.`
        });
        O.severity === "error" ? r.push(O) : c.push(O);
      }
    } else if (b.kind === "brand_palette" && (!b.brandHexColors || b.brandHexColors.length === 0)) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: h.strength === "strict" ? "error" : "warning",
        lockId: h.id,
        assetId: u,
        scope: h.scope,
        message: `Brand palette asset '${b.id}' has no brandHexColors defined for ${h.strength} ConsistencyLock '${h.id}'.`
      });
      k.severity === "error" ? r.push(k) : c.push(k);
    } else if (b.kind === "lut_preset" && !b.lutId) {
      const k = Object.freeze({
        code: "ASSET_REFERENCE_MISSING",
        severity: h.strength === "strict" ? "error" : "warning",
        lockId: h.id,
        assetId: u,
        scope: h.scope,
        message: `LUT preset asset '${b.id}' is missing lutId for ${h.strength} ConsistencyLock '${h.id}'.`
      });
      k.severity === "error" ? r.push(k) : c.push(k);
    }
    o.push(
      Object.freeze({
        assetId: u,
        lock: tt(h),
        asset: b ? tt(b) : null,
        effectiveScope: h.scope,
        overriddenLockIds: Object.freeze([...E])
      })
    );
  }
  const l = Object.freeze([...r, ...c]);
  return Object.freeze({
    target: tt(a),
    effectiveLocks: Object.freeze(o),
    valid: r.length === 0,
    errors: Object.freeze(r),
    warnings: Object.freeze(c),
    issues: l
  });
}
const ke = "1.0.0", ct = "1.0.0", J = "ovs.bridge.v1";
v([
  "committed_clip",
  "committed_range",
  "candidate_take"
]);
const te = v(["human-workbench", "orca-plugin"]), ie = v(["propose_only", "commit"]), sa = g({
  anchorKind: P("committed_clip"),
  trackId: d().min(1),
  clipId: d().min(1),
  timelineRange: Y
}), ra = g({
  anchorKind: P("committed_range"),
  trackId: d().min(1),
  timelineRange: Y
}), oa = g({
  anchorKind: P("candidate_take"),
  batchId: d().min(1),
  variantId: d().min(1),
  takeId: d().min(1)
});
De("anchorKind", [
  sa,
  ra,
  oa
]);
v([
  "REVISION_CONFLICT",
  "ANCHOR_KIND_MISMATCH",
  "UNAUTHORIZED_APPLY",
  "INVARIANT_VIOLATION",
  "UNSUPPORTED_PROTOCOL_VERSION"
]);
v([
  "ovs.project.getSnapshot",
  "ovs.selection.getAnchor",
  "ovs.generation.proposeBatch",
  "ovs.take.proposePromotion",
  "ovs.timeline.proposePatch",
  "ovs.export.plan"
]);
const Qn = De("anchorKind", [
  sa,
  ra
]), Mt = g({
  bridgeProtocolVersion: P(ct),
  coreSchemaVersion: P(ke),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedProjectRevision: X,
  targetAnchor: Qn,
  candidateRef: oa,
  reason: d().optional()
}), vt = v([
  "veo",
  "kling",
  "runway",
  "flux",
  "comfyui"
]);
function lt(t) {
  return t === "mock" ? "comfyui" : t;
}
const da = v([
  "rec709",
  "teal_orange",
  "kodak_2383",
  "bw_contrast"
]), ei = v(["Video", "Audio", "Subtitle"]), ti = v([
  "ready",
  "promoted",
  "discarded"
]);
v([
  "saved_clip",
  "saved_range",
  "candidate_take"
]);
v([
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
v([
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
v([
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
  "ovs_invoke_external_connector",
  // Phase 2.1 v1.2 additive operations (OVS-20)
  "studio.apply_bot_patch",
  "studio.github_sync_action",
  "ovs_apply_bot_patch",
  "ovs_github_sync_action"
]);
const kt = g({
  anchorKind: P("saved_clip"),
  trackId: d().min(1),
  clipId: d().min(1),
  timelineRange: Y
}), ca = g({
  anchorKind: P("saved_range"),
  trackId: d().min(1),
  timelineRange: Y
}), la = g({
  anchorKind: P("candidate_take"),
  batchId: d().min(1),
  variantId: d().min(1),
  takeId: d().min(1),
  trackId: d().min(1).optional(),
  clipId: d().min(1).optional()
}), ai = De("anchorKind", [
  kt,
  ca,
  la
]), ni = g({
  entityKind: P("saved_clip"),
  clipId: d().min(1),
  trackId: d().min(1),
  name: d().min(1),
  startSec: m().finite().nonnegative(),
  durationSec: m().finite().positive(),
  sourceBatchId: d().min(1).nullable(),
  sourceTakeId: d().min(1).nullable(),
  model: vt.nullable(),
  modelName: d().min(1).nullable().optional(),
  gradePreset: da,
  lutIntensity: m().min(0).max(1)
}), ii = g({
  id: d().min(1),
  trackId: d().min(1),
  coreTrackId: d().min(1),
  name: d().min(1),
  kind: ei,
  clipIds: N(d().min(1)),
  clips: N(ni)
}), ua = g({
  entityKind: P("candidate_take"),
  batchId: d().min(1),
  takeId: d().min(1),
  variantId: d().min(1),
  providerId: je,
  model: vt,
  modelName: d().min(1).optional(),
  prompt: d().min(1),
  status: ti,
  durationSec: m().finite().positive(),
  score: m().min(0).max(1),
  latencyMs: m().nonnegative(),
  seed: m().int(),
  previewSummary: d().min(1),
  promotedClipId: d().min(1).nullable(),
  assetUri: d().min(1).optional()
}), si = g({
  batchId: d().min(1),
  prompt: d().min(1),
  status: d().min(1),
  mode: v(["core-linked", "standalone"]),
  createdAt: m().int().nonnegative(),
  models: N(vt),
  targetTrackId: d().min(1).optional(),
  targetClipId: d().min(1).optional(),
  providers: N(je),
  takes: N(ua)
}), ri = g({
  mode: v(["core-linked", "standalone"]),
  workbenchUrl: d().min(1),
  reachable: D(),
  lastCheckedAt: m().int().nonnegative(),
  note: d()
}), oi = g({
  schemaVersion: P(J),
  coreSchemaVersion: P(ke),
  projectId: d().min(1),
  projectEpoch: d().min(1),
  projectName: d().min(1),
  fps: m().finite().positive(),
  revision: X,
  activeGradePreset: da,
  bridge: ri,
  playhead: K,
  selectionAnchor: ai.nullable(),
  tracks: N(ii),
  batches: N(si),
  activeTakes: fe(d(), d().nullable()),
  updatedAt: m().int().nonnegative()
}), di = De("anchorKind", [
  kt,
  ca
]), ma = g({
  schemaVersion: P(J),
  operation: v(["studio.promote_take", "ovs_promote_take"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  targetAnchor: di,
  candidateRef: la,
  reason: d().optional()
}), pa = g({
  schemaVersion: P(J).optional(),
  batchId: d().min(1),
  takeId: d().min(1),
  variantId: d().min(1).optional(),
  targetTrackId: d().min(1).optional(),
  expectedRevision: X,
  expectedProjectId: d().min(1).optional(),
  clipName: d().min(1).optional(),
  actor: te.optional(),
  applyMode: ie.optional(),
  reason: d().optional()
});
Oe([
  ma,
  pa
]);
g({
  schemaVersion: P(J),
  operation: v(["studio.update_grade", "ovs_update_grade"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  targetAnchor: kt,
  graphId: d().min(1),
  nodeId: d().min(1),
  gradeParams: ht.partial(),
  reason: d().optional()
});
const ci = g({
  schemaVersion: P(J),
  operation: v(["ovs_upsert_asset_lock", "studio.upsert_asset_lock"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  assetReference: na.optional(),
  lock: ia,
  reason: d().optional()
}), li = g({
  schemaVersion: P(J),
  operation: v(["ovs_upsert_voice_profile", "studio.upsert_voice_profile"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  voiceProfile: Jt,
  audioMixSpec: Qt.optional(),
  reason: d().optional()
}), ui = g({
  schemaVersion: P(J),
  operation: v(["ovs_propose_av_sync", "studio.propose_av_sync"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  syncAnchor: ea,
  reason: d().optional()
});
g({
  schemaVersion: P(J),
  operation: v([
    "ovs_list_external_connectors",
    "studio.list_external_connectors"
  ]),
  actor: te.optional(),
  projectId: d().min(1).optional(),
  capability: d().min(1).optional()
});
const mi = g({
  schemaVersion: P(J),
  operation: v([
    "ovs_invoke_external_connector",
    "studio.invoke_external_connector"
  ]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  connectorId: d().min(1).optional(),
  capability: d().min(1),
  toolName: d().min(1).optional(),
  args: fe(d(), ye()),
  reason: d().optional()
}), fa = g({
  schemaVersion: P(J),
  operation: v(["ovs_apply_bot_patch", "studio.apply_bot_patch"]),
  actor: te,
  applyMode: ie,
  projectId: d().min(1),
  expectedRevision: X,
  patch: _t,
  reason: d().optional()
}).strict(), ha = g({
  schemaVersion: P(J),
  operation: v(["ovs_github_sync_action", "studio.github_sync_action"]),
  actor: te,
  applyMode: ie.default("propose_only"),
  projectId: d().min(1),
  expectedRevision: X,
  request: Gn,
  reason: d().optional()
}).strict();
Oe([
  ci,
  li,
  ui,
  mi,
  fa,
  ha
]);
function Pt(t, e) {
  const a = (e ? t.nodeGraphs.find((o) => o.id === e) : void 0) ?? t.nodeGraphs[0];
  let n = 0, i = a?.name ?? "";
  if (a) {
    const o = a.nodes.find((r) => r.kind === "lut_3d");
    if (o && o.kind === "lut_3d") {
      n = o.params.intensity;
      const r = o.params.lutId ? t.luts.find((c) => c.id === o.params.lutId) : void 0;
      r && (i = `${i} ${r.title}`);
    } else {
      const r = a.nodes.find((c) => c.kind === "color_grade");
      r && r.kind === "color_grade" && (n = r.params.lutIntensity);
    }
  }
  const s = i.toLowerCase();
  return s.includes("teal") || s.includes("orange") ? { preset: "teal_orange", lutIntensity: n } : s.includes("kodak") || s.includes("2383") ? { preset: "kodak_2383", lutIntensity: n } : s.includes("bw") || s.includes("mono") || s.includes("noir") ? { preset: "bw_contrast", lutIntensity: n } : { preset: "rec709", lutIntensity: n };
}
function pi(t) {
  const e = /* @__PURE__ */ new Map(), a = [];
  let n = 0, i = 0, s = 0;
  for (const o of t.tracks)
    if (o.kind !== "take-candidates") {
      if (o.kind === "video") {
        n += 1;
        const r = `V${n}`;
        e.set(o.id, r), a.push({
          coreTrack: o,
          companionTrackId: r,
          companionKind: "Video"
        });
      } else if (o.kind === "audio") {
        i += 1;
        const r = `A${i}`;
        e.set(o.id, r), a.push({
          coreTrack: o,
          companionTrackId: r,
          companionKind: "Audio"
        });
      } else if (o.kind === "subtitle") {
        s += 1;
        const r = `S${s}`;
        e.set(o.id, r), a.push({
          coreTrack: o,
          companionTrackId: r,
          companionKind: "Subtitle"
        });
      }
    }
  return { coreToCompanion: e, companionTracks: a };
}
function Vt(t) {
  return t === "active" ? "promoted" : t === "candidate" ? "ready" : "discarded";
}
function ga(t) {
  const e = [];
  for (const s of t.tracks)
    for (const o of s.clips)
      for (const r of o.takes)
        e.push({ take: r, clip: o, track: s });
  const a = /* @__PURE__ */ new Map(), n = [], i = /* @__PURE__ */ new Set();
  for (const s of t.generationBatches) {
    const o = [];
    for (const r of s.variants) {
      const c = e.find(
        (x) => !i.has(x.take.id) && x.take.batchId === s.id && (x.take.variantId === r.id || x.take.variantId === void 0 && x.take.id === r.id)
      ), l = c?.take.id ?? r.id;
      c && i.add(c.take.id);
      const u = c ? Vt(c.take.status) : r.status === "succeeded" ? "ready" : "discarded", I = c && c.take.status === "active" ? c.clip.id : null, h = ua.parse({
        entityKind: "candidate_take",
        batchId: s.id,
        takeId: l,
        variantId: r.id,
        providerId: r.providerId,
        model: lt(r.providerId),
        modelName: r.modelName,
        prompt: c?.take.prompt ?? s.prompt,
        status: u,
        durationSec: s.durationSeconds,
        score: c?.take.score ?? 0,
        latencyMs: r.latencyMs ?? 0,
        seed: c?.take.seed ?? r.seed ?? 0,
        previewSummary: c?.take.label ?? `${r.providerId} (${r.modelName})`,
        promotedClipId: I,
        assetUri: c?.take.mediaRef.uri ?? r.assetUri
      });
      o.push(h), n.push({
        takeId: l,
        batchId: s.id,
        variantId: r.id,
        status: u,
        durationSec: s.durationSeconds,
        ownerClipId: c?.clip.id,
        ownerTrackKind: c?.track.kind,
        batchTargetClipId: s.targetClipId,
        candidateTake: h
      });
    }
    a.set(s.id, o);
  }
  for (const s of e)
    i.has(s.take.id) || n.push({
      takeId: s.take.id,
      batchId: s.take.batchId,
      variantId: s.take.variantId,
      status: Vt(s.take.status),
      durationSec: Ee(s.clip.sourceRange.duration),
      ownerClipId: s.clip.id,
      ownerTrackKind: s.track.kind,
      batchTargetClipId: void 0,
      candidateTake: void 0
    });
  return { byBatch: a, entries: n };
}
function fi(t) {
  if (!t.selectedClipId) return null;
  for (const e of t.tracks) {
    const a = e.clips.find((n) => n.id === t.selectedClipId);
    if (a) {
      if (e.kind === "take-candidates") {
        const n = a.takes.find((s) => s.status === "candidate") ?? a.takes[0];
        if (n?.batchId && n.variantId)
          return {
            anchorKind: "candidate_take",
            batchId: n.batchId,
            variantId: n.variantId,
            takeId: n.id
          };
        const i = a.metadata;
        return i && typeof i.batchId == "string" && i.batchId.length > 0 && typeof i.variantId == "string" && i.variantId.length > 0 && typeof i.takeId == "string" && i.takeId.length > 0 ? {
          anchorKind: "candidate_take",
          batchId: i.batchId,
          variantId: i.variantId,
          takeId: i.takeId
        } : null;
      }
      return {
        anchorKind: "committed_clip",
        trackId: e.id,
        clipId: a.id,
        timelineRange: U(a.timelineStart, a.sourceRange.duration)
      };
    }
  }
  return null;
}
function hi(t, e) {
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
function Qi(t) {
  const e = {};
  for (const x of t.tracks)
    if (x.kind !== "take-candidates")
      for (const L of x.clips)
        e[L.id] = L.activeTakeId ?? null;
  const a = Date.parse(t.updatedAt), n = Number.isFinite(a) && a >= 0 ? Math.trunc(a) : 0, { coreToCompanion: i, companionTracks: s } = pi(t), { byBatch: o } = ga(t), r = t.selectedClipId ? t.tracks.flatMap((x) => x.clips).find((x) => x.id === t.selectedClipId) : void 0, { preset: c } = Pt(
    t,
    r?.nodeGraphId
  ), l = /* @__PURE__ */ new Map();
  for (const x of t.generationBatches)
    for (const L of x.variants)
      l.set(L.id, L.modelName);
  const u = s.map(
    ({ coreTrack: x, companionTrackId: L, companionKind: E }) => ({
      id: L,
      trackId: L,
      coreTrackId: x.id,
      name: x.name,
      kind: E,
      clipIds: x.clips.map((b) => b.id),
      clips: x.clips.map((b) => {
        const k = b.activeTakeId ? b.takes.find(($) => $.id === b.activeTakeId) : void 0, { preset: O, lutIntensity: f } = Pt(
          t,
          b.nodeGraphId
        ), j = k ? lt(k.providerId) : null, w = k ? (k.variantId ? l.get(k.variantId) : void 0) ?? k.providerId : null;
        return {
          entityKind: "saved_clip",
          clipId: b.id,
          trackId: L,
          name: b.name,
          startSec: Ee(b.timelineStart),
          durationSec: Ee(b.sourceRange.duration),
          sourceBatchId: k?.batchId ?? null,
          sourceTakeId: b.activeTakeId ?? null,
          model: j,
          modelName: w,
          gradePreset: O,
          lutIntensity: f
        };
      })
    })
  ), I = t.generationBatches.map((x) => {
    const L = Date.parse(x.createdAt), E = Number.isFinite(L) && L >= 0 ? Math.trunc(L) : 0, b = Array.from(
      new Set(x.providers.map(lt))
    );
    return {
      batchId: x.id,
      prompt: x.prompt,
      status: x.status,
      mode: "core-linked",
      createdAt: E,
      models: b,
      targetTrackId: x.targetTrackId ? i.get(x.targetTrackId) ?? x.targetTrackId : void 0,
      targetClipId: x.targetClipId,
      providers: x.providers,
      takes: o.get(x.id) ?? []
    };
  }), h = fi(t);
  return oi.parse({
    schemaVersion: J,
    coreSchemaVersion: ke,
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
    selectionAnchor: hi(h, i),
    tracks: u,
    batches: I,
    activeTakes: e,
    updatedAt: n
  });
}
function Bt(t, e) {
  if (!e)
    return t.tracks.find((s) => s.kind === "video");
  const a = t.tracks.find((s) => s.id === e);
  if (a) return a;
  const n = e.toUpperCase(), i = /^([VAST])(\d+)$/.exec(n);
  if (i) {
    const s = i[1], o = Number.parseInt(i[2] ?? "1", 10);
    if (o >= 1) {
      if (s === "V") {
        const r = t.tracks.filter((c) => c.kind === "video");
        return r[o - 1] ? r[o - 1] : o === 2 ? t.tracks.find((c) => c.kind === "take-candidates") : void 0;
      }
      if (s === "T")
        return t.tracks.filter((r) => r.kind === "take-candidates")[o - 1];
      if (s === "A")
        return t.tracks.filter((r) => r.kind === "audio")[o - 1];
      if (s === "S")
        return t.tracks.filter((r) => r.kind === "subtitle")[o - 1];
    }
  }
}
function Lt(t, e, a, n) {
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
  const i = a ?? t.variantId;
  return i ? { ok: !0, entry: t, variantId: i } : {
    ok: !1,
    code: "INVARIANT_VIOLATION",
    message: `Candidate take "${n}" is missing variantId provenance`
  };
}
function es(t, e) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: "Promote take request must be a non-null object"
    };
  const a = t;
  if ("schemaVersion" in a && a.schemaVersion !== void 0 && a.schemaVersion !== J)
    return {
      ok: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const { entries: n } = ga(e);
  if ("targetAnchor" in a || "candidateRef" in a || "operation" in a) {
    const E = a.targetAnchor, b = typeof E == "object" && E !== null ? E.anchorKind : void 0;
    if (b !== "saved_clip" && b !== "saved_range")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `targetAnchor.anchorKind must be "saved_clip" or "saved_range", received "${String(b)}"`
      };
    const k = a.candidateRef;
    if (typeof k == "object" && k !== null && k.anchorKind !== "candidate_take")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `candidateRef.anchorKind must be "candidate_take", received "${String(k.anchorKind)}"`
      };
    const O = ma.safeParse(t);
    if (!O.success)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: O.error.issues.map((Z) => Z.message).join("; ")
      };
    const f = O.data;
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
    const j = Bt(e, f.targetAnchor.trackId);
    if (!j)
      return {
        ok: !1,
        code: "INVARIANT_VIOLATION",
        message: `Target track "${f.targetAnchor.trackId}" not found`
      };
    if (j.kind === "take-candidates")
      return {
        ok: !1,
        code: "ANCHOR_KIND_MISMATCH",
        message: `Target track "${j.id}" is a take-candidates track, not saved timeline content`
      };
    let w;
    if (f.targetAnchor.anchorKind === "saved_clip") {
      const Z = f.targetAnchor.clipId, q = j.clips.find(($e) => $e.id === Z);
      if (!q)
        return {
          ok: !1,
          code: "INVARIANT_VIOLATION",
          message: `Target clip "${Z}" not found on track "${j.id}"`
        };
      w = {
        anchorKind: "committed_clip",
        trackId: j.id,
        clipId: q.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    } else
      w = {
        anchorKind: "committed_range",
        trackId: j.id,
        timelineRange: f.targetAnchor.timelineRange
      };
    const $ = n.find(
      (Z) => Z.takeId === f.candidateRef.takeId && Z.batchId === f.candidateRef.batchId && Z.variantId === f.candidateRef.variantId
    ) ?? n.find(
      (Z) => Z.takeId === f.candidateRef.takeId && Z.batchId === f.candidateRef.batchId
    ) ?? n.find((Z) => Z.takeId === f.candidateRef.takeId), z = Lt(
      $,
      f.candidateRef.batchId,
      f.candidateRef.variantId,
      f.candidateRef.takeId
    );
    return z.ok ? { ok: !0, proposal: Mt.parse({
      bridgeProtocolVersion: ct,
      coreSchemaVersion: ke,
      actor: f.actor,
      applyMode: f.applyMode,
      projectId: f.projectId,
      expectedProjectRevision: f.expectedRevision,
      targetAnchor: w,
      candidateRef: {
        anchorKind: "candidate_take",
        batchId: f.candidateRef.batchId,
        variantId: z.variantId,
        takeId: f.candidateRef.takeId
      },
      reason: f.reason
    }), committed: !1 } : z;
  }
  const s = pa.safeParse(t);
  if (!s.success)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: s.error.issues.map((E) => E.message).join("; ")
    };
  const o = s.data, r = o.actor ?? "orca-plugin", c = o.applyMode ?? "propose_only";
  if (o.expectedProjectId && o.expectedProjectId !== e.id)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${e.id}", received "${o.expectedProjectId}"`
    };
  if (o.expectedRevision !== e.revision)
    return {
      ok: !1,
      code: "REVISION_CONFLICT",
      message: `Expected revision ${o.expectedRevision} does not match current project revision ${e.revision}`,
      currentRevision: e.revision
    };
  if (r === "orca-plugin" && c === "commit")
    return {
      ok: !1,
      code: "UNAUTHORIZED_APPLY",
      message: 'Actor "orca-plugin" cannot directly commit take promotion; use applyMode="propose_only"'
    };
  const l = Bt(e, o.targetTrackId);
  if (!l)
    return {
      ok: !1,
      code: "INVARIANT_VIOLATION",
      message: `Target track "${String(o.targetTrackId ?? "V1")}" not found`
    };
  if (l.kind === "take-candidates")
    return {
      ok: !1,
      code: "ANCHOR_KIND_MISMATCH",
      message: `Target track "${l.id}" is a take-candidates track, not saved timeline content`
    };
  const u = (o.variantId ? n.find(
    (E) => E.takeId === o.takeId && E.batchId === o.batchId && E.variantId === o.variantId
  ) : void 0) ?? n.find((E) => E.takeId === o.takeId && E.batchId === o.batchId) ?? n.find((E) => E.takeId === o.takeId), I = Lt(
    u,
    o.batchId,
    o.variantId,
    o.takeId
  );
  if (!I.ok)
    return I;
  const h = (o.clipName ? l.clips.find((E) => E.name === o.clipName) : void 0) ?? (I.entry.ownerClipId ? l.clips.find((E) => E.id === I.entry.ownerClipId) : void 0) ?? (I.entry.batchTargetClipId ? l.clips.find((E) => E.id === I.entry.batchTargetClipId) : void 0) ?? (e.selectedClipId ? l.clips.find((E) => E.id === e.selectedClipId) : void 0) ?? l.clips[0], x = h ? {
    anchorKind: "committed_clip",
    trackId: l.id,
    clipId: h.id,
    timelineRange: U(
      h.timelineStart,
      h.sourceRange.duration
    )
  } : {
    anchorKind: "committed_range",
    trackId: l.id,
    timelineRange: U(
      e.playhead,
      A(
        Math.max(
          1,
          le(
            I.entry.durationSec ?? 5,
            e.settings.fps
          ).value
        ),
        e.settings.fps
      )
    )
  };
  return { ok: !0, proposal: Mt.parse({
    bridgeProtocolVersion: ct,
    coreSchemaVersion: ke,
    actor: r,
    applyMode: c,
    projectId: e.id,
    expectedProjectRevision: o.expectedRevision,
    targetAnchor: x,
    candidateRef: {
      anchorKind: "candidate_take",
      batchId: o.batchId,
      variantId: I.variantId,
      takeId: o.takeId
    },
    reason: o.reason
  }), committed: !1 };
}
function gi(t, e, a, n, i) {
  if (typeof t != "object" || t === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `${n} request must be a non-null object`
    };
  const s = t;
  if (s.schemaVersion !== J)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(s.schemaVersion)}`
    };
  const o = a.safeParse(t);
  if (!o.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: o.error.issues.map((c) => c.message).join("; ")
    };
  const r = o.data;
  return r.projectId !== e.id ? {
    ok: !1,
    committed: !1,
    code: "INVARIANT_VIOLATION",
    message: `Project ID mismatch: expected "${e.id}", received "${r.projectId}"`
  } : r.expectedRevision !== e.revision ? {
    ok: !1,
    committed: !1,
    code: "REVISION_CONFLICT",
    currentRevision: e.revision,
    message: `Expected revision ${r.expectedRevision} does not match current project revision ${e.revision}`
  } : r.actor === "orca-plugin" && r.applyMode === "commit" ? {
    ok: !1,
    committed: !1,
    code: "UNAUTHORIZED_APPLY",
    message: `Actor "orca-plugin" cannot directly commit "${r.operation}"; use applyMode="propose_only"`
  } : {
    ok: !0,
    committed: !1,
    proposal: r
  };
}
function ts(t, e) {
  if (typeof e != "object" || e === null)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: "ovs_apply_bot_patch request must be a non-null object"
    };
  const a = e;
  if (a.schemaVersion !== J)
    return {
      ok: !1,
      committed: !1,
      code: "UNSUPPORTED_PROTOCOL_VERSION",
      message: `Unsupported bridge schemaVersion: ${String(a.schemaVersion)}`
    };
  const n = fa.safeParse(e);
  if (!n.success)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: n.error.issues.map((s) => s.message).join("; ")
    };
  const i = n.data;
  if (i.projectId !== t.id)
    return {
      ok: !1,
      committed: !1,
      code: "INVARIANT_VIOLATION",
      message: `Project ID mismatch: expected "${t.id}", received "${i.projectId}"`
    };
  if (i.expectedRevision !== t.revision || i.patch.expectedRevision !== t.revision) {
    const s = i.expectedRevision !== t.revision ? i.expectedRevision : i.patch.expectedRevision;
    return {
      ok: !1,
      committed: !1,
      code: "REVISION_CONFLICT",
      currentRevision: t.revision,
      message: `Expected revision ${s} does not match current project revision ${t.revision}`
    };
  }
  return i.actor === "orca-plugin" && (i.applyMode === "commit" || i.patch.mode === "human_confirmed_apply") ? {
    ok: !1,
    committed: !1,
    code: "UNAUTHORIZED_APPLY",
    message: 'Actor "orca-plugin" cannot commit or send human_confirmed_apply for "ovs_apply_bot_patch"; use applyMode="propose_only" and patch.mode="propose_only"'
  } : {
    ok: !0,
    committed: !1,
    proposal: i
  };
}
function as(t, e) {
  return gi(
    e,
    t,
    ha,
    "ovs_github_sync_action"
  );
}
const _i = g({
  schemaVersion: v(["0.16", "0.17"]).default("0.16"),
  includeTakeCandidates: D().default(!0),
  includeMarkers: D().default(!0),
  prettyPrint: D().default(!0)
}), vi = g({
  version: v(["1.10", "1.11"]).default("1.10"),
  targetApp: v(["davinci-resolve", "final-cut-pro"]).default("davinci-resolve"),
  mediaPathMode: v(["relative", "absolute"]).default("relative"),
  includeSubtitles: D().default(!0)
}), ki = g({
  container: v(["mp4", "mov", "webm"]).default("mp4"),
  videoCodec: v(["h264_videotoolbox", "hevc_videotoolbox", "libx264", "prores_ks"]).default("h264_videotoolbox"),
  audioCodec: v(["aac", "pcm_s16le"]).default("aac"),
  width: m().int().positive(),
  height: m().int().positive(),
  fps: m().finite().positive(),
  bitrateKbps: m().int().positive().default(18e3),
  pixelFormat: v(["yuv420p", "yuv422p10le", "bgra"]).default("yuv420p"),
  outputFileName: d().min(1)
}), yi = v(["otio", "fcpxml", "local-render"]), Ii = g({
  id: d().min(1),
  projectId: d().min(1),
  projectRevision: X,
  format: yi,
  range: Y.optional(),
  otio: _i.optional(),
  fcpxml: vi.optional(),
  localRender: ki.optional(),
  createdAt: d().min(1)
}).superRefine((t, e) => {
  t.format === "otio" && !t.otio && e.addIssue({
    code: p.custom,
    path: ["otio"],
    message: "ExportManifest with format='otio' requires `otio` options"
  }), t.format === "fcpxml" && !t.fcpxml && e.addIssue({
    code: p.custom,
    path: ["fcpxml"],
    message: "ExportManifest with format='fcpxml' requires `fcpxml` options"
  }), t.format === "local-render" && !t.localRender && e.addIssue({
    code: p.custom,
    path: ["localRender"],
    message: "ExportManifest with format='local-render' requires `localRender` spec"
  });
}), bi = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, Si = v([
  "static",
  "push_in",
  "pan",
  "orbit",
  "whip_cut"
]), xi = v(["16:9", "9:16", "1:1"]), Ti = Oe([
  P(-14),
  P(-16)
]), Ri = v([
  "auto_progressive",
  "builtin_baseline_only"
]), Ai = g({
  shotIndex: m().int().nonnegative(),
  startSec: m().finite().nonnegative(),
  durationSec: m().finite().positive(),
  framing: aa,
  cameraMotion: Si,
  visualSummary: d().min(1),
  voiceoverLine: d().optional(),
  onScreenText: d().optional(),
  cutOnBeat: D()
}), Ni = g({
  id: d().min(1),
  sourceVideoUri: d().min(1),
  durationSec: m().finite().positive(),
  fps: m().finite().positive().min(Ne).max(Le),
  aspectRatio: xi,
  estimatedBpm: m().finite().positive(),
  dominantPaletteHex: N(
    d().regex(
      bi,
      "dominantPaletteHex entries must be valid hex color literals (#RGB, #RRGGBB, or #RRGGBBAA)"
    )
  ),
  recommendedLutId: d().min(1),
  shots: N(Ai)
}), Ci = g({
  breakdownId: d().min(1),
  targetBrandName: d().min(1),
  targetAssetIds: N(d().min(1)),
  targetVoiceProfileId: d().min(1),
  targetLufs: Ti,
  executionMode: Ri
});
function ut(t) {
  if (t === null || typeof t != "object")
    return t;
  if (t instanceof Date)
    return new Date(t.getTime());
  if (Array.isArray(t))
    return t.map((a) => ut(a));
  const e = {};
  for (const [a, n] of Object.entries(t))
    e[a] = ut(n);
  return e;
}
function wi(t) {
  const e = globalThis.structuredClone;
  return typeof e == "function" ? e(t) : ut(t);
}
function ee(t) {
  return wi(t);
}
class ns {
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
    this._current = ee(e), this._maxDepth = n, this._now = a.now ?? (() => (/* @__PURE__ */ new Date()).toISOString());
  }
  get current() {
    return ee(this._current);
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
    const a = ee(this._current), n = ee(this._current), i = ee(e.apply(n));
    return this._undoStack.push({
      label: e.label,
      before: a,
      after: i,
      timestamp: this._now()
    }), this._undoStack.length > this._maxDepth && this._undoStack.shift(), this._redoStack = [], this._current = i, ee(this._current);
  }
  push(e, a) {
    return this.execute({
      label: e,
      apply: () => a
    });
  }
  undo() {
    const e = this._undoStack.pop();
    return e ? (this._redoStack.push(e), this._current = ee(e.before), ee(this._current)) : null;
  }
  redo() {
    const e = this._redoStack.pop();
    return e ? (this._undoStack.push(e), this._current = ee(e.after), ee(this._current)) : null;
  }
  reset(e) {
    this._current = ee(e), this._undoStack = [], this._redoStack = [];
  }
}
const Ei = g({
  width: m().int().positive(),
  height: m().int().positive(),
  fps: m().finite().positive().min(Ne).max(Le),
  sampleRate: m().int().positive().default(48e3),
  colorSpace: v(["rec709", "srgb", "p3"]).default("rec709")
}), yt = g({
  schemaVersion: P(ke),
  id: d().min(1),
  name: d().min(1),
  revision: X,
  settings: Ei,
  tracks: N(tn),
  nodeGraphs: N(kn),
  luts: N(qt),
  generationBatches: N(rn),
  exportManifests: N(Ii),
  playhead: K,
  selectedClipId: d().min(1).nullable().optional(),
  createdAt: d().min(1),
  updatedAt: d().min(1),
  // Phase 2 additive optional contracts (backward-compatible with Phase 1 documents)
  assetReferences: N(na).optional(),
  consistencyLocks: N(ia).optional(),
  voiceProfiles: N(Jt).optional(),
  audioMixSpec: Qt.optional(),
  avSyncAnchors: N(ea).optional(),
  referenceBreakdown: Ni.optional(),
  brandReplicationBrief: Ci.optional(),
  // Phase 2.1 additive optional contracts (OVS-20 Multi-Bot Presence, Bots-First Patches & GitHub Sync)
  botPresence: N(Cn).optional(),
  botActions: N(wn).optional(),
  pendingBotPatches: N(_t).optional(),
  orcaConnection: Dn.optional(),
  githubBinding: Fn.optional()
});
function is(t = {}) {
  const e = t.id ?? "proj_ovs_promo_01", a = t.name ?? "Orca Product Launch — 15s Promo", n = t.fps ?? 24, i = t.width ?? 1920, s = t.height ?? 1080, o = t.timestamp ?? "2026-11-30T00:00:00.000Z", r = Math.max(1, Math.round(n)), c = r * 4, l = r * 6, u = r * 5, I = c + l + u, h = Wt(
    "lut_rec709_clean",
    "Rec709 Clean Identity",
    2
  ), x = "graph_hero_grade", L = {
    schemaVersion: ke,
    id: e,
    name: a,
    revision: 1,
    settings: {
      width: i,
      height: s,
      fps: n,
      sampleRate: 48e3,
      colorSpace: "rec709"
    },
    luts: [h],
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
              ...on,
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
              lutId: h.id,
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
            sourceRange: U(
              A(0, n),
              A(c, n)
            ),
            timelineStart: A(0, n),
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
                createdAt: o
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
            sourceRange: U(
              A(0, n),
              A(l, n)
            ),
            timelineStart: A(c, n),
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
                createdAt: o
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
                createdAt: o
              }
            ],
            nodeGraphId: x,
            markers: [
              {
                id: "mrk_hero_peak",
                name: "Specular Peak",
                kind: "chapter",
                time: A(c + r * 2, n),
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
            sourceRange: U(
              A(0, n),
              A(u, n)
            ),
            timelineStart: A(c + l, n),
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
            sourceRange: U(
              A(0, n),
              A(l, n)
            ),
            timelineStart: A(c, n),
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
                createdAt: o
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
            sourceRange: U(
              A(0, n),
              A(I, n)
            ),
            timelineStart: A(0, n),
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
                time: A(0, n),
                strength: 1,
                barIndex: 0,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_02",
                time: A(r * 2, n),
                strength: 0.72,
                barIndex: 1,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_03",
                time: A(c, n),
                strength: 0.98,
                barIndex: 2,
                beatIndex: 0,
                isDownbeat: !0
              },
              {
                id: "beat_04",
                time: A(c + l, n),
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
            sourceRange: U(
              A(0, n),
              A(I, n)
            ),
            timelineStart: A(0, n),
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
                range: U(
                  A(0, n),
                  A(c, n)
                ),
                text: "Precision engineered for next-gen creators."
              },
              {
                id: "cue_02",
                range: U(
                  A(c, n),
                  A(l, n)
                ),
                text: "Multi-model takes. Real-time WebGPU color."
              },
              {
                id: "cue_03",
                range: U(
                  A(c + l, n),
                  A(u, n)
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
        createdAt: o,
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
            createdAt: o,
            completedAt: o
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
            createdAt: o,
            completedAt: o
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
            createdAt: o,
            completedAt: o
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
            createdAt: o,
            completedAt: o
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
        createdAt: o
      }
    ],
    playhead: A(c, n),
    selectedClipId: "clip_hero",
    createdAt: o,
    updatedAt: o
  };
  return yt.parse(L);
}
function It(t) {
  return JSON.parse(JSON.stringify(t));
}
function Oi(t, e) {
  const a = t.find((r) => r.id === e);
  if (a) return a;
  const n = e.toUpperCase(), i = /^(?:TRACK:)?([VAST])(\d+)$/.exec(n);
  if (!i) return;
  const s = i[1], o = Number.parseInt(i[2] ?? "1", 10);
  if (!(o < 1)) {
    if (s === "V")
      return t.filter((r) => r.kind === "video")[o - 1];
    if (s === "T")
      return t.filter((r) => r.kind === "take-candidates")[o - 1];
    if (s === "A")
      return t.filter((r) => r.kind === "audio")[o - 1];
    if (s === "S")
      return t.filter((r) => r.kind === "subtitle")[o - 1];
  }
}
function G(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function H(t) {
  return typeof t == "string" && t.trim().length > 0 ? t.trim() : void 0;
}
function _a(t) {
  if (!(t.kind !== "video" && t.kind !== "subtitle")) {
    t.clips.sort((e, a) => e.timelineStart.value - a.timelineStart.value);
    for (let e = 1; e < t.clips.length; e += 1) {
      const a = t.clips[e - 1], n = t.clips[e], i = a.timelineStart.value + a.sourceRange.duration.value;
      n.timelineStart.value < i && (n.timelineStart = A(i, n.timelineStart.rate));
    }
  }
}
function $i(t, e, a) {
  const n = e.payload, i = e.clipId ?? H(n.clipId), s = i ? t.clips.find((l) => l.id === i) : t.clips[0];
  if (!s)
    return;
  const o = H(n.name);
  o && (s.name = o);
  const r = H(n.activeTakeId) ?? H(n.takeId);
  if (r) {
    const l = s.takes.find((u) => u.id === r);
    if (l) {
      for (const u of s.takes)
        u.id === l.id ? u.status = "active" : u.status === "active" && (u.status = "candidate");
      s.activeTakeId = l.id, s.mediaRef = It(l.mediaRef);
    }
  }
  const c = n.mediaRef;
  if (c && typeof c == "object") {
    const l = c, u = H(l.uri), I = l.kind;
    if (u && (I === "video" || I === "audio" || I === "image" || I === "generated" || I === "missing")) {
      const h = {
        uri: u,
        kind: I,
        ...H(l.mimeType) ? { mimeType: H(l.mimeType) } : {}
      };
      s.mediaRef = h;
    }
  } else {
    const l = H(n.mediaUri) ?? H(n.uri);
    if (l) {
      const u = n.mediaKind, I = u === "video" || u === "audio" || u === "image" || u === "generated" || u === "missing" ? u : s.mediaRef.kind;
      s.mediaRef = {
        ...s.mediaRef,
        uri: l,
        kind: I,
        ...H(n.mimeType) ? { mimeType: H(n.mimeType) } : {}
      };
    }
  }
  s.metadata = {
    ...s.metadata ?? {},
    lastReplacedByBotId: a.authorBotId,
    lastBotPatchId: a.patchId
  };
}
function Mi(t, e, a) {
  const n = e.payload, i = e.clipId ?? H(n.clipId), s = i ? t.clips.find((h) => h.id === i) : t.clips[0];
  if (!s)
    return;
  const o = G(n.durationFrames), r = G(n.durationSec) ?? G(n.newDurationSec), c = G(n.sourceStartFrames), l = G(n.sourceStartSec), u = G(n.timelineStartFrames), I = G(n.timelineStartSec);
  if (o !== void 0) {
    const h = Math.max(1, Math.round(o));
    s.sourceRange = U(
      s.sourceRange.startTime,
      A(h, s.sourceRange.duration.rate)
    );
  } else if (r !== void 0 && r > 0) {
    const h = le(
      r,
      s.sourceRange.duration.rate
    );
    s.sourceRange = U(
      s.sourceRange.startTime,
      A(
        Math.max(1, h.value),
        s.sourceRange.duration.rate
      )
    );
  }
  if (c !== void 0) {
    const h = Math.max(0, Math.round(c));
    s.sourceRange = U(
      A(h, s.sourceRange.startTime.rate),
      s.sourceRange.duration
    );
  } else if (l !== void 0 && l >= 0) {
    const h = le(
      l,
      s.sourceRange.startTime.rate
    );
    s.sourceRange = U(
      A(
        Math.max(0, h.value),
        s.sourceRange.startTime.rate
      ),
      s.sourceRange.duration
    );
  }
  if (u !== void 0)
    s.timelineStart = A(
      Math.max(0, Math.round(u)),
      a
    );
  else if (I !== void 0 && I >= 0) {
    const h = le(I, a);
    s.timelineStart = A(Math.max(0, h.value), a);
  }
  _a(t);
}
function Pi(t, e) {
  const a = t.settings.fps, n = e.payload, i = n.beatFrames;
  if (Array.isArray(i)) {
    const r = i.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.round(c));
    if (r.length > 0)
      return [...new Set(r)].sort((c, l) => c - l);
  }
  const s = n.beatTimesSec;
  if (Array.isArray(s)) {
    const r = s.filter((c) => typeof c == "number" && Number.isFinite(c) && c >= 0).map((c) => Math.max(0, le(c, a).value));
    if (r.length > 0)
      return [...new Set(r)].sort((c, l) => c - l);
  }
  const o = [];
  for (const r of t.tracks)
    if (r.kind === "audio")
      for (const c of r.clips)
        for (const l of c.beatMarkers) {
          const u = Ee(l.time);
          o.push(Math.max(0, le(u, a).value));
        }
  return [...new Set(o)].sort((r, c) => r - c);
}
function Vi(t, e, a, n) {
  const i = t.settings.fps, s = Pi(t, a), o = G(a.payload.toleranceSec), r = G(a.payload.maxSnapFrames) ?? (o !== void 0 ? Math.max(1, Math.round(o * i)) : Math.max(1, Math.round(i * 2)));
  if (s.length > 0 && e.clips.length > 0) {
    e.clips.sort((c, l) => c.timelineStart.value - l.timelineStart.value);
    for (let c = 1; c < e.clips.length; c += 1) {
      const l = e.clips[c - 1], u = e.clips[c];
      if (a.clipId && u.id !== a.clipId && l.id !== a.clipId)
        continue;
      const I = u.timelineStart.value;
      let h, x = Number.POSITIVE_INFINITY;
      for (const j of s) {
        const w = Math.abs(j - I);
        w < x && w <= r && (x = w, h = j);
      }
      if (h === void 0 || h === I)
        continue;
      const L = l.timelineStart.value + 1, E = u.timelineStart.value + u.sourceRange.duration.value, b = E - 1, k = Math.max(L, Math.min(b, h));
      if (k < L || k > b)
        continue;
      const O = k - l.timelineStart.value, f = E - k;
      O >= 1 && f >= 1 && (l.sourceRange = U(
        l.sourceRange.startTime,
        A(O, l.sourceRange.duration.rate)
      ), u.timelineStart = A(k, i), u.sourceRange = U(
        u.sourceRange.startTime,
        A(f, u.sourceRange.duration.rate)
      ));
    }
    _a(e);
  }
  e.metadata = {
    ...e.metadata ?? {},
    lastSnappedToBeatsAt: n,
    beatSnapCount: s.length
  };
}
function Bi(t, e, a) {
  const n = t.settings.fps, i = a.payload, s = e.kind === "subtitle" ? e : t.tracks.find((w) => w.kind === "subtitle") ?? e, o = a.clipId ?? H(i.clipId), r = o ? s.clips.find((w) => w.id === o) : s.clips[0];
  if (!r)
    return;
  const c = H(i.cueId) ?? H(i.id) ?? `cue_bot_${r.subtitleCues.length + 1}`, l = H(i.text);
  if (!l)
    return;
  const u = r.timelineStart.value, I = r.sourceRange.duration.value, h = u + I, x = G(i.startFrames) ?? (G(i.startSec) !== void 0 ? le(G(i.startSec), n).value : u), L = G(i.durationFrames) ?? (G(i.durationSec) !== void 0 ? le(G(i.durationSec), n).value : G(i.endFrames) !== void 0 ? G(i.endFrames) - x : G(i.endSec) !== void 0 ? le(G(i.endSec), n).value - x : Math.min(I, Math.max(1, Math.round(n * 2)))), E = Math.max(
    u,
    Math.min(h - 1, Math.round(x))
  ), b = Math.max(1, h - E), k = Math.max(1, Math.min(b, Math.round(L))), O = H(i.speaker), f = {
    id: c,
    range: U(
      A(E, n),
      A(k, n)
    ),
    text: l,
    ...O ? { speaker: O } : {}
  }, j = r.subtitleCues.findIndex((w) => w.id === c);
  j >= 0 ? r.subtitleCues[j] = f : r.subtitleCues.push(f);
}
function Li(t, e, a, n) {
  const i = e.payload, s = e.clipId ?? H(i.clipId), o = s ? t.clips.find((c) => c.id === s) : t.clips[0], r = {
    ...It(i),
    appliedByBotId: a.authorBotId,
    patchId: a.patchId,
    appliedAt: n
  };
  o ? o.metadata = {
    ...o.metadata ?? {},
    aeTemplate: r
  } : t.metadata = {
    ...t.metadata ?? {},
    aeTemplate: r
  };
}
function ss(t, e, a = {}) {
  const n = _t.parse(e);
  if (n.expectedRevision !== t.revision)
    throw new Error(
      `REVISION_CONFLICT: Expected revision ${n.expectedRevision} does not match current project revision ${t.revision}`
    );
  const i = X.parse(t.revision + 1), s = a.timestamp ?? (/* @__PURE__ */ new Date()).toISOString(), o = It(t);
  if (n.gradeParams) {
    const r = n.gradeParams, c = o.selectedClipId ? o.tracks.flatMap((u) => u.clips).find((u) => u.id === o.selectedClipId) : void 0, l = (c?.nodeGraphId ? o.nodeGraphs.find((u) => u.id === c.nodeGraphId) : void 0) ?? o.nodeGraphs[0];
    if (l) {
      const u = l.nodes.find((h) => h.kind === "color_grade");
      u && u.kind === "color_grade" && (r.exposure !== void 0 && (u.params.exposure = r.exposure), r.contrast !== void 0 && (u.params.contrast = r.contrast), r.saturation !== void 0 && (u.params.saturation = r.saturation), r.temperature !== void 0 && (u.params.temperature = Math.round(r.temperature * 100 * 1e3) / 1e3), r.tint !== void 0 && (u.params.tint = Math.round(r.tint * 100 * 1e3) / 1e3), r.lift !== void 0 && (u.params.lift = [r.lift, r.lift, r.lift]), r.gamma !== void 0 && (u.params.gamma = [r.gamma, r.gamma, r.gamma]), r.gain !== void 0 && (u.params.gain = [r.gain, r.gain, r.gain]), r.lutStrength !== void 0 && (u.params.lutIntensity = r.lutStrength));
      const I = l.nodes.find((h) => h.kind === "lut_3d");
      I && I.kind === "lut_3d" && (r.lutId !== void 0 && (r.lutId === null ? I.params.lutId = null : (o.luts.some((h) => h.id === r.lutId) || o.luts.push(Wt(r.lutId, r.lutId, 2)), I.params.lutId = r.lutId)), r.lutStrength !== void 0 && (I.params.intensity = r.lutStrength));
    }
  }
  if (n.audioMixParams) {
    const r = n.audioMixParams;
    if (r.targetLufs !== void 0 || r.duckingEnabled !== void 0 || r.duckingAttenuationDb !== void 0) {
      const c = o.tracks.filter((u) => u.kind === "audio").map((u) => u.id), l = o.audioMixSpec ?? {
        sampleRateHz: 48e3,
        targetLufs: -14,
        truePeakDbtp: -1,
        loudnessRangeLu: 7,
        ducking: {
          enabled: !0,
          dialogueTrackIds: [],
          bgmTrackIds: c,
          attenuationDb: -8,
          attackMs: 25,
          releaseMs: 180,
          thresholdDb: -24
        }
      };
      o.audioMixSpec = {
        ...l,
        ...r.targetLufs !== void 0 ? { targetLufs: r.targetLufs } : {},
        ducking: {
          ...l.ducking,
          ...r.duckingEnabled !== void 0 ? { enabled: r.duckingEnabled } : {},
          ...r.duckingAttenuationDb !== void 0 ? { attenuationDb: r.duckingAttenuationDb } : {}
        }
      };
    }
    r.voiceSpeakingRate !== void 0 && (o.voiceProfiles && o.voiceProfiles.length > 0 ? o.voiceProfiles[0] = {
      ...o.voiceProfiles[0],
      speakingRate: r.voiceSpeakingRate
    } : o.voiceProfiles = [
      {
        id: "voice_builtin_default",
        displayName: "默认旁白配音",
        tier: "builtin_baseline",
        connectorId: "audio.builtin.tts",
        externalVoiceId: "builtin-default",
        language: "zh-CN",
        speakingRate: r.voiceSpeakingRate,
        emotion: "neutral",
        pitchSemitones: 0,
        locked: !1
      }
    ]);
  }
  if (n.timelineEdits && n.timelineEdits.length > 0)
    for (const r of n.timelineEdits) {
      const c = Oi(o.tracks, r.trackId);
      if (c)
        switch (r.action) {
          case "replace_clip":
            $i(c, r, n);
            break;
          case "trim_clip":
            Mi(c, r, o.settings.fps);
            break;
          case "snap_to_beats":
            Vi(o, c, r, s);
            break;
          case "upsert_subtitle":
            Bi(o, c, r);
            break;
          case "apply_ae_template":
            Li(c, r, n, s);
            break;
        }
    }
  return o.pendingBotPatches && (o.pendingBotPatches = o.pendingBotPatches.filter(
    (r) => r.patchId !== n.patchId
  )), o.revision = i, o.updatedAt = s, yt.parse(o);
}
function be(t, e, a, n) {
  try {
    const i = ce(t), s = ce(e);
    return i.num === s.num && i.den === s.den;
  } catch (i) {
    return n.push({
      code: "RATIONAL_TIME_OUT_OF_BOUNDS",
      path: a,
      message: i instanceof Error ? i.message : String(i)
    }), !0;
  }
}
function Di(t) {
  const e = new Set(t.nodes.map((o) => o.id)), a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const o of t.nodes)
    a.set(o.id, 0), n.set(o.id, []);
  for (const o of t.edges) {
    if (!e.has(o.fromNodeId) || !e.has(o.toNodeId))
      continue;
    const r = n.get(o.fromNodeId);
    r && r.push(o.toNodeId), a.set(o.toNodeId, (a.get(o.toNodeId) ?? 0) + 1);
  }
  const i = [];
  for (const [o, r] of a.entries())
    r === 0 && i.push(o);
  const s = [];
  for (; i.length > 0; ) {
    const o = i.shift();
    if (o === void 0) break;
    s.push(o);
    const r = n.get(o) ?? [];
    for (const c of r) {
      const l = (a.get(c) ?? 0) - 1;
      a.set(c, l), l === 0 && i.push(c);
    }
  }
  if (s.length !== e.size) {
    const o = new Set(s);
    return {
      hasCycle: !0,
      cycleNodeIds: [...e].filter((c) => !o.has(c)),
      topologicalOrder: s
    };
  }
  return {
    hasCycle: !1,
    cycleNodeIds: [],
    topologicalOrder: s
  };
}
function rs(t) {
  const e = [], a = yt.safeParse(t);
  if (!a.success) {
    for (const b of a.error.issues)
      e.push({
        code: "SCHEMA_INVALID",
        path: b.path.join(".") || "project",
        message: b.message
      });
    return { valid: !1, issues: e };
  }
  const n = (b, k, O, f) => {
    b.has(k) ? e.push({
      code: "DUPLICATE_ID",
      path: O,
      message: `Duplicate ${f} id "${k}"`
    }) : b.add(k);
  }, i = t.settings.fps;
  t.playhead.value < 0 && e.push({
    code: "NEGATIVE_TIMELINE_START",
    path: "playhead.value",
    message: `Project playhead cannot be negative (${t.playhead.value})`
  }), be(t.playhead.rate, i, "playhead.rate", e) || e.push({
    code: "RATE_MISMATCH",
    path: "playhead.rate",
    message: `Project playhead rate (${t.playhead.rate}) does not match project.settings.fps (${i})`
  });
  const s = /* @__PURE__ */ new Set();
  t.luts.forEach((b, k) => {
    n(s, b.id, `luts[${k}].id`, "CubeLut3D");
  });
  const o = /* @__PURE__ */ new Set();
  t.nodeGraphs.forEach((b, k) => {
    n(o, b.id, `nodeGraphs[${k}].id`, "NodeGraph");
    const O = /* @__PURE__ */ new Set();
    let f = !1;
    b.nodes.forEach(($, z) => {
      n(
        O,
        $.id,
        `nodeGraphs[${k}].nodes[${z}].id`,
        "CompositorNode"
      ), $.kind === "output" && (f = !0), $.kind === "lut_3d" && $.params.lutId !== null && (s.has($.params.lutId) || e.push({
        code: "MISSING_LUT_REF",
        path: `nodeGraphs[${k}].nodes[${z}].params.lutId`,
        message: `LUT node "${$.id}" references missing CubeLut3D "${$.params.lutId}"`
      }));
    }), f || e.push({
      code: "NODE_GRAPH_MISSING_OUTPUT",
      path: `nodeGraphs[${k}].nodes`,
      message: `NodeGraph "${b.id}" must contain at least one output node`
    });
    const j = /* @__PURE__ */ new Set();
    b.edges.forEach(($, z) => {
      n(
        j,
        $.id,
        `nodeGraphs[${k}].edges[${z}].id`,
        "CompositorEdge"
      ), O.has($.fromNodeId) || e.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${z}].fromNodeId`,
        message: `Edge "${$.id}" references missing fromNodeId "${$.fromNodeId}"`
      }), O.has($.toNodeId) || e.push({
        code: "NODE_GRAPH_MISSING_NODE",
        path: `nodeGraphs[${k}].edges[${z}].toNodeId`,
        message: `Edge "${$.id}" references missing toNodeId "${$.toNodeId}"`
      }), $.fromNodeId === $.toNodeId && e.push({
        code: "NODE_GRAPH_SELF_LOOP",
        path: `nodeGraphs[${k}].edges[${z}]`,
        message: `Edge "${$.id}" forms a self-loop on node "${$.fromNodeId}"`
      });
    });
    const w = Di(b);
    w.hasCycle && e.push({
      code: "NODE_GRAPH_CYCLE",
      path: `nodeGraphs[${k}].edges`,
      message: `NodeGraph "${b.id}" contains a cycle involving nodes: ${w.cycleNodeIds.join(", ")}`
    });
  });
  const r = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Set();
  t.tracks.forEach((b, k) => {
    n(r, b.id, `tracks[${k}].id`, "Track"), b.markers.forEach((f, j) => {
      n(
        u,
        f.id,
        `tracks[${k}].markers[${j}].id`,
        "Marker"
      );
    });
    const O = [];
    if (b.clips.forEach((f, j) => {
      const w = `tracks[${k}].clips[${j}]`;
      if (n(c, f.id, `${w}.id`, "Clip"), f.timelineStart.value < 0 && e.push({
        code: "NEGATIVE_TIMELINE_START",
        path: `${w}.timelineStart.value`,
        message: `Clip "${f.id}" has negative timelineStart (${f.timelineStart.value})`
      }), be(
        f.timelineStart.rate,
        i,
        `${w}.timelineStart.rate`,
        e
      ) || e.push({
        code: "RATE_MISMATCH",
        path: `${w}.timelineStart.rate`,
        message: `Clip "${f.id}" timelineStart.rate (${f.timelineStart.rate}) does not match project.settings.fps (${i})`
      }), be(
        f.sourceRange.startTime.rate,
        f.sourceRange.duration.rate,
        `${w}.sourceRange.duration.rate`,
        e
      ) || e.push({
        code: "RATE_MISMATCH",
        path: `${w}.sourceRange.duration.rate`,
        message: `Clip "${f.id}" sourceRange startTime.rate (${f.sourceRange.startTime.rate}) differs from duration.rate (${f.sourceRange.duration.rate})`
      }), f.sourceRange.duration.value <= 0)
        e.push({
          code: "NON_POSITIVE_DURATION",
          path: `${w}.sourceRange.duration.value`,
          message: `Clip "${f.id}" must have positive duration (received ${f.sourceRange.duration.value})`
        });
      else
        try {
          const B = U(
            f.timelineStart,
            f.sourceRange.duration
          );
          et(B), et(f.sourceRange), O.push({
            clipId: f.id,
            index: j,
            range: B
          });
        } catch (B) {
          e.push({
            code: "INVALID_TIME_RANGE",
            path: `${w}.timelineStart`,
            message: B instanceof Error ? B.message : String(B)
          });
        }
      f.nodeGraphId && !o.has(f.nodeGraphId) && e.push({
        code: "MISSING_NODE_GRAPH",
        path: `${w}.nodeGraphId`,
        message: `Clip "${f.id}" references unknown nodeGraphId "${f.nodeGraphId}"`
      });
      const $ = [], z = /* @__PURE__ */ new Set();
      f.takes.forEach((B, Z) => {
        const q = `${w}.takes[${Z}]`;
        n(l, B.id, `${q}.id`, "TakeCandidate"), z.add(B.id), B.clipId !== f.id && e.push({
          code: "TAKE_CLIP_MISMATCH",
          path: `${q}.clipId`,
          message: `Take "${B.id}" has clipId "${B.clipId}" but belongs to clip "${f.id}"`
        }), B.status === "active" && $.push(B.id);
      }), $.length > 1 && e.push({
        code: "MULTIPLE_ACTIVE_TAKES",
        path: `${w}.takes`,
        message: `Clip "${f.id}" has multiple active takes: ${$.join(", ")}`
      }), f.activeTakeId ? z.has(f.activeTakeId) ? $.includes(f.activeTakeId) || e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${w}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not have status="active"`
      }) : e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${w}.activeTakeId`,
        message: `Clip "${f.id}" activeTakeId "${f.activeTakeId}" does not exist in clip.takes`
      }) : $.length > 0 && e.push({
        code: "INVALID_ACTIVE_TAKE",
        path: `${w}.activeTakeId`,
        message: `Clip "${f.id}" has active take "${$[0]}" but activeTakeId is unset`
      }), f.markers.forEach((B, Z) => {
        n(
          u,
          B.id,
          `${w}.markers[${Z}].id`,
          "Marker"
        );
      }), f.beatMarkers.forEach((B, Z) => {
        const q = `${w}.beatMarkers[${Z}]`;
        n(h, B.id, `${q}.id`, "AudioBeatMarker"), be(B.time.rate, i, `${q}.time.rate`, e) || e.push({
          code: "RATE_MISMATCH",
          path: `${q}.time.rate`,
          message: `AudioBeatMarker "${B.id}" time.rate (${B.time.rate}) does not match project.settings.fps (${i})`
        });
      }), f.subtitleCues.forEach((B, Z) => {
        const q = `${w}.subtitleCues[${Z}]`;
        if (n(I, B.id, `${q}.id`, "SubtitleCue"), B.range.startTime.value < 0 && e.push({
          code: "SUBTITLE_CUE_OUT_OF_RANGE",
          path: `${q}.range.startTime.value`,
          message: `SubtitleCue "${B.id}" has negative start time`
        }), B.range.duration.value <= 0)
          e.push({
            code: "NON_POSITIVE_DURATION",
            path: `${q}.range.duration.value`,
            message: `SubtitleCue "${B.id}" must have positive duration`
          });
        else
          try {
            et(B.range);
          } catch ($e) {
            e.push({
              code: "INVALID_TIME_RANGE",
              path: `${q}.range`,
              message: $e instanceof Error ? $e.message : String($e)
            });
          }
        (!be(
          B.range.startTime.rate,
          i,
          `${q}.range.startTime.rate`,
          e
        ) || !be(
          B.range.duration.rate,
          i,
          `${q}.range.duration.rate`,
          e
        )) && e.push({
          code: "RATE_MISMATCH",
          path: `${q}.range`,
          message: `SubtitleCue "${B.id}" range rate must match project.settings.fps (${i})`
        });
      });
    }), b.kind === "video" || b.kind === "subtitle")
      for (let f = 0; f < O.length; f++)
        for (let j = f + 1; j < O.length; j++) {
          const w = O[f], $ = O[j];
          if (w && $)
            try {
              qa(w.range, $.range) && e.push({
                code: "OVERLAPPING_CLIPS",
                path: `tracks[${k}].clips[${$.index}]`,
                message: `Clip "${$.clipId}" overlaps clip "${w.clipId}" on ${b.kind} track "${b.id}"`
              });
            } catch (z) {
              e.push({
                code: "RATIONAL_TIME_OUT_OF_BOUNDS",
                path: `tracks[${k}].clips[${$.index}]`,
                message: z instanceof Error ? z.message : String(z)
              });
            }
        }
  });
  const x = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
  t.generationBatches.forEach((b, k) => {
    n(
      x,
      b.id,
      `generationBatches[${k}].id`,
      "GenerationBatch"
    ), b.variants.forEach((O, f) => {
      n(
        L,
        O.id,
        `generationBatches[${k}].variants[${f}].id`,
        "TakeVariant"
      );
    });
  });
  const E = /* @__PURE__ */ new Set();
  return t.exportManifests.forEach((b, k) => {
    n(
      E,
      b.id,
      `exportManifests[${k}].id`,
      "ExportManifest"
    );
  }), {
    valid: e.length === 0,
    issues: e
  };
}
export {
  Ii as $,
  Yt as A,
  Zi as B,
  zi as C,
  Fi as D,
  et as E,
  aa as F,
  Gi as G,
  vi as H,
  Ka as I,
  ce as J,
  Ee as K,
  ki as L,
  Ha as M,
  Ht as N,
  ke as O,
  je as P,
  ea as Q,
  K as R,
  Qa as S,
  Ya as T,
  Ki as U,
  Jt as V,
  Hi as W,
  qa as X,
  qt as Y,
  p as Z,
  Di as _,
  ji as a,
  Qi as a0,
  es as a1,
  ns as a2,
  is as a3,
  Ni as a4,
  Ci as a5,
  ht as a6,
  ts as a7,
  En as a8,
  ss as a9,
  Cn as aa,
  wn as ab,
  Dn as ac,
  Fn as ad,
  Ui as ae,
  on as af,
  qi as ag,
  Ji as ah,
  Xi as ai,
  _t as aj,
  Gn as ak,
  Wi as al,
  as as am,
  D as b,
  N as c,
  De as d,
  v as e,
  J as f,
  wi as g,
  rn as h,
  U as i,
  le as j,
  A as k,
  P as l,
  Xt as m,
  m as n,
  g as o,
  Qt as p,
  na as q,
  fe as r,
  d as s,
  ia as t,
  Oe as u,
  rs as v,
  Yi as w,
  tt as x,
  yt as y,
  _i as z
};
